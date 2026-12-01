

import { APIResponse, PaginationType } from "@/models/types";

export interface MemberType {
  id: string;
  name: string;
  nickname: string;
  email: string;
  phone: string;
  address: string;
  proffession: string;

  gender: string;
  batchName: string;
  batchId: string;
  postName: string;
  coverPhototUrl:string;
  profilePhotoUrl: string;
  postId: string;
  createdAt: Date;
  updatedAt: Date;
}


export interface MemberTypes extends APIResponse{
 data: MemberType[] | [];
 pagination?: PaginationType
}