"use client";

import React from 'react';
import { MdOutlineLogout } from "react-icons/md";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLogout } from "@/services/mutation/auth.mutation";

export default function Navbar() {
    const logoutMutation = useLogout();

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    return (
        <div className="bg-white h-16 flex items-center justify-between px-4">
            <div className="flex items-center">
            </div>
            <div className="flex items-center space-x-3">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span className="hidden md:block">Yameen Yousuf</span>
                <button 
                    onClick={handleLogout}
                    disabled={logoutMutation.isPending}
                    className="flex items-center space-x-2 p-2 rounded-lg transition-all duration-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed group cursor-pointer"
                    title="Logout"
                >
                    <MdOutlineLogout className={`text-2xl transition-colors duration-200 ${
                        logoutMutation.isPending 
                            ? 'text-gray-400' 
                            : 'text-blue-600 group-hover:text-red-600'
                    }`} />
                    {logoutMutation.isPending && (
                        <span className="text-sm text-gray-500">Logging out...</span>
                    )}
                </button>
            </div>
        </div>
    );
}
