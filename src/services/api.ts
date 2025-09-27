import type { LoginResponse, Profile } from "@/models/types";
import axios from "axios";

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === "true";

const api = axios.create({
  baseURL: "https://api.homologation.cliqdrive.com.br",
  headers: {
    Accept: "application/json;version=v1_web",
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const login = async (
  email: string,
  password: string
): Promise<{ data: LoginResponse }> => {
  if (USE_MOCKS) {
    if (email === "cliente@youdrive.com" && password === "password") {
      return Promise.resolve({
        data: {
          user: {
            id: "4",
            name: "Cliente",
            email: "cliente@youdrive.com",
            is_active: true,
            avatar: null,
            type: "StoreUser",
            created: "2023-09-20T11:42:54.515946-03:00",
            modified: "2024-04-26T11:45:26.768591-03:00",
            role: "OWNER",
          },
          tokens: {
            refresh:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoicmVmcmVzaCIsImV4cCI6MTc0Njg4MTc0NywiaWF0IjoxNzE1MzQ1NzQ3LCJqdGkiOiIyMTRkOTEyNmJhYWY0YzY1ODMwYzcxODU4ZWNkYjdiNSIsInVzZXJfaWQiOjR9.22g5QzHO5SoN92dNYQV67oWVN8uV42Q8-c4qT_3lrHs",
            access:
              "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzE1NDMyMTQ3LCJpYXQiOjE3MTUzNDU3NDcsImp0aSI6IjAyZTBmZTY2YmQ2MDRkMmY5MjJhNGRiMzIxNmFiYzU2IiwidXNlcl9pZCI6NH0.L4H2FEKlhM5RXeqX0o0xiszBYe5uH7SyEABAnhOSf1A",
          },
        },
      });
    } else {
      Promise.reject(new Error("Invalid credentials"));
    }
  }

  try {
    const response = await api.post<LoginResponse>("/auth/login", {
      email,
      password,
    });
    return { data: response.data };
  } catch (error) {
    return Promise.reject(error);
  }
};

export const getProfile = async (): Promise<{ data: Profile }> => {
  if (USE_MOCKS) {
    return Promise.resolve({
      data: {
        id: "445e138e-99c6-4055-91d1-ebc2fb6165ee",
        avatar: {
          id: 8,
          image_high_url:
            "https://cognuro-app-assets.s3.amazonaws.com/media/images/IMG_4452_0spsnuL.jpg",
          image_medium_url:
            "https://cognuro-app-assets.s3.amazonaws.com/media/images/IMG_4452_medium_VjJtnel.jpg",
          image_low_url:
            "https://cognuro-app-assets.s3.amazonaws.com/media/images/IMG_4452_low_5Vh2hYj.jpg",
        },
        name: "Miguel",
        last_name: "Rocha",
        email: "miguel@b2bit.company",
        role: {
          value: 0,
          label: "Staff",
        },
        last_login: "2022-03-08T14:28:39.781811Z",
        staff_role: {
          value: 0,
          label: "Admin",
        },
      },
    });
  }
  return api.get <Profile> ("/user/profile").then(response => ({ data: response.data }));
};
