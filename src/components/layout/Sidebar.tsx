"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  Bookmark, 
  Users, 
  Zap, 
  User, 
  CircleEllipsis,
  LogOut,
  Settings,
  HelpCircle,
  BarChart2,
  Brush,
  Plus,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut, useSession } from "next-auth/react";
import { XLogo } from "@/components/icons/XLogo";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuthModal } from "@/components/auth/AuthModal";
import { ComposeModal } from "@/components/tweets/ComposeModal";

const navItems = [
  { label: "Home", href: "/", icon: Home, protected: false },
  { label: "Explore", href: "/explore", icon: Search, protected: false },
  { label: "Notifications", href: "/notifications", icon: Bell, protected: true },
  { label: "Messages", href: "/messages", icon: Mail, protected: true },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark, protected: true },
  { label: "Communities", href: "/communities", icon: Users, protected: true },
  { label: "Premium", href: "/premium", icon: Zap, protected: true },
  { label: "Profile", href: "/profile", icon: User, protected: true },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{isOpen: boolean, view: "login" | "signup"}>({
    isOpen: false,
    view: "login"
  });

  useEffect(() => {
    const authType = searchParams.get("auth");
    if (authType === "login" || authType === "signup") {
      setAuthModal({ isOpen: true, view: authType });
    }
  }, [searchParams]);

  const userUsername = (session?.user as any)?.username;

  const moreItems = [
    { label: "Settings", icon: Settings },
    { label: "Help Center", icon: HelpCircle },
    { label: "Analytics", icon: BarChart2 },
    { label: "Display", icon: Brush },
  ];

  const handleNavClick = (e: React.MouseEvent, item: any) => {
    if (item.protected && !session) {
      e.preventDefault();
      setAuthModal({ isOpen: true, view: "login" });
      return;
    }

    if (item.label === "Profile" && session?.user) {
      e.preventDefault();
      if (userUsername) {
        router.push(`/profile/${userUsername}`);
      } else {
        // Fallback or refresh session
        router.push("/");
      }
    }
  };

  const closeAuthModal = () => {
    setAuthModal({ ...authModal, isOpen: false });
    const params = new URLSearchParams(searchParams.toString());
    params.delete("auth");
    router.replace(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-20 xl:w-64 flex flex-col px-4 py-2 border-r border-twitter-border dark:border-twitter-border-dark bg-white dark:bg-black z-50 transition-all">
      <Link href="/" className="p-3 mb-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-full w-fit cursor-pointer transition-colors block">
        <XLogo className="w-8 h-8 text-foreground" />
      </Link>

      <nav className="flex flex-col space-y-1">
        {navItems.map((item) => {
          const href = item.label === "Profile" && session?.user ? `/profile/${userUsername}` : item.href;
          const isActive = pathname === href;
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={href}
              onClick={(e) => handleNavClick(e, item)}
              className={cn(
                "flex items-center space-x-4 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors w-fit xl:w-full group",
                isActive && "font-bold"
              )}
            >
              <Icon className={cn("w-7 h-7", isActive && "stroke-[3px]")} />
              <span className="text-xl hidden xl:inline">{item.label}</span>
            </Link>
          );
        })}

        <div className="relative">
          <button
            onClick={() => setIsMoreOpen(!isMoreOpen)}
            className={cn(
              "flex items-center space-x-4 p-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors w-fit xl:w-full group",
              isMoreOpen && "font-bold"
            )}
          >
            <CircleEllipsis className={cn("w-7 h-7", isMoreOpen && "stroke-[3px]")} />
            <span className="text-xl hidden xl:inline">More</span>
          </button>

          <AnimatePresence>
            {isMoreOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsMoreOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute bottom-full left-0 mb-2 w-56 bg-white dark:bg-black border border-twitter-border dark:border-twitter-border-dark rounded-xl shadow-2xl py-2 z-50 overflow-hidden"
                >
                  {moreItems.map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        setIsMoreOpen(false);
                        if (!session) setAuthModal({ isOpen: true, view: "login" });
                      }}
                      className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-bold">{item.label}</span>
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {session && (
        <button 
          onClick={() => setIsComposeOpen(true)}
          className="mt-4 bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold py-4 px-4 xl:px-4 rounded-full transition-all shadow-md xl:w-full flex items-center justify-center group transform hover:scale-105 active:scale-95"
        >
          <span className="hidden xl:inline text-xl">Post</span>
          <Plus className="xl:hidden w-7 h-7" />
        </button>
      )}

      {!session ? (
        <div className="mt-4 flex flex-col space-y-3">
          <button 
            onClick={() => setAuthModal({isOpen: true, view: "login"})}
            className="bg-black dark:bg-white text-white dark:text-black font-bold py-3 px-4 rounded-full transition-colors text-center xl:w-full hover:opacity-90"
          >
            <span className="hidden xl:inline">Log in</span>
            <User className="xl:hidden w-6 h-6 mx-auto" />
          </button>
          <button 
            onClick={() => setAuthModal({isOpen: true, view: "signup"})}
            className="border border-gray-300 dark:border-gray-700 font-bold py-3 px-4 rounded-full transition-colors text-center xl:w-full hover:bg-gray-100 dark:hover:bg-gray-900"
          >
            <span className="hidden xl:inline">Sign up</span>
          </button>
        </div>
      ) : (
        <div className="mt-auto mb-4 relative">
          <AnimatePresence>
            {isUserMenuOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  className="absolute bottom-full left-0 mb-3 w-full min-w-[260px] bg-white dark:bg-black border border-twitter-border dark:border-twitter-border-dark rounded-2xl shadow-2xl z-50 py-3 overflow-hidden"
                >
                  <div className="px-4 py-3 border-b border-twitter-border dark:border-twitter-border-dark flex items-center space-x-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 overflow-hidden shrink-0">
                      {session.user?.image && <img src={session.user.image} alt="Avatar" className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center space-x-1">
                        <span className="font-bold truncate">{session.user?.name}</span>
                        <Check className="w-4 h-4 text-twitter-blue fill-current" />
                      </div>
                      <span className="text-gray-500 text-sm truncate">@{userUsername}</span>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setIsUserMenuOpen(false);
                      signOut();
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-bold">Log out @{userUsername}</span>
                  </button>
                </motion.div>
                
                {/* Arrow indicator */}
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 border-8 border-transparent border-t-white dark:border-t-black z-50 drop-shadow-md" 
                />
              </>
            )}
          </AnimatePresence>

          <button 
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className={cn(
              "p-3 flex items-center space-x-3 rounded-full hover:bg-gray-100 dark:hover:bg-gray-900 cursor-pointer transition-colors w-fit xl:w-full",
              isUserMenuOpen && "bg-gray-100 dark:bg-gray-900"
            )}
          >
            <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 overflow-hidden ring-1 ring-twitter-border dark:ring-twitter-border-dark">
              {session.user?.image ? (
                <img src={session.user.image} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-400 dark:bg-gray-600 text-white font-bold">
                  {session.user?.name?.[0]}
                </div>
              )}
            </div>
            <div className="hidden xl:flex flex-col flex-1 truncate text-left">
              <span className="font-bold truncate">{session.user?.name}</span>
              <span className="text-gray-500 text-sm truncate">@{userUsername}</span>
            </div>
            <CircleEllipsis className="hidden xl:block w-5 h-5 ml-auto text-gray-500" />
          </button>
        </div>
      )}

      <AuthModal 
        isOpen={authModal.isOpen} 
        onClose={closeAuthModal} 
        initialView={authModal.view} 
      />
      
      {session && (
        <ComposeModal 
          isOpen={isComposeOpen} 
          onClose={() => setIsComposeOpen(false)} 
          user={session.user} 
        />
      )}
    </aside>
  );
}
