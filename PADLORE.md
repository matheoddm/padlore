# PADLORE — Thème Shopify

> Your Pad. Your Story.

Thème Shopify Online Store 2.0 de la marque PADLORE, basé sur le thème
officiel **Dawn 16.1.1** de Shopify (licence MIT, voir `LICENSE.md`).

## Origine du nom

- **PAD** : référence directe aux mouse pads et desk mats, donc aux produits.
- **LORE** : mot anglais évoquant les histoires, les légendes et les univers.
- D'où le slogan *Your Pad. Your Story.* : chaque tapis porte un univers.
  À réutiliser (avec accord) dans « Pourquoi PADLORE », la page About et le
  pied de page.

## Identité visuelle

| Rôle          | Couleur   |
|---------------|-----------|
| Noir profond  | `#12121A` |
| Violet        | `#8B5CF6` |
| Lavande       | `#D8D4E5` |
| Blanc         | `#FFFFFF` |
| Blanc cassé   | `#F7F7FA` |

- Titres : **Syne** (graisse 700). Textes : **Manrope** (400 / 700).
  Choisies à l'étape 3 (remplacent Sora + Inter). Licence SIL Open Font
  License 1.1 (gratuite, usage commercial autorisé). Fichiers hébergés dans
  le thème : `assets/padlore-syne-*.woff2`, `assets/padlore-manrope-*.woff2`,
  chargés par `snippets/padlore-fonts.liquid`. Les sélecteurs de police de
  l'éditeur Shopify n'ont donc plus d'effet.
- Titres de section en MAJUSCULES, noms de produits en casse normale.
- Boutons : violet `#8B5CF6` avec texte blanc sur les sections claires,
  boutons blancs avec texte noir sur les sections sombres et violettes.
  Forme arrondie (pilule), léger enfoncement au clic.
  Exception validée : dans le hero (fond noir), le bouton principal est violet
  `#8B5CF6` avec texte blanc (survol `#7C3AED`), le secondaire transparent à
  contour blanc.
- Hero : titre en majuscules Syne, « YOUR PAD. » en blanc et « YOUR STORY. »
  en violet (option « Last sentence of the heading in violet »), flèche → dans
  le bouton principal. Pas de surtitre.
- Menu ordinateur : trait violet sous le lien de la page active, qui
  apparaît aussi au survol.
  Note : le blanc sur `#8B5CF6` a un contraste de 4,2:1 (recommandation
  d'accessibilité : 4,5:1). Choix assumé par le propriétaire.
- Textes visibles du site : en anglais.

**Schémas de couleurs (éditeur Shopify)**

| Schéma   | Fond      | Texte     | Boutons                   | Usage                    |
|----------|-----------|-----------|---------------------------|--------------------------|
| scheme-1 | `#F7F7FA` | `#12121A` | violet, texte blanc       | sections claires (défaut)|
| scheme-2 | `#FFFFFF` | `#12121A` | violet, texte blanc       | cartes produit, fiches   |
| scheme-3 | `#12121A` | `#FFFFFF` | blanc, texte noir         | sections sombres         |
| scheme-4 | `#D8D4E5` | `#12121A` | violet, texte blanc       | mises en avant           |
| scheme-5 | `#8B5CF6` | `#FFFFFF` | blanc, texte noir         | bandeaux, appels à l'action |

Fichiers du style : `assets/padlore.css` (couche PADLORE au-dessus de
`base.css`) et `config/settings_data.json` (couleurs, arrondis).

## Direction artistique (validée)

« **Premium editorial lifestyle** », avec une légère touche gaming, jamais
l'inverse : la cible inclut télétravailleurs, créatifs, étudiants et amateurs
de beaux espaces de travail. Référence d'équilibre photo / typographie /
espace : la première maquette ChatGPT (hero texte à gauche, tapis à droite).
- Alternance sombre / clair : sections claires en **feuille arrondie posée sur
  la surface noire continue** (« le tapis sur le bureau »), sans dégradés
  artificiels ni vagues décoratives.
- Une seule section « forte » par écran ; violet = accent (boutons, liens,
  petits traits), pas un décor ; pas de surtitre ; pas de lettres en contour.
- Animations : apparition douce une seule fois, survols discrets réservés aux
  vrais pointeurs, équivalent au défilement sur téléphone, toujours
  `prefers-reduced-motion`. Aucune bibliothèque JS.
- Marges latérales téléphone : 24 px partout.
- Interdits commerciaux : faux avis, faux chiffres, fausse urgence, promesses
  non confirmées (livraison, caractéristiques, certifications).

## Boutique Shopify

- Boutique de **développement** (gratuite, programme Shopify Partners) :
  `padlore.myshopify.com`. Elle ne peut pas vendre ; elle sert à construire
  et tester le thème.
- Le thème est relié à GitHub (dépôt `matheoddm/padlore`, branche `main`)
  grâce à l'intégration GitHub de Shopify. Il apparaît sous le nom
  **padlore/main** et il est publié sur la boutique.
- La liaison fonctionne dans les deux sens :
  - chaque push sur `main` met à jour le thème sur Shopify ;
  - chaque modification faite dans l'éditeur de thème Shopify crée un
    commit automatique sur `main` (toujours récupérer ces commits avant de
    travailler).
  - Shopify ajoute un commentaire `/* ... */` en tête de
    `config/settings_data.json` et des fichiers `templates/*.json` : ces
    fichiers ne sont donc plus du JSON strict (retirer le commentaire avant
    de les lire avec un outil JSON, et le conserver en les réécrivant).
  - ⚠️ Conflit de synchronisation constaté le 23/11/2026 : en enregistrant
    dans l'éditeur juste après un push, Shopify a renvoyé sur GitHub son
    ancienne copie de `sections/padlore-collections.liquid` (annulant une
    modification). Règles : attendre 2 minutes après un push avant
    d'enregistrer dans l'éditeur ; Claude compare chaque commit « shopify[bot] »
    avec son dernier commit et restaure ce qui aurait été écrasé.
- Au lancement : création d'une vraie boutique (offre payante), reliée au
  même dépôt GitHub. Les produits seront transférés par export/import CSV.

## Décisions du projet

**Collections**

- Zen Japan
- Monochrome Flow
- Futuristic Gaming
- Celestial Dream
- Topographic Lines
- Personalized Mats

**Produits**

- Un produit Shopify par design.
- Une seule option : **Size** (30 tailles, prix différents par taille).
- Épaisseur unique : 2 mm pour l'instant (d'autres épaisseurs possibles plus
  tard, ajoutées comme seconde option).
- Tailles (cm), valables pour tous les tapis :
  25×20, 30×25, 35×25, 35×30, 45×30, 45×40, 45×45, 60×30, 60×35, 60×40,
  65×35, 70×30, 70×35, 70×40, 70×50, 80×30, 80×35, 80×40, 80×50, 80×55,
  90×30, 90×35, 90×40, 90×45, 90×50, 100×40, 100×50, 100×55, 120×50, 120×57.
- Prix : à définir à la fin du projet.

**Fabrication et personnalisation**

- Fournisseur via AliExpress, qui expédie directement au client depuis la
  Chine. Commandes passées manuellement par le propriétaire de la boutique.
- Tapis personnalisés : le client importe un JPG/PNG, le fichier est joint à
  la commande (propriété de ligne de commande, fonction native de Shopify).
  Aperçu 2D prévu dans une étape dédiée. Prix à définir.
- Les délais de livraison devront être clairement affichés.

**International**

- Entreprise basée en France.
- Lancement : pays anglophones, puis Europe.
- Site en anglais. Devises multiples via Shopify Markets. Langues
  européennes ajoutées plus tard avec l'application gratuite
  Translate & Adapt (Shopify).

## 📍 Point de reprise (mis à jour le 02/12/2026)

**Page d'accueil actuelle** (`templates/index.json`), de haut en bas :

| # | Section (fichier) | Fond | État |
|---|---|---|---|
| — | Bandeau + header (`header-group.json`, `sections/header.liquid`) | noir / blanc cassé | ✅ validé |
| 1 | Hero (`padlore-hero`) | noir | ✅ validé |
| 2 | Editorial Index « 30 Sizes / 6 Collections / Your Style » (`padlore-reassurance`, feuille posée) | blanc cassé | ✅ validé |
| 3 | Collections « Find your aesthetic. » (`padlore-collections`) | noir | ✅ validé |
| 4 | « Featured designs. » (`padlore-products`, feuille posée) | blanc cassé | ✅ validé |
| 5 | « Make it yours. » (`padlore-customize`) | noir | ✅ validé |
| 6 | « Find your fit. » (`padlore-size-guide`, feuille posée) | blanc cassé | ✅ validé (30/11/2026) |
| 7 | FAQ « Good to know. » (`padlore-faq`) | noir | ✅ validé (02/12/2026) |
| — | Pied de page « Premium Minimalist » (`padlore-footer`, groupe footer) : feuille arrondie sur noir à l'accueil, pleine largeur claire ailleurs | blanc cassé | ⏳ à valider sur la boutique |

**Fonctionnalités terminées** : style global (Syne/Manrope, schémas de
couleurs, boutons) ; header avec trait violet et logo texte ; hero avec images
ordinateur/téléphone ; index éditorial ; grille de 4 collections ; vitrine de
4 produits (prix Shopify réels, barre « View design », pastille « 30 Sizes »,
carte active sur téléphone) ; présentation de la personnalisation ; aperçu des
tailles réaliste (bureau IA 160 × 80 cm, tapis à l'échelle, clavier/souris
par-dessus, choix du design et de la taille, plusieurs formats par design).

**Fonctionnalités restantes** (dans l'ordre prévu)
1. ~~FAQ « Good to know. »~~ : faite le 30/11/2026 (à valider).
2. Pied de page et finalisation de l'accueil (phase 5 : liens, réseaux et
   paiements réels seulement, retrait newsletter, accessibilité, SEO, perf).
3. ~~Page complète « Size Guide »~~ : ✅ validée le 30/11/2026
   (`templates/page.size-guide.json`, lien « Size Guide » ajouté au menu).
   Mise à jour validée le 02/12/2026 : sélecteur cm | in (accueil + page) et
   bureau qui reste visible pendant qu'on parcourt les tailles (page).
4. Section « Pourquoi PADLORE » (reportée : attend la confirmation fournisseur
   sur bords cousus et base caoutchouc 2 mm ; idée : raconter l'origine du nom).
5. ~~Logo et favicon~~ (fait le 30/11/2026) ; pages produit et collection ; produit modèle 30 tailles
   (CSV) ; configurateur « Customize Your Mat » (import, aperçu 2D, fichier
   conservé dans la commande) ; livraison par pays et devises (passer en EUR) ;
   pages légales ; page About.

**Problèmes connus / points d'attention**
- Images provisoires : hero (design IA), formats Zen Japan découpés d'une
  planche ChatGPT (≈ 550–750 px : aperçu seulement, pas d'impression).
- Contraste du blanc sur `#8B5CF6` : 4,2:1 (choix assumé).
- Prix affichés en USD tant que la devise principale n'est pas changée.
- Le design s'adapte au format par recadrage : à aligner avec la façon dont le
  fournisseur imprime chaque taille (résolution, un fichier par format ?).
- Shopify refuse les schémas avec `"default": ""` (fichier non synchronisé) :
  toujours vérifier le journal « padlore/main ⌄ » après un envoi.

- FAQ : deux réponses à **vérifier avant le lancement** — « Can I upload my
  own design? » promet un aperçu avant commande (le configurateur n'existe pas
  encore) ; « How do I clean my desk mat? » affirme « water-resistant and
  machine washable » (à confirmer par le fournisseur). Délais de livraison
  également à reconfirmer.

**✅ To-do du fondateur (liste à jour au 02/12/2026, à relire à chaque reprise)**

Boutique / contenu
- **Page Customize** (02/12/2026) : importer `CUSTOM_DESK_MAT_IMPORT.csv`
  (colonne « Variant Price » à remplir avant), choisir ce produit dans la
  section « PADLORE Customize », assigner le modèle « customize » à la page
  Customize, puis commande test (paiement test Shopify) pour vérifier les
  fichiers reçus. Demander au fournisseur : résolution/DPI, fond perdu,
  marges, formats, poids max ; remplacer les seuils de qualité provisoires
  (150 / 100 ppi) et la limite de 20 Mo dans la section. Ajouter à la
  politique de confidentialité : les images importées sont stockées par
  Shopify (lien non public mais non supprimable).
- [ ] Créer les 6 collections et relier les 4 cartes de l'accueil.
- [ ] Ajouter des produits (4 pour « Featured designs. ») et, pour chaque
      design, le design à plat (+ autres formats) dans « Find your fit. ».
- [ ] Image pour « Make it yours. ».
- [ ] Confirmer avec le fournisseur : délais de livraison, « lavable en
      machine », matière / épaisseur.
- [ ] Toujours attendre 2 minutes après un envoi de Claude avant
      d'enregistrer dans l'éditeur.

Pied de page (02/12 : les 8 liens s'affichent ✅)
- [ ] Réseaux sociaux : Thèmes → Personnaliser → ⚙️ Paramètres du thème →
      Réseaux sociaux → coller les adresses Instagram / Facebook / TikTok /
      Pinterest (laisser vide un compte inexistant).
- [ ] Markets : ajouter les pays (France / UE, Royaume-Uni, États-Unis,
      Canada, Australie, Nouvelle-Zélande) + passer la devise en EUR. Cela fait
      apparaître le sélecteur pays/devise ET la bannière cookies
      (« Cookie Preferences »). Puis cliquer sur le lien pour vérifier qu'il
      ouvre bien le panneau Shopify.
- [ ] Bannière cookies : laissée en « paramètres automatisés » (Couleurs :
      Clair, Position : En bas, au centre). Adapter son texte (il parle de
      publicités) avant le lancement.
- [ ] Paiements (au lancement, avec SIREN + compte bancaire) : Paramètres →
      Paiements → Shopify Payments / PayPal ; les logos s'affichent seuls.
- [ ] Politiques « Retour et remboursement » et « Conditions de service » :
      une seule phrase provisoire pour l'instant, à remplacer par les vrais
      textes. Vérifier aussi « Politique d'expédition » et « Mention légale »
      (contenu provisoire ou automatique ?).
- [ ] « Coordonnées » (Paramètres → Politiques) : à remplir quand l'adresse et
      le SIREN seront connus.

Juridique / administratif avant le lancement (détails : `LEGAL_PREPARATION.md` §7)
- [ ] Statut juridique, SIREN, immatriculation, adresse pro, régime de TVA.
- [ ] E-mail + téléphone de contact pro ; directeur de la publication.
- [ ] Adhésion à un médiateur de la consommation.
- [ ] Nom / pays du fournisseur ; traitement des adresses et images clients.
- [ ] Qui paie les frais de retour et les droits de douane.
- [ ] Rédiger et relire : mentions légales, CGV (anglais + français),
      confidentialité, remboursement, expédition (brouillons :
      `LEGAL_DRAFTS.md`).
- [ ] Fonction de rétractation en ligne (obligatoire depuis le 19/06/2026) :
      étape à construire avec Claude.
- [ ] Pays EPR / éco-organisme (question au fournisseur).
- [ ] Le jour de l'ouverture (mot de passe retiré) : test PageSpeed Insights
      de l'accueil avec Claude.
- [ ] Peut-être plus tard : changer la police (voir « Changer de police »
      dans le journal du 02/12/2026).

**Prochaine étape** : réseaux sociaux du footer (dès que le fondateur a les
liens), puis finitions phase 5 (accessibilité, SEO, performance) ; plus tard :
Markets + EUR, page de rétractation, configurateur « Customize ».

## Feuille de route

Référence : `CAHIER_DES_CHARGES.md` (cahier des charges officiel V1).

| Étape | Contenu                                                        | État        |
|-------|----------------------------------------------------------------|-------------|
| 1     | Préparation technique (Dawn → PADLORE)                          | ✅ Terminé  |
| 2     | Boutique de développement + liaison GitHub                      | ✅ Terminé  |
| 3     | Style général (polices, couleurs, boutons)                      | ✅ Validé   |
| Accueil phase 1 | Bandeau d'annonce, header, hero                       | ✅ Validé (23/11/2026) |
| Accueil phase 2 | Réassurance (index éditorial), 4 collections, raccords | ✅ Validé (23/11/2026) |
| Accueil phase 3 | 4 produits, section personnalisation                  | ✅ Validé (25/11/2026) |
| Accueil phase 4 | Guide des tailles (fait, à valider), FAQ (à faire) ; « Pourquoi PADLORE » reportée | ⏳ En cours |
| Accueil phase 5 | Footer et finalisation                                | À faire     |
| Ensuite | Logo, pages produit/collections, configurateur, livraison/devises (passer en EUR), pages légales | À faire |

## Skills Claude (dossier `.claude/skills/`)

Instructions supplémentaires pour Claude Code. Shopify ignore ce dossier
(il ne fait pas partie du thème).

| Skill           | Utilité pour PADLORE                                              |
|-----------------|-------------------------------------------------------------------|
| `ui-ux-pro-max` | Bonnes pratiques UI/UX : accessibilité, responsive, typographie, animations, structure des pages |
| `brand`         | Identité de marque : ton des textes, règles d'utilisation du logo, cohérence |
| `emil-design-eng` | Finitions premium : survol, clic, détails qui rendent un site « haut de gamme » |
| `animate`       | Créer une animation : utile ou non, durée, courbe, sortie            |
| `animation-performance` | Animations fluides, sans saccades                            |
| `review-animations` | Relecture critique des animations avant validation               |
| `mobile-native` | Confort sur téléphone : zoom des champs, encoche, tap, carrousels    |
| `animation-vocabulary` | Retrouver le nom exact d'un effet décrit avec des mots simples |
| `learn-taste`   | Transformer tes corrections de design en règles écrites (`DESIGN.md`) |
| `impeccable`    | Direction artistique : critique, audit (accessibilité, responsive), finitions, `PRODUCT.md` / `DESIGN.md` |

Sources (licence MIT, fichiers texte uniquement) :

- pack « UI UX Pro Max » (Next Level Builder) : `ui-ux-pro-max`, `brand`.
  Tests internes retirés. Non installées : `design`, `design-system`,
  `ui-styling`, `banner-design`, `slides` (autres outils comme Tailwind/React,
  présentations, ou services d'IA payants avec clé API).
- pack « Skills » d'Emil Kowalski : les 7 autres skills ci-dessus.
  Non installées : `animate-expo`, `ask-sonner`, `write-swift`, `gestures`,
  `apple-design`, `pick-ui-library`, `prototype`, `ask-emil`, `break-ui`,
  `choreograph`, `find-animation-opportunities`, `improve-animations`,
  `remove-animations` (applications mobiles, React, Swift, ou doublons).
- « Impeccable » (Paul Bakaus, licence Apache 2.0) : `impeccable`.
  Son moteur (programme téléchargé depuis GitHub au premier lancement) et
  ses « hooks » automatiques ne sont **pas activés** : la skill est utilisée
  en mode lecture (fichiers de référence + `PRODUCT.md` / `DESIGN.md`).
  Ne pas les activer sans l'accord du propriétaire du projet.

**Règles de priorité :**

1. Les décisions de ce guide (couleurs, polices, règles du projet) passent
   toujours avant les recommandations des skills.
2. Ne jamais laisser un script de skill écrire dans `assets/` : ce dossier
   est envoyé sur Shopify.
3. Les règles de travail passent avant l'ambition des skills : une étape à
   la fois, pas de design sans accord, rien de payant.

## Structure du thème

| Dossier      | Rôle                                                              |
|--------------|-------------------------------------------------------------------|
| `layout/`    | Gabarit général de toutes les pages (`theme.liquid`)              |
| `templates/` | Une page par type (accueil, produit, collection, panier…), en JSON |
| `sections/`  | Blocs de page modifiables depuis l'éditeur Shopify                |
| `snippets/`  | Petits morceaux de code réutilisables                             |
| `assets/`    | CSS, JavaScript, images, icônes                                   |
| `config/`    | Réglages du thème (`settings_schema.json`, `settings_data.json`)  |
| `locales/`   | Traductions des textes du thème                                   |

## Commandes utiles (Shopify CLI)

Vérifier le code du thème (fonctionne sans boutique) :

    shopify theme check

Aperçu en direct sur une boutique de développement (nécessite une boutique) :

    shopify theme dev --store nom-de-la-boutique.myshopify.com

Envoyer le thème vers la boutique (non publié) :

    shopify theme push --unpublished --store nom-de-la-boutique.myshopify.com

## Mises à jour de Dawn

Le dépôt officiel de Dawn est enregistré sous le nom `upstream`.
Les mises à jour de Dawn pourront être récupérées plus tard, avec précaution.

## Journal des étapes

- **Étape 1** — Préparation technique : copie de Dawn 16.1.1, renommage du
  thème en PADLORE, retrait des fichiers internes GitHub de Shopify.
  Aucun changement de design.
- **Étape 2** — Création de la boutique de développement
  `padlore.myshopify.com`, liaison du thème avec GitHub (branche `main`) et
  publication du thème padlore/main. Décisions du projet notées ci-dessus.
  Aucun changement de design.
- **Étape 3** — Style général : polices Syne + Manrope hébergées dans le
  thème, 5 schémas de couleurs PADLORE, boutons arrondis avec retour au clic,
  titres de section en majuscules, arrondis des cartes, champs et images.
  Pas de changement de mise en page (accueil, en-tête, pied de page).
- **Accueil phase 1** — Bandeau d'annonce (noir, texte modifiable), header
  (logo texte, icône compte désactivable et masquée, un seul H1 sur l'accueil),
  nouvelle section `padlore-hero` (images desktop/mobile optionnelles, H1,
  sous-titre, 2 boutons, voile sombre réglable, animation d'entrée discrète).
  Cahier des charges enregistré dans `CAHIER_DES_CHARGES.md`.
  Corrections après revue : logo texte centré sur mobile, hero en mise en
  page « texte à gauche, image à droite » sur ordinateur (image en fond sur
  mobile), slogan sur deux lignes, bouton principal violet. Visuels du hero
  à fournir par le fondateur.
  Visuels ajoutés (provisoires : design Zen Japan généré, à remplacer par un
  vrai design PADLORE) : `padlore-hero-desktop-zen-japan.png` (1672 × 941,
  point focal sur le tapis) et `padlore-hero-mobile-zen-japan.png`.
  Disposition responsive du hero : téléphone et tablette = image entière en
  haut puis texte dessous ; ordinateur = texte à gauche, image à droite.
  Réglage « Mobile: move text up over the image » (48 % par défaut).
- **Accueil phase 1 validée** le 23/11/2026 par le fondateur. Points reportés :
  image du hero provisoire (à remplacer par un vrai design, idéalement
  ≥ 2400 px), logo et favicon, section « Featured products » de Dawn
  (remplacée en phase 3), devise principale en EUR, titre et description SEO
  de la boutique (phase 5).
- **Accueil phase 2 — réassurance (v2, « Kinetic Index »)** : première version
  (3 colonnes avec icônes) refusée car trop « thème Shopify ». Nouvelle
  direction choisie par Claude (liberté créative donnée par le fondateur) :
  index typographique en Syne géant. Contenu : « 30 Sizes — Find your fit »,
  « 6 Collections — Explore your style » (lien /collections), « Your Style —
  Make it personal » (lien page Customize). Mot en violet réglable par ligne.
  Mouvement : lignes révélées une fois au défilement, la ligne au centre de
  l'écran se remplit (contour → plein), remplissage au survol sur ordinateur.
  Sans JS, avec animations réduites ou dans l'éditeur : titres pleins, statiques.
  Fichiers : `sections/padlore-reassurance.liquid`,
  `assets/section-padlore-reassurance.css`, `assets/padlore-kinetic-index.js`.
  Chiffres des titres Syne en style classique (`lining-nums`).
- **Kinetic Index validé** par le fondateur et le chef de projet (style
  éditorial, grandes typographies Syne, survol, accents violets).
- **Accueil phase 2 — collections** (« Find your aesthetic. ») : section
  `padlore-collections`, fond noir (validé, au lieu du blanc cassé du cahier,
  pour l'alternance sombre/clair). 4 cartes égales (choix « A' » d'après la
  maquette initiale), format 4:5, image du bloc ou de la collection, sinon carte
  sombre neutre (aucune fausse image). Survol : zoom lent, liseré violet, flèche
  ronde violette. Téléphone : rangée défilante avec trait de progression.
  Apparition des cartes une fois au défilement. Fichiers :
  `sections/padlore-collections.liquid`, `assets/section-padlore-collections.css`,
  `assets/padlore-collections.js`. Note : Dawn masque les `div` vides
  (`div:empty`), d'où une règle dédiée pour la carte sans image.
- **Rééquilibrage « premium editorial lifestyle »** (demande du fondateur et du
  chef de projet : moins futuriste/gaming, cible aussi télétravailleurs,
  créatifs, étudiants). Hero inchangé. Index : section « PADLORE Editorial
  Index » (titres Syne 600 en casse normale ~30 px, plus de contours ni de
  remplissage, hauteur réduite, violet limité au petit trait et à la flèche,
  survol discret, apparition douce). Collections : fond blanc cassé, titre plus
  petit sans mot violet, dégradé réduit pour laisser l'art visible, ombre
  légère, survol sans liseré (flèche qui devient blanche), carte sans image en
  lavande. Règle pour la suite : une seule section « forte » par écran, le
  violet reste un accent.
- **Accueil phase 2 validée** le 23/11/2026, avec une seule demande : garder
  l'alternance sombre/clair. Collections remises sur fond noir (scheme-3),
  tout le reste inchangé. Ordre actuel : hero (noir) → index (blanc cassé) →
  collections (noir). Reste à faire par le fondateur : créer les collections
  et la page « Size Guide », relier les cartes et la ligne « 30 Sizes ».
- **Raccords entre sections — solution « Le tapis sur le bureau »** (validée par
  le fondateur) : le hero et les collections forment une seule surface noire
  continue ; la bande blanc cassé de l'index devient une feuille arrondie posée
  dessus (cadre `padlore-index-frame--sheet`, fond scheme-3 autour), qui
  chevauche légèrement le bas du hero (-1,2 rem téléphone, -2 rem tablette,
  -5,6 rem ordinateur) et se pose en glissant à l'apparition. Bas de la photo du
  hero en fondu sur ordinateur. Réglages dans l'éditeur : « Layout » (feuille ou
  bande pleine largeur) et « Background around the sheet ».
- Ajustement : sur ordinateur, la feuille ne chevauche plus la photo du hero
  (espace noir de 4 rem au-dessus) ; le chevauchement léger est conservé sur
  téléphone et tablette, où il ne touche que la zone de texte.
- **Accueil phase 3 (direction A)** : section `padlore-products` (« The edit. »,
  feuille blanc cassé posée sur le noir, 4 cartes carrées égales, nom + vrai
  prix Shopify avec « From » si les tailles ont des prix différents, 2e image au
  survol, emplacements vides visibles seulement dans l'éditeur, section masquée
  sur la boutique tant qu'aucun produit n'est choisi) et section
  `padlore-customize` (« Make it yours. », fond noir, image à gauche, 3 étapes
  Upload / Preview / Create en blocs, bouton violet vers la page Customize ;
  sans image : texte seul centré). Présentation seulement : le configurateur
  reste un chantier distinct. Script commun d'apparition : `assets/padlore-reveal.js`.
  La section « Featured products » de Dawn a été retirée de l'accueil.
- **À faire plus tard (idée validée)** : préparer un produit « modèle » avec les
  30 tailles (fichier CSV d'import Shopify, statut Brouillon), puis le dupliquer
  pour chaque design (bouton « Dupliquer » de Shopify, sans copier les images).
  Questions à trancher : grille de prix (ou prix provisoire unique) et nom du
  produit modèle.
- Téléphone : marge latérale unifiée à 2,4 rem (24 px) pour l'index, les
  collections, les produits et la personnalisation (tout le texte aligné).
- Section produits renommée (25/11/2026, choix du fondateur et du chef de
  projet) : « FEATURED DESIGNS. » / « Discover artistic desk mats made to match
  your style. » (remplace « The edit. », jugé peu compréhensible).
- « Featured designs. » : en-tête centré avec bouton violet « Shop All Mats »
  (version proposée par le chef de projet, choisie par le fondateur ; réglage
  « Header style » pour revenir à la version titre à gauche / lien à droite).
- Hero : marge latérale de 24 px sur téléphone, comme les autres sections.
- « Featured designs. » retravaillée (25/11/2026, demande du fondateur : plus
  de personnalité et d'effets, en gardant les 4 produits côte à côte) :
  lueur lavande en haut de la feuille, cartes 4:5 avec ombre longue,
  numéros 01–04 et fine ligne au-dessus du nom ; survol : la carte se soulève,
  zoom lent, 2e image, rond blanc avec flèche, ligne qui devient violette,
  numéro violet ; apparition décalée avec dévoilement par masque ; téléphone :
  rangée défilante avec compteur « 01 — 04 » et barre violette, flèche toujours
  visible et retour au toucher. Script : `assets/padlore-products.js`.
  Directions « Gallery Wall » et « Spotlight » proposées puis écartées.
- « Featured designs. » : moins de blanc en haut et en bas (marges 88 → 56 px,
  écart titre/produits 5,6 → 4 rem). Le centrage automatique pour moins de
  4 produits a été annulé à la demande du fondateur.
- « Featured designs. » : effet de survol n° 3 choisi par le fondateur — barre
  givrée « View design → » qui monte en bas de l'image et pastille « 30 Sizes »
  en haut (ordinateur uniquement ; remplace le rond fléché sur ordinateur, le
  rond reste sur téléphone). Textes réglables dans l'éditeur (« Hover bar
  label », « Hover badge » ; vide = masqué). La pastille ne doit afficher
  qu'une information vraie pour tous les produits.
- Téléphone : la carte arrêtée dans la rangée défilante devient « active » et
  affiche la même barre « View design → », la pastille « 30 Sizes », la ligne
  et le numéro violets (équivalent tactile du survol).
- **Accueil phase 3 validée** le 25/11/2026 (« Featured designs. » + « Make it
  yours. »). Contrôle complet : theme check 0 erreur, JSON/JS/CSS valides,
  simulation à 360–1920 px avec et sans animations sans problème.
- ⚠️ **Cause trouvée (25/11/2026)** des écarts entre GitHub et la boutique :
  Shopify refusait `sections/padlore-collections.liquid` (« Invalid schema:
  setting heading_accent default can't be blank ») et gardait l'ancienne
  version. Règle : **jamais de `"default": ""`** dans un schéma de section
  (omettre la clé). Pour vérifier une synchronisation : Boutique en ligne →
  Thèmes → bouton « padlore/main ⌄ » → journaux de l'intégration GitHub.
- Décision (25/11/2026) : la section « Pourquoi PADLORE » est **reportée**
  (en attente de la confirmation fournisseur sur les bords cousus et la base
  caoutchouc 2 mm ; idée : y raconter l'origine du nom). Prochaine étape :
  aperçu du guide des tailles + FAQ (proposer deux directions avant de coder).
- **« Find your fit. » (section `padlore-size-guide`, 30/11/2026)** : bureau vu
  de dessus généré par IA (standard 160 × 80 cm, image 2:1), tapis dessiné à
  l'échelle avec bordure cousue et ombre, clavier (44 × 13,1 cm) et souris
  (6,4 × 12 cm) détourés posés par-dessus ; un tapis de souris (< 50 cm) se
  place sous la souris. Le client choisit un **design** (blocs produits : image
  du bloc, sinon **dernière image du produit = design à plat**) et une **taille**
  (réglage « Sizes », une par ligne « 80x30 | Desk mat »). Images :
  `assets/padlore-sg-desk.webp`, `padlore-sg-kb.webp`, `padlore-sg-mouse.webp`
  (fonds en damier retirés). Script : `assets/padlore-size-guide.js`.
  Bouton vers `/pages/size-guide`. Prévu ensuite : la même chose en page
  complète (tous les designs, 30 tailles).
- « Find your fit. » : taille affichée par défaut = **80 × 30** (réglage « Size
  shown first » ; si la taille n'est pas dans la liste, la première est prise).
- « Find your fit. » : design **Zen Japan** ajouté (premier de la liste). Il a été
  extrait de la photo de la bannière et redressé à plat (correction de
  perspective) : `assets/padlore-design-zen-japan.webp`. Option de bloc
  « PADLORE design included in the theme » (utilisée seulement sans produit ni
  image). Remplacé le 30/11/2026 par le vrai design à plat fourni par le
  fondateur (2000 × 667 px).
- « Find your fit. » : **plusieurs formats par design**. L'aperçu choisit
  automatiquement l'image dont la proportion est la plus proche de la taille
  sélectionnée. Zen Japan : 7 formats intégrés au thème
  (`assets/padlore-design-zen-japan-r97/r154/r182/r230/r282/r336.webp` + le
  3:1 principal), découpés d'une planche générée par ChatGPT (≈ 550–750 px de
  large : suffisant pour l'aperçu, pas pour l'impression). Blocs : champs
  « Format 2 » à « Format 6 » pour les autres designs.
- **Page « Size Guide »** (`templates/page.size-guide.json`, 30/11/2026) : même
  section `padlore-size-guide` en disposition « stacked » (grand bureau en
  haut), titre en H1, 30 tailles groupées (lignes « # Mouse pads » etc. dans le
  réglage Sizes), sélecteur « My desk » 120/140/160/180 cm, tableau « All
  sizes » (ce qui tient sur chaque taille ; un clic affiche la taille sur le
  bureau), bouton « Shop all mats ». Jusqu'à 12 designs.
- Size guide : **choix en deux niveaux** — « Collection » (famille) puis
  « Design ». Deux types de blocs : « Family (collection) » (tous les produits
  d'une collection Shopify, jusqu'à 12, dernière image = design à plat) et
  « Design » (un design, avec un champ « Family »). Logique dans
  `snippets/padlore-sg-designs.liquid` (rendu 3 fois : calques, vignettes,
  onglets de familles). La page Size Guide contient pour l'instant Zen Japan
  (Fuji Blossom + Kyoto Mist) et Monochrome Flow (Silent Forest).
- **Logo et favicon** (30/11/2026, fichiers du fondateur : « padlore » en
  minuscules, le « o » est une souris violette). Intégrés au thème :
  `assets/padlore-logo-dark.png` (en-tête, 150 px ordinateur / 116 px téléphone),
  `assets/padlore-logo-light.png` (version blanche, prévue pour le pied de page),
  `assets/padlore-favicon.png` + `padlore-apple-touch-icon.png` (icône violette).
  Ils s'affichent automatiquement ; un logo ou un favicon choisi dans l'éditeur
  Shopify les remplace.
- **FAQ « Good to know. »** (`padlore-faq`, 30/11/2026) : accordéon natif
  (`details`), une seule question ouverte à la fois, réponses en texte riche,
  données structurées FAQPage pour Google. Lien « View All FAQs » masqué tant
  qu'aucune page FAQ n'existe.
- **Délais confirmés par le fournisseur (30/11/2026)** — livraison après
  expédition : Royaume-Uni 6–9 j ; États-Unis/Canada 10–15 j ; Australie/
  Nouvelle-Zélande 7–12 j ; UE 7–12 j ; Japon/Corée 4–6 j ; Moyen-Orient
  10–15 j ; Amérique du Sud 10 j à 1 mois. Préparation annoncée : **2 à 5 jours
  ouvrés** (fabrication 2–3 j + passage de commande). Point ouvert : le
  fournisseur mentionne 3 pays exigeant un EPR coûteux (pays à identifier).
- **FAQ finalisée (02/12/2026)** : 5 questions définitives fournies par le
  fondateur, toutes fermées par défaut, ouverture/fermeture animée en hauteur
  (Web Animations API, `assets/padlore-faq.js`), une seule ouverte à la fois,
  icône + → − pilotée par la classe `is-open`. Lien « Still have questions?
  Contact us → » sous les questions (page Contact Shopify, réglable). Textes en
  réglages de section : compatibles Translate & Adapt.
- **Pied de page** (`sections/padlore-footer.liquid`, 02/12/2026, direction A
  « Editorial signature » choisie par Claude à la demande du fondateur) : logo
  blanc + slogan + icônes Instagram/Facebook/TikTok (seulement si le lien est
  renseigné dans Paramètres du thème → Réseaux sociaux), 3 colonnes Shop /
  PADLORE / Legal (menus Shopify au choix, sinon liens par défaut ; Legal =
  uniquement les politiques créées), © année + moyens de paiement réellement
  activés. Newsletter de Dawn retirée (le fichier `sections/footer.liquid` de
  Dawn reste disponible mais n'est plus utilisé).
- **Pied de page refait** (02/12/2026, direction A « Premium Minimalist »
  validée par le fondateur et ChatGPT) : feuille blanc cassé arrondie posée sur
  le noir (comme l'index), tout centré : logo foncé + slogan, icônes officielles
  Instagram/Facebook/TikTok/Pinterest (masquées sans lien ; survol violet +
  léger soulèvement), ligne About Us / Contact Us / Size Guide / Shipping &
  Delivery / Returns & Refunds entre deux filets, ligne légale discrète
  (Privacy / Terms / Legal Notice + « Cookie preferences » seulement si la
  bannière cookies Shopify est active), logos de paiement Shopify réels, ©
  année + nom, sélecteurs Shopify Markets pays/devise et langue (seulement si
  plusieurs), bouton « retour en haut » (défilement doux). Liens : menus
  Shopify au choix, sinon liens par défaut qui n'apparaissent que si la page ou
  la politique existe. Libellés par défaut dans `locales/en.default.json`
  (`padlore.footer.*`, traduisibles). Apparition douce au scroll. Fichiers :
  `sections/padlore-footer.liquid`, `assets/section-padlore-footer.css`,
  `assets/padlore-footer.js`, `sections/footer-group.json`, locales.
- **Footer finalisé** (02/12/2026) : un seul composant, deux intégrations
  choisies par modèle de page — feuille arrondie sur fond noir (accueil, et
  futurs modèles sombres listés dans le réglage « Dark templates ») ; pleine
  largeur claire avec filet + légère teinte ailleurs (aucune ombre ni cadre).
  Logo agrandi (160/200 px), espacements réduits, séparateurs limités à 800 px,
  textes secondaires plus contrastés. Ligne légale : Legal Notice, Terms of
  Sale, Privacy Policy, Cookie Preferences (politique Shopify ou page du même
  identifiant ; CGV → repli sur « Terms of service »). Préparation juridique :
  `LEGAL_PREPARATION.md` (structures, `[À COMPLÉTER]`, `[À VÉRIFIER]`,
  checklist). Sources officielles inaccessibles depuis la session (réseau).
- **Finitions accueil — phase 5, partie 1** (02/12/2026, sur audit validé) :
  boutons violets en #7C3AED (survol #6D28D9) pour un contraste AA de 5,7
  (option A choisie ; les titres et accents restent #8B5CF6) — schémas de
  couleurs + boutons hero / customize / products / size guide ; petit texte
  violet du Size Guide en #7C3AED ; `theme-color` = #12121A ; données
  Organization pour Google (vrai logo + seulement les réseaux renseignés) ;
  design Zen Japan du Size Guide allégé (205 → 135 Ko) + miniature dédiée
  (9 Ko). Côté Shopify (fait par le fondateur) : titre, méta-description,
  image de partage, texte alternatif du hero.
- **Page d'accueil validée par le fondateur** (02/12/2026). Il pourrait
  changer de police plus tard. **Changer de police** : remplacer les fichiers
  woff2 + les noms dans `snippets/padlore-fonts.liquid` (tout le thème suit
  via `--font-heading-family` / `--font-body-family`) ; puis revoir les
  tailles des grands titres (réglées pour la Syne, très large), retirer
  `font-variant-numeric: lining-nums` si la nouvelle police n'en a pas
  besoin, et contrôler chaque section en simulation. Une seule étape.
- **Page Contact** (02/12/2026, direction A « Éditorial en deux colonnes »
  validée) : `sections/padlore-contact.liquid` + `assets/section-padlore-contact.css`,
  modèle `templates/page.contact.json` (remplace main-page + contact-form de
  Dawn). H1 « Get in touch. » (accent violet), intro, promesse « We reply
  within 24 hours. » (confirmée par le fondateur), 3 raccourcis (blocs :
  Shipping, Size Guide, Returns), formulaire Shopify natif dans une carte
  blanche (Name, Email*, Topic, Order number, Message*), message de succès et
  d'erreur, note RGPD + lien Privacy Policy. Champs en 16 px (pas de zoom sur
  téléphone). Footer : teinte des pages claires corrigée (background-attachment
  fixe de Dawn) + padlore-reveal.js chargé par le footer et le contact.
- **Page About** (02/12/2026, structure « magazine de la marque » validée) :
  `sections/padlore-about.liquid` + `assets/section-padlore-about.css`, modèle
  `templates/page.about.json`. 6 blocs déplaçables : intro sombre (H1 « Every
  desk tells a story. » + bandeau design Zen Japan), manifeste sur feuille
  claire (2e phrase qui s'éclaire), PAD. / LORE. + slogan, index 01–05 (faits
  validés par le fondateur uniquement), image « A desk you're happy to sit
  at. » (photo du hero en attendant une image dédiée), fin sombre avec
  « Explore the collections » (+ « Create your own » caché tant que la page
  Customize n'existe pas). Footer en mode feuille sur ce modèle
  (`sheet_templates: page.about`). Pas de prénom / photo du fondateur.
- **Pages Contact et About validées par le fondateur** (02/12/2026 ; About :
  « juste génial »). Modèles assignés dans Shopify (contact, about). Leçon :
  si Shopify refuse une section, le modèle JSON qui l'utilise est refusé aussi
  → après correction, renvoyer aussi le modèle (le modifier légèrement).
  Prochaine étape : produits test par le fondateur, puis page Collection,
  fiche produit, Customize.
- **Size Guide : pouces + aperçu fixe** (02/12/2026, maquette vidéo validée) :
  sélecteur « cm | in » (réglages « Units » de la section) ; automatique :
  pouces pour les États-Unis (`localization.country`, effectif avec Markets)
  ou navigateur en-US sur un fuseau horaire américain, cm ailleurs ; choix du
  visiteur mémorisé (localStorage `padlore-unit`) et partagé entre accueil et
  page. Pastilles, largeurs de bureau, étiquette et légende suivent l'unité ;
  le tableau affiche les deux (unité choisie en grand). Nouvelle disposition
  « Desk stays in view (Size Guide page) » (`arrangement: sticky`) : bureau
  fixe à gauche sur ordinateur, collé en haut sur téléphone (sous le header
  Dawn quand il réapparaît) ; le tableau remplace les 30 pastilles sur cette
  page. Nouveau snippet `padlore-sg-in.liquid` (cm → pouces, 1 décimale).
  Accueil : seulement le sélecteur ajouté.
- **Page Customize « Create your mat. »** (02/12/2026, maquette vidéo validée :
  « juste incroyable ») : `sections/padlore-customizer.liquid`,
  `assets/section-padlore-customizer.css`, `assets/padlore-customizer.js`,
  modèle `templates/page.customize.json`, textes techniques dans
  `locales/en.default.json` (`padlore.customizer.*`, pour rester sous 40
  réglages). Bureau du Size Guide (échelle fixe 160 cm), Desk / Design
  preview, 4 étapes (upload glisser-déposer / galerie, 30 tailles = vraies
  variantes du produit choisi avec prix Shopify, cm | in partagé, déplacer /
  pincer / zoom / flèches / rotation 90° / centrer / réinitialiser, revue avec
  qualité, case de confirmation, Add to cart). Image toujours en « cover »,
  jamais déformée. Qualité = pixels utilisés sur la largeur / pouces (seuils
  provisoires réglables). Ajout au panier : fichier d'impression généré depuis
  l'ORIGINAL (recadrage + rotation, jamais agrandi, max 16,7 Mpx pour iPhone,
  JPEG 95 %), original, aperçu 800 px et réglages en propriétés cachées
  (`_Print file`, `_Original`, `_Preview`, `_Settings`) via `/cart/add.js`.
  **Non testé sur la boutique** : commande test à faire. Recherches : limite
  ~20 Mo par fichier (non officielle), fichiers publics par lien et non
  supprimables. Reste : aperçu dans le panier + « Edit design », masquer le
  produit du catalogue. Fichier d'import produit : `CUSTOM_DESK_MAT_IMPORT.csv`.
  Theme Check mis à jour : 27 avertissements hérités de Dawn (0 erreur).
