import { APIResponse, PaginationType } from "@/models/types";


export interface PostType {
 id: string;
 name: string;
 slug: string;
 description:string;
 createdAt: Date
}

export interface PostTypes extends APIResponse{
    data: PostType[] | [];
    pagination? : PaginationType
}