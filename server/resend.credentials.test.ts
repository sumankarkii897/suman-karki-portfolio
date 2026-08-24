import { describe, expect, it } from "vitest";

describe("Resend credentials", () => {
  const apiKey = process.env.RESEND_API_KEY;
  const maybeIt = apiKey ? it : it.skip;

  maybeIt("authenticates against the Resend domains endpoint", async () => {
    const apiKey = process.env.RESEND_API_KEY;
    expect(apiKey).toBeTruthy();

    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${apiKey}` },
    });

    expect(response.ok, `Resend credentials rejected with HTTP ${response.status}`).toBe(true);
  });
});

