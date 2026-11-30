
export type MemberType = {
  id: string;
  firstName: string;
  lastName: string;
  nickname: string;
  gender: "Male" | "Female";
  year: string; // "2015/2016"
  posts: string[];
  bio: string;
  occupation?: string;
  achievements?: string[];
  message?: string;
  featured?: boolean;
};