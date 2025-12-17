import db from '../lib/db';
import initDatabase from '../lib/init-db';
import bcrypt from 'bcryptjs';

initDatabase();

const sampleArticles = [
  {
    title: 'Découvrez Next.js 15',
    content: 'Next.js 15 apporte de nombreuses améliorations de performance et de nouvelles fonctionnalités pour les développeurs. Le nouveau compilateur React améliore considérablement les temps de build et la réactivité de l\'application. Découvrez comment cette version transforme le développement web moderne.',
    imageUrl: 'https://picsum.photos/800/600?random=1'
  },
  {
    title: 'Les bases de TypeScript',
    content: 'TypeScript est un sur-ensemble de JavaScript qui ajoute des types statiques. Il permet de détecter les erreurs avant l\'exécution et d\'améliorer la maintenabilité du code. Apprenez les concepts fondamentaux qui rendront votre code plus robuste et plus facile à maintenir.',
    imageUrl: 'https://picsum.photos/800/600?random=2'
  },
  {
    title: 'SQLite pour les petits projets',
    content: 'SQLite est une base de données légère et performante, parfaite pour les prototypes et les applications de petite taille. Pas besoin de serveur de base de données séparé, tout fonctionne avec un simple fichier. Idéal pour démarrer rapidement et migrer vers des solutions plus robustes si nécessaire.',
    imageUrl: 'https://picsum.photos/800/600?random=3'
  },
  {
    title: 'Tailwind CSS: Productivité maximale',
    content: 'Tailwind CSS révolutionne la façon dont nous stylisons nos applications. Avec ses classes utilitaires, vous pouvez créer des interfaces modernes sans jamais quitter votre HTML. Fini les feuilles de style complexes, place à un développement rapide et cohérent.',
    imageUrl: 'https://picsum.photos/800/600?random=4'
  },
  {
    title: 'API REST avec Next.js',
    content: 'Next.js permet de créer des API REST directement dans votre application. Les routes API sont simples à mettre en place et offrent toute la puissance de Node.js. Découvrez comment créer un backend complet sans framework supplémentaire.',
    imageUrl: 'https://picsum.photos/800/600?random=5'
  },
  {
    title: 'Authentification simple et sécurisée',
    content: 'Mettre en place une authentification ne doit pas être compliqué. Avec bcrypt et des cookies HTTPOnly, vous pouvez créer un système sécurisé en quelques lignes de code. Protégez vos routes admin et gérez les sessions utilisateurs efficacement.',
    imageUrl: 'https://picsum.photos/800/600?random=6'
  }
];

console.log('🌱 Seeding database...');

db.prepare('DELETE FROM articles').run();
console.log('✓ Cleared existing articles');

const insertArticle = db.prepare('INSERT INTO articles (title, content, imageUrl) VALUES (?, ?, ?)');

for (const article of sampleArticles) {
  insertArticle.run(article.title, article.content, article.imageUrl);
}

console.log(`✓ Added ${sampleArticles.length} sample articles`);

const admin = db.prepare('SELECT * FROM admin WHERE username = ?').get('admin');
if (!admin) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admin (username, password) VALUES (?, ?)').run('admin', hashedPassword);
  console.log('✓ Created admin user (username: admin, password: admin123)');
}

console.log('✅ Database seeded successfully!');
