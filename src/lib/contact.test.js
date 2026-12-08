import { describe, expect, it, vi } from "vitest";
import { CONTACT_ENDPOINT, sendContact, validateContact } from "./contact";

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(validateContact({ name: "Asha", email: "asha@example.com", message: "Hello, let's talk about a role." })).toEqual({});
  });

  it("flags every missing field", () => {
    const errors = validateContact({});
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name"]);
  });

  it("rejects a malformed email and a too-short message", () => {
    const errors = validateContact({ name: "Asha", email: "asha@", message: "hi" });
    expect(errors.email).toMatch(/name@example.com/);
    expect(errors.message).toMatch(/10 characters/);
  });

  it("ignores surrounding whitespace", () => {
    expect(validateContact({ name: "  ", email: " a@b.co ", message: "          " }).name).toBeDefined();
    expect(validateContact({ name: "A", email: " a@b.co ", message: "long enough message" })).toEqual({});
  });
});

describe("sendContact", () => {
  it("posts form data to the Getform endpoint", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true });
    await sendContact({ name: "A", email: "a@b.co", message: "hello there" }, fetchImpl);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(init.method).toBe("POST");
    expect(init.body.get("email")).toBe("a@b.co");
  });

  it("throws when the service rejects the message", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    await expect(sendContact({ name: "A" }, fetchImpl)).rejects.toThrow("500");
  });
});
