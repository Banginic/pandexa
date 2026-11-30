import { APIResponse } from "@/models/types";

export interface GalleryType {
  id: string;
  photo: string;
 
}

export interface GalleryTypes extends APIResponse {
  data: GalleryType[] | [];
}
