import Link from "next/link";
import type { Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block bg-white rounded-2xl shadow hover:shadow-md transition overflow-hidden">
      <div className="bg-gray-200 h-48 w-full object-cover" />
      <div className="p-4">
        <span className="text-xs font-semibold text-blue-500 uppercase">{post.category}</span>
        <h2 className="mt-1 text-lg font-bold text-gray-800 group-hover:text-blue-600 line-clamp-2">
          {post.title}
        </h2>
        <p className="mt-2 text-sm text-gray-500 line-clamp-2">{post.description}</p>
        <p className="mt-3 text-xs text-gray-400">{post.date}</p>
      </div>
    </Link>
  );
}
