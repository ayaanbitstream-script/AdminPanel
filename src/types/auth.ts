export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Kitchen Manager" | "Floor Manager";
  avatar?: string;
}
