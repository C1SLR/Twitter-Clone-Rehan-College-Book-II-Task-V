"use client";

import { useState } from "react";
import { X, Image, ListTree, Smile, Calendar, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { createTweet } from "@/lib/actions";
import { cn } from "@/lib/utils";

interface ComposeModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
}

export function ComposeModal({ isOpen, onClose, user }: ComposeModalProps) {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePost = async () => {
    if (!content.trim() || isLoading) return;
    setIsLoading(true);
    try {
      await createTweet(content);
      setContent("");
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-start justify-center p-4 pt-12 md:pt-32">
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
          className="bg-white dark:bg-black w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl relative flex flex-col p-4"
        >
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button className="text-twitter-blue font-bold text-sm hover:underline">
              Drafts
            </button>
          </div>

          <div className="flex space-x-4">
            <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0 overflow-hidden">
              {user?.image && <img src={user.image} alt="Avatar" className="w-full h-full object-cover" />}
            </div>
            
            <div className="flex-1 flex flex-col space-y-4">
              <textarea
                autoFocus
                placeholder="What is happening?!"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-transparent text-xl outline-none resize-none min-h-[120px] placeholder-gray-500"
              />
              
              <div className="flex items-center justify-between border-t border-twitter-border dark:border-twitter-border-dark pt-3">
                <div className="flex items-center -ml-2">
                  <button className="p-2 text-twitter-blue hover:bg-twitter-blue/10 rounded-full transition-colors">
                    <Image className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-twitter-blue hover:bg-twitter-blue/10 rounded-full transition-colors">
                    <ListTree className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-twitter-blue hover:bg-twitter-blue/10 rounded-full transition-colors">
                    <Smile className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-twitter-blue hover:bg-twitter-blue/10 rounded-full transition-colors">
                    <Calendar className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-twitter-blue hover:bg-twitter-blue/10 rounded-full transition-colors opacity-50">
                    <MapPin className="w-5 h-5" />
                  </button>
                </div>
                
                <button
                  onClick={handlePost}
                  disabled={!content.trim() || isLoading}
                  className="bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold py-2 px-6 rounded-full transition-all disabled:opacity-50 shadow-sm"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
