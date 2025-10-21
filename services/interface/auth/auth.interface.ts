import { User } from "@/interfaces/interface";

export interface LoginPayload {
    email: string;
    password: string;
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

export interface LoginResponse {
    user: {
        id: string;
        email: string;
        isActive: boolean;
    };
    accessToken: string;
    refreshToken: string;
}

export interface RegisterResponse {
    user: {
        id: string;
        email: string;
        username: string;
        isActive: boolean;
        createdAt: string;
        updatedAt: string;
    };
    accessToken: string;
    refreshToken: string;
}

export interface LogoutResponse {
    message: string;
}

export interface UserProfile {
    id: string;
    fullName: string;
    role: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    userId: string;
}

export interface ProfileResponse {
    id: string;
    email: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    profile: UserProfile;
}

export interface RegisterFormData extends Omit<RegisterPayload, 'role'> {
    confirmPassword: string;
    keepUpdated: boolean;
}

export interface ForgotPasswordPayload {
    email: string;
}

export interface ForgotPasswordResponse {
    message: string;
}

export interface VerifyOTPPayload {
    otp: string;
    email: string;
}

export interface VerifyOTPResponse {
    message: string;
    success: boolean;
}

export interface ResendOTPPayload {
    email: string;
}

export interface ResendOTPResponse {
    message: string;
    success: boolean;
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
