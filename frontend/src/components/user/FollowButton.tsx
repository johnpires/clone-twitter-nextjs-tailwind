"use client";

import { useState } from "react";
import { useFollow } from "@/hooks/useFollow";

interface FollowButtonProps {
  username: string;
  initialIsFollowing?: boolean;
}

export function FollowButton({
  username,
  initialIsFollowing = false,
}: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
  const [isHovering, setIsHovering] = useState(false);
  const { mutate: toggleFollow, isPending } = useFollow(username);

  function handleClick() {
    const newValue = !isFollowing;
    setIsFollowing(newValue);
    toggleFollow(undefined, {
      onError: () => setIsFollowing(!newValue),
    });
  }

  if (isFollowing) {
    return (
      <button
        onClick={handleClick}
        disabled={isPending}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={`rounded-full px-4 py-1.5 text-sm font-bold border transition-colors ${
          isHovering
            ? "border-red-300 text-red-500 bg-red-50"
            : "border-gray-300 text-gray-900 hover:border-gray-400"
        }`}
      >
        {isHovering ? "Deixar de seguir" : "Seguindo"}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="bg-gray-900 text-white rounded-full px-4 py-1.5 text-sm font-bold hover:bg-gray-700 transition-colors"
    >
      Seguir
    </button>
  );
}
