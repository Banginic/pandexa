import { APIResponse, PaginationType } from "@/models/types";

export interface BatchType{
    id: string;
    name: string;
    slug: string;
    description: string;
    createdAt: Date
}

export interface BatchTypes extends APIResponse{
    data: BatchType[] | [];
    pagination?: PaginationType
}