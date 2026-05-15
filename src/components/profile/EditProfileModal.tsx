"use client";

import { useState } from "react";
import { X, Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { updateProfile } from "@/lib/actions";
import { useRouter } from "next/navigation";

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    name: string | null;
    bio: string | null;
    location: string | null;
    website: string | null;
    image: string | null;
  };
}

export function EditProfileModal({ isOpen, onClose, user }: EditProfileModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    
    try {
      await updateProfile(formData);
      onClose();
      router.refresh();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-white dark:bg-black w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
        >
          <form onSubmit={handleSubmit} className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-twitter-border dark:border-twitter-border-dark">
              <div className="flex items-center space-x-8">
                <button 
                  type="button"
                  onClick={onClose} 
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-bold">Edit profile</h2>
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="bg-black dark:bg-white text-white dark:text-black font-bold py-2 px-4 rounded-full hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isLoading ? "Saving..." : "Save"}
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto">
              {/* Banner Placeholder */}
              <div className="h-48 bg-gray-200 dark:bg-gray-800 relative">
                <button type="button" className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors">
                  <Camera className="w-8 h-8 text-white" />
                </button>
              </div>

              {/* Avatar Placeholder */}
              <div className="px-4 -mt-12 relative z-10 pb-4">
                <div className="relative w-32 h-32 group">
                  <div className="w-full h-full rounded-full border-4 border-white dark:border-black bg-gray-300 dark:bg-gray-700 overflow-hidden ring-1 ring-gray-200 dark:ring-gray-800">
                    {user.image && <img src={user.image} alt="Avatar" className="w-full h-full object-cover" />}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors cursor-pointer">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-4 space-y-6">
                <div className="relative group">
                  <label className="absolute left-3 top-2 text-xs text-twitter-blue font-medium transition-all group-focus-within:text-twitter-blue">Name</label>
                  <input
                    name="name"
                    defaultValue={user.name || ""}
                    className="w-full pt-7 pb-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
                  />
                </div>

                <div className="relative group">
                  <label className="absolute left-3 top-2 text-xs text-gray-500 font-medium group-focus-within:text-twitter-blue transition-all">Bio</label>
                  <textarea
                    name="bio"
                    defaultValue={user.bio || ""}
                    className="w-full pt-7 pb-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all min-h-[100px] resize-none"
                  />
                </div>

                <div className="relative group">
                  <label className="absolute left-3 top-2 text-xs text-gray-500 font-medium group-focus-within:text-twitter-blue transition-all">Location</label>
                  <input
                    name="location"
                    defaultValue={user.location || ""}
                    className="w-full pt-7 pb-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
                  />
                </div>

                <div className="relative group">
                  <label className="absolute left-3 top-2 text-xs text-gray-500 font-medium group-focus-within:text-twitter-blue transition-all">Website</label>
                  <input
                    name="website"
                    defaultValue={user.website || ""}
                    className="w-full pt-7 pb-2 px-3 rounded border border-gray-300 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-twitter-blue outline-none transition-all"
                  />
                </div>
                
                <input type="hidden" name="image" defaultValue={user.image || ""} />
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
