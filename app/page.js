import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "../lib/posts";

export default function Home() {
  const posts = getAllPosts();
  return (
    <main className="max-w-2xl mx-auto px-6 py-16 text-neutral-900">
      <header className="flex items-center gap-5">
        <Image
          src="/images/profile-v4.jpg"
          alt="Prerak Patel"
          width={80}
          height={80}
          priority
          className="w-20 h-20 rounded-full object-cover"
        />
        <div>
          <h1 className="text-2xl uppercase tracking-[0.2em]">Prerak Patel</h1>
          <div className="flex gap-4 mt-2 text-sm">
            <a
              href="https://www.linkedin.com/in/prerak2000"
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase tracking-widest hover:bg-neutral-900 hover:text-white"
            >
              [ LinkedIn ]
            </a>
            <a
              href="https://github.com/prerak2097"
              target="_blank"
              rel="noopener noreferrer"
              className="uppercase tracking-widest hover:bg-neutral-900 hover:text-white"
            >
              [ GitHub ]
            </a>
          </div>
        </div>
      </header>

      <p className="mt-8 leading-relaxed">
        Software engineer at Pinterest, part of ML Infrastructure.
        Before that, four years at Amazon in the AGI org, building
        GenAI experiences.
      </p>

      <section className="mt-12 border-t border-neutral-300 pt-8">
        <h2 className="text-lg uppercase tracking-[0.2em]">Posts</h2>
        {posts.length === 0 ? (
          <p className="mt-4 text-neutral-500">No posts yet.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {posts.map((post) => (
              <li key={post.slug} className="flex items-baseline justify-between gap-4">
                <Link
                  href={`/posts/${post.slug}`}
                  className="hover:bg-neutral-900 hover:text-white"
                >
                  {post.title}
                </Link>
                <span className="text-sm text-neutral-500 shrink-0">{post.date}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
