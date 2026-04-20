import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import AffiliateButton from "@/components/AffiliateButton";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

const components = { AffiliateButton };

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="max-w-2xl mx-auto">
      <span className="text-xs font-semibold text-blue-500 uppercase">{post.category}</span>
      <h1 className="text-3xl font-bold text-gray-800 mt-2">{post.title}</h1>
      <p className="text-sm text-gray-400 mt-1">{post.date}</p>
      <div className="prose prose-gray mt-8">
        <MDXRemote source={post.content} components={components} />
      </div>
    </article>
  );
}
