import { create } from "zustand";

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
}

const mockUser: User = {
  id: "1",
  name: "John",
  lastName: "Doe",
  type: "candidate",
  email: "john.doe@example.com",
  createdAt: "2023-01-01T00:00:00.000Z",
  experience: "5 years",
  status: "Active",
  updatedAt: "2023-01-01T00:00:00.000Z",
  avatar: "https://picsum.photos/200",
  role: "admin",
};

export const useUserStore = create<UserStore>((set) => ({
  user: mockUser,
  setUser: (user: User | null) => set({ user }),
}));
