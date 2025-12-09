import { Types } from 'mongoose';
export interface returnedUser {
  _id: Types.ObjectId;
  firstname: string;
  lastname: string;
  email: string;
  password?: string;
  role: string;
  __v?: number;
}
