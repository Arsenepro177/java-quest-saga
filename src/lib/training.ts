import type { Exercise, TestCase } from "./arena/challenges";
import { type Language, type Tier } from "./arena/rules";

export interface TrainingLesson extends Exercise {
  id: string;
  tier: Tier;
  /** Ce qu'on apprend, en paragraphes. */
  theory: string[];
  example: Record<Language, string>;
  hint: string;
}

const t = (expected: unknown, ...args: unknown[]): TestCase => ({ args, expected });

/** L'ordre du tableau est l'ordre du parcours, du débutant au professionnel. */
export const training: TrainingLesson[] = [
  {
    id: "variables", tier: 1, title: "Variables et fonctions",
    theory: [
      "Une variable garde une valeur sous un nom. Une fonction reçoit des paramètres, travaille, puis rend un résultat avec `return`.",
      "Tous tes combats suivent ce modèle : on appelle ta fonction `solution` et on compare ce qu'elle retourne au résultat attendu. Afficher n'est pas retourner.",
    ],
    example: {
      javascript: "function degats(force, arme) {\n  const total = force + arme;\n  return total;\n}\n\ndegats(10, 5); // 15",
      python: "def degats(force, arme):\n    total = force + arme\n    return total\n\ndegats(10, 5)  # 15",
    },
    prompt: "Un guerrier frappe avec sa `force`, multipliée par `coups`. Retourne les dégâts totaux.",
    params: ["force", "coups"], tests: [t(30, 10, 3), t(0, 5, 0), t(7, 7, 1)],
    hint: "La multiplication s'écrit `*`. N'oublie pas `return`.",
  },
  {
    id: "conditions", tier: 1, title: "Conditions",
    theory: [
      "Un programme décide avec `if` et `else`. On compare avec `===` en JavaScript et `==` en Python.",
      "L'ordre des tests compte : le premier qui est vrai l'emporte. Commence par le cas le plus strict.",
    ],
    example: {
      javascript: "function rang(points) {\n  if (points >= 100) {\n    return \"or\";\n  } else if (points >= 50) {\n    return \"argent\";\n  }\n  return \"bronze\";\n}",
      python: "def rang(points):\n    if points >= 100:\n        return \"or\"\n    elif points >= 50:\n        return \"argent\"\n    return \"bronze\"",
    },
    prompt: "Retourne `\"mort\"` si `vie` vaut 0 ou moins, `\"blesse\"` si elle est inférieure à 50, sinon `\"pret\"`.",
    params: ["vie"], tests: [t("mort", 0), t("blesse", 49), t("pret", 50), t("mort", -10), t("pret", 100)],
    hint: "Teste d'abord `vie <= 0`, puis `vie < 50`.",
  },
  {
    id: "boucles", tier: 1, title: "Boucles",
    theory: [
      "Une boucle répète un travail pour chaque élément. Le motif le plus courant est l'accumulateur : une variable part d'une valeur neutre et se met à jour à chaque tour.",
      "Pense toujours à la liste vide : la boucle ne tourne pas, et ta valeur de départ devient la réponse.",
    ],
    example: {
      javascript: "let total = 0;\nfor (const x of [4, 6]) {\n  total += x;\n}\n// total vaut 10",
      python: "total = 0\nfor x in [4, 6]:\n    total += x\n# total vaut 10",
    },
    prompt: "Retourne combien d'ennemis de `vies` sont encore debout (vie strictement supérieure à 0).",
    params: ["vies"], tests: [t(2, [10, 0, 5]), t(0, []), t(0, [0, -3]), t(3, [1, 1, 1])],
    hint: "Pars d'un compteur à 0 et ajoute 1 quand `vie > 0`.",
  },
  {
    id: "listes-textes", tier: 1, title: "Listes et textes",
    theory: [
      "Un texte se découpe en liste avec `split`, et une liste se recolle en texte avec `join`. Une fois découpé, chaque morceau se transforme séparément.",
      "Les indices commencent à 0 : le premier élément est `mots[0]`.",
    ],
    example: {
      javascript: "\"rouge noir\".split(\" \");      // [\"rouge\", \"noir\"]\n[\"a\", \"b\"].join(\"-\");         // \"a-b\"\n\"feu\"[0].toUpperCase();       // \"F\"",
      python: "\"rouge noir\".split(\" \")      # [\"rouge\", \"noir\"]\n\"-\".join([\"a\", \"b\"])         # \"a-b\"\n\"feu\"[0].upper()             # \"F\"",
    },
    prompt: "Retourne les initiales en majuscules des mots de `nom`, séparés par une seule espace. Ex. `\"ada lovelace\"` donne `\"AL\"`.",
    params: ["nom"], tests: [t("AL", "ada lovelace"), t("G", "grace"), t("JVN", "John von neumann")],
    hint: "Découpe sur l'espace, prends le caractère d'indice 0 de chaque mot, puis recolle avec une chaîne vide.",
  },
  {
    id: "dictionnaires", tier: 2, title: "Objets et dictionnaires",
    theory: [
      "Un objet (JavaScript) ou dictionnaire (Python) associe des clés à des valeurs. Retrouver une clé est quasi instantané, même avec des millions d'entrées.",
      "C'est la structure des données JSON, des configurations et des index : tu la verras partout en entreprise.",
    ],
    example: {
      javascript: "const stock = { fer: 3 };\nstock.bois = 5;\nstock[\"or\"] ?? 0;          // 0 si la clé manque\nObject.entries(stock);     // [[\"fer\", 3], [\"bois\", 5]]",
      python: "stock = {\"fer\": 3}\nstock[\"bois\"] = 5\nstock.get(\"or\", 0)         # 0 si la clé manque\nlist(stock.items())        # [(\"fer\", 3), (\"bois\", 5)]",
    },
    prompt: "Fusionne deux stocks `a` et `b` en additionnant les quantités des clés communes.",
    params: ["a", "b"], tests: [t({ fer: 5, bois: 1 }, { fer: 3 }, { fer: 2, bois: 1 }), t({}, {}, {}), t({ or: 1 }, { or: 1 }, {})],
    hint: "Copie `a`, puis parcours `b` en ajoutant à la valeur existante, ou à 0 si la clé manque.",
  },
  {
    id: "transformations", tier: 2, title: "Filtrer et transformer",
    theory: [
      "Plutôt que d'écrire une boucle, décris le résultat : garde ce qui m'intéresse, puis transforme. En JavaScript : `filter` et `map`. En Python : la compréhension de liste.",
      "Ces opérations créent une nouvelle liste sans modifier l'originale, ce qui évite des bugs difficiles à trouver.",
    ],
    example: {
      javascript: "[1, 2, 3, 4]\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 10); // [20, 40]",
      python: "[n * 10 for n in [1, 2, 3, 4] if n % 2 == 0]\n# [20, 40]",
    },
    prompt: "Chaque joueur a un `nom` et un `niveau`. Retourne les noms des joueurs dont le niveau est au moins `minimum`.",
    params: ["joueurs", "minimum"],
    tests: [t(["Ada"], [{ nom: "Ada", niveau: 9 }, { nom: "Bob", niveau: 2 }], 5), t([], [], 1), t(["Ada", "Bob"], [{ nom: "Ada", niveau: 5 }, { nom: "Bob", niveau: 5 }], 5)],
    hint: "Filtre d'abord sur le niveau, puis garde seulement le nom.",
  },
  {
    id: "erreurs", tier: 2, title: "Gérer les erreurs",
    theory: [
      "En production, les données sont parfois cassées. Un code professionnel prévoit l'échec : `try / catch` en JavaScript, `try / except` en Python.",
      "Attrape seulement ce que tu sais traiter, au plus près de l'opération risquée. Une erreur avalée en silence est pire qu'un plantage.",
    ],
    example: {
      javascript: "try {\n  JSON.parse(\"{cassé\");\n} catch (erreur) {\n  console.log(erreur.message);\n}",
      python: "import json\n\ntry:\n    json.loads(\"{cassé\")\nexcept json.JSONDecodeError as erreur:\n    print(erreur)",
    },
    prompt: "Lis le JSON contenu dans `texte` et retourne le résultat. S'il est invalide, retourne `{ \"erreur\": \"json invalide\" }`.",
    params: ["texte"], tests: [t({ a: 1 }, "{\"a\": 1}"), t({ erreur: "json invalide" }, "{oups"), t([1, 2], "[1, 2]"), t({ erreur: "json invalide" }, "")],
    hint: "Mets la lecture dans le `try` et la réponse de secours dans le `catch` / `except`.",
  },
  {
    id: "tri-complexite", tier: 2, title: "Tri et complexité",
    theory: [
      "La complexité mesure comment le travail grandit avec les données. Parcourir une liste : O(n). Deux boucles imbriquées : O(n²). Trier : O(n log n). Chercher dans une liste triée en coupant en deux : O(log n).",
      "Pour 1 million d'éléments, O(n²) demande mille milliards d'opérations. Trier d'abord change souvent tout. Attention : en JavaScript, `sort()` sans fonction compare des textes.",
    ],
    example: {
      javascript: "[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]\n[10, 9, 1].sort();                // [1, 10, 9] : piège !",
      python: "sorted([10, 9, 1])                  # [1, 9, 10]\nsorted([\"bb\", \"a\"], key=len)       # [\"a\", \"bb\"]",
    },
    prompt: "Retourne les `k` plus grands `scores`, du plus grand au plus petit.",
    params: ["scores", "k"], tests: [t([100, 20], [9, 100, 20], 2), t([], [1, 2], 0), t([5], [5], 3), t([10, 9, 1], [1, 10, 9], 3)],
    hint: "Trie par ordre décroissant, puis prends une tranche des `k` premiers.",
  },
  {
    id: "recursivite", tier: 3, title: "Récursivité",
    theory: [
      "Une fonction récursive s'appelle elle-même sur un problème plus petit. Il lui faut un cas de base qui s'arrête, et un appel qui s'en rapproche.",
      "C'est l'outil naturel pour les structures imbriquées : dossiers, menus, commentaires, arbres.",
    ],
    example: {
      javascript: "function factorielle(n) {\n  if (n <= 1) return 1;          // cas de base\n  return n * factorielle(n - 1); // plus petit\n}",
      python: "def factorielle(n):\n    if n <= 1:\n        return 1                  # cas de base\n    return n * factorielle(n - 1)  # plus petit",
    },
    prompt: "`liste` contient des nombres et des listes imbriquées, sans limite de profondeur. Retourne la somme de tous les nombres.",
    params: ["liste"], tests: [t(10, [1, [2, [3, 4]]]), t(0, []), t(0, [[], [[]]]), t(6, [1, 2, 3])],
    hint: "Pour chaque élément : si c'est une liste (`Array.isArray` / `isinstance(x, list)`), ajoute `solution(x)`, sinon ajoute le nombre.",
  },
  {
    id: "json-api", tier: 3, title: "Consommer une API",
    theory: [
      "Une API HTTP répond avec un code de statut et un corps, presque toujours en JSON. Le réflexe pro : vérifier le statut avant de toucher au corps.",
      "En JavaScript on appelle une API avec `fetch`, en Python avec `requests` ou `httpx`. Ici, la réponse t'est déjà donnée : concentre-toi sur sa lecture.",
    ],
    example: {
      javascript: "const reponse = await fetch(\"/api/users/1\");\nif (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);\nconst user = await reponse.json();",
      python: "reponse = requests.get(\"https://exemple.dev/api/users/1\")\nreponse.raise_for_status()\nuser = reponse.json()",
    },
    prompt: "`reponse` a un `statut` et un `corps`. Si le statut est 200, retourne la liste des `email` de `corps.users`. Sinon, retourne une liste vide.",
    params: ["reponse"],
    tests: [t(["a@x.fr", "b@x.fr"], { statut: 200, corps: { users: [{ email: "a@x.fr" }, { email: "b@x.fr" }] } }), t([], { statut: 500, corps: null }), t([], { statut: 200, corps: { users: [] } })],
    hint: "Teste le statut en premier : quand il vaut 500, `corps` est vide et le lire ferait planter ton code.",
  },
  {
    id: "rest", tier: 3, title: "Concevoir une API REST",
    theory: [
      "REST organise une API autour de ressources (`/articles`, `/articles/12`) et de verbes : GET lit, POST crée, PUT remplace, DELETE supprime.",
      "Le code de réponse fait partie du contrat : 200 lecture réussie, 201 création, 204 succès sans contenu, 404 ressource absente, 405 verbe non autorisé.",
    ],
    example: {
      javascript: "app.get(\"/articles/:id\", (req, res) => {\n  const article = articles[req.params.id];\n  if (!article) return res.status(404).end();\n  res.status(200).json(article);\n});",
      python: "@app.get(\"/articles/{id}\")\ndef lire(id: str):\n    if id not in articles:\n        raise HTTPException(status_code=404)\n    return articles[id]",
    },
    prompt: "Pour la ressource d'identifiant `id` et la liste `existants`, retourne le bon code : verbe autre que `GET` ou `DELETE` → 405 ; ressource absente → 404 ; `GET` → 200 ; `DELETE` → 204.",
    params: ["methode", "id", "existants"], tests: [t(200, "GET", 1, [1, 2]), t(204, "DELETE", 2, [1, 2]), t(404, "GET", 9, [1]), t(405, "PATCH", 9, [1])],
    hint: "Vérifie dans l'ordre de l'énoncé : le verbe, puis l'existence, puis l'action.",
  },
  {
    id: "systemes-information", tier: 3, title: "Systèmes d'information",
    theory: [
      "Un système d'information range ses données dans des tables reliées par des identifiants. Une clé étrangère (`client_id`) pointe vers la clé primaire (`id`) d'une autre table : on évite ainsi de recopier la même donnée partout.",
      "En SQL, `JOIN` rapproche les tables. Dans le code, on construit un index par identifiant, puis on le consulte : O(n + m) au lieu de O(n × m).",
    ],
    example: {
      javascript: "// SELECT p.titre, a.nom FROM posts p\n// JOIN auteurs a ON a.id = p.auteur_id\nconst parId = new Map(auteurs.map((a) => [a.id, a]));\nposts.map((p) => ({\n  titre: p.titre,\n  nom: parId.get(p.auteur_id).nom,\n}));",
      python: "# SELECT p.titre, a.nom FROM posts p\n# JOIN auteurs a ON a.id = p.auteur_id\npar_id = {a[\"id\"]: a for a in auteurs}\n[{\"titre\": p[\"titre\"],\n  \"nom\": par_id[p[\"auteur_id\"]][\"nom\"]} for p in posts]",
    },
    prompt: "Chaque facture a un `client_id`. Retourne les `client_id` orphelins, c'est-à-dire absents des `id` de `clients`, dans l'ordre et sans doublon.",
    params: ["clients", "factures"],
    tests: [t([9], [{ id: 1 }], [{ client_id: 1 }, { client_id: 9 }, { client_id: 9 }]), t([], [], []), t([3, 2], [{ id: 1 }], [{ client_id: 3 }, { client_id: 2 }])],
    hint: "Mets les `id` connus dans un `Set` / `set`, puis parcours les factures.",
  },
  {
    id: "tests-limites", tier: 4, title: "Tests et cas limites",
    theory: [
      "Un test automatique décrit un comportement attendu et le vérifie à chaque modification. Il protège l'équipe quand le code évolue.",
      "Les bugs vivent aux bornes : vide, zéro, négatif, doublon, un seul élément, valeur absente. Écris ces cas avant le code et ta fonction sera juste du premier coup.",
    ],
    example: {
      javascript: "test(\"une liste vide n'a pas de moyenne\", () => {\n  expect(moyenne([])).toBe(null);\n});",
      python: "def test_liste_vide():\n    assert moyenne([]) is None",
    },
    prompt: "Retourne la médiane de `valeurs` : l'élément central une fois trié, ou la moyenne des deux centraux si leur nombre est pair. Liste vide : `null` / `None`. Les valeurs ne sont pas triées.",
    params: ["valeurs"], tests: [t(3, [5, 3, 1]), t(2.5, [4, 1, 2, 3]), t(null, []), t(7, [7]), t(10, [2, 10, 100])],
    hint: "Trie numériquement une copie, puis distingue nombre pair et impair avec `% 2`.",
  },
  {
    id: "securite", tier: 4, title: "Sécurité",
    theory: [
      "Règle d'or : ne fais jamais confiance à ce qui vient de l'extérieur. Autorise une liste connue plutôt que d'interdire une liste de dangers, forcément incomplète.",
      "Ne construis jamais une requête SQL en collant des textes : utilise des paramètres. Ne stocke jamais un mot de passe en clair, ni une clé secrète dans le code.",
    ],
    example: {
      javascript: "// Injection possible :\ndb.query(`SELECT * FROM users WHERE nom = '${nom}'`);\n// Sûr :\ndb.query(\"SELECT * FROM users WHERE nom = $1\", [nom]);",
      python: "# Injection possible :\ncur.execute(f\"SELECT * FROM users WHERE nom = '{nom}'\")\n# Sûr :\ncur.execute(\"SELECT * FROM users WHERE nom = %s\", (nom,))",
    },
    prompt: "Un client envoie un dictionnaire `corps` pour modifier son profil. Retourne seulement les champs présents dans `autorises`, pour qu'il ne puisse pas s'attribuer un rôle.",
    params: ["corps", "autorises"], tests: [t({ nom: "Ada" }, { nom: "Ada", role: "admin" }, ["nom", "bio"]), t({}, { role: "admin" }, ["nom"]), t({ nom: "A", bio: "" }, { bio: "", nom: "A" }, ["nom", "bio"])],
    hint: "Parcours les clés de `corps` et ne recopie que celles de la liste autorisée. Une valeur vide reste un champ présent.",
  },
  {
    id: "code-propre", tier: 4, title: "Code propre et revue",
    theory: [
      "Le code est lu bien plus souvent qu'il n'est écrit. Des noms clairs, des fonctions courtes et des sorties anticipées valent mieux qu'un commentaire qui excuse un code confus.",
      "En équipe, chaque changement passe par une branche Git, une revue et des tests automatiques. Remplacer une cascade de `if` par une table de correspondance est un remaniement classique de revue.",
    ],
    example: {
      javascript: "const TAUX = { standard: 0, premium: 0.1 };\n\nfunction remise(client) {\n  return TAUX[client.type] ?? 0;\n}",
      python: "TAUX = {\"standard\": 0, \"premium\": 0.1}\n\ndef remise(client):\n    return TAUX.get(client[\"type\"], 0)",
    },
    prompt: "Retourne les frais de port en centimes : `\"standard\"` 500, `\"express\"` 1200, `\"retrait\"` 0. À partir de 5000 centimes de `panier`, `\"standard\"` devient gratuit. Mode inconnu : -1.",
    params: ["mode", "panier"], tests: [t(500, "standard", 1000), t(0, "standard", 5000), t(1200, "express", 9000), t(0, "retrait", 10), t(-1, "drone", 10)],
    hint: "Traite la livraison offerte par une sortie anticipée, puis lis le tarif dans une table.",
  },
  {
    id: "architecture", tier: 4, title: "Architecture et fiabilité",
    theory: [
      "Dans un système distribué, un message peut arriver deux fois : le réseau coupe, le client réessaie. Une opération idempotente donne le même résultat, qu'on l'exécute une ou dix fois.",
      "On y parvient avec un identifiant unique par opération : déjà vu, on ne refait rien. Paiements, files de messages et webhooks reposent sur ce principe.",
    ],
    example: {
      javascript: "async function payer(cle, montant) {\n  const deja = await db.paiements.find(cle);\n  if (deja) return deja;\n  return db.paiements.create({ cle, montant });\n}",
      python: "def payer(cle, montant):\n    deja = db.paiements.get(cle)\n    if deja:\n        return deja\n    return db.paiements.create(cle=cle, montant=montant)",
    },
    prompt: "Chaque événement a un `id` et un `montant`. Certains sont livrés plusieurs fois. Retourne le solde final en ne comptant chaque `id` qu'une fois.",
    params: ["evenements"], tests: [t(30, [{ id: "a", montant: 10 }, { id: "b", montant: 20 }, { id: "a", montant: 10 }]), t(0, []), t(-5, [{ id: "x", montant: -5 }, { id: "x", montant: -5 }])],
    hint: "Garde les `id` déjà traités dans un `Set` / `set`.",
  },
];

export const lessonById = (id: string) => training.find((l) => l.id === id);
