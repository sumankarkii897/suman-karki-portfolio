import { afterEach, describe, expect, it, vi } from "vitest";

const mockSend = vi.fn();

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: mockSend,
    },
  })),
}));

describe("contact email configuration", () => {
  afterEach(() => {
    vi.resetModules();
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_TO_EMAIL;
    delete process.env.CONTACT_FROM_EMAIL;
    mockSend.mockReset();
  });

  it("loads the Resend settings from environment variables so the form can deliver mail", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    process.env.CONTACT_TO_EMAIL = "hello@example.com";
    process.env.CONTACT_FROM_EMAIL = "portfolio@yourdomain.com";

    const { ENV } = await import("./_core/env");

    expect(ENV.resendApiKey).toBe("re_test_key");
    expect(ENV.contactToEmail).toBe("hello@example.com");
    expect(ENV.contactFromEmail).toBe("portfolio@yourdomain.com");
  });
});
