'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Article } from '@/lib/types';

export default function AdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Partial<Article>>({});
  const router = useRouter();

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    const res = await fetch('/api/articles');
    const data = await res.json();
    setArticles(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const url = currentArticle.id ? `/api/articles/${currentArticle.id}` : '/api/articles';
    const method = currentArticle.id ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentArticle),
    });

    setCurrentArticle({});
    setIsEditing(false);
    loadArticles();
  };

  const handleEdit = (article: Article) => {
    setCurrentArticle(article);
    setIsEditing(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Supprimer cet article?')) {
      await fetch(`/api/articles/${id}`, { method: 'DELETE' });
      loadArticles();
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Déconnexion
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-4">
            {isEditing ? 'Modifier l\'article' : 'Nouvel article'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Titre</label>
              <input
                type="text"
                value={currentArticle.title || ''}
                onChange={(e) => setCurrentArticle({ ...currentArticle, title: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Contenu</label>
              <textarea
                value={currentArticle.content || ''}
                onChange={(e) => setCurrentArticle({ ...currentArticle, content: e.target.value })}
                className="w-full px-3 py-2 border rounded-md h-32"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">URL de l'image</label>
              <input
                type="text"
                value={currentArticle.imageUrl || ''}
                onChange={(e) => setCurrentArticle({ ...currentArticle, imageUrl: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                placeholder="https://example.com/image.jpg"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                {isEditing ? 'Mettre à jour' : 'Créer'}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => { setCurrentArticle({}); setIsEditing(false); }}
                  className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                  Annuler
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4">Articles</h2>
          <div className="space-y-4">
            {articles.map((article) => (
              <div key={article.id} className="border p-4 rounded-lg flex gap-4">
                {article.imageUrl && (
                  <img src={article.imageUrl} alt={article.title} className="w-32 h-32 object-cover rounded" />
                )}
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{article.title}</h3>
                  <p className="text-gray-600 mt-2">{article.content.substring(0, 150)}...</p>
                  <p className="text-sm text-gray-400 mt-2">
                    {new Date(article.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleEdit(article)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(article.id)}
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
