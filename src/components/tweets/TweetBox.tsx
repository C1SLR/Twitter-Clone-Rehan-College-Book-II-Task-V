"use client";

import { useState } from "react";
import { Image, ListTree, Smile, Calendar, MapPin, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { createTweet } from "@/lib/actions";

export function TweetBox() {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handlePost = async () => {
    if (!content.trim() || isLoading) return;
    
    setIsLoading(true);
    try {
      await createTweet(content);
      setContent("");
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col p-4 border-b border-twitter-border dark:border-twitter-border-dark bg-white dark:bg-black">
      <div className="flex space-x-4 w-full">
        <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0" />
        
        <div className="flex flex-col flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What is happening?!"
            className="w-full text-xl bg-transparent outline-none resize-none min-h-[120px] placeholder:text-gray-500"
          />
          
          <div className="flex items-center justify-between border-t border-twitter-border dark:border-twitter-border-dark pt-3 mt-2">
            <div className="flex space-x-1 text-twitter-blue">
              <button className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors">
                <Image className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors">
                <ListTree className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors">
                <Smile className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors">
                <Calendar className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors">
                <MapPin className="w-5 h-5" />
              </button>
            </div>
            
            <button
              onClick={handlePost}
              disabled={!content.trim() || isLoading}
              className={cn(
                "bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold py-2 px-5 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed",
                content.trim() && "shadow-sm active:scale-95"
              )}
            >
              {isLoading ? "Posting..." : "Post"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
