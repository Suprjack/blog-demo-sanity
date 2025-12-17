import Link from 'next/link';
import { client } from '@/sanity/lib/client';
import { articlesQuery } from '@/sanity/lib/queries';

interface SanityArticle {
  _id: string;
  title: string;
  content: string;
  imageUrl: string | null;
  publishedAt: string;
}

export const revalidate = 0;

export default async function Home() {
  const articles = await client.fetch<SanityArticle[]>(articlesQuery);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <nav className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Mon Blog</h1>
          <Link
            href="/studio"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            Studio
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Bienvenue sur notre blog</h2>
          <p className="text-gray-600 text-lg">Découvrez nos derniers articles</p>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun article pour le moment.</p>
            <Link href="/studio" className="text-blue-500 hover:underline mt-2 inline-block">
              Ouvrir le Studio Sanity pour créer votre premier article
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article key={article._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                {article.imageUrl && (
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{article.content}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">
                      {new Date(article.publishedAt).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white mt-16 py-8 border-t">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-600">
          <p>© 2025 Mon Blog - Propulsé par Next.js & Sanity CMS</p>
        </div>
      </footer>
    </div>
  );
}
