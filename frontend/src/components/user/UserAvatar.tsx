import Image from "next/image";
import { User } from "lucide-react";

interface UserAvatarProps {
  src?: string | null;
  alt: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  xs: { class: "w-8 h-8", px: 32 },
  sm: { class: "w-10 h-10", px: 40 },
  md: { class: "w-12 h-12", px: 48 },
  lg: { class: "w-16 h-16", px: 64 },
};

export function UserAvatar({ src, alt, size = "md", className = "" }: UserAvatarProps) {
  const { class: sizeClass, px } = sizeMap[size];

  if (!src) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0 ${className}`}
      >
        <User className="w-1/2 h-1/2 text-gray-500" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={px}
      height={px}
      className={`${sizeClass} rounded-full object-cover flex-shrink-0 ${className}`}
    />
  );
}
