import { User, UserRole } from "@/interfaces/interface";

export interface LoginPayload {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export interface RegisterPayload {
    email: string;
    password: string;
    fullName: string;
    corporateName: string;
    designation: string;
    username: string;
    role: string;
}

export interface AuthUser {
    user: User;
    accessToken: string;
    refreshToken: string;
}

export interface RegisterFormValues {
    fullName: string;
    email: string;
    corporateName: string;
    designation: string;
    username: string;
    password: string;
    confirmPassword: string;
    keepUpdated: boolean;
}
