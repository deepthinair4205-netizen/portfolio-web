import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "../../../data/posts";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = posts.find((p) => p.id === Number(id));

  if (!post) notFound();

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link
          href="/#blog"
          className="inline-block rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm hover:bg-black hover:text-white"
        >
          ← Back to blog
        </Link>

        <article className="rounded-2xl bg-white p-2 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image}
            alt={post.title}
            className="h-72 w-full rounded-xl object-cover sm:h-[28rem]"
          />
          <div className="p-6 sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
                {post.tag}
              </span>
              <span className="text-xs text-zinc-400">{post.date}</span>
            </div>
            <h1 className="mb-3 text-3xl font-bold">{post.title}</h1>
            <p className="text-zinc-500">{post.desc}</p>
          </div>
        </article>
      </div>
    </main>
  );
}