import { APIResponse, PaginationType } from "@/models/types";

export interface PledgeType {
    id: string;
    amount: number;
    userName: string;
    date: Date;
    nickName: string;
    createdAt: Date
}

export interface PledgeTypes extends APIResponse{
    data: PledgeType[] | [];
    pagination?: PaginationType
}