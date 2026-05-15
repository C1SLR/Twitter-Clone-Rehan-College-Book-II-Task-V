import { Search, MoreHorizontal } from "lucide-react";
import { XLogo } from "@/components/icons/XLogo";

export function Widgets() {
  return (
    <aside className="hidden lg:flex flex-col w-[350px] p-4 space-y-4 h-screen sticky top-0 overflow-y-auto no-scrollbar">
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-twitter-blue transition-colors">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder="Search"
          className="w-full bg-gray-100 dark:bg-gray-900 rounded-full py-3 pl-12 pr-4 outline-none border border-transparent focus:border-twitter-blue focus:bg-white dark:focus:bg-black transition-all"
        />
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 space-y-4 border border-twitter-border dark:border-twitter-border-dark">
        <h2 className="text-xl font-extrabold px-1">What's happening</h2>
        
        {[
          { category: "Trending in Pakistan", topic: "#XClone", posts: "25.4K" },
          { category: "Technology · Trending", topic: "Next.js 16", posts: "12.5K" },
          { category: "Sports · Trending", topic: "Cricket World Cup", posts: "85K" },
          { category: "Entertainment · Trending", topic: "Prisma ORM", posts: "5.2K" },
        ].map((item, i) => (
          <div key={i} className="flex justify-between items-start hover:bg-gray-100 dark:hover:bg-gray-800 p-2 -mx-2 rounded-xl cursor-pointer transition-colors group">
            <div>
              <p className="text-xs text-gray-500">{item.category}</p>
              <p className="font-bold text-base">{item.topic}</p>
              <p className="text-xs text-gray-500">{item.posts} posts</p>
            </div>
            <MoreHorizontal className="w-4 h-4 text-gray-500" />
          </div>
        ))}
        
        <button className="text-twitter-blue hover:underline text-sm px-1">
          Show more
        </button>
      </div>

      <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 space-y-4 border border-twitter-border dark:border-twitter-border-dark">
        <h2 className="text-xl font-extrabold px-1">Who to follow</h2>
        
        {[
          { name: "Elon Musk", username: "elonmusk", initials: "EM" },
          { name: "Next.js", username: "nextjs", initials: "N" },
          { name: "Prisma", username: "prisma", initials: "P" },
        ].map((user, i) => (
          <div key={i} className="flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-800 p-2 -mx-2 rounded-xl cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center font-bold text-white text-xs">
              {user.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{user.name}</p>
              <p className="text-gray-500 text-xs truncate">@{user.username}</p>
            </div>
            <button className="bg-black dark:bg-white text-white dark:text-black font-bold py-1.5 px-4 rounded-full text-sm hover:opacity-90 transition-opacity">
              Follow
            </button>
          </div>
        ))}

        <button className="text-twitter-blue hover:underline text-sm px-1">
          Show more
        </button>
      </div>

      <footer className="text-[13px] text-gray-500 px-4 space-x-3 flex flex-wrap leading-relaxed">
        <span className="hover:underline cursor-pointer">Terms of Service</span>
        <span className="hover:underline cursor-pointer">Privacy Policy</span>
        <span className="hover:underline cursor-pointer">Cookie Policy</span>
        <span className="hover:underline cursor-pointer">Accessibility</span>
        <span className="hover:underline cursor-pointer">Ads info</span>
        <div className="flex items-center space-x-1 hover:underline cursor-pointer">
          <span>More</span>
          <MoreHorizontal className="w-3 h-3" />
        </div>
        <div className="flex items-center space-x-1 mt-2 w-full">
          <XLogo className="w-3 h-3" />
          <span>© 2026 X Corp.</span>
        </div>
      </footer>
    </aside>
  );
}
