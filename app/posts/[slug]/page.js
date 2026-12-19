import Link from "next/link";
import { getAllPosts, getPost } from "../../../lib/posts";

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: ["Prerak Patel"],
      images: ["/images/profile-v4.jpg"],
    },
  };
}

export default async function PostPage({ params }) {
  const post = await getPost(params.slug);
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 text-neutral-900">
      <Link
        href="/"
        className="text-sm uppercase tracking-widest hover:bg-neutral-900 hover:text-white"
      >
        [ Home ]
      </Link>
      <h1 className="mt-10 text-2xl uppercase tracking-[0.2em]">{post.title}</h1>
      <p className="mt-2 text-sm text-neutral-500">{post.date}</p>
      <article
        className="post mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  );
}
