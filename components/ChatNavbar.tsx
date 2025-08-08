"use client";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import api from "@/lib/api";

interface Contact {
  wa_id: string;
  name: string;
  phone?: string;
}

export default function ChatNavbar() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const params = useParams();
  const wa_id = params.id as string;

  const [contact, setContact] = useState<Contact | null>(null);

  // Fetch contact details
  useEffect(() => {
    if (!wa_id) return;
    api.get<Contact[]>(`/users?phone=${wa_id}`).then((res) => {
      console.log("Contact data:", res.data);

      if (Array.isArray(res.data) && res.data.length > 0) {
        if (res.data[0].wa_id === user?.wa_id) {
          setContact({
            wa_id: user.wa_id,
            name: user.name,
            phone: user.phone,
          });
        } else {
          setContact(res.data[0]);
        }
      } else {
        setContact(null);
      }
    });
  }, [wa_id, user?.wa_id, user?.name, user?.phone]); // ✅ Fixed dependencies

  const handleLogout = () => {
    logout();
    router.push("/auth/login");
  };

  // Show loading navbar if user not loaded yet
  if (!user) {
    return (
      <div className="sticky top-0 z-50 flex items-center justify-center px-4 py-3 bg-green-600 text-white shadow-md">
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-4 py-[14px] bg-green-600 text-white shadow-md">
      {/* Back button */}
      <button
        onClick={() => router.push("/chat")}
        className="hover:bg-green-700 px-2 py-1 rounded transition"
      >
        ←
      </button>

      {/* Contact Info */}
      <div className="flex items-center space-x-3">
        <div className="flex flex-col leading-tight">
          <span className="text-lg font-semibold">
            {contact?.name || wa_id}
          </span>
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition"
      >
        Logout
      </button>nb
    </div>
  );
}
