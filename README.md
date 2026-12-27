# KubeDex

Apprendre Docker et Kubernetes… en jouant. KubeDex transforme la courbe d'apprentissage en carte du monde :
chaque notion se valide par une vraie commande, tapée dans un éditeur du navigateur.

**Statut honnête :** le Monde 1 (« La Forge des Conteneurs », 8 leçons Docker) est jouable aujourd'hui.
Les mondes 2 à 5 sont en cours d'écriture — la roadmap est publique, sans fausse promesse.

## Stack

- React 19 + TypeScript + Vite 7
- Tailwind CSS v4 (thème « papier/encre » défini via `@theme` dans `src/index.css`)
- Zustand (persistance localStorage) + Framer Motion
- CodeMirror (éditeur CLI/YAML) + react-markdown (théorie)

## Démarrer

```bash
npm install
npm run dev
```

## Construire & déployer

```bash
npm run build
npx vercel deploy --prod   # requiert VERCEL_TOKEN ou `vercel login`
```

Le fichier `vercel.json` contient les rewrites SPA : n'importe quelle route (`/dashboard`, `/lesson/...`)
sert `index.html` au lieu de renvoyer une 404.

## Confidentialité

Aucun compte, aucun serveur : la progression vit dans le `localStorage` du navigateur.

## Licence

MIT — voir `LICENSE`.
