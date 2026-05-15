import Link from "next/link";
import { XLogo } from "@/components/icons/XLogo";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-black p-4 text-center space-y-6">
      <XLogo className="w-12 h-12 text-black dark:text-white" />
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Hmm...this page doesn't exist.</h1>
        <p className="text-gray-500 max-w-sm">
          Try searching for something else, or return to the home page to continue your journey.
        </p>
      </div>
      <Link 
        href="/" 
        className="bg-twitter-blue hover:bg-twitter-blue-hover text-white font-bold py-3 px-8 rounded-full transition-all shadow-md"
      >
        Go back to Home
      </Link>
    </div>
  );
}
