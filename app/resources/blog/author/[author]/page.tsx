import { notFound } from "next/navigation";
import { POSTS } from "@/data/blogPosts";
import AuthorPageClient from "./AuthorPageClient";

type Props = {
  params: Promise<{ author: string }>;
};

export default async function AuthorPage({ params }: Props) {
  const { author } = await params;
  const decodedAuthor = decodeURIComponent(author);
  const authorPosts = POSTS.filter((p) => p.author === decodedAuthor);

  if (authorPosts.length === 0) notFound();

  return <AuthorPageClient authorPosts={authorPosts} decodedAuthor={decodedAuthor} />;
}