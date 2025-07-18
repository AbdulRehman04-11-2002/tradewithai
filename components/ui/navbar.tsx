import React from 'react';
import { MdOutlineLogout  } from "react-icons/md";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Navbar() {
    return (
        <div className="bg-white h-16 flex items-center justify-between px-4 ">
            <div className="flex items-center">
            </div>
            <div className="flex items-center space-x-3">
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <span className="hidden md:block">Yameen Yousuf</span>
                <button className="flex items-center space-x-2">
                    <MdOutlineLogout  className='text-2xl text-blue-600' />
                </button>
            </div>
        </div>
    );
}
