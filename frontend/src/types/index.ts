export interface User {
  id: string;
  username: string;
  name: string;
  avatar?: string | null;
  bio?: string | null;
  createdAt?: string;
  _count?: {
    tweets: number;
    followers: number;
    following: number;
  };
  isFollowing?: boolean;
}

export interface Tweet {
  id: string;
  content: string;
  createdAt: string;
  author: Pick<User, "id" | "username" | "name" | "avatar">;
  parentId?: string | null;
  _count: {
    likes: number;
    retweets: number;
    replies: number;
  };
  isLiked: boolean;
  isRetweeted: boolean;
  replies?: Tweet[];
}

export interface PaginatedTweets {
  tweets: Tweet[];
  nextCursor: string | null;
}
