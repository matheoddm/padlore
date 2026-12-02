# PADLORE — Préparation juridique (structure, PAS de textes définitifs)

> Document de travail interne (non publié sur le site). Il prépare la
> structure des pages légales et liste les informations manquantes.
> **Aucune information sur l'entreprise, le fournisseur ou le médiateur n'est
> inventée** : tout ce qui manque est marqué `[À COMPLÉTER]`.
> Les points marqués `[À VÉRIFIER]` viennent de connaissances générales ou de
> recherches web : les pages officielles (service-public.gouv.fr, cnil.fr,
> shopify.dev) n'ont pas pu être ouvertes depuis la session de travail
> (réseau bloqué). **À faire relire et valider avant le lancement commercial**
> (juriste / CCI / expert-comptable).

Sources de référence fournies par le fondateur :
- Mentions obligatoires d'un site : https://entreprendre.service-public.gouv.fr/vosdroits/F23455
- https://entreprendre.service-public.gouv.fr/vosdroits/F33527
- https://entreprendre.service-public.gouv.fr/vosdroits/F33338
- Cookies (CNIL) : https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi

Langue : le site est en anglais, mais un contrat conclu avec un consommateur
français doit être disponible **en français** `[À VÉRIFIER]` → prévoir les CGV
(et idéalement les autres pages légales) en français via Translate & Adapt.

---

## 1. Où mettre chaque page dans Shopify (fonctions natives)

| Lien du footer | Où le créer | Adresse obtenue | Le footer le trouve via |
|---|---|---|---|
| Shipping & Delivery | Paramètres → Politiques → Politique d'expédition | `/policies/shipping-policy` | `shop.shipping_policy` |
| Returns & Refunds | Paramètres → Politiques → Politique de remboursement | `/policies/refund-policy` | `shop.refund_policy` |
| Privacy Policy | Paramètres → Politiques → Politique de confidentialité | `/policies/privacy-policy` | `shop.privacy_policy` |
| Terms of Sale (CGV) | Page « Terms of Sale », identifiant `terms-of-sale` (ou politique Shopify « Terms of sale » si proposée ; à défaut « Conditions d'utilisation ») | `/pages/terms-of-sale` | politique `terms-of-sale` → page → `shop.terms_of_service` |
| Legal Notice (mentions légales) | Politique Shopify « Legal notice » si proposée, sinon page identifiant `legal-notice` | `/policies/legal-notice` ou `/pages/legal-notice` | politique → page |
| Cookie Preferences | Paramètres → Confidentialité client → Bannière de cookies (activer) | — (ouvre le panneau Shopify) | `window.privacyBanner.showPreferences()` |
| About Us | Boutique en ligne → Pages, identifiant `about` | `/pages/about` | `pages['about']` |
| Contact Us | Pages, identifiant `contact`, modèle `page.contact` | `/pages/contact` | `pages['contact']` |
| Size Guide | déjà prévue : identifiant `size-guide`, modèle `page.size-guide` | `/pages/size-guide` | `pages['size-guide']` |

Chaque lien n'apparaît que si la page / politique existe (pas de lien mort).
Pour choisir soi-même les liens (et les traduire) : Navigation → créer les
menus « Footer » et « Footer legal », puis les choisir dans l'éditeur de thème
(PADLORE Footer → Information menu / Legal menu).

---

## 2. Mentions légales (Legal Notice) — structure

1. **Éditeur du site**
   - Statut juridique : `[À COMPLÉTER : micro-entreprise / EI / SASU / EURL / …]`
   - Si entrepreneur individuel : nom, prénom `[À COMPLÉTER]`
   - Si société : dénomination sociale, forme, montant du capital `[À COMPLÉTER]`
   - Adresse professionnelle / siège social `[À COMPLÉTER]` (domiciliation possible)
   - SIREN / SIRET `[À COMPLÉTER]` ; immatriculation (RNE / RCS + ville) `[À COMPLÉTER]`
   - N° de TVA intracommunautaire `[À COMPLÉTER ou mention « TVA non applicable, art. 293 B du CGI » si franchise en base — À VÉRIFIER avec le statut]`
   - E-mail et téléphone de contact `[À COMPLÉTER]`
2. **Directeur / responsable de la publication** `[À COMPLÉTER]`
3. **Hébergeur** : Shopify — dénomination, adresse et téléphone exacts `[À VÉRIFIER sur les documents légaux Shopify applicables aux marchands UE]`
4. **Propriété intellectuelle** (designs PADLORE, logo, photos) — texte à rédiger
5. **Autres mentions selon le statut** `[À VÉRIFIER : activité réglementée ? non a priori]`

## 3. Conditions générales de vente (Terms of Sale) — structure

1. Identification du vendeur (renvoi aux mentions légales)
2. Champ d'application : vente **B2C en ligne**, pays desservis `[À COMPLÉTER : liste des pays / Markets]`
3. Produits : tapis de souris et tapis de bureau ; caractéristiques essentielles (matière, épaisseur, tailles) `[À COMPLÉTER — à confirmer par le fournisseur]`
4. **Deux catégories de produits** (point clé) :
   - *Designs PADLORE du catalogue* (choix d'un design et d'une taille dans une liste) → **droit de rétractation applicable** `[À VÉRIFIER : le simple choix d'une taille parmi des options standard n'est en principe pas une « personnalisation »]`
   - *Produits réellement personnalisés* (image importée par le client, « Customize ») → exception au droit de rétractation pour les biens « confectionnés selon les spécifications du consommateur ou nettement personnalisés » `[À VÉRIFIER : art. L221-28 3° C. conso]`
5. Commande : étapes, récapitulatif, confirmation par e-mail, langue du contrat
6. Prix : en devise affichée, TTC, taxes et droits de douane hors UE (qui les paie ?) `[À COMPLÉTER]`, frais de livraison affichés avant validation
7. Paiement : moyens acceptés (ceux activés dans Shopify Payments), moment du débit, sécurité
8. Livraison : zones, délais (production 2–5 jours ouvrés + délais transporteur par zone, déjà dans la FAQ — **à reconfirmer**), transfert des risques, retard / non-livraison `[À VÉRIFIER : délai légal par défaut de 30 jours si aucun délai n'est indiqué]`
9. **Droit de rétractation** : délai de 14 jours `[À VÉRIFIER]`, point de départ, modalités, frais de retour (à la charge de qui ?) `[À COMPLÉTER]`, remboursement sous 14 jours `[À VÉRIFIER]`, **formulaire type de rétractation** (modèle officiel en annexe du Code de la consommation) `[À VÉRIFIER]`
10. **Fonction de rétractation en ligne** — voir § 6 ci-dessous
11. Retours et remboursements hors rétractation (produit défectueux, erreur d'impression, colis endommagé) `[À COMPLÉTER : procédure, photos, délai de signalement]`
12. **Garanties légales** : garantie légale de conformité (2 ans `[À VÉRIFIER]`) et garantie des vices cachés (art. 1641 et s. Code civil) — reproduire les textes obligatoires `[À VÉRIFIER]`
13. Service client et réclamations : contact, délai de réponse `[À COMPLÉTER]`
14. **Médiation de la consommation** : nom, site web, adresse du médiateur `[À COMPLÉTER — adhésion obligatoire, à choisir (souvent payante) : à confirmer]`
15. Règlement des litiges, droit applicable (droit français), tribunal compétent ; protections du pays de résidence du consommateur `[À VÉRIFIER]` ; plateforme européenne RLL/ODR `[À VÉRIFIER : supprimée en 2025 ?]`
16. Données personnelles : renvoi à la Privacy Policy
17. Propriété intellectuelle et images importées : le client garantit avoir les droits sur l'image ; refus des contenus illicites `[À COMPLÉTER]`

## 4. Politique de confidentialité (Privacy Policy) — structure

1. Responsable du traitement : identité et contact `[À COMPLÉTER]`
2. **Données collectées** : identité, adresses, e-mail, téléphone, commande, paiement (traité par Shopify / prestataire de paiement), navigation et cookies, messages au service client, **images importées pour la personnalisation**
3. **Finalités et bases légales** (tableau) : exécution de la commande (contrat), obligations comptables (obligation légale), service client (contrat / intérêt légitime), mesure d'audience et marketing (consentement), prévention de la fraude (intérêt légitime)
4. **Durées de conservation** par catégorie `[À COMPLÉTER — ex. pièces comptables 10 ans : À VÉRIFIER]`
5. **Destinataires** : Shopify (plateforme, hébergement, paiement) ; **fournisseur / atelier d'impression** `[À COMPLÉTER : nom, pays]` ; transporteurs `[À COMPLÉTER]` ; applications installées `[À COMPLÉTER]`
6. **Transferts hors UE** : Shopify (Canada / États-Unis `[À VÉRIFIER]`) ; **fournisseur hors UE** (si l'atelier est en Chine : transfert d'adresses et d'images clients → garanties nécessaires, ex. clauses contractuelles types `[À VÉRIFIER — point sensible]`)
7. **Images importées** : utilisées uniquement pour fabriquer la commande, transmises au fournisseur, durée de conservation, suppression sur demande, pas de réutilisation sans accord `[À COMPLÉTER]`
8. **Droits** : accès, rectification, effacement, limitation, portabilité, opposition, retrait du consentement, directives post-mortem `[À VÉRIFIER]`, réclamation auprès de la CNIL
9. **Exercer ses droits** : e-mail dédié `[À COMPLÉTER]`, délai de réponse
10. Cookies : renvoi au § 5 et au lien « Cookie Preferences »
11. Marchés hors UE : Royaume-Uni (UK GDPR), États-Unis / Canada / Australie `[À VÉRIFIER selon les volumes]`

## 5. Cookies et consentement

- **Système retenu : la bannière de cookies native de Shopify** (gratuite) :
  Paramètres → Confidentialité client → Bannière de cookies. Elle propose
  « Accepter », « Refuser » et « Gérer les préférences ».
- **Lien « Cookie Preferences » du footer** : il apparaît seulement quand la
  bannière Shopify est active pour le visiteur ; il rouvre le panneau Shopify
  (`window.privacyBanner.showPreferences()`) → le visiteur peut modifier ou
  retirer son consentement à tout moment. `[À VÉRIFIER : cette fonction est
  décrite par la communauté Shopify, pas encore trouvée dans la documentation
  officielle — tester sur la boutique une fois la bannière activée]`
- **Traceurs avant consentement** : le thème PADLORE ne contient **aucun**
  traceur (vérifié : pas de Google Analytics, Meta Pixel, TikTok Pixel, etc.
  dans le code). Les pixels ajoutés plus tard doivent passer par Shopify
  (Customer events / applications qui respectent l'API Customer Privacy).
- Règles CNIL à respecter `[À VÉRIFIER sur la page CNIL]` : refuser aussi
  simplement qu'accepter ; consentement avant tout traceur non essentiel ;
  retrait possible à tout moment ; cookies strictement nécessaires (panier,
  sécurité, mémorisation du choix) exemptés ; durée de conservation du choix
  limitée.
- Réglages recommandés à choisir avec le fondateur : afficher la bannière dans
  l'UE / EEE + Royaume-Uni (ou partout) `[À DÉCIDER]`.

## 6. Fonction de rétractation en ligne (« bouton de rétractation »)

- Obligation européenne (directive (UE) 2023/2673), applicable depuis le
  **19 juin 2026** ; transposée en France (art. L221-21 C. conso complété)
  `[À VÉRIFIER au Journal officiel]`.
- Principe `[À VÉRIFIER]` : une fonction clairement libellée, facile d'accès,
  disponible pendant tout le délai de rétractation, avec une étape de
  confirmation, puis un **accusé de réception sur support durable** (e-mail).
- **Concerne PADLORE** pour les designs du catalogue (pas pour les produits
  réellement personnalisés, si l'exception s'applique).
- Shopify : pas de fonction native confirmée à ce jour ; des applications
  existent (souvent payantes → exclues). **Option gratuite proposée** : une
  page « Withdraw from your contract » avec un formulaire Shopify natif en
  2 étapes (formulaire → confirmation) + lien dans le footer et dans l'e-mail
  de confirmation de commande ; l'accusé de réception devra être envoyé
  (manuellement ou via Shopify Flow) `[À VÉRIFIER : conformité de cette
  solution]`. **À construire dans une étape dédiée, après validation.**

---

## 7. Checklist avant le lancement commercial

**Entreprise (fondateur)**
- [ ] Statut juridique choisi et immatriculation (SIREN, RNE/RCS)
- [ ] Adresse professionnelle (ou domiciliation)
- [ ] Régime de TVA (franchise ou n° de TVA intracommunautaire) ; OSS/IOSS pour les ventes UE et hors UE `[À VÉRIFIER avec l'expert-comptable]`
- [ ] E-mail et téléphone de contact professionnels
- [ ] Directeur de la publication
- [ ] Adhésion à un **médiateur de la consommation**
- [ ] Assurance responsabilité civile professionnelle `[recommandé]`
- [ ] EPR / éco-organisme si applicable `[question déjà ouverte : pays concernés]`

**Fournisseur**
- [ ] Nom, pays et coordonnées de l'atelier d'impression
- [ ] Caractéristiques produits confirmées (matière, épaisseur, lavable ou non)
- [ ] Délais de production et de livraison confirmés par zone
- [ ] Conditions de traitement des images et des adresses clients (transfert hors UE)

**Shopify (avec Claude, étape par étape)**
- [ ] Politiques : expédition, remboursement, confidentialité, (conditions)
- [ ] Pages : About (`about`), Contact (`contact`, modèle `page.contact`), Terms of Sale (`terms-of-sale`), Legal Notice (`legal-notice`), Customize (à venir)
- [ ] Bannière de cookies activée + test du lien « Cookie Preferences »
- [ ] Fonction de rétractation (étape dédiée)
- [ ] Réseaux sociaux renseignés (Instagram, Facebook, TikTok, Pinterest)
- [ ] Moyens de paiement activés (les logos s'affichent alors automatiquement)
- [ ] Markets (pays / devises) et langues publiées (sélecteurs automatiques)
- [ ] Version française des CGV (Translate & Adapt)
- [ ] Relecture juridique de l'ensemble
