import { APIResponse, PaginationType } from "@/models/types";


export interface AccountType {
    id: string;
    name: string;
    phone: string;
    email:string;
    gender: string;
    address: string;
    country: string;
    branchName: string;
    role: string;
    electionTitle: string;
    userId: string;
    branchId: string;
    electionId: string;
    votingLocation: string;
    createdAt: string;
}

export interface AccountTypes extends APIResponse{
    data: AccountType[] | [],
    pagination?: PaginationType
}

export interface AccountSearchParamsType {
    page?: number;
    limit?: number;
    branchId?: string;
    gender?: string;
    votingLocation?: string;
    query?: string;
    electionId?: string;
    role?: string;
}