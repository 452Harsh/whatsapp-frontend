"use client";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import Image from "next/image";
import Link from "next/link";

// Define the shape of user data
interface User {
  wa_id: string;
  name: string;
  phone: string;
  avatar?: string;
}

export default function Sidebar() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    api.get<User[]>("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="w-full md:w-[321px] h-screen md:border-r md:border-black bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold text-lg sticky top-0 z-10 shadow-md">
        Chats
      </div>

      {/* Scrollable list */}
      <div className="flex-1 overflow-y-auto">
        {users.map((user) => (
          <Link key={user.wa_id} href={`/chat/${user.wa_id}`}>
            <div className="flex items-center gap-3 p-4 border-b hover:bg-green-50 transition-all duration-200 cursor-pointer">
              <Image
                src={
                  user.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user.name || "User"
                  )}&background=0D8ABC&color=fff`
                }
                alt={user.name}
                width={48}
                height={48}
                unoptimized // avoids SVG issue
                className="w-12 h-12 rounded-full object-cover border"
              />

              {/* User info */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{user.name}</h3>
                <p className="text-sm text-gray-500 truncate">{user.phone}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
