import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function Home() {
  const posts = getAllPosts();

  return (
    <div>
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">旅行おすすめブログ</h1>
        <p className="mt-3 text-gray-500">国内・海外のとっておき旅行情報をお届けします ✈️</p>
      </section>

      {posts.length === 0 ? (
        <p className="text-center text-gray-400">記事がまだありません。</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
