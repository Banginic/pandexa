import { MemberType } from "@/features/members/types";

export const fullName = (a: MemberType) => `${a.firstName} ${a.lastName}`;