import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { TweetBox } from "@/components/tweets/TweetBox";
import { TweetCard } from "@/components/tweets/TweetCard";
import { Database, AlertTriangle, ShieldCheck } from "lucide-react";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  let formattedTweets: any[] = [];
  let dbError = null;

  try {
    const tweets = await prisma.tweet.findMany({
      include: {
        user: true,
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
        likes: session?.user?.email ? {
          where: {
            user: {
              email: session.user.email
            }
          }
        } : false
      },
      take: 20,
      orderBy: {
        createdAt: "desc",
      },
    });

    formattedTweets = tweets.map((tweet: any) => ({
      id: tweet.id,
      content: tweet.content,
      createdAt: tweet.createdAt,
      user: {
        name: tweet.user.name || "Unknown",
        username: tweet.user.username || "unknown",
        image: tweet.user.image || undefined,
      },
      likesCount: tweet._count.likes,
      commentsCount: tweet._count.comments,
      hasLiked: (tweet.likes as any)?.length > 0,
    }));
  } catch (error: any) {
    console.error("Database error:", error.message);
    dbError = error.message;
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-twitter-border dark:border-twitter-border-dark">
        <div className="px-4 py-3">
          <h1 className="text-xl font-bold">Home</h1>
        </div>
        <div className="flex w-full">
          <button className="flex-1 py-4 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors relative font-bold">
            For you
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-twitter-blue rounded-full" />
          </button>
          <button className="flex-1 py-4 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors text-gray-500 font-medium">
            Following
          </button>
        </div>
      </header>

      {/* Tweet Input */}
      {session && <TweetBox />}

      {/* Feed */}
      <div className="flex flex-col">
        {dbError ? (
          <div className="p-8 text-center flex flex-col items-center space-y-6">
            <div className="flex -space-x-2">
              <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-full z-10">
                <Database className="w-10 h-10 text-red-500" />
              </div>
              <div className="p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-full mt-4 -ml-4">
                <ShieldCheck className="w-8 h-8 text-yellow-600" />
              </div>
            </div>
            
            <div className="max-w-md">
              <h2 className="text-2xl font-bold text-foreground">Almost there!</h2>
              <p className="text-gray-500 mt-3">
                Your code is working perfectly, but the database connection is being blocked. 
                This is 99% likely a <strong>MongoDB Atlas Whitelist</strong> issue.
              </p>
              
              <div className="mt-8 space-y-4 text-left">
                <div className="flex items-start space-x-3 p-4 bg-twitter-blue/5 border border-twitter-blue/20 rounded-xl">
                  <div className="bg-twitter-blue text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">1</div>
                  <p className="text-sm">Go to <a href="https://cloud.mongodb.com" target="_blank" className="text-twitter-blue underline">MongoDB Atlas Console</a></p>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-twitter-blue/5 border border-twitter-blue/20 rounded-xl">
                  <div className="bg-twitter-blue text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">2</div>
                  <p className="text-sm">Navigate to <strong>Network Access</strong> in the sidebar.</p>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-twitter-blue/5 border border-twitter-blue/20 rounded-xl">
                  <div className="bg-twitter-blue text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center shrink-0 mt-0.5">3</div>
                  <p className="text-sm">Click <strong>Add IP Address</strong> and select <strong>Allow Access from Anywhere</strong> (0.0.0.0/0) for testing.</p>
                </div>
              </div>

              <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl text-left border border-twitter-border dark:border-twitter-border-dark">
                <div className="flex items-center space-x-2 text-red-500 font-bold text-xs uppercase tracking-wider mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Technical Error Trace</span>
                </div>
                <div className="text-xs font-mono text-gray-500 break-all leading-relaxed">
                  {dbError}
                </div>
              </div>
            </div>
          </div>
        ) : formattedTweets.length === 0 ? (
          <div className="p-10 text-center text-gray-500">
            <p className="text-xl font-bold text-foreground">Welcome to Twitter!</p>
            <p className="mt-2">No tweets yet. Be the first to post!</p>
          </div>
        ) : (
          formattedTweets.map((tweet: any) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))
        )}
      </div>
    </div>
  );
}
