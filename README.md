# julienlucas.com

Site personnel de Julien Lucas, ingénieur IA. Next.js 16 (App Router), React 19, Tailwind 4.

## Installation

Prérequis : Node.js 20+ et pnpm.

```bash
pnpm install
```

## Lancement

```bash
pnpm dev      # serveur de dev sur http://localhost:3002
pnpm build    # build de production
pnpm start    # sert le build de production
pnpm lint     # ESLint
```

## Variables d'environnement

Créez un fichier `.env.local` à la racine. Sans ces variables, le site démarre quand même : les blocs concernés se rabattent sur des valeurs par défaut ou affichent une erreur.

```bash
# Formulaire de contact (app/api/contact)
RESEND_API_KEY=            # clé API Resend (obligatoire pour envoyer les messages)
CONTACT_FROM="Site <contact@julienlucas.com>"  # expéditeur, domaine vérifié dans Resend

# Vidéos et abonnés YouTube (app/api/youtube-videos, app/api/social-stats)
YOUTUBE_API_KEY=
YOUTUBE_CHANNEL_ID=

# Nombre d'abonnés des réseaux (app/api/social-stats)
INSTAGRAM_ACCESS_TOKEN=
TIKTOK_ACCESS_TOKEN=
LINKEDIN_ACCESS_TOKEN=
```

| Variable | Rôle | Si absente |
| --- | --- | --- |
| `RESEND_API_KEY` | Envoi des emails du formulaire de contact | Le formulaire affiche une erreur |
| `CONTACT_FROM` | Adresse d'expédition | `onboarding@resend.dev` (adresse de test Resend) |
| `YOUTUBE_API_KEY`, `YOUTUBE_CHANNEL_ID` | Dernières vidéos et nombre d'abonnés YouTube | Pas de vidéos, abonnés : valeur par défaut codée en dur |
| `INSTAGRAM_ACCESS_TOKEN` | Abonnés Instagram | Valeur par défaut codée en dur |
| `TIKTOK_ACCESS_TOKEN` | Abonnés TikTok | Valeur par défaut codée en dur |
| `LINKEDIN_ACCESS_TOKEN` | Abonnés LinkedIn | Valeur par défaut codée en dur |

Sur l'hébergeur (Vercel par exemple), ajoutez les mêmes variables dans les réglages du projet.
