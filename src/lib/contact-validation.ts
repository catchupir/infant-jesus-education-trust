import { z } from "zod";

export const contactTopics = [
  "Donation",
  "CSR / company funding",
  "School visit",
  "Other",
] as const;

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(40).transform((value) => value || null),
  topic: z.enum(contactTopics),
  message: z.string().trim().min(1).max(5000),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;