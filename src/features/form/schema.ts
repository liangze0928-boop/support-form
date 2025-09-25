import { z } from "zod";

export const ISSUE_OPTIONS = [
  "Bug Report",
  "Feature Request",
  "General Inquiry",
] as const;
export const TAG_OPTIONS = [
  "UI",
  "Backend",
  "Performance",
  "Security",
] as const;

export const supportRequestSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z.string().trim().min(1, "Email is required"),
  issueType: z.enum(ISSUE_OPTIONS),
  tags: z.array(z.enum(TAG_OPTIONS)),
  steps: z.array(z.object({ description: z.string().trim().min(1) })).min(1),
});

export type SupportRequestFormData = z.infer<typeof supportRequestSchema>;
export type Tag = (typeof TAG_OPTIONS)[number];
