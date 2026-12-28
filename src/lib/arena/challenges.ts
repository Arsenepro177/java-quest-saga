import type { Category, Tier } from "./rules";

export interface TestCase {
  args: unknown[];
  expected: unknown;
}

export interface Exercise {
  title: string;
  /** Énoncé en texte simple ; `code` entre accents graves. */
  prompt: string;
  /** Paramètres de la fonction `solution`, identiques en JS et en Python. */
  params: string[];
  tests: TestCase[];
}

export interface Challenge extends Exercise {
  id: string;
  category: Category;
  tier: Tier;
}

const t = (expected: unknown, ...args: unknown[]): TestCase => ({ args, expected });

const c = (
  id: string,
  category: Category,
  tier: Tier,
  title: string,
  prompt: string,
  params: string[],
  tests: TestCase[],
): Challenge => ({ id, category, tier, title, prompt, params, tests });

export const challenges: Challenge[] = [
  // ───────────── Palier 1 : débutant ─────────────
  c("somme", "bases", 1, "Le butin", "Retourne la somme de tous les nombres de la liste `butin`. Une liste vide vaut 0.", ["butin"],
    [t(6, [1, 2, 3]), t(0, []), t(-1, [4, -5]), t(100, [100]), t(0, [7, -7])]),
  c("pair-impair", "bases", 1, "Le gardien pair", "Retourne `\"pair\"` si `n` est pair, sinon `\"impair\"`. Attention aux nombres négatifs.", ["n"],
    [t("pair", 4), t("impair", 7), t("pair", 0), t("impair", -3), t("pair", -8)]),
  c("maximum", "algo", 1, "Le plus fort", "Retourne le plus grand nombre de `forces`. Si la liste est vide, retourne `null` (`None` en Python).", ["forces"],
    [t(9, [3, 9, 2]), t(-1, [-5, -1, -9]), t(null, []), t(4, [4]), t(8, [8, 8, 1])]),
  c("palindrome", "algo", 1, "Lame à double tranchant", "Retourne vrai si `mot` se lit pareil dans les deux sens, sans tenir compte des majuscules.", ["mot"],
    [t(true, "Radar"), t(false, "epee"), t(true, ""), t(true, "kayak"), t(false, "bouclier")]),
  c("occurrences", "data", 1, "L'inventaire", "Compte chaque élément de `objets` et retourne un dictionnaire `{ élément: quantité }`.", ["objets"],
    [t({ epee: 2, arc: 1 }, ["epee", "arc", "epee"]), t({}, []), t({ a: 3 }, ["a", "a", "a"]), t({ x: 1, y: 1 }, ["x", "y"])]),
  c("sans-doublon", "data", 1, "Rangs uniques", "Retire les doublons de `ids` en gardant l'ordre de première apparition.", ["ids"],
    [t([3, 1, 2], [3, 1, 3, 2, 1]), t([], []), t([5], [5, 5, 5]), t([1, 2], [1, 2])]),
  c("famille-statut", "api", 1, "Signaux HTTP", "Retourne la famille du code HTTP : 2xx `\"succes\"`, 3xx `\"redirection\"`, 4xx `\"erreur client\"`, 5xx `\"erreur serveur\"`, sinon `\"inconnu\"`.", ["code"],
    [t("succes", 200), t("erreur client", 404), t("redirection", 301), t("erreur serveur", 503), t("succes", 204), t("inconnu", 700)]),
  c("joindre-url", "api", 1, "La route du royaume", "Assemble `base` et `chemin` avec exactement une barre `/` entre les deux.", ["base", "chemin"],
    [t("https://api.dev/users", "https://api.dev/", "/users"), t("https://api.dev/users", "https://api.dev", "users"), t("https://api.dev/a", "https://api.dev/", "a"), t("https://api.dev/a/b", "https://api.dev", "/a/b")]),
  c("snake-case", "pro", 1, "Convention de nommage", "Convertis un nom `camelCase` en `snake_case`.", ["nom"],
    [t("nombre_de_vies", "nombreDeVies"), t("niveau", "niveau"), t("id_client", "idClient"), t("a_b_c", "aBC")]),
  c("masquer-secret", "pro", 1, "Le secret bien gardé", "Remplace par `*` tous les caractères de `secret` sauf les 4 derniers. S'il fait 4 caractères ou moins, masque tout.", ["secret"],
    [t("****5678", "12345678"), t("***", "abc"), t("****", "abcd"), t("*bcde", "abcde"), t("", "")]),

  // ───────────── Palier 2 : intermédiaire ─────────────
  c("fizzbuzz", "bases", 2, "Cadence de guerre", "Retourne la liste de 1 à `n` où les multiples de 3 deviennent `\"Fizz\"`, ceux de 5 `\"Buzz\"`, ceux des deux `\"FizzBuzz\"`.", ["n"],
    [t([1, 2, "Fizz", 4, "Buzz"], 5), t([], 0), t([1], 1), t([1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"], 15)]),
  c("voyelles", "bases", 2, "Le cri de guerre", "Compte les voyelles (a, e, i, o, u, y) de `texte`, majuscules comprises.", ["texte"],
    [t(4, "Attaque"), t(0, ""), t(0, "brrr"), t(6, "AEIOUY"), t(4, "Bouclier")]),
  c("deux-sommes", "algo", 2, "L'alliance", "Retourne les indices `[i, j]` (i < j) des deux nombres de `nombres` dont la somme vaut `cible`. Il y a exactement une solution.", ["nombres", "cible"],
    [t([0, 1], [2, 7, 11, 15], 9), t([1, 2], [3, 2, 4], 6), t([0, 1], [3, 3], 6), t([0, 3], [-1, 5, 9, 4], 3)]),
  c("dichotomie", "algo", 2, "Chasse dichotomique", "`tries` est triée par ordre croissant, sans doublon. Retourne l'indice de `cible`, ou -1. Vise O(log n).", ["tries", "cible"],
    [t(2, [1, 3, 5, 7], 5), t(-1, [1, 3, 5, 7], 4), t(-1, [], 1), t(0, [9], 9), t(4, [1, 2, 3, 4, 5], 5), t(-1, [1, 2], 8)]),
  c("grouper-service", "data", 2, "Les bataillons", "Chaque employé a un `nom` et un `service`. Retourne `{ service: [noms] }` dans l'ordre reçu.", ["employes"],
    [t({ IT: ["Ada", "Linus"], RH: ["Bob"] }, [{ nom: "Ada", service: "IT" }, { nom: "Bob", service: "RH" }, { nom: "Linus", service: "IT" }]), t({}, []), t({ IT: ["Ada"] }, [{ nom: "Ada", service: "IT" }])]),
  c("meilleur-client", "data", 2, "Le mécène", "Chaque commande a un `client` et un `montant`. Retourne le client au total le plus élevé ; à égalité, le premier par ordre alphabétique. Liste vide : `null` / `None`.", ["commandes"],
    [t("Bob", [{ client: "Ada", montant: 50 }, { client: "Bob", montant: 40 }, { client: "Bob", montant: 30 }]), t(null, []), t("Ada", [{ client: "Zoe", montant: 10 }, { client: "Ada", montant: 10 }]), t("Eve", [{ client: "Eve", montant: 1 }])]),
  c("query-string", "api", 2, "Messages codés", "Transforme une query string (`\"?a=1&b=2\"`) en dictionnaire de chaînes. Le `?` initial est facultatif, une clé sans `=` vaut `\"\"`.", ["query"],
    [t({ page: "2", tri: "nom" }, "?page=2&tri=nom"), t({}, ""), t({ q: "code" }, "q=code"), t({ actif: "", x: "1" }, "?actif&x=1"), t({}, "?")]),
  c("pagination", "api", 2, "Découpe des troupes", "Retourne `{ donnees, page, pages }` : les éléments de la `page` (à partir de 1) avec `taille` éléments par page, et le nombre total de pages.", ["elements", "page", "taille"],
    [t({ donnees: [3, 4], page: 2, pages: 3 }, [1, 2, 3, 4, 5], 2, 2), t({ donnees: [5], page: 3, pages: 3 }, [1, 2, 3, 4, 5], 3, 2), t({ donnees: [], page: 1, pages: 0 }, [], 1, 10), t({ donnees: [], page: 4, pages: 1 }, [1], 4, 5)]),
  c("semver", "pro", 2, "Duel de versions", "Compare deux versions `\"majeur.mineur.correctif\"`. Retourne 1 si `a` > `b`, -1 si `a` < `b`, 0 sinon.", ["a", "b"],
    [t(1, "1.10.0", "1.9.0"), t(0, "2.0.0", "2.0.0"), t(-1, "1.0.9", "1.1.0"), t(1, "10.0.0", "9.9.9"), t(-1, "0.0.1", "0.0.2")]),
  c("mot-de-passe", "pro", 2, "La clé de la forteresse", "Retourne vrai si `mdp` a au moins 8 caractères, une majuscule, une minuscule et un chiffre.", ["mdp"],
    [t(true, "Forteresse1"), t(false, "Court1"), t(false, "sansmajuscule1"), t(false, "SANSMINUSCULE1"), t(false, "SansChiffre"), t(true, "abcdEF12")]),

  // ───────────── Palier 3 : avancé ─────────────
  c("cesar", "bases", 3, "Le chiffre de César", "Décale chaque lettre (a-z, A-Z) de `texte` de `cle` positions, en bouclant après z. La casse et les autres caractères sont conservés ; `cle` peut être négative.", ["texte", "cle"],
    [t("Def!", "Abc!", 3), t("abc", "xyz", 3), t("xyz", "abc", -3), t("Oui 1", "Oui 1", 26), t("", "", 5), t("Bcd", "Abc", 27)]),
  c("romains", "bases", 3, "Légions romaines", "Convertis `n` (1 à 3999) en chiffres romains.", ["n"],
    [t("IX", 9), t("XLII", 42), t("MCMXCIV", 1994), t("III", 3), t("MMMCMXCIX", 3999), t("CD", 400)]),
  c("parentheses", "algo", 3, "Formation fermée", "Retourne vrai si les `()`, `[]` et `{}` de `texte` sont correctement ouverts et fermés. Ignore les autres caractères.", ["texte"],
    [t(true, "f(a[0]) { }"), t(false, "(]"), t(false, "(("), t(true, ""), t(false, "([)]"), t(false, ")(")]),
  c("sous-chaine", "algo", 3, "La plus longue percée", "Retourne la longueur de la plus longue sous-chaîne de `s` sans caractère répété.", ["s"],
    [t(3, "abcabcbb"), t(1, "bbbb"), t(3, "pwwkew"), t(0, ""), t(2, "abba"), t(5, "tmmzuxt")]),
  c("jointure", "data", 3, "La grande jointure", "Pour chaque client (`id`, `nom`), retourne `{ nom, total }` avec la somme des `montant` de ses commandes (`client_id`, `montant`). Un client sans commande a un total de 0. Équivalent d'un LEFT JOIN + GROUP BY.", ["clients", "commandes"],
    [t([{ nom: "Ada", total: 30 }, { nom: "Bob", total: 0 }], [{ id: 1, nom: "Ada" }, { id: 2, nom: "Bob" }], [{ client_id: 1, montant: 10 }, { client_id: 1, montant: 20 }]), t([], [], []), t([{ nom: "Eve", total: 5 }], [{ id: 7, nom: "Eve" }], [{ client_id: 7, montant: 5 }, { client_id: 99, montant: 1000 }])]),
  c("csv", "data", 3, "Les archives CSV", "La première ligne de `csv` donne les colonnes, séparées par `;`. Retourne une liste d'objets (valeurs en chaînes). Ignore les lignes vides.", ["csv"],
    [t([{ nom: "Ada", age: "36" }, { nom: "Bob", age: "20" }], "nom;age\nAda;36\nBob;20"), t([], "nom;age"), t([{ a: "1" }], "a\n1\n\n"), t([{ a: "", b: "2" }], "a;b\n;2")]),
  c("routeur", "api", 3, "Le routeur", "Compare `chemin` au `motif` (`\"/users/:id\"`). Retourne le dictionnaire des paramètres, `{}` s'il n'y en a pas, ou `null` / `None` si ça ne correspond pas.", ["motif", "chemin"],
    [t({ id: "42" }, "/users/:id", "/users/42"), t(null, "/users/:id", "/posts/42"), t({}, "/sante", "/sante"), t(null, "/users/:id", "/users/42/posts"), t({ u: "1", p: "9" }, "/users/:u/posts/:p", "/users/1/posts/9")]),
  c("validation", "api", 3, "Contrôle aux portes", "Valide `corps` et retourne la liste des erreurs, dans cet ordre : `\"email requis\"` si `email` est absent ou vide, sinon `\"email invalide\"` s'il ne contient pas `@` ; `\"age requis\"` si `age` est absent, sinon `\"age invalide\"` s'il est inférieur à 18.", ["corps"],
    [t([], { email: "a@b.fr", age: 20 }), t(["email requis", "age requis"], {}), t(["email invalide", "age invalide"], { email: "ab", age: 12 }), t(["email requis"], { email: "", age: 18 }), t(["age invalide"], { email: "a@b", age: 0 })]),
  c("echapper-html", "pro", 3, "Bouclier anti-XSS", "Échappe `texte` pour l'afficher sans risque : `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `\"` → `&quot;`.", ["texte"],
    [t("&lt;script&gt;", "<script>"), t("a &amp; b", "a & b"), t("&quot;ok&quot;", "\"ok\""), t("&amp;lt;", "&lt;"), t("", "")]),
  c("journaux", "pro", 3, "Lecture des journaux", "Chaque ligne a la forme `\"date NIVEAU message\"`. Retourne le nombre de lignes par niveau. Ignore les lignes de moins de 3 mots.", ["lignes"],
    [t({ ERROR: 2, INFO: 1 }, ["2025-01-01 ERROR base perdue", "2025-01-01 INFO ok reparti", "2025-01-02 ERROR disque"]), t({}, []), t({ WARN: 1 }, ["corrompu", "2025-01-01 WARN lent", ""]), t({ INFO: 2 }, ["d INFO a b c", "d INFO ERROR"])]),

  // ───────────── Palier 4 : professionnel ─────────────
  c("spirale", "bases", 4, "L'escalier en spirale", "Retourne les éléments de `matrice` lus en spirale, depuis le coin haut-gauche, dans le sens horaire.", ["matrice"],
    [t([1, 2, 3, 6, 9, 8, 7, 4, 5], [[1, 2, 3], [4, 5, 6], [7, 8, 9]]), t([], []), t([1, 2, 3], [[1, 2, 3]]), t([1, 2, 3], [[1], [2], [3]]), t([1, 2, 3, 4, 8, 7, 6, 5], [[1, 2, 3, 4], [5, 6, 7, 8]])]),
  c("polonaise", "bases", 4, "Calcul polonais inversé", "Évalue `jetons` en notation polonaise inversée. Opérateurs : `+`, `-`, `*`. Les nombres sont des chaînes. Ex. `3 4 + 2 *` vaut 14.", ["jetons"],
    [t(14, ["3", "4", "+", "2", "*"]), t(5, ["5"]), t(-1, ["2", "3", "-"]), t(21, ["1", "2", "+", "3", "4", "+", "*"]), t(-6, ["-2", "3", "*"])]),
  c("labyrinthe", "algo", 4, "Le labyrinthe", "Dans `grille`, 0 est libre et 1 un mur. Retourne le nombre minimal de pas (haut, bas, gauche, droite) du coin haut-gauche au coin bas-droit, ou -1. Les deux coins sont libres.", ["grille"],
    [t(4, [[0, 0, 0], [1, 1, 0], [1, 1, 0]]), t(-1, [[0, 1], [1, 0]]), t(0, [[0]]), t(2, [[0, 0], [0, 0]]), t(10, [[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]])]),
  c("monnaie", "algo", 4, "La solde des mercenaires", "Retourne le nombre minimal de pièces pour former `montant` (chaque valeur est utilisable à volonté), ou -1 si c'est impossible.", ["pieces", "montant"],
    [t(3, [1, 2, 5], 11), t(-1, [2], 3), t(0, [1], 0), t(2, [1, 3, 4], 6), t(3, [5, 10, 25], 60)]),
  c("transactions", "data", 4, "Transactions atomiques", "Applique chaque virement (`de`, `vers`, `montant`) à `soldes` et retourne les soldes finaux. Un virement est refusé en entier si le solde est insuffisant ou si un des comptes n'existe pas.", ["soldes", "virements"],
    [t({ a: 50, b: 50 }, { a: 100, b: 0 }, [{ de: "a", vers: "b", montant: 50 }]), t({ a: 10, b: 0 }, { a: 10, b: 0 }, [{ de: "a", vers: "b", montant: 11 }]), t({ a: 10 }, { a: 10 }, [{ de: "a", vers: "z", montant: 5 }]), t({ a: 0, b: 0, c: 10 }, { a: 10, b: 0, c: 0 }, [{ de: "a", vers: "b", montant: 10 }, { de: "a", vers: "c", montant: 1 }, { de: "b", vers: "c", montant: 10 }]), t({ a: 5 }, { a: 5 }, [])]),
  c("dependances", "data", 4, "Ordre de déploiement", "`services` associe chaque service à la liste de ses dépendances. Retourne un ordre de démarrage où les dépendances passent d'abord ; à chaque étape, prends le premier service prêt par ordre alphabétique. S'il y a un cycle, retourne `[]`.", ["services"],
    [t(["db", "api", "web"], { web: ["api"], api: ["db"], db: [] }), t([], { a: ["b"], b: ["a"] }), t([], {}), t(["a", "b", "c"], { c: [], b: [], a: [] }), t(["b", "a", "c"], { a: ["b"], b: [], c: [] })]),
  c("limiteur", "api", 4, "Le limiteur de débit", "`instants` est la liste croissante des secondes où arrivent des requêtes. Une requête est acceptée si moins de `max` requêtes ont été acceptées durant les `fenetre` dernières secondes (une requête à l'instant `x` ne compte plus à `x + fenetre`). Retourne la liste des décisions (booléens).", ["instants", "max", "fenetre"],
    [t([true, true, false, true], [0, 1, 2, 10], 2, 10), t([], [], 5, 10), t([true, false, false, true], [0, 1, 2, 3], 1, 3), t([true, true, true], [5, 5, 5], 3, 1), t([false], [1], 0, 1)]),
  c("reessais", "api", 4, "Repli exponentiel", "`reponses` contient les codes HTTP des tentatives successives. Sur un 5xx, attends 1 s puis 2 s, 4 s… et recommence, avec au plus `max` réessais. Tout autre code arrête. Retourne `{ tentatives, attente, succes }` ; `succes` est vrai seulement si le dernier code reçu est un 2xx.", ["reponses", "max"],
    [t({ tentatives: 3, attente: 3, succes: true }, [500, 503, 200], 5), t({ tentatives: 1, attente: 0, succes: true }, [200], 3), t({ tentatives: 1, attente: 0, succes: false }, [404, 200], 3), t({ tentatives: 3, attente: 3, succes: false }, [500, 500, 500, 200], 2), t({ tentatives: 1, attente: 0, succes: false }, [500, 200], 0)]),
  c("cache-lru", "pro", 4, "Le cache LRU", "Simule un cache de `capacite` entrées. `operations` contient `[\"set\", clé, valeur]` ou `[\"get\", clé]`. Lire ou écrire une clé la rend la plus récente ; au-delà de la capacité, la moins récente est évincée. Retourne la liste des résultats des `get` (`null` / `None` si absente).", ["capacite", "operations"],
    [t([1, null, 3], 2, [["set", "a", 1], ["set", "b", 2], ["get", "a"], ["set", "c", 3], ["get", "b"], ["get", "c"]]), t([null], 1, [["get", "x"]]), t([2], 1, [["set", "a", 1], ["set", "a", 2], ["get", "a"]]), t([null, 1], 2, [["set", "a", 0], ["set", "b", 2], ["set", "a", 1], ["set", "c", 3], ["get", "b"], ["get", "a"]])]),
  c("droits", "pro", 4, "Droits et héritage", "`roles` associe un rôle à `{ herite: [rôles], permissions: [chaînes] }`. Retourne vrai si `role` possède `permission`, directement ou par héritage. Un rôle inconnu n'a aucun droit ; les cycles d'héritage ne doivent pas bloquer.", ["roles", "role", "permission"],
    [t(true, { admin: { herite: ["editeur"], permissions: ["supprimer"] }, editeur: { herite: [], permissions: ["ecrire"] } }, "admin", "ecrire"), t(false, { admin: { herite: ["editeur"], permissions: ["supprimer"] }, editeur: { herite: [], permissions: ["ecrire"] } }, "editeur", "supprimer"), t(false, {}, "fantome", "lire"), t(false, { a: { herite: ["b"], permissions: [] }, b: { herite: ["a"], permissions: [] } }, "a", "lire"), t(true, { a: { herite: ["b"], permissions: [] }, b: { herite: ["c"], permissions: [] }, c: { herite: [], permissions: ["lire"] } }, "a", "lire")]),
];

export const challengeById = (id: string) => challenges.find((x) => x.id === id);
