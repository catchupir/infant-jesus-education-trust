import { describe, expect, it } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact-validation";

const validSubmission = {
  name: "Infant Raj",
  email: "catchupir@gmail.com",
  phone: "",
  topic: "Donation",
  message: "Please contact me about supporting the school.",
};

describe("contact submission validation", () => {
  it("accepts a valid message and stores a blank phone as null", () => {
    const result = contactSubmissionSchema.safeParse(validSubmission);

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.phone).toBeNull();
  });

  it("rejects an empty name", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, name: " " }).success).toBe(false);
  });

  it("rejects names longer than 100 characters", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, name: "a".repeat(101) }).success).toBe(false);
  });

  it("rejects invalid email addresses", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects email addresses longer than 255 characters", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, email: `${"a".repeat(245)}@example.com` }).success).toBe(false);
  });

  it("rejects phone numbers longer than 40 characters", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, phone: "1".repeat(41) }).success).toBe(false);
  });

  it("rejects topics outside the contact form options", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, topic: "Something else" }).success).toBe(false);
  });

  it("rejects an empty message", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, message: " " }).success).toBe(false);
  });

  it("rejects messages longer than 5,000 characters", () => {
    expect(contactSubmissionSchema.safeParse({ ...validSubmission, message: "a".repeat(5001) }).success).toBe(false);
  });
});