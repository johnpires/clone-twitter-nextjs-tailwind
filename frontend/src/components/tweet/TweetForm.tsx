"use client";

import { useState, useRef } from "react";
import { useSession } from "next-auth/react";
import { Image, Smile } from "lucide-react";
import { UserAvatar } from "@/components/user/UserAvatar";
import { useCreateTweet } from "@/hooks/useTweets";

const MAX_CHARS = 280;

interface TweetFormProps {
  placeholder?: string;
  parentId?: string;
  onSuccess?: () => void;
}

export function TweetForm({
  placeholder = "O que está acontecendo?",
  parentId,
  onSuccess,
}: TweetFormProps) {
  const [content, setContent] = useState("");
  const { data: session } = useSession();
  const { mutate: createTweet, isPending } = useCreateTweet();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const charsLeft = MAX_CHARS - content.length;
  const isNearLimit = charsLeft <= 20;
  const isOverLimit = charsLeft < 0;
  const progress = Math.min((content.length / MAX_CHARS) * 100, 100);

  function handleSubmit() {
    if (!content.trim() || isOverLimit || isPending) return;
    createTweet(
      { content: content.trim(), parentId },
      {
        onSuccess: () => {
          setContent("");
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
          }
          onSuccess?.();
        },
      }
    );
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      handleSubmit();
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }

  return (
    <div className="flex gap-3 px-4 py-3 border-b border-gray-100">
      <UserAvatar
        src={session?.user?.image}
        alt={session?.user?.name ?? ""}
      />

      <div className="flex-1">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          className="w-full resize-none text-xl placeholder:text-gray-500 focus:outline-none bg-transparent overflow-hidden"
        />

        {content && <hr className="border-gray-100 my-3" />}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-blue-500">
            <button className="p-2 rounded-full hover:bg-blue-50 transition-colors">
              <Image className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-full hover:bg-blue-50 transition-colors">
              <Smile className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {content && (
              <div className="flex items-center gap-2">
                <svg className="w-8 h-8 -rotate-90" viewBox="0 0 32 32">
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    fill="none"
                    stroke="#EFF3F4"
                    strokeWidth="3"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="12"
                    fill="none"
                    stroke={
                      isOverLimit
                        ? "#F4212E"
                        : isNearLimit
                        ? "#FFD400"
                        : "#1D9BF0"
                    }
                    strokeWidth="3"
                    strokeDasharray={`${2 * Math.PI * 12}`}
                    strokeDashoffset={`${
                      2 * Math.PI * 12 * (1 - progress / 100)
                    }`}
                    strokeLinecap="round"
                  />
                </svg>
                {isNearLimit && (
                  <span
                    className={`text-sm ${
                      isOverLimit ? "text-red-500" : "text-gray-500"
                    }`}
                  >
                    {charsLeft}
                  </span>
                )}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={!content.trim() || isOverLimit || isPending}
              className="bg-blue-500 text-white font-bold rounded-full px-4 py-1.5 hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? "Postando..." : "Postar"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
