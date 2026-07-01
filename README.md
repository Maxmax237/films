# 🎬 CineUS Premium

Site professionnel d'actualité, de critiques et de découverte de films & séries **américains**, bilingue **Français / Anglais**, avec offre Premium payante et espace administrateur privé.

> ⚠️ **Positionnement légal** : CineUS Premium n'héberge, ne diffuse et ne propose au téléchargement **aucun contenu vidéo protégé**. Le site propose des bandes-annonces officielles (YouTube), des fiches, des critiques originales, et redirige vers les plateformes légales de streaming (Netflix, Disney+, Max, Prime Video, Paramount+, Peacock...). C'est un modèle 100% légal, basé sur l'abonnement Premium et l'affiliation.

---

## ✅ Fonctionnalités actuellement implémentées

### Public
- **Page d'accueil** : hero dynamique (rotation auto), tendances, prochaines sorties, séries, bandeau Premium, newsletter.
- **Catalogue** (`catalog.html`) : filtres par type (film/série), par genre, recherche texte, tri par popularité.
- **Fiche titre** (`title.html?id=...`) : bande-annonce YouTube intégrée, synopsis bilingue, note, badges (Premium/À venir), bouton d'affiliation vers la plateforme légale, section critiques (verrouillées si réservées Premium), ajout à la liste personnelle.
- **Compte utilisateur** : inscription (`signup.html`), connexion (`login.html`), profil (`profile.html`) avec liste de favoris et statut d'abonnement.
- **Offres Premium** (`premium.html`) : plan mensuel (2 500 FCFA) et annuel (22 000 FCFA, -27%), choix du moyen de paiement (MTN Mobile Money, Orange Money, Carte bancaire/Stripe, PayPal), activation immédiate du statut Premium après paiement.
- **Quiz Ciné US** (`quiz.html`) : quiz interactif à 6 questions pour fidéliser les visiteurs.
- **Communauté & Avis** (`community.html`) : critiques éditoriales, dont certaines réservées aux membres Premium.
- **Contact** (`contact.html`) : formulaire enregistré en base + coordonnées directes.
- **Pages légales** : mentions légales, politique de confidentialité, CGV/abonnements, cookies.
- **Site 100% bilingue** FR/EN avec bouton de bascule persistant (localStorage).
- **Design "dark cinéma"** professionnel, responsive mobile/tablette/desktop, inspiré des standards du secteur (type IMDb/OpenOtaku) mais 100% légal.

### Espace Administrateur (privé, non indexé, non visible dans les menus)
- **Accès** : se fait via la page de connexion publique (`login.html`). Si l'identifiant saisi est `strange` et que le mot de passe correspond au hash sécurisé enregistré, redirection automatique vers `admin-dashboard.html`. Aucun lien vers cette page n'existe nulle part dans le site, et elle est exclue du référencement (`robots.txt` + `noindex`).
- **Vue d'ensemble** : nombre d'utilisateurs, membres Premium/Gratuits, revenus totaux, graphiques (répartition des abonnements, revenus par méthode de paiement).
- **Utilisateurs** : liste complète avec recherche, statut, plan d'abonnement.
- **Paiements** : historique complet de toutes les transactions Premium.
- **Commissions partenaires (5%)** : à chaque paiement Premium, une commission de 5% du montant est calculée et **répartie automatiquement entre les studios/plateformes partenaires actifs** (Warner, Universal, Netflix, Disney, Amazon MGM) dans un journal comptable. L'administrateur peut marquer chaque ligne comme "payée" avec une référence de virement, une fois le virement réel effectué manuellement.
- **Catalogue** : ajout/suppression de films et séries directement depuis l'interface.
- **Messages de contact** reçus depuis le formulaire public.
- **Abonnés Newsletter**.

---

## 🔐 Note de transparence importante sur la sécurité (à lire absolument)

Ce site est un site **statique** (HTML/CSS/JS), sans serveur applicatif propre. Cela implique des limites honnêtes que vous devez connaître :

1. **Mot de passe non stocké en clair** : l'identifiant/mot de passe administrateur ne sont jamais écrits en clair dans le code. Seul un **hash SHA-256 salé** est comparé au moment de la connexion. Le code source de `login.html` contient ce hash (nécessaire techniquement pour la vérification côté navigateur), mais il est **impossible d'en retrouver le mot de passe d'origine** par simple lecture.
2. **Aucune garantie de confidentialité à 100%** : sur un site 100% statique, tout code livré au navigateur est techniquement consultable par une personne très déterminée qui inspecterait le code source. Il n'existe **aucune solution 100% infranchissable sans un vrai serveur backend privé**. Ce que nous avons mis en place (hash, absence de lien visible, `noindex`, session temporaire) est le **maximum de discrétion réaliste** pour ce type de site.
3. **Recommandation** : ne partagez jamais votre couple identifiant/mot de passe, videz votre historique de navigation sur les postes partagés, et envisagez à terme une vraie authentification serveur (Node.js + base de données + JWT) si le projet grandit fortement.

**Vos identifiants administrateur** (à mémoriser, non récupérables si perdus) :
- Utilisateur : `strange`
- Mot de passe : celui que vous avez choisi (`123456` en démonstration — **changez-le dès que possible** en production en régénérant le hash).

---

## 💳 Paiements et virements bancaires — ce qui est fait vs ce qui reste à faire

- Le site **enregistre et calcule** chaque paiement Premium (montant, méthode, statut) et **active automatiquement** le compte Premium de l'utilisateur.
- Le site **calcule automatiquement la commission de 5%** due à chaque partenaire/studio et tient un **journal comptable** consultable et modifiable dans l'espace admin.
- ⚠️ **Un site statique ne peut pas exécuter de vrais virements bancaires automatiques**, ni vers votre compte (`4455 3814 1504 8376`), ni vers les studios. Pour de vrais encaissements et virements automatiques, il faut :
  1. Un vrai compte marchand actif (Stripe, PayPal Business, ou agrégateur Mobile Money local) connecté à un backend sécurisé (hors périmètre d'un site statique).
  2. Des accords commerciaux réels signés avec les studios/plateformes pour la commission de 5% (aucun studio ne reverse automatiquement une commission sans contrat).
  3. Un virement **manuel** déclenché par vous depuis votre compte bancaire, que vous pouvez ensuite tracer dans l'espace admin (bouton "Marquer payé").

---

## 🗂️ Modèle de données (tables)

| Table | Description |
|---|---|
| `users` | Comptes utilisateurs (nom, email, mot de passe hashé, statut Premium, plan, dates) |
| `titles` | Catalogue films/séries (titres FR/EN, genres, studio, affiche, bande-annonce, synopsis, note, exclusivité Premium, lien d'affiliation) |
| `partners` | Studios/plateformes partenaires (taux de commission, contact, totaux dus/versés) |
| `reviews` | Critiques éditoriales (bilingues, réservées ou non aux Premium) |
| `payments` | Historique des transactions Premium |
| `commission_ledger` | Journal des commissions dues/payées par partenaire |
| `quiz_questions` | Banque de questions du quiz |
| `newsletter` | Abonnés à la newsletter |
| `contact_messages` | Messages du formulaire de contact |
| `watchlist` | Listes personnelles des utilisateurs |

Toutes les données sont stockées via l'API RESTful `tables/{nom_table}` fournie par la plateforme.

---

## 🌐 Pages du site (URLs relatives)

| Page | Description |
|---|---|
| `index.html` | Accueil |
| `catalog.html?type=&q=` | Catalogue filtrable |
| `title.html?id=` | Fiche film/série |
| `signup.html` / `login.html` | Inscription / Connexion |
| `profile.html` | Profil utilisateur |
| `premium.html` | Offres Premium + paiement |
| `quiz.html` | Quiz Ciné US |
| `community.html` | Avis communauté |
| `contact.html` | Contact |
| `mentions-legales.html`, `confidentialite.html`, `cgv.html`, `cookies.html` | Pages légales |
| `admin-dashboard.html` | **Console admin privée** (accès via login.html, non indexée) |

---

## 🚧 Fonctionnalités non implémentées (nécessitant un vrai backend)

- Paiement bancaire réel automatisé (Stripe/PayPal/Mobile Money en production nécessite un serveur backend, hors périmètre d'un site statique).
- Virements automatiques réels vers votre compte bancaire ou vers les partenaires.
- Contrats d'affiliation/commission réels avec studios (démarche commerciale humaine obligatoire).
- Emails transactionnels automatiques (confirmation de paiement, alertes sorties) — nécessite un service d'emailing tiers.
- Authentification réellement sécurisée côté serveur (le site actuel gère l'auth côté client, adaptée à une v1/démo).

## 🔭 Recommandations pour la suite

1. Contacter réellement Netflix/Disney/Warner/Amazon (programmes d'affiliation officiels existants : Amazon Associates, etc.) pour formaliser les commissions.
2. Ouvrir un compte marchand Mobile Money + Stripe Business et connecter un vrai backend (Node.js) pour sécuriser paiements et webhooks.
3. Migrer l'authentification vers un vrai système serveur avec sessions sécurisées (JWT + HTTPS) quand le trafic augmentera.
4. Ajouter plus de contenus au catalogue via l'espace admin.
5. Changer le mot de passe administrateur régulièrement.

---

## 📞 Contact du porteur de projet

- Téléphone : +237 692 030 989
- Email : ikenghengadavid@gmail.com

## 🚀 Déploiement

Pour publier ce site en ligne, utilisez l'onglet **Publish** de la plateforme — il gère automatiquement tout le déploiement et vous fournira l'URL publique de votre site.
