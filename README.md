# Configurateur DH — version Netlify avec serveur

Ce dossier contient ton site complet **avec un vrai serveur** : pseudo unique,
publications, likes et commentaires sont partagés entre tous les appareils.
Un montage publié sur ton téléphone apparaîtra sur les autres portables.

## Déployer sur ton site Netlify existant (bikebuildercustom.netlify.app)

1. Décompresse le zip `configurateur-dh-netlify.zip` sur ton ordinateur.
   Tu obtiens un dossier avec `index.html`, `assets/`, `netlify/`,
   `netlify.toml` et `package.json`. **Ne déploie pas que l'index** :
   c'est tout le dossier qui compte, le serveur est dans `netlify/functions/`.
2. Va sur https://app.netlify.com, ouvre ton site **bikebuildercustom**,
   onglet **Deploys**.
3. Glisse-dépose le dossier décompressé dans la zone de déploiement
   (ou clique sur « Drag and drop your site output folder here »).
   Netlify publie le site et installe tout seul la dépendance du serveur
   (`@netlify/blobs`, déclarée dans `package.json`). Aucune commande,
   aucun compte externe à créer, aucun mot de passe à donner.
4. Attends la fin du déploiement (état « Published »), puis ouvre
   https://bikebuildercustom.netlify.app/

## Vérifier que ça marche entre deux portables

1. Sur ton téléphone : ouvre le site, **Construire mon DH**, choisis ton
   pseudo, monte ton vélo, **Partager mon montage → Publier**.
2. Sur un autre portable (ou en navigation privée) : ouvre le même site,
   bouton **Communauté**. Ton montage doit apparaître, avec ton pseudo.
   Like-le et commente-le depuis l'autre portable : ça doit se voir des
   deux côtés après rechargement.

Si un bandeau rouge « Serveur communauté injoignable » apparaît, c'est que
le dossier déployé est incomplet (souvent : seul l'index a été déposé,
sans `netlify/functions/`). Redéploie le dossier complet.

## Ce qui est partagé, ce qui reste sur l'appareil

- **En ligne, partagé entre tous les riders** : pseudo unique (vérifié côté
  serveur, insensible à la casse), montages publiés, likes (un par pseudo),
  commentaires, suppression de tes propres montages/commentaires.
- **Sur ton appareil uniquement** : tes builds sauvegardés privés et ton
  montage en cours. Le pseudo est mémorisé sur l'appareil pour ne pas le
  redemander ; si tu changes de téléphone, tu devras prendre un nouveau
  pseudo (l'ancien reste réservé, c'est le principe du pseudo unique).

## Limites honnêtes

- Le stockage serveur est **Netlify Blobs**, inclus dans ton compte Netlify.
  Sur le plan gratuit, les limites Netlify s'appliquent (bande passante,
  minutes de fonctions, taille des blobs) : largement assez pour démarrer
  et pour une communauté de riders, à surveiller si le site explose.
- Toutes les données de la communauté vivent dans un seul document JSON
  côté serveur, écrit avec protection anti-écrasement. C'est adapté à une
  communauté qui démarre ; si un jour il y a des milliers de montages et
  de commentaires, il faudra passer à une vraie base de données.
- Les données ne sont pas sauvegardées ailleurs : pense à exporter le blob
  de temps en temps depuis Netlify (Data & Storage → Blobs) si la
  communauté grandit.
- Les liens marchands (Probikeshop, Alltricks…) demandent internet,
  comme avant.

## Contenu du dossier

- `index.html` — le site (accueil vidéo, pièces, peinture, communauté)
- `assets/` — les vraies photos des cadres/pièces et la vidéo d'accueil
- `netlify/functions/api.mjs` — le serveur (point d'entrée `/api/actions`)
- `netlify/functions/core.mjs` — la logique pseudo/communauté
- `netlify.toml` — configuration Netlify (redirection API, cache)
- `package.json` — dépendance serveur `@netlify/blobs`
