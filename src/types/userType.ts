export interface User {
  id: number;
  email: string;
  username: string;
  password: string;
}



export type NewUser = Omit<User, 'id'>