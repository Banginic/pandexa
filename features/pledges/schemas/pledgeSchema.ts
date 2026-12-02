import { z } from "zod";

const isValidDate = (v: string) => !Number.isNaN(new Date(v).getTime());

const dateField = (label: string) =>
  z
    .string()
    .min(1, { message: `${label} is required` })
    .refine(isValidDate, { message: `${label} is not a valid date` });

export const PledgeBackendSchema = z.object({
  projectId: z.string(),
  amount: z
    .number()
    .min(5000, { message: "Minimum amount is 5000 FCFA" })
    .max(2500000, { message: "Maximum amount is 2,500,000 FCFA" }),
  date: dateField("Lates date to give"),
});

export type PledgeBackendSchemaType = z.infer<typeof PledgeBackendSchema>;

export const PledgeSchema = z.object({
  amount: z
    .number()
    .min(5000, { message: "Minimum amount is 5000 FCFA" })
    .max(2500000, { message: "Maximum amount is 2,500,000 FCFA" }),
  date: dateField("Lates date to give"),
});

export type PledgeSchemaType = z.infer<typeof PledgeSchema>;
