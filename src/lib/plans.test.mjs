import assert from "node:assert/strict";
import test from "node:test";

test("plan labels mark unshipped features as coming soon", async () => {
  const { PRO_FEATURES, ELITE_FEATURES, TRIAL_FEATURES, featureLabel, PRO_PRICE_MONTHLY, ELITE_PRICE_YEARLY } = await import("./plans.ts");
  const pro = PRO_FEATURES.map(featureLabel).join(" | ");
  assert.match(pro, /Cowork \(coming soon\)/);
  assert.match(pro, /Virality score \(coming soon\)/);
  assert.match(pro, /Multi-platform posting \(coming soon\)/);
  assert.match(pro, /Unlimited voice generation/);
  assert.equal(PRO_FEATURES.filter((f) => f.label === "Virality score" && !f.comingSoon).length, 0);
  assert.match(ELITE_FEATURES.map(featureLabel).join(" | "), /Cowork voice chat \(coming soon\)/);
  assert.match(TRIAL_FEATURES.map(featureLabel).join(" | "), /Multi-platform posting \(coming soon\)/);
  assert.equal(PRO_PRICE_MONTHLY, "$29");
  assert.equal(ELITE_PRICE_YEARLY, "$690");
});

test("an ended elite trial is expired everywhere, a paid plan is not", async () => {
  const { getEffectiveTier } = await import("./tiers.ts");
  const past = new Date(Date.now() - 86_400_000).toISOString();
  const future = new Date(Date.now() + 86_400_000).toISOString();
  assert.equal(getEffectiveTier({ tier: "elite", paid_tier: null, trial_end: past }), "expired");
  assert.equal(getEffectiveTier({ tier: "trial", paid_tier: null, trial_end: past }), "expired");
  assert.equal(getEffectiveTier({ tier: "elite", paid_tier: "elite", trial_end: past }), "elite");
  assert.equal(getEffectiveTier({ tier: "trial", paid_tier: null, trial_end: future }), "trial");
  assert.equal(getEffectiveTier({ tier: "elite", paid_tier: null, comp_tier: "elite", trial_end: past }), "elite");
});

test("checkout accepts only the exact Stripe price IDs for that plan", async () => {
  const { isAllowedCheckoutPrice, stripePriceIdFor } = await import("./plans.ts");
  const proMonthly = stripePriceIdFor("pro", "monthly");
  const eliteYearly = stripePriceIdFor("elite", "yearly");
  assert.equal(isAllowedCheckoutPrice("pro", proMonthly), true);
  assert.equal(isAllowedCheckoutPrice("elite", eliteYearly), true);
  assert.equal(isAllowedCheckoutPrice("pro", eliteYearly), false);
  assert.equal(isAllowedCheckoutPrice("elite", proMonthly), false);
  assert.equal(isAllowedCheckoutPrice("pro", "price_attacker_other"), false);
  assert.equal(isAllowedCheckoutPrice("trial", proMonthly), false);
});

test("public demo input is capped and stripped", async () => {
  const { sanitizeDemoInput, clipDemoOutput, DEMO_MAX_INPUT_CHARS, DEMO_MAX_OUTPUT_CHARS } = await import("./demo-limits.ts");
  assert.equal(sanitizeDemoInput("").ok, false);
  assert.equal(sanitizeDemoInput("a".repeat(DEMO_MAX_INPUT_CHARS + 1)).ok, false);
  const ok = sanitizeDemoInput("  just posted a new vid  ");
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.text, "just posted a new vid");
  const clipped = clipDemoOutput("x".repeat(DEMO_MAX_OUTPUT_CHARS + 40));
  assert.ok(clipped.length <= DEMO_MAX_OUTPUT_CHARS);
});

test("fallback twin post is a real post, not writing advice", async () => {
  const { writeFallbackTwinPost, looksLikeMetaTwinOutput } = await import("./twin-post.ts");
  const samples = [
    "just posted a new vid lmk what u think",
    "AI productivity",
    "launch",
    "Should we ship this Friday?",
    "WE ARE SO BACK",
  ];
  for (const input of samples) {
    const post = writeFallbackTwinPost(input, "casual");
    assert.notEqual(post.trim().toLowerCase(), input.trim().toLowerCase());
    assert.ok(!post.includes(`"${input}"`));
    assert.ok(!post.toLowerCase().includes("never get past the subject line"));
    assert.ok(!post.toLowerCase().includes("here is a version you can publish"));
    assert.ok(!post.toLowerCase().includes("writing advice"));
    assert.equal(looksLikeMetaTwinOutput(post), false);
    assert.ok(post.length > 20);
  }
});

test("meta twin output is detected and stripped", async () => {
  const { looksLikeMetaTwinOutput, sanitizeTwinOutput } = await import("./twin-post.ts");
  assert.equal(
    looksLikeMetaTwinOutput("Most posts about just posted a new vid never get past the subject line."),
    true
  );
  assert.equal(looksLikeMetaTwinOutput("New video just dropped. Tell me what you think."), false);
  assert.equal(sanitizeTwinOutput('"New video just dropped."'), "New video just dropped.");
});
