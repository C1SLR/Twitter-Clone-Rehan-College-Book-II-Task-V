"use client";

import { 
  MessageCircle, 
  Repeat2, 
  Heart, 
  BarChart3, 
  Share, 
  MoreHorizontal,
  Trash2
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { toggleLike, deleteTweet } from "@/lib/actions";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";

interface TweetCardProps {
  tweet: {
    id: string;
    content: string;
    createdAt: Date;
    user: {
      id?: string;
      name: string;
      username: string;
      image?: string;
    };
    likesCount: number;
    commentsCount: number;
    hasLiked?: boolean;
  };
}

export function TweetCard({ tweet }: TweetCardProps) {
  const [isPending, startTransition] = useTransition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const { data: session } = useSession();

  const isAuthor = session?.user?.email && (session.user as any).username === tweet.user.username;

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!session) {
      router.push("?auth=login");
      return;
    }

    startTransition(async () => {
      try {
        await toggleLike(tweet.id);
      } catch (error) {
        console.error(error);
      }
    });
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    startTransition(async () => {
      try {
        await deleteTweet(tweet.id);
        setIsMenuOpen(false);
      } catch (error) {
        console.error(error);
      }
    });
  };

  return (
    <div 
      onClick={() => router.push(`/profile/${tweet.user.username}/status/${tweet.id}`)}
      className="flex p-4 border-b border-twitter-border dark:border-twitter-border-dark hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors cursor-pointer group relative"
    >
      <div 
        onClick={(e) => {
          e.stopPropagation();
          router.push(`/profile/${tweet.user.username}`);
        }}
        className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 shrink-0 mr-4 overflow-hidden ring-1 ring-gray-200 dark:ring-gray-800"
      >
        {tweet.user.image ? (
          <img src={tweet.user.image} alt={tweet.user.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-400 dark:bg-gray-600 text-white font-bold">
            {tweet.user.name[0]}
          </div>
        )}
      </div>
      
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between relative">
          <div className="flex items-center space-x-1 truncate text-[15px]">
            <span 
              onClick={(e) => {
                e.stopPropagation();
                router.push(`/profile/${tweet.user.username}`);
              }}
              className="font-bold hover:underline truncate"
            >
              {tweet.user.name}
            </span>
            <span className="text-gray-500 truncate">@{tweet.user.username}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500 hover:underline text-sm">
              {formatDistanceToNow(new Date(tweet.createdAt), { addSuffix: false }).replace('about ', '').replace('less than a minute', 'now')}
            </span>
          </div>
          
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(!isMenuOpen);
              }}
              className="p-2 hover:bg-twitter-blue/10 rounded-full transition-colors group/more"
            >
              <MoreHorizontal className="w-5 h-5 text-gray-500 group-hover/more:text-twitter-blue" />
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }} />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 top-0 mt-8 w-48 bg-white dark:bg-black border border-twitter-border dark:border-twitter-border-dark rounded-xl shadow-2xl z-20 overflow-hidden"
                  >
                    {isAuthor ? (
                      <button
                        onClick={handleDelete}
                        className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="font-bold">Delete</span>
                      </button>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }}
                        className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                      >
                        <span className="font-bold italic text-gray-500">No actions available</span>
                      </button>
                    )}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
        
        <p className="text-[15px] mt-0.5 wrap-break-word whitespace-pre-wrap leading-normal">{tweet.content}</p>
        
        <div className="flex items-center justify-between mt-3 -ml-2 text-gray-500 max-w-md">
          <button className="flex items-center space-x-2 p-2 hover:bg-twitter-blue/10 hover:text-twitter-blue rounded-full transition-colors group/icon">
            <div className="p-1 rounded-full group-hover/icon:bg-twitter-blue/10">
              <MessageCircle className="w-[18px] h-[18px]" />
            </div>
            <span className="text-sm">{tweet.commentsCount}</span>
          </button>
          
          <button className="flex items-center space-x-2 p-2 hover:bg-green-500/10 hover:text-green-500 rounded-full transition-colors group/icon">
            <div className="p-1 rounded-full group-hover/icon:bg-green-500/10">
              <Repeat2 className="w-[18px] h-[18px]" />
            </div>
            <span className="text-sm">0</span>
          </button>
          
          <button 
            onClick={handleLike}
            disabled={isPending}
            className={cn(
              "flex items-center space-x-2 p-2 hover:bg-red-500/10 hover:text-red-500 rounded-full transition-colors group/icon",
              tweet.hasLiked && "text-red-500"
            )}
          >
            <div className={cn("p-1 rounded-full group-hover/icon:bg-red-500/10", isPending && "animate-pulse")}>
              <Heart className={cn("w-[18px] h-[18px]", tweet.hasLiked && "fill-current")} />
            </div>
            <span className="text-sm">{tweet.likesCount}</span>
          </button>
          
          <button className="flex items-center space-x-2 p-2 hover:bg-twitter-blue/10 hover:text-twitter-blue rounded-full transition-colors group/icon">
            <div className="p-1 rounded-full group-hover/icon:bg-twitter-blue/10">
              <BarChart3 className="w-[18px] h-[18px]" />
            </div>
            <span className="text-sm">0</span>
          </button>
          
          <button className="p-2 hover:bg-twitter-blue/10 hover:text-twitter-blue rounded-full transition-colors">
            <Share className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
