import { APIResponse, PaginationType } from "@/models/types";

export interface TestimonialType {
  id: string;
  name: string;
  profession: string;
  phone: string;
  body: string;
  photo: string;
  rating: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface TestimonialTypes extends APIResponse {
  data: TestimonialType[] | [];
  pagination?: PaginationType
}
