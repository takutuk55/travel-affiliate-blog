import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const posts = getAllPosts();
  const cats = [...new Set(posts.map((p) => p.category).filter(Boolean))];
  return cats.map((cat) => ({ cat: encodeURIComponent(cat) }));
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params;
  const category = decodeURIComponent(cat);
  const posts = getAllPosts().filter((p) => p.category === category);
  if (posts.length === 0) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-8">カテゴリ: {category}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
