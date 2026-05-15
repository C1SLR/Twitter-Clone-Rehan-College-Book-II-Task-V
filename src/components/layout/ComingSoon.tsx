import { Rocket } from "lucide-react";
import Link from "next/link";

export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-10 text-center space-y-6">
      <div className="p-6 bg-twitter-blue/10 rounded-full">
        <Rocket className="w-16 h-16 text-twitter-blue animate-bounce" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{title} is coming soon!</h1>
        <p className="text-gray-500 max-w-md mx-auto text-lg">
          We're working hard to bring this feature to life. Stay tuned for updates on our latest developments.
        </p>
      </div>
      <Link 
        href="/" 
        className="bg-black dark:bg-white text-white dark:text-black font-bold py-3 px-8 rounded-full hover:opacity-90 transition-opacity"
      >
        Back to Home
      </Link>
    </div>
  );
}
