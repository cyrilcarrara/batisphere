# La Bâtisphère : site vitrine

Site de La Bâtisphère, entreprise de maçonnerie à Mazan (84) : construction sur mesure, rénovation de bâtiments anciens et aménagement extérieur.

**Stack** : Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4. Seules dépendances ajoutées : les polices Fraunces et Manrope (auto-hébergées, aucun appel à Google Fonts).

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev                  # http://localhost:3000
npm run build && npm start   # version de production
```

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Accueil : hero, présentation, prestations, réalisations, arguments, avis Google, zone d'intervention, appel à l'action |
| `/prestations` | Vue d'ensemble des 3 prestations |
| `/prestations/construction-sur-mesure-vaucluse` | Page SEO dédiée |
| `/prestations/renovation-batiment-ancien-vaucluse` | Page SEO dédiée |
| `/prestations/amenagement-exterieur-vaucluse` | Page SEO dédiée |
| `/realisations` | Portfolio filtrable avec visionneuse plein écran |
| `/a-propos` | Histoire et philosophie |
| `/contact` | Coordonnées, formulaire de devis, FAQ |
| `/mentions-legales`, `/politique-de-confidentialite` | Pages légales |
| `/sitemap.xml`, `/robots.txt` | Générés automatiquement |

Les anciennes URL du site Webador (`/nos-services`, `/portfolio`, `/a-propos-de-nous`) sont redirigées en 308 vers les nouvelles pages.

## Formulaire de devis

`POST /api/devis` (`src/app/api/devis/route.ts`) envoie un vrai email via l'API [Resend](https://resend.com), avec les pièces jointes.

1. Créer un compte Resend et **vérifier le domaine** `labatisphere.com` (enregistrements DNS fournis par Resend).
2. Définir chez l'hébergeur : `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (adresse du domaine vérifié) et éventuellement `CONTACT_TO_EMAIL`.
3. Sans ces variables, le formulaire n'envoie rien. Il affiche un message invitant à appeler ou écrire (aucun envoi simulé).

Sécurité : validation côté serveur, échappement HTML, contrôle d'origine, limitation de débit, champ piège et délai minimal anti-robots, vérification du type réel des fichiers (JPG, PNG, WebP, HEIC, PDF), 5 fichiers et 4 Mo maximum. Les photos sont compressées dans le navigateur avant l'envoi. Aucune donnée n'est stockée sur le serveur.

## Déploiement (Vercel recommandé)

Importer le dépôt sur Vercel, définir les variables d'environnement, puis pointer le domaine `labatisphere.com` vers le projet. Toute plateforme Node.js compatible Next.js convient aussi (`npm run build && npm start`).

## À compléter par l'entreprise

- **Mentions légales** : numéro SIRET, adresse du siège, hébergeur (surlignés sur la page).
- **Politique de confidentialité** : valider la durée de conservation indiquée (3 ans, recommandation CNIL).
- Les avis affichés sont ceux de la fiche Google (2 avis, 5/5). Les mettre à jour s'il y en a de nouveaux (`src/components/GoogleReviews.tsx`).

## Modifier les contenus

- Coordonnées : `src/lib/site.ts`
- Prestations (textes, SEO, photos) : `src/lib/services.ts`
- Photos et catégories : `src/lib/gallery.ts` (images dans `src/assets/realisations/`, au format WebP)

Toutes les photographies proviennent du portfolio de La Bâtisphère (labatisphere.com). Aucune image de banque d'images n'est utilisée.
