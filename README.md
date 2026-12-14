# happyhome.immo

Le site de Happy Home Immo (Jérôme Deuson, Arquennes). Site statique construit avec [Astro](https://astro.build) : pas de WordPress, pas de base de données, pas d’API. Le résultat est un dossier de pages HTML à déposer chez n’importe quel hébergeur.

## Lancer le site sur son ordinateur

```bash
npm install
npm run dev      # aperçu sur http://localhost:4321
npm run build    # fabrique le site dans le dossier dist/
```

Pour mettre en ligne : envoyer **tout le contenu de `dist/`** (y compris le fichier caché `.htaccess`) à la racine de l’hébergement.

## Modifier le contenu courant

| Quoi | Où |
| --- | --- |
| Téléphone, e-mail, adresse, n° IPI et BCE, photo de Jérôme | `src/config.js` |
| Biens neufs épinglés (une dizaine) | `src/data/biens-neufs.json` |
| Le bien de seconde main mis en avant (un seul) | `src/data/bien-seconde-main.json` |
| Avis Google (vrais, mot pour mot) | `src/data/avis.json` |
| Photos | `public/images/neuf/` et `public/images/a-vendre/` |
| Textes des pages | `src/pages/*.astro` |

### Biens neufs

Chaque bien est un bloc dans `biens` : titre, commune, type, chambres, surface, prix, phrase de visite, photo, petit texte. `ordre` fixe la place dans la liste. Les trois blocs fournis sont des exemples (`"exemple": true`) : remplacez-les.

### Le bien de seconde main

Un seul à la fois. Son `slug` donne l’adresse de sa page : `/a-vendre/<slug>/`, avec son propre titre et sa propre description pour Google (`seoTitre`, `seoDescription`).

- **Pas de bien en ce moment** : mettez `"bien": null`. Le site affiche « Le prochain bien arrive. Vous vendez ? Parlons-en. »
- **Bien vendu** : ajoutez dans `public/.htaccess` une redirection de son ancienne adresse vers `/a-vendre/`, pour ne pas perdre les visiteurs venus de Google (une ligne d’exemple est prête dans le fichier).
- Tant que `"exemple": true`, la page n’est pas indexée par Google.

## Formulaire « Rappelez-moi »

Deux champs seulement : nom et téléphone. Il est envoyé à `public/rappel.php`, qui transmet la demande par e-mail à jerome@happyhome.immo puis affiche la page `/merci/`. Il faut un hébergement avec PHP (c’est le cas de la plupart des hébergeurs belges). Si l’hébergement n’a pas PHP, changez `formulaire` dans `src/config.js` pour pointer vers un service de formulaires.

## Redirections de l’ancien site

Les anciennes adresses WordPress sont redirigées (301) vers les nouvelles pages, pour garder le référencement :

| Ancienne adresse | Nouvelle |
| --- | --- |
| `/a-propos/` | `/contact/#jerome` |
| `/acheter-un-bien-immobilier/` | `/a-vendre/` |
| `/nos-services/vendre-un-bien-immobilier/` | `/vendre/` |
| `/nos-services/estimation-immobiliere/` | `/vendre/#estimation` |
| `/politique-de-confidentialite/` | `/vie-privee/` |
| `/appartements-fosses/`, `/brugelette-investment-appartements-for-sale/`, `/appartement-maison-bray-binche/`, `/enghien/` | `/a-vendre/` |
| `/bien/...` (anciennes fiches Whise) | `/a-vendre/` |
| `/category/...` | `/vos-questions/` |
| `/?page_id=...` | `/` |
| anciens plans du site (`sitemap_index.xml`, etc.) | `/sitemap-index.xml` |

Elles sont écrites deux fois : `public/.htaccess` (hébergement Apache) et `public/_redirects` (Netlify ou Cloudflare Pages). Seul le fichier de votre hébergeur compte.

## À fournir ou valider avant la mise en ligne

Les emplacements hachurés « À fournir » sur le site montrent ce qui manque :

- photo de Jérôme, photos des biens, vrais biens neufs et vrai bien de seconde main ;
- vrais avis Google (aucun avis inventé) ;
- capsules vidéo « Vos questions, mes réponses », lien du podcast, fiches pratiques (citerne, PEB, succession) écrites et signées par Jérôme ;
- quelques lignes de Jérôme sur lui-même (page Contact) ;
- **honoraires** et coût des certificats (page Vendre, et les lignes « Ce que ça coûte » des 5 étapes) ;
- **mentions légales** : société, BCE, TVA, n° IPI, assureur RC, compte de tiers, hébergeur ;
- **commissions de tiers et apporteurs d’affaires** : mention conforme à la déontologie IPI ;
- vérifier le numéro de téléphone affiché (`src/config.js`).

## Choix faits

- Pas de chatbot, pas d’animation, pas de cookies publicitaires. Les polices (Barlow, Source Serif 4) sont hébergées sur le site, rien n’est chargé chez Google.
- Texte courant à 19 px (20 px sur grand écran), contraste fort, pas de petites capitales espacées.
- Sur téléphone, une barre en bas de l’écran garde « Appeler Jérôme » et « Être rappelé » toujours à portée de pouce.
