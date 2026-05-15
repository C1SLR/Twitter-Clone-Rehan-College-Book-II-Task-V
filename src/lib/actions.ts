"use server";

import { prisma } from "./prisma";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import bcrypt from "bcryptjs";

export async function register(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const name = formData.get("name") as string;
  const username = formData.get("username") as string;

  if (!email || !password || !name || !username) {
    throw new Error("Missing fields");
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: {
      email,
      name,
      username,
      hashedPassword,
    },
  });

  return user;
}

export async function createTweet(content: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) throw new Error("User not found");

  await prisma.tweet.create({
    data: {
      content,
      userId: user.id,
    },
  });

  revalidatePath("/");
}

export async function toggleLike(tweetId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) throw new Error("User not found");

  const existingLike = await prisma.like.findUnique({
    where: {
      userId_tweetId: {
        userId: user.id,
        tweetId,
      },
    },
  });

  if (existingLike) {
    await prisma.like.delete({
      where: {
        id: existingLike.id,
      },
    });
  } else {
    await prisma.like.create({
      data: {
        userId: user.id,
        tweetId,
      },
    });
  }

  revalidatePath("/");
}

export async function deleteTweet(tweetId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) throw new Error("User not found");

  const tweet = await prisma.tweet.findUnique({
    where: { id: tweetId },
  });

  if (tweet?.userId !== user.id) {
    throw new Error("Unauthorized");
  }

  await prisma.tweet.delete({
    where: { id: tweetId },
  });

  revalidatePath("/");
  revalidatePath(`/profile/${user.username}`);
}

export async function toggleFollow(followingId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error("Unauthorized");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) throw new Error("User not found");
  if (user.id === followingId) throw new Error("Cannot follow yourself");

  const existingFollow = await prisma.follow.findUnique({
    where: {
      followerId_followingId: {
        followerId: user.id,
        followingId,
      },
    },
  });

  if (existingFollow) {
    await prisma.follow.delete({
      where: { id: existingFollow.id },
    });
  } else {
    await prisma.follow.create({
      data: {
        followerId: user.id,
        followingId,
      },
    });
  }

  revalidatePath("/");
  
  const followedUser = await prisma.user.findUnique({
    where: { id: followingId },
    select: { username: true }
  });

  if (followedUser?.username) {
    revalidatePath(`/profile/${followedUser.username}`);
  }
}

export async function updateProfile(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error("Unauthorized");

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const location = formData.get("location") as string;
  const website = formData.get("website") as string;
  const image = formData.get("image") as string;

  await prisma.user.update({
    where: { email: session.user.email },
    data: {
      name,
      bio,
      location,
      website,
      image
    },
  });

  revalidatePath(`/profile/${(session.user as any).username}`);
  revalidatePath("/");
}
