# Configuration Sanity CMS

## Étape 1: Créer un projet Sanity

1. Allez sur https://www.sanity.io/manage
2. Cliquez sur "Create project"
3. Donnez un nom à votre projet (ex: "blog-demo")
4. Choisissez un plan (Free tier suffit)

## Étape 2: Récupérer les identifiants

### Project ID
1. Dans le dashboard Sanity, cliquez sur votre projet
2. Copiez le **Project ID** (format: `abc123de`)

### Dataset
Par défaut, utilisez `production`

### API Token
1. Dans votre projet Sanity, allez dans **Settings** → **API**
2. Cliquez sur **Tokens** → **Add API token**
3. Nom: `Blog API Token`
4. Permissions: **Editor** (ou **Admin** pour tests)
5. Copiez le token généré

## Étape 3: Configurer les variables d'environnement

Créez/modifiez le fichier `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123de
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=sk...votre-token...
```

## Étape 4: Démarrer le projet

```bash
npm run dev
```

## Utilisation

### Accéder au Studio Sanity
- URL: http://localhost:3000/studio
- Lors de la première connexion, vous devrez vous authentifier avec votre compte Sanity
- Créez vos articles directement dans l'interface visuelle

### Interface Studio
- **Articles**: Gérez tous vos articles
- **Vision**: Testez vos requêtes GROQ
- **Upload d'images**: Glissez-déposez vos images directement

## Fonctionnalités du Studio

✅ Éditeur WYSIWYG
✅ Upload d'images avec hotspot
✅ Prévisualisation en temps réel
✅ Versioning automatique
✅ Multi-utilisateurs
✅ API temps réel

## Avantages pour vos clients

- Interface moderne et intuitive (pas besoin de formation technique)
- Pas de serveur à gérer (tout est dans le cloud)
- Free tier généreux (100k requêtes/mois)
- Backup automatique
- Collaboration multi-utilisateurs
- CDN global pour les images

## Alternative: Données locales SQLite

Si vous voulez tester sans configurer Sanity tout de suite, vous pouvez temporairement revenir à SQLite en modifiant les imports dans `app/page.tsx` et `app/api/articles/route.ts`.
