import { setCookie, getCookie, deleteCookie } from "cookies-next/client";

export const getAccessToken = () => {
  return getCookie("access-token") as string | null;
};

export const setAccessToken = (token: string) => {
  setCookie("access-token", token, {
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: '/',
  });
};

export const removeAccessToken = () => {
  deleteCookie("access-token");
};

export const getRefreshToken = () => {
  return localStorage.getItem("refresh-token");
};

export const setRefreshToken = (token: string) => {
  localStorage.setItem("refresh-token", token);
};

export const removeRefreshToken = () => {
  localStorage.removeItem("refresh-token");
};