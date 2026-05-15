import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { notFound } from "next/navigation";
import { ProfileContent } from "@/components/profile/ProfileContent";

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const session = await getServerSession(authOptions);

  if (!username) {
    notFound();
  }

  const user = await prisma.user.findUnique({
    where: { username },
    include: {
      _count: {
        select: {
          followers: true,
          following: true,
          tweets: true,
        },
      },
      followers: session?.user?.email ? {
        where: {
          follower: {
            email: session.user.email
          }
        }
      } : false
    },
  });

  if (!user) {
    notFound();
  }

  // Fetch User's Tweets
  const tweets = await prisma.tweet.findMany({
    where: { userId: user.id },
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
    orderBy: {
      createdAt: "desc",
    },
  });

  // Fetch Liked Tweets
  const likedTweetsData = await prisma.like.findMany({
    where: { userId: user.id },
    include: {
      tweet: {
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
        }
      }
    },
    orderBy: {
      createdAt: "desc",
    }
  });

  const formatTweet = (tweet: any) => ({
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
  });

  const formattedTweets = tweets.map(formatTweet);
  const formattedLikedTweets = likedTweetsData.map((l: any) => formatTweet(l.tweet));

  const isOwnProfile = session?.user?.email === user.email;
  const isFollowing = (user.followers as any)?.length > 0;

  return (
    <ProfileContent 
      user={user} 
      tweets={formattedTweets} 
      likedTweets={formattedLikedTweets}
      session={session} 
      isOwnProfile={isOwnProfile} 
      isFollowing={isFollowing} 
    />
  );
}
