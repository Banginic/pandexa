import { z } from "zod";

const isValidDate = (v: string) => !Number.isNaN(new Date(v).getTime());

const dateField = (label: string) =>
  z
    .string()
    .min(1, { message: `${label} is required` })
    .refine(isValidDate, { message: `${label} is not a valid date` });


export const PledgeSchema = z.object({
  projectId: z.string(),
  message: z
    .string({ message: "Message is required" })
    .max(250, { message: "Message should not be more than 250 characters" }),
  amount: z
    .number()
    .min(5000, { message: "Minimum amount is 5000 FCFA" })
    .max(2500000, { message: "Maximum amount is 2,500,000 FCFA" }),
  date: dateField("Lates date to give"),
});

export type PledgeSchemaType = z.infer<typeof PledgeSchema>;
