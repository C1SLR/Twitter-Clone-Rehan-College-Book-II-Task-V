"use client";

import { useState, useTransition } from "react";
import { ArrowLeft, CalendarDays, MapPin, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TweetCard } from "@/components/tweets/TweetCard";
import { EditProfileModal } from "@/components/profile/EditProfileModal";
import { toggleFollow } from "@/lib/actions";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { XLogo } from "@/components/icons/XLogo";
import { motion } from "framer-motion";

interface ProfileContentProps {
  user: any;
  tweets: any[];
  likedTweets: any[];
  session: any;
  isOwnProfile: boolean;
  isFollowing: boolean;
}

export function ProfileContent({ user, tweets, likedTweets, session, isOwnProfile, isFollowing }: ProfileContentProps) {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Posts");
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleFollow = () => {
    if (!session) {
      router.push("?auth=login");
      return;
    }
    
    startTransition(async () => {
      try {
        await toggleFollow(user.id);
      } catch (error) {
        console.error(error);
      }
    });
  };

  const joinedDate = user.createdAt ? format(new Date(user.createdAt), "MMMM yyyy") : "May 2026";

  const renderTabContent = () => {
    switch (activeTab) {
      case "Posts":
        return tweets.length === 0 ? (
          <div className="p-10 text-center text-gray-500 max-w-sm mx-auto">
            <p className="text-3xl font-extrabold text-foreground">No posts yet</p>
            <p className="mt-2">When @{user.username} posts, they'll show up here.</p>
          </div>
        ) : (
          tweets.map((tweet) => <TweetCard key={tweet.id} tweet={tweet} />)
        );
      case "Replies":
        return (
          <div className="p-10 text-center text-gray-500 max-w-sm mx-auto">
            <p className="text-3xl font-extrabold text-foreground">No replies yet</p>
            <p className="mt-2 text-gray-500">When @{user.username} replies to a post, they'll show up here.</p>
          </div>
        );
      case "Media":
        return (
          <div className="p-10 text-center text-gray-500 flex flex-col items-center max-w-sm mx-auto">
            <div className="w-full aspect-video bg-gray-100 dark:bg-gray-900 rounded-2xl flex items-center justify-center mb-6 border border-twitter-border dark:border-twitter-border-dark">
               <XLogo className="w-12 h-12 text-gray-300 dark:text-gray-700" />
            </div>
            <p className="text-3xl font-extrabold text-foreground">Lights, camera... attachments!</p>
            <p className="mt-2 text-gray-500">When @{user.username} posts photos or videos, they'll show up here.</p>
          </div>
        );
      case "Likes":
        return likedTweets.length === 0 ? (
          <div className="p-10 text-center text-gray-500 max-w-sm mx-auto">
            <p className="text-3xl font-extrabold text-foreground">You haven't liked any posts yet</p>
            <p className="mt-2 text-gray-500">Tap the heart on any post to show it some love. When you do, it'll show up here.</p>
          </div>
        ) : (
          likedTweets.map((tweet) => <TweetCard key={`liked-${tweet.id}`} tweet={tweet} />)
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-twitter-border dark:border-twitter-border-dark flex items-center px-4 py-1.5 space-x-6">
        <button 
          onClick={() => router.back()} 
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col flex-1">
          <div className="flex items-center space-x-1">
            <h1 className="text-xl font-bold truncate">{user.name}</h1>
            <XLogo className="w-4 h-4 text-foreground" />
          </div>
          <span className="text-gray-500 text-sm">{user._count.tweets} posts</span>
        </div>
      </header>

      {/* Banner & Avatar */}
      <div className="relative">
        <div className="h-48 bg-gray-200 dark:bg-gray-800" />
        <div className="absolute -bottom-16 left-4">
          <div className="w-32 h-32 rounded-full border-4 border-white dark:border-black bg-gray-300 dark:bg-gray-700 overflow-hidden ring-1 ring-gray-200 dark:ring-gray-800">
            {user.image ? (
              <img src={user.image} alt={user.name!} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-400 dark:bg-gray-600">
                <span className="text-4xl text-white font-bold">{user.name?.[0]}</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex justify-end p-4">
          {isOwnProfile ? (
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-900 font-bold py-2 px-4 rounded-full transition-colors"
            >
              Edit profile
            </button>
          ) : (
            <button 
              onClick={handleFollow}
              disabled={isPending}
              className={cn(
                "font-bold py-2 px-6 rounded-full transition-all min-w-[100px]",
                isFollowing 
                  ? "border border-gray-300 dark:border-gray-600 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500 group" 
                  : "bg-black dark:bg-white text-white dark:text-black hover:opacity-90"
              )}
            >
              {isFollowing ? (
                <>
                  <span className="group-hover:hidden">Following</span>
                  <span className="hidden group-hover:inline">Unfollow</span>
                </>
              ) : "Follow"}
            </button>
          )}
        </div>
      </div>

      {/* Profile Info */}
      <div className="mt-16 px-4 py-2 space-y-3 text-left">
        <div className="flex flex-col">
          <div className="flex items-center space-x-1">
            <h2 className="text-xl font-bold leading-tight">{user.name}</h2>
            <XLogo className="w-4 h-4 text-foreground" />
          </div>
          <span className="text-gray-500">@{user.username}</span>
        </div>

        <p className="text-[15px] leading-normal">{user.bio || "No bio yet."}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-500 text-[15px]">
          {user.location && (
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
          )}
          {user.website && (
            <div className="flex items-center space-x-1">
              <LinkIcon className="w-4 h-4" />
              <a href={user.website} target="_blank" className="text-twitter-blue hover:underline">
                {user.website.replace(/^https?:\/\//, "")}
              </a>
            </div>
          )}
          <div className="flex items-center space-x-1">
            <CalendarDays className="w-4 h-4" />
            <span>Joined {joinedDate}</span>
          </div>
        </div>

        <div className="flex space-x-4 text-[15px]">
          <Link href={`/profile/${user.username}/following`} className="hover:underline flex items-center space-x-1">
            <span className="font-bold text-foreground">{user._count.following}</span>{" "}
            <span className="text-gray-500">Following</span>
          </Link>
          <Link href={`/profile/${user.username}/followers`} className="hover:underline flex items-center space-x-1">
            <span className="font-bold text-foreground">{user._count.followers}</span>{" "}
            <span className="text-gray-500">Followers</span>
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex w-full border-b border-twitter-border dark:border-twitter-border-dark mt-2 overflow-x-auto no-scrollbar scroll-smooth">
        {["Posts", "Replies", "Highlights", "Media", "Likes"].map((tab) => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className="flex-1 min-w-fit px-6 py-4 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors relative text-gray-500 font-medium"
          >
            <span className={activeTab === tab ? "text-foreground font-bold" : ""}>{tab}</span>
            {activeTab === tab && (
              <motion.div 
                layoutId="profileTab"
                className="absolute bottom-0 left-0 right-0 h-1 bg-twitter-blue rounded-full mx-6" 
              />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex flex-col min-h-[400px]">
        {renderTabContent()}
      </div>

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        user={user} 
      />
    </div>
  );
}
