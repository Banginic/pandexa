import { z } from "zod";

const MAX_FILE_SIZE = 3 * 1024 * 1024; // 3MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

export const TestimonialSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Name is required" })
    .max(25, { message: "Name should not be more than 25 letters" }),
  body: z
    .string()
    .min(1, { message: "body is required" })
    .max(250, { message: "body should not be more than 250 letters" }),

  projectName: z
    .string()
    .min(1, { message: "Project  is required" })
    .max(50, { message: "Project name should not be more than 50 letters" }),

  rating: z
    .number()
    .min(1, { message: "Rating is required." })
    .max(5, { message: "Rating should be atleast 5" }),
  photo: z
    .instanceof(File)
    .refine((file) => file.size <= MAX_FILE_SIZE, {
      message: "File size must be less than 3MB",
    })
    .refine((file) => ACCEPTED_IMAGE_TYPES.includes(file.type), {
      message: "Only JPEG, JPG, PNG, and WEBP formats are accepted",
    }),
});

export type TestimonialSchemaType = z.infer<typeof TestimonialSchema>;
