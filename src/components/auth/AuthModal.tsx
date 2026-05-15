"use client";

import { useState } from "react";
import { X, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { XLogo } from "@/components/icons/XLogo";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { register } from "@/lib/actions";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView: "login" | "signup";
}

export function AuthModal({ isOpen, onClose, initialView }: AuthModalProps) {
  const [view, setView] = useState<"login" | "signup">(initialView);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password");
      } else {
        onClose();
        router.refresh();
      }
    } catch (err: any) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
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
        onClose();
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence mode="wait">
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        
        <motion.div
          key={view}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-white dark:bg-black w-full max-w-[420px] rounded-2xl overflow-hidden shadow-2xl relative flex flex-col p-8 space-y-6"
        >
          <div className="flex items-center justify-between">
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <XLogo className="w-8 h-8 text-foreground" />
            <div className="w-9" />
          </div>

          <div className="flex flex-col space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight">
              {view === "login" ? "Sign in to X" : "Join X today"}
            </h2>
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 text-red-500 p-3 rounded-lg text-sm font-medium border border-red-100 dark:border-red-900/30">
                {error}
              </div>
            )}
          </div>

          <form className="space-y-4" onSubmit={view === "login" ? handleLogin : handleSignup}>
            {view === "signup" && (
              <div className="space-y-4">
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Name"
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all placeholder-gray-500"
                />
                <input
                  name="username"
                  type="text"
                  required
                  placeholder="Username"
                  className="w-full px-4 py-3.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all placeholder-gray-500"
                />
              </div>
            )}
            
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              className="w-full px-4 py-3.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all placeholder-gray-500"
            />
            
            <input
              name="password"
              type="password"
              required
              placeholder="Password"
              className="w-full px-4 py-3.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all placeholder-gray-500"
            />
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-black dark:bg-white text-white dark:text-black font-extrabold py-3.5 rounded-full hover:opacity-90 transition-all disabled:opacity-50 mt-2 shadow-sm"
            >
              {isLoading ? "Processing..." : view === "login" ? "Next" : "Create account"}
            </button>
          </form>

          <div className="flex flex-col space-y-6 pt-4 border-t border-twitter-border dark:border-twitter-border-dark">
            <p className="text-gray-500 text-sm text-center font-medium">
              {view === "login" ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setView(view === "login" ? "signup" : "login")}
                className="text-twitter-blue hover:underline font-bold"
              >
                {view === "login" ? "Sign up" : "Log in"}
              </button>
            </p>
            
            <button 
              onClick={onClose}
              className="flex items-center justify-center space-x-2 text-gray-500 hover:text-foreground transition-colors group text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>Back to site</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
