# Éclatéa — site vitrine React

Projet de démonstration réalisé avec React, TypeScript et Vite pour présenter l'identité visuelle Éclatéa.

## Lancer le projet

1. Extraire le dossier `eclatea-final`.
2. Ouvrir ce dossier dans Visual Studio Code.
3. Dans le terminal, exécuter :

```bash
npm install
npm run dev
```

4. Ouvrir l'adresse locale indiquée par Vite (généralement `http://localhost:5173`).

Pour vérifier la compilation :

```bash
npm run build
```

## Structure

```text
eclatea-final/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── public/
│   ├── images/
│   │   ├── hero-eclatea.jpg
│   │   ├── visage-photo.jpg
│   │   ├── corps-photo.jpg
│   │   └── cheveux-photo.jpg
│   └── videos/
└── src/
    ├── main.tsx
    ├── App.tsx
    └── App.css
```

## À savoir

- Les photos de cette maquette sont des visuels photoréalistes générés par IA à partir de la référence visuelle, et non des photos documentant des produits réellement commercialisés.
- Les noms, descriptions et prix des produits sont des exemples à remplacer par les informations réelles de la marque.
- Le panier fonctionne côté navigateur. Le paiement, les commandes, les livraisons et l'envoi réel de newsletter ne sont pas encore reliés à un service externe.
- Les polices Playfair Display et DM Sans sont chargées depuis Google Fonts ; une connexion Internet est nécessaire pour les afficher telles quelles.
