import { serverPost } from "@/components/index";
import { GalleryTypes, } from "../types";


export async function createGallery(body: FormData) {

  return serverPost<GalleryTypes>({
    endpoint: "/galleries",
    method: "POST",
    body,
    title: "Galleries",
  });
}
