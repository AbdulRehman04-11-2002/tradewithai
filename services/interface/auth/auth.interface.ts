import { User } from "@/interfaces/interface";

export interface LoginPayload {
    email: string;
    password: string;
}

export interface RegisterPayload {
    email: string;
    password: string;
    name: string;
}

export interface AuthUser extends User {
    accessToken: string;
    refreshToken?: string;
}

export interface RegisterFormValues {
    fullName: string;
    email: string;
    corporateName: string;
    designation?: string;
    username: string;
    password: string;
    confirmPassword: string;
    keepUpdated?: boolean;
}
