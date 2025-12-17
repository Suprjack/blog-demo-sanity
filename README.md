# Blog Demo - Next.js 15 + Sanity CMS

Projet de démonstration d'un blog avec CMS visuel professionnel, créé avec Next.js 15, TypeScript, Tailwind CSS et **Sanity CMS**.

## ✨ Pourquoi Sanity?

**Parfait pour vendre à vos clients:**
- ✅ Interface visuelle moderne (pas besoin de formation technique)
- ✅ Cloud gratuit (100k requêtes/mois, 10GB bande passante)
- ✅ Pas de serveur à gérer
- ✅ Multi-utilisateurs avec permissions
- ✅ Upload d'images avec CDN intégré
- ✅ Temps réel (changements instantanés)
- ✅ Backup automatique

## Installation

```bash
npm install
```

## Configuration Sanity

**📖 Guide complet:** Voir [SANITY_SETUP.md](./SANITY_SETUP.md)

### Rapide:

1. Créez un projet sur https://www.sanity.io/manage
2. Récupérez votre **Project ID** et créez un **API Token**
3. Modifiez `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=votre-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=votre-api-token
```

## Lancement

```bash
npm run dev
```

- **Site public:** http://localhost:3000
- **Sanity Studio:** http://localhost:3000/studio

## Structure

```
/app
  /page.tsx                     # Page publique (affichage articles)
  /studio/[[...tool]]/page.tsx  # Sanity Studio intégré
  /api
    /articles/route.ts          # GET, POST articles
    /articles/[id]/route.ts     # PUT, DELETE article
/sanity
  /schemas/article.ts           # Schéma article Sanity
  /lib/client.ts                # Client Sanity
  /lib/queries.ts               # Requêtes GROQ
/sanity.config.ts               # Config Sanity Studio
```

## Utilisation

### Pour vos clients:

1. Ouvrir `/studio`
2. Se connecter avec leur compte Sanity
3. Cliquer sur "Article" → "Create new Article"
4. Remplir le formulaire:
   - **Titre** et **Contenu** (requis)
   - **Image** (upload direct ou URL externe)
5. Cliquer "Publish"
6. Voir les changements instantanément sur le site public

### Interface Studio

- **Articles**: Gérer tous les articles
- **Vision**: Tester les requêtes GROQ
- **Desk**: Organisation personnalisable
- **Upload**: Glisser-déposer les images

## API Routes (optionnelles)

Les API routes sont disponibles si vous voulez créer une interface admin custom:

- `GET /api/articles` - Liste tous les articles
- `POST /api/articles` - Créer un article
- `PUT /api/articles/[id]` - Modifier un article
- `DELETE /api/articles/[id]` - Supprimer un article

## Stack Technique

- **Next.js 15** - Framework React avec App Router
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling utilitaire
- **Sanity CMS** - Headless CMS avec Studio intégré
- **GROQ** - Langage de requête Sanity

## Avantages vs SQLite

| SQLite (ancien) | Sanity (actuel) |
|---|---|
| Interface admin custom | Studio professionnel prêt à l'emploi |
| Base locale | Cloud avec backup automatique |
| Auth à coder | Auth Sanity intégrée |
| Upload d'images manuel | CDN global automatique |
| Mono-utilisateur | Multi-utilisateurs natif |
| Maintenance serveur | Zero maintenance |

## Pour vendre ce site

**Prix suggéré:** 500-1500€ selon personnalisation

**Inclus:**
- Site Next.js performant
- Sanity Studio prêt à l'emploi
- Responsive design
- Hébergement Vercel (gratuit)
- Formation client (30min)

**Frais récurrents client:**
- Sanity Free: 0€/mois (suffisant pour blogs)
- Vercel Free: 0€/mois (sites statiques)

**Upsells:**
- Design personnalisé (+300-800€)
- SEO optimisé (+200-400€)
- Newsletter intégration (+150-300€)
- Multi-langues (+400-600€)
