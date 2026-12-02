import { z } from "zod";



export const TestimonialSchema = z.object({

  body: z
    .string()
    .min(1, { message: "body is required" })
    .max(250, { message: "body should not be more than 250 letters" }),


  rating: z
    .number()
    .min(1, { message: "Rating is required." })
    .max(5, { message: "Rating should be atleast 5" }),
 
});

export type TestimonialSchemaType = z.infer<typeof TestimonialSchema>;
