import { APIResponse, PaginationType } from "@/models/types";

export interface GalleryType {
  id: string;
  photo: string;
  name: string;
 
}

export interface GalleryTypes extends APIResponse {
  data: GalleryType[] | [];
  pagination?: PaginationType
}
