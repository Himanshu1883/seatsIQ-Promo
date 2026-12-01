import { z } from "zod";
import { access } from "./landing";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(2, "Please enter your company").max(160),
  email: z.string().trim().email("Please enter a valid work email").max(200),
  role: z.enum(access.roles as [string, ...string[]], { message: "Please choose a role" }),
  interest: z.enum(access.interests as [string, ...string[]], { message: "Please choose an interest" }),
  message: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(200).optional().default(""),
});

export type Lead = z.infer<typeof leadSchema>;
