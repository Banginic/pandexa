import { APIResponse, PaginationType } from "@/models/types";

export interface ProjectType {
  id: string;
  title: string;
  description: string;
  date: Date;
  photoUrl: string;
  isActive: boolean;
  createdAt: Date;
  updateAt: Date;
}

export interface ProjectTypes extends APIResponse {
  data: ProjectType[] | [];
  pagination?: PaginationType;
}
