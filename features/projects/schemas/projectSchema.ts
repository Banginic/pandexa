import { z } from "zod";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const isValidDate = (v: string) => !Number.isNaN(new Date(v).getTime());

const dateField = (label: string) =>
  z
    .string()
    .min(1, { message: `${label} is required` })
    .refine(isValidDate, { message: `${label} is not a valid date` });

export const ProjectSchema = z.object({
  title: z
    .string({ message: "Title is required" })
    .max(50, { message: "Title should not be more than 50 characters" }),

  description: z.string({ message: "Description is required" }).max(1000, {
    message: "Description should not be more than 1000 characters",
  }),

  date: dateField("Date is required"),

  photo: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be less than 3MB",
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Only JPEG, JPG, PNG, and WEBP formats are accepted",
    }),
});

export type ProjectSchemaType = z.infer<typeof ProjectSchema>;
