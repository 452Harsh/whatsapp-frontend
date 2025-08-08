"use client";
import Link from "next/link";  // import Link from next/link
import { useRouter } from "next/navigation";
import { useState } from "react";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface FormData {
  name?: string;
  phone: string;
  password: string;
}

export default function LoginPage() {
  const [form, setForm] = useState<FormData>({ phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      login(res.data.token);
      router.push("/chat");
    } catch (err: unknown) {
      if (err instanceof Error && "response" in err) {
        const apiError = err as { response?: { data?: { message?: string } } };
        setError(apiError.response?.data?.message || "Login failed. Try again.");
      } else {
        setError("Login failed. Try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-green-50">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-8">
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold text-green-600 text-center mb-2">
          WhatsApp Clone
        </h1>

        {/* New Notice Heading */}
        <div className="bg-yellow-100 text-yellow-800 text-sm p-2 rounded mb-6 text-center">
          If you are using this app for the first time, please{" "}
          <Link
            href="https://whatsapp-backend-ggjd.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold text-yellow-900"
          >
            activate the backend
          </Link>
          . The backend is hosted on Render's free tier and will go inactive if there is no activity for ~15 minutes. The first request after inactivity may take 40–50 seconds to respond (cold start).
        </div>

        <p className="text-sm text-gray-500 text-center mb-6">
          Sign in to continue
        </p>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 text-sm p-2 rounded mb-4 text-center">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="Enter phone"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-200"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring focus:ring-green-200"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-md transition duration-200"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Extra Links */}
        <p className="text-xs text-gray-500 text-center mt-4">
          Don’t have an account?{" "}
          <Link href="/auth/register" className="text-green-600 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
