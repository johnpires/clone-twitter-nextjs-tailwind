import Link from "next/link";
import { Heart, MessageCircle, Repeat2, Share, BarChart3 } from "lucide-react";
import { UserAvatar } from "@/components/user/UserAvatar";
import { formatTweetDate } from "@/lib/utils";
import { useLike, useRetweet } from "@/hooks/useTweets";
import type { Tweet } from "@/types";

interface TweetCardProps {
  tweet: Tweet;
  showThread?: boolean;
  variant?: "default" | "expanded";
}

export function TweetCard({
  tweet,
  showThread = false,
  variant = "default",
}: TweetCardProps) {
  const { mutate: toggleLike, isPending: likePending } = useLike();
  const { mutate: toggleRetweet } = useRetweet();

  if (variant === "expanded") {
    return (
      <article className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href={`/${tweet.author.username}`}>
            <UserAvatar src={tweet.author.avatar} alt={tweet.author.name} />
          </Link>
          <div>
            <Link
              href={`/${tweet.author.username}`}
              className="font-bold hover:underline"
            >
              {tweet.author.name}
            </Link>
            <p className="text-gray-500 text-sm">@{tweet.author.username}</p>
          </div>
        </div>

        <p className="mt-3 text-xl leading-relaxed whitespace-pre-wrap break-words">
          {tweet.content}
        </p>

        <time className="text-gray-500 text-sm mt-3 block">
          {new Date(tweet.createdAt).toLocaleString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>

        <div className="flex gap-4 mt-3 pt-3 border-t border-gray-100 text-sm">
          <span>
            <strong>{tweet._count.retweets}</strong>{" "}
            <span className="text-gray-500">Retweets</span>
          </span>
          <span>
            <strong>{tweet._count.likes}</strong>{" "}
            <span className="text-gray-500">Curtidas</span>
          </span>
        </div>

        <div className="border-t border-gray-100 pt-1 mt-1 flex items-center justify-around text-gray-500">
          <button className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors">
            <MessageCircle className="w-5 h-5" />
          </button>
          <button
            onClick={() => toggleRetweet(tweet.id)}
            className={`p-2 rounded-full hover:bg-green-50 transition-colors ${
              tweet.isRetweeted ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            <Repeat2 className="w-5 h-5" />
          </button>
          <button
            onClick={() => toggleLike(tweet.id)}
            disabled={likePending}
            className={`p-2 rounded-full hover:bg-pink-50 transition-colors ${
              tweet.isLiked ? "text-pink-500" : "hover:text-pink-500"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${tweet.isLiked ? "fill-current" : ""}`}
            />
          </button>
          <button className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors">
            <Share className="w-5 h-5" />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="flex gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50/50 transition-colors cursor-pointer">
      <div className="flex flex-col items-center flex-shrink-0">
        <Link href={`/${tweet.author.username}`}>
          <UserAvatar src={tweet.author.avatar} alt={tweet.author.name} />
        </Link>
        {showThread && <div className="w-0.5 flex-1 bg-gray-200 mt-1" />}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 flex-wrap">
          <Link
            href={`/${tweet.author.username}`}
            className="font-bold hover:underline text-sm"
          >
            {tweet.author.name}
          </Link>
          <span className="text-gray-500 text-sm">
            @{tweet.author.username}
          </span>
          <span className="text-gray-500 text-sm">·</span>
          <time className="text-gray-500 text-sm">
            {formatTweetDate(tweet.createdAt)}
          </time>
        </div>

        <Link href={`/tweet/${tweet.id}`}>
          <p className="mt-0.5 text-sm leading-relaxed whitespace-pre-wrap break-words">
            {tweet.content}
          </p>
        </Link>

        <div className="flex items-center justify-between text-gray-500 -ml-2 mt-1">
          <button className="flex items-center gap-1 p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors text-sm">
            <MessageCircle className="w-4 h-4" />
            {tweet._count.replies > 0 && <span>{tweet._count.replies}</span>}
          </button>

          <button
            onClick={() => toggleRetweet(tweet.id)}
            className={`flex items-center gap-1 p-2 rounded-full hover:bg-green-50 transition-colors text-sm ${
              tweet.isRetweeted ? "text-green-500" : "hover:text-green-500"
            }`}
          >
            <Repeat2 className="w-4 h-4" />
            {tweet._count.retweets > 0 && (
              <span>{tweet._count.retweets}</span>
            )}
          </button>

          <button
            onClick={() => toggleLike(tweet.id)}
            disabled={likePending}
            className={`flex items-center gap-1 p-2 rounded-full hover:bg-pink-50 transition-colors text-sm ${
              tweet.isLiked ? "text-pink-500" : "hover:text-pink-500"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${tweet.isLiked ? "fill-current" : ""}`}
            />
            {tweet._count.likes > 0 && <span>{tweet._count.likes}</span>}
          </button>

          <button className="flex items-center gap-1 p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors text-sm">
            <BarChart3 className="w-4 h-4" />
          </button>

          <button className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-500 transition-colors">
            <Share className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
