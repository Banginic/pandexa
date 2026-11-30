import { APIResponse, PaginationType } from "@/models/types";


export type UserRoleType = 'admin' | 'election_committee'|  'user'
export const UserRoleEnum = ['admin' , 'election_committee',  'user'] as const

export interface AdminSearchParamsType {
  page?: number;
  limit?: number;
  role?: string;
}

export interface UserType {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRoleType;
  createdAt: Date;
  updatedAt: Date;
}
export interface UserTypes extends APIResponse {
  data: UserType[] | [];
  pagination?: PaginationType;
}
