"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user is null or undefined, send to login
    if (!user) {
      router.push("/auth/login");
    } else {
      router.push("/chat");
    }
  }, [user, router]);

  return null; // No UI here, just redirecting
}
