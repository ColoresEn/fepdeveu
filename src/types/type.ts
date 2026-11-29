import type { Comment, User } from "@prisma/client";

export type SafeComment = Omit<Comment, "createdAt"> & {
  createdAt: string;
  email:string;
};



export type SafeUser = Omit<
  User,
  "createdAt" | "updatedAt" | "emailVerified"
> & {
  createdAt: string;
  updatedAt: string;
  emailVerified: string | null;


};
export type safeComment = Omit<
Comment,
"createdAt" > & {
  createdAt: string;
  email: string | null;
  };
