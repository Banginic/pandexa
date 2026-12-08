import { APIResponse, PaginationType } from "@/models/types";

export interface PledgeType {
    id: string;
    title:string;
    amount: number;
    userName: string;
    phone: string;
    message: string;
    date: Date;
    nickName: string;
    createdAt: Date
}

export interface PledgeTypes extends APIResponse{
    data: PledgeType[] | [];
    pagination?: PaginationType
}