"use client";

import { useState } from "react";
import { register } from "@/lib/actions";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { XLogo } from "@/components/icons/XLogo";
import { ArrowLeft } from "lucide-react";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    
    try {
      await register(formData);
      const email = formData.get("email") as string;
      const password = formData.get("password") as string;
      
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError(res.error);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-black p-4">
      <div className="max-w-md w-full space-y-8 p-8 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm">
        <div className="flex justify-center">
          <XLogo className="w-10 h-10 text-black dark:text-white" />
        </div>
        
        <h2 className="text-center text-3xl font-extrabold">Create your account</h2>
        
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <input
              name="name"
              type="text"
              required
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
            />
            <input
              name="username"
              type="text"
              required
              placeholder="Username"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
            />
            <input
              name="password"
              type="password"
              required
              placeholder="Password"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold py-3 rounded-full transition-all disabled:opacity-50 shadow-md"
          >
            {isLoading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <div className="text-center space-y-4">
          <p className="text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="text-twitter-blue hover:underline">
              Log in
            </Link>
          </p>
          <button 
            onClick={() => router.push("/")}
            className="flex items-center justify-center space-x-2 text-gray-500 hover:text-foreground transition-colors group pt-4"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}
