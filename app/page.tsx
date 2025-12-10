import { client, urlFor } from "@/lib/sanity";
import Link from "next/link";

interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  publishedAt: string;
  mainImage: any;
}

const query = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  mainImage
}`;

export default async function Home() {
  const posts: Post[] = await client.fetch(query);

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      
      {/* 1. SEÇÃO HERO (NOVIDADE) */}
      <section className="mb-16 text-center md:text-left">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
          Olá, eu sou o Pedro.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Desenvolvedor Full-stack focado em Frontend. Este é um blog criado com Next.js e Sanity CMS para compartilhar conhecimento sobre desenvolvimento web, boas práticas e tutoriais.
        </p>
      </section>

      {/* 2. TÍTULO DA SEÇÃO DE POSTS */}
      <div className="flex items-center justify-between border-b pb-4 mb-8">
        <h2 className="text-2xl font-bold">Artigos Recentes</h2>
        <span className="text-sm text-gray-500">{posts.length} posts</span>
      </div>

      {/* 3. GRID DE POSTS (SEU CÓDIGO MELHORADO) */}
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post._id}
            href={`/post/${post.slug.current}`}
            className="group block" // group permite animar filhos quando o pai recebe hover
          >
            {/* Cartão do Post */}
            <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition bg-white">
              
              {/* Imagem */}
              {post.mainImage ? (
                <div className="h-48 w-full overflow-hidden bg-gray-100 relative">
                  <img
                    src={urlFor(post.mainImage).width(500).height(300).url()}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
              ) : (
                <div className="h-48 w-full bg-gray-100 flex items-center justify-center text-gray-400">
                  Sem imagem
                </div>
              )}

              {/* Texto do Cartão */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition">
                  {post.title}
                </h3>
                <time className="text-sm text-gray-500">
                  {new Date(post.publishedAt).toLocaleDateString("pt-BR", {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </time>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}