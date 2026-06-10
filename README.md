# Sarra Chorfane — Site vitrine

Site vitrine Next.js pour Sarra Chorfane, maquilleuse et hairstyliste basée à Tunis.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript 5**
- **Tailwind CSS 4** · **shadcn/ui**
- **SQLite** via `better-sqlite3` (données locales)
- **DeepSeek API** (chatbot IA, compatible OpenAI)

## Démarrage rapide

```bash
npm install
cp .env.example .env.local   # puis remplir les valeurs
npm run dev                   # http://localhost:3000
```

## Variables d'environnement

| Variable | Obligatoire | Description |
|---|---|---|
| `DEEPSEEK_API_KEY` | Non | Clé API DeepSeek. Sans elle, le chatbot bascule en mode statique. |
| `ADMIN_PASSWORD` | Oui | Mot de passe du dashboard `/admin` |
| `ADMIN_COOKIE_SECRET` | Oui | Secret HMAC pour signer le cookie de session (min. 16 caractères) |

Voir [`.env.example`](.env.example) pour le template.

## Structure

```
app/
  page.tsx              Page principale (toutes les sections)
  layout.tsx            Layout racine (SEO, fonts, chatbot)
  admin/                Dashboard admin protégé
  api/
    chat/route.ts       Chatbot IA (DeepSeek, streaming SSE)
    contact/route.ts    Formulaire de contact
    admin/              Routes protégées (leads, catalogue)
components/             Composants de la page
lib/
  data.ts               Données statiques (services, robes, soins)
  catalogue.ts          Accès catalogue (merge DB overrides + data.ts)
  db.ts                 Couche SQLite (leads + overrides catalogue)
  auth.ts               Session HMAC (cookie httpOnly)
  env.ts                Validation des variables d'env (Zod)
.data/
  leads.db              Base SQLite (générée au démarrage)
middleware.ts           Protection des routes /admin
```

## Admin

Accès : `/admin` → redirige vers `/admin/login`

| Page | Description |
|---|---|
| `/admin` | Tableau de bord : métriques, graphiques (recharts), table des leads avec filtres et export CSV |
| `/admin/catalogue` | Édition des services, robes et soins (modifie le chatbot en temps réel) |

## Chatbot

Le chatbot utilise le modèle `deepseek-chat` (compatible API OpenAI).

- System prompt construit dynamiquement depuis le catalogue actif
- Streaming SSE — les tokens s'affichent en temps réel
- Capture de lead automatique (nom + téléphone) → sauvegardé en DB
- Fallback statique si `DEEPSEEK_API_KEY` est absent ou si l'API est indisponible

## Mise en production

```bash
npm run build
npm start
```

Hébergement recommandé : **Vercel** (détection automatique Next.js).

> Le fichier `.data/leads.db` est stocké localement — il n'est pas versionné. Sur Vercel (système de fichiers éphémère), migrer vers une base persistante (Turso, PlanetScale, etc.).
