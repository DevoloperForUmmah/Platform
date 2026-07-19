export interface IUser {
  name: string;
  email: string;
  emailVerified?: boolean;
  image?: string;
  role: "supporter" | "creator" | "admin";
  phone: string;
  location: string;
  status: "active" | "blocked";
  credits: number;
}
