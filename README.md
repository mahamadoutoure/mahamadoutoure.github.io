# Gérer mon portfolio

Tu modifies ton site avec une interface : la page `admin.html`. Tu remplis des cases, tu vois le résultat en direct, puis tu publies.

## Ouvrir l'interface

- **Une fois en ligne** : ajoute `/admin.html` à l'adresse de ton site, par exemple `https://mahamadoutoure.github.io/admin.html`. Garde cette adresse dans tes favoris.
- **Sur ton ordinateur, avant la mise en ligne** : double-clique sur `admin.html`, dans le dossier décompressé.

Cette page est visible par tous, mais personne ne peut modifier ton site sans ta clé GitHub.

## Ce que tu veux faire

| Je veux | Où aller |
|---|---|
| Ajouter le lien d'Ankata | Projets, Ankata, « Lien du site » |
| Ajouter un projet | Projets, « Ajouter un projet » |
| Mettre une image dans un projet | Projets, ouvre le projet, « Choisir une image » |
| Changer la petite icône d'un projet | Projets, ouvre le projet, « Icône » |
| Ranger mes projets | Projets, « Monter », « Descendre » ou « Catégorie » |
| Changer ma photo | Accueil, « Changer l'image » |
| Passer de stage à alternance | Accueil, ouvre « Recherche » |
| Changer mon poste actuel | Accueil, ouvre « En ce moment » |
| Ajouter une expérience, une formation, un certificat | La partie du même nom |
| Montrer des photos (Coupe de France, robots...) | Réalisations : coche « Afficher cette partie », puis « Ajouter une réalisation » |
| Créer une nouvelle partie | Autres parties |
| Changer les liens, l'email, le téléphone | Liens et contact |
| Rendre un mot cliquable (STM32, Polybot, une école...) | Liens automatiques |
| Ajouter des liens « Pour en savoir plus » | Projets, ouvre le projet |
| Changer mon niveau en langue | Compétences, ouvre « Langues » |
| Remplacer « École » par « Entreprise » | Accueil, ouvre « École », change le titre et le texte |
| Changer les couleurs | Couleurs |

Les logos des technologies s'affichent tout seuls. Écris leurs noms séparés par des virgules, par exemple `Python, Django, Docker`. Logos disponibles : C, C++, Python, Django, JavaScript, TypeScript, HTML, CSS, React, Node.js, PHP, Flutter, Bootstrap, Firebase, Docker, Git, GitHub, Linux, MySQL, PostgreSQL, SQLite, STM32, ESP32, Arduino, Raspberry Pi, KiCad. Les autres noms s'affichent sans logo.

Chaque texte a une case FR et une case EN. Si tu laisses EN vide, le français s'affiche dans les deux langues.

## Publier avec le bouton « Publier »

La première fois, il te faut une clé GitHub :

1. Dans l'interface, clique sur **Publier**, puis sur **la page des clés GitHub**.
2. Donne un nom à la clé et choisis une date d'expiration.
3. **Repository access** : choisis **Only select repositories**, puis le dépôt de ton site.
4. **Permissions** : ajoute **Contents**, en **Read and write**.
5. Clique sur **Generate token**, copie la clé et colle-la dans l'interface.

Clique sur **Publier maintenant**. Le site est à jour en une ou deux minutes.

Ne donne ta clé à personne et ne l'écris jamais dans un fichier du site. Ne la retiens que sur ton propre appareil. En cas de doute, supprime-la sur GitHub et crées-en une autre.

## Publier sans clé

1. Clique sur **Télécharger** et enregistre les fichiers proposés.
2. Dans ton dépôt GitHub : **Add file**, **Upload files**, puis **Commit changes**.

Le nouveau `contenu.js` remplace l'ancien.

## Ajouter mon CV ou un document

- **Mon CV** : Liens et contact, « Mon CV », **Choisir un fichier**. Un bouton « Mon CV » apparaît en haut du site.
- **Un autre document** : Documents, **Ajouter un document**, puis **Choisir un fichier**.

PDF de préférence, 10 Mo maximum. Clique ensuite sur **Publier**.

Tout le monde peut lire ces fichiers. Retire ton adresse postale du CV, et ne mets jamais de carte d'identité, titre de séjour, RIB ou document privé. Un fichier publié reste dans ton dépôt GitHub, même si tu le retires dans l'interface.

## Apparaître sur Google

1. Ouvre `https://search.google.com/search-console` avec ton compte Google.
2. Choisis **Préfixe de l'URL** et écris `https://mahamadoutoure.github.io/`
3. Choisis **Fichier HTML**, télécharge le fichier et dépose-le dans ton dépôt GitHub. Puis clique sur **Valider**. Ne supprime jamais ce fichier.
4. Dans **Sitemaps**, écris `sitemap.xml` et envoie.
5. Dans **Inspection de l'URL**, colle l'adresse du site, puis clique sur **Demander une indexation**.

Mets aussi l'adresse du site sur ton LinkedIn, tes deux GitHub, ta chaîne YouTube et ton CV.

## En cas d'erreur

- **Je n'ai pas encore publié** : clique sur **Tout annuler**.
- **J'ai déjà publié** : sur GitHub, ouvre `contenu.js`, puis **History**, pour retrouver la version d'avant.
- **« Le contenu sur GitHub est différent »** : tu viens sûrement de publier. Attends deux minutes, recharge la page et recommence.

## Les fichiers du site

| Fichier | Rôle |
|---|---|
| `index.html` | le site |
| `admin.html` | l'interface pour modifier |
| `contenu.js` | tous les textes, liens et couleurs |
| `photo.jpg`, `cert-web.jpg`, `cert-python.jpg` | les images |
| `robots.txt`, `sitemap.xml` | pour Google |
