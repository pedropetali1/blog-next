import { client, urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string) {
  const query = `*[_type == "post" && slug.current == "${slug}"][0] {
    title,
    body,
    publishedAt,
    mainImage
  }`;
  return client.fetch(query);
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post não encontrado",
      description: "O post que você está procurando não foi encontrado.",
    };
  }
  return {
    title: `${post.title} | DevBlog`,
    description: `Leia o post "${post.title}" no DevBlog.`,
    openGraph: {
      images: post.mainImage ? [urlFor(post.mainImage).width(1200).height(630).url()] : [],
    }
  };
}

export default async function PostPage({params}:PageProps) {
  const { slug } = await params;

  const post = await getPost(slug);

  if (!post) return <div className="p-10">Post não encontrado :</div>

  return (
    <article className="max-w-2xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-400 mb-8">
        {new Date(post.publishedAt).toLocaleDateString("pt-BR")}
      </p>

      {post.mainImage && (
        <div className="mb-8">
           <img 
             src={urlFor(post.mainImage).url()} 
             alt="Capa do post"
             className="w-full h-auto rounded-lg"
           />
        </div>
      )}

      <div className="prose lg:prose-xl">
        <PortableText value={post.body} />
      </div>
    </article>
  )
}