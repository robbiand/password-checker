import { describe, it, expect } from "vitest";
import { validatePassword } from "./passwordValidator";

describe("validatePassword", () => {
  it("should return valid for strong password", () => {
    const result = validatePassword("StrongPass123");
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });

  it("should fail if password is too short", () => {
    const result = validatePassword("Ab1");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must be at least 10 characters long");
  });

  it("should fail if password is too long", () => {
    const result = validatePassword("A".repeat(25));
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must be at most 24 characters long");
  });

  it("should fail if password has spaces", () => {
    const result = validatePassword("Abc 12345");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password cannot contain spaces");
  });

  it("should fail if missing a number", () => {
    const result = validatePassword("Abcdefghij");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must contain at least one number");
  });

  it("should fail if missing uppercase", () => {
    const result = validatePassword("abcdefghij1");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must contain at least one uppercase letter");
  });

  it("should fail if missing lowercase", () => {
    const result = validatePassword("ABCDEFGHIJ1");
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Password must contain at least one lowercase letter");
  });
});
