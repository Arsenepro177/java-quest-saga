import type { Category, Tier } from "./rules";

export interface TestCase {
  args: unknown[];
  expected: unknown;
}

export interface Exercise {
  title: string;
  /** Plain-text statement; `code` goes between backticks. */
  prompt: string;
  /** Parameters of the `solution` function, the same in JavaScript and Python. */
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
  // ───────────── Tier 1: beginner ─────────────
  c("array-sum", "bases", 1, "Count the loot", "Return the sum of all the numbers in the list `loot`. An empty list is worth 0.", ["loot"],
    [t(6, [1, 2, 3]), t(0, []), t(-1, [4, -5]), t(100, [100]), t(0, [7, -7])]),
  c("odd-even", "bases", 1, "The gatekeeper", "Return `\"even\"` if `n` is even, otherwise `\"odd\"`. Watch out for negative numbers.", ["n"],
    [t("even", 4), t("odd", 7), t("even", 0), t("odd", -3), t("even", -8)]),
  c("maximum", "algo", 1, "The strongest", "Return the largest number in `powers`. If the list is empty, return `null` (`None` in Python).", ["powers"],
    [t(9, [3, 9, 2]), t(-1, [-5, -1, -9]), t(null, []), t(4, [4]), t(8, [8, 8, 1])]),
  c("palindrome", "algo", 1, "Double-edged blade", "Return true if `word` reads the same in both directions, ignoring case.", ["word"],
    [t(true, "Radar"), t(false, "sword"), t(true, ""), t(true, "kayak"), t(false, "shield")]),
  c("count-items", "data", 1, "The inventory", "Count each entry of `items` and return a dictionary `{ item: quantity }`.", ["items"],
    [t({ sword: 2, bow: 1 }, ["sword", "bow", "sword"]), t({}, []), t({ a: 3 }, ["a", "a", "a"]), t({ x: 1, y: 1 }, ["x", "y"])]),
  c("unique-ids", "data", 1, "No clones allowed", "Remove the duplicates from `ids`, keeping the order in which each value first appears.", ["ids"],
    [t([3, 1, 2], [3, 1, 3, 2, 1]), t([], []), t([5], [5, 5, 5]), t([1, 2], [1, 2])]),
  c("status-family", "api", 1, "HTTP signals", "Return the family of an HTTP status `code`: 2xx `\"success\"`, 3xx `\"redirect\"`, 4xx `\"client error\"`, 5xx `\"server error\"`, anything else `\"unknown\"`.", ["code"],
    [t("success", 200), t("client error", 404), t("redirect", 301), t("server error", 503), t("success", 204), t("unknown", 700)]),
  c("join-url", "api", 1, "The royal road", "Join `base` and `path` with exactly one slash `/` between them.", ["base", "path"],
    [t("https://api.dev/users", "https://api.dev/", "/users"), t("https://api.dev/users", "https://api.dev", "users"), t("https://api.dev/a", "https://api.dev/", "a"), t("https://api.dev/a/b", "https://api.dev", "/a/b")]),
  c("snake-case", "pro", 1, "Naming conventions", "Convert a `camelCase` `name` to `snake_case`.", ["name"],
    [t("number_of_lives", "numberOfLives"), t("level", "level"), t("client_id", "clientId"), t("a_b_c", "aBC")]),
  c("mask-secret", "pro", 1, "Keep the secret", "Replace every character of `secret` with `*` except the last 4. If it has 4 characters or fewer, mask all of it.", ["secret"],
    [t("****5678", "12345678"), t("***", "abc"), t("****", "abcd"), t("*bcde", "abcde"), t("", "")]),

  // ───────────── Tier 2: intermediate ─────────────
  c("fizzbuzz", "bases", 2, "War drums", "Return the list from 1 to `n` where multiples of 3 become `\"Fizz\"`, multiples of 5 `\"Buzz\"`, and multiples of both `\"FizzBuzz\"`.", ["n"],
    [t([1, 2, "Fizz", 4, "Buzz"], 5), t([], 0), t([1], 1), t([1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"], 15)]),
  c("count-vowels", "bases", 2, "The war cry", "Count the vowels (a, e, i, o, u) in `text`, uppercase included.", ["text"],
    [t(2, "Attack"), t(0, ""), t(0, "brrr"), t(5, "AEIOU"), t(2, "Shield")]),
  c("two-sum", "algo", 2, "The alliance", "Return the indices `[i, j]` (i < j) of the two values in `numbers` that add up to `target`. There is exactly one solution.", ["numbers", "target"],
    [t([0, 1], [2, 7, 11, 15], 9), t([1, 2], [3, 2, 4], 6), t([0, 1], [3, 3], 6), t([0, 3], [-1, 5, 9, 4], 3)]),
  c("binary-search", "algo", 2, "Divide and hunt", "`values` is sorted in ascending order, without duplicates. Return the index of `target`, or -1. Aim for O(log n).", ["values", "target"],
    [t(2, [1, 3, 5, 7], 5), t(-1, [1, 3, 5, 7], 4), t(-1, [], 1), t(0, [9], 9), t(4, [1, 2, 3, 4, 5], 5), t(-1, [1, 2], 8)]),
  c("group-by-team", "data", 2, "Form the battalions", "Each employee has a `name` and a `team`. Return `{ team: [names] }`, keeping the order received.", ["employees"],
    [t({ IT: ["Ada", "Linus"], HR: ["Bob"] }, [{ name: "Ada", team: "IT" }, { name: "Bob", team: "HR" }, { name: "Linus", team: "IT" }]), t({}, []), t({ IT: ["Ada"] }, [{ name: "Ada", team: "IT" }])]),
  c("top-customer", "data", 2, "The patron", "Each order has a `customer` and an `amount`. Return the customer with the highest total; on a tie, the first in alphabetical order. For an empty list, return `null` / `None`.", ["orders"],
    [t("Bob", [{ customer: "Ada", amount: 50 }, { customer: "Bob", amount: 40 }, { customer: "Bob", amount: 30 }]), t(null, []), t("Ada", [{ customer: "Zoe", amount: 10 }, { customer: "Ada", amount: 10 }]), t("Eve", [{ customer: "Eve", amount: 1 }])]),
  c("query-string", "api", 2, "Coded messages", "Turn a query string (`\"?a=1&b=2\"`) into a dictionary of strings. The leading `?` is optional, and a key without `=` is worth `\"\"`.", ["query"],
    [t({ page: "2", sort: "name" }, "?page=2&sort=name"), t({}, ""), t({ q: "code" }, "q=code"), t({ active: "", x: "1" }, "?active&x=1"), t({}, "?")]),
  c("pagination", "api", 2, "Split the troops", "Return `{ data, page, pages }`: the items on the given `page` (starting at 1) with `size` items per page, and the total number of pages.", ["items", "page", "size"],
    [t({ data: [3, 4], page: 2, pages: 3 }, [1, 2, 3, 4, 5], 2, 2), t({ data: [5], page: 3, pages: 3 }, [1, 2, 3, 4, 5], 3, 2), t({ data: [], page: 1, pages: 0 }, [], 1, 10), t({ data: [], page: 4, pages: 1 }, [1], 4, 5)]),
  c("semver", "pro", 2, "Version duel", "Compare two `\"major.minor.patch\"` versions. Return 1 if `a` > `b`, -1 if `a` < `b`, otherwise 0.", ["a", "b"],
    [t(1, "1.10.0", "1.9.0"), t(0, "2.0.0", "2.0.0"), t(-1, "1.0.9", "1.1.0"), t(1, "10.0.0", "9.9.9"), t(-1, "0.0.1", "0.0.2")]),
  c("strong-password", "pro", 2, "The fortress key", "Return true if `password` has at least 8 characters, one uppercase letter, one lowercase letter and one digit.", ["password"],
    [t(true, "Fortress1"), t(false, "Short1"), t(false, "nouppercase1"), t(false, "NOLOWERCASE1"), t(false, "NoDigitsHere"), t(true, "abcdEF12")]),

  // ───────────── Tier 3: advanced ─────────────
  c("caesar-cipher", "bases", 3, "Caesar's cipher", "Shift each letter (a-z, A-Z) of `text` by `key` positions, wrapping around after z. Case and all other characters stay unchanged; `key` can be negative.", ["text", "key"],
    [t("Def!", "Abc!", 3), t("abc", "xyz", 3), t("xyz", "abc", -3), t("Yes 1", "Yes 1", 26), t("", "", 5), t("Bcd", "Abc", 27)]),
  c("roman-numerals", "bases", 3, "Roman legions", "Convert `n` (1 to 3999) to Roman numerals.", ["n"],
    [t("IX", 9), t("XLII", 42), t("MCMXCIV", 1994), t("III", 3), t("MMMCMXCIX", 3999), t("CD", 400)]),
  c("balanced-brackets", "algo", 3, "Close ranks", "Return true if every `()`, `[]` and `{}` in `text` is correctly opened and closed. Ignore all other characters.", ["text"],
    [t(true, "f(a[0]) { }"), t(false, "(]"), t(false, "(("), t(true, ""), t(false, "([)]"), t(false, ")(")]),
  c("longest-substring", "algo", 3, "The longest charge", "Return the length of the longest substring of `s` without a repeated character.", ["s"],
    [t(3, "abcabcbb"), t(1, "bbbb"), t(3, "pwwkew"), t(0, ""), t(2, "abba"), t(5, "tmmzuxt")]),
  c("left-join", "data", 3, "The great join", "For each customer (`id`, `name`), return `{ name, total }` with the sum of the `amount` of their orders (`customer_id`, `amount`). A customer without orders has a total of 0. This is a LEFT JOIN with a GROUP BY.", ["customers", "orders"],
    [t([{ name: "Ada", total: 30 }, { name: "Bob", total: 0 }], [{ id: 1, name: "Ada" }, { id: 2, name: "Bob" }], [{ customer_id: 1, amount: 10 }, { customer_id: 1, amount: 20 }]), t([], [], []), t([{ name: "Eve", total: 5 }], [{ id: 7, name: "Eve" }], [{ customer_id: 7, amount: 5 }, { customer_id: 99, amount: 1000 }])]),
  c("parse-csv", "data", 3, "The CSV archives", "The first line of `csv` holds the column names, separated by `;`. Return a list of objects (values as strings). Ignore empty lines.", ["csv"],
    [t([{ name: "Ada", age: "36" }, { name: "Bob", age: "20" }], "name;age\nAda;36\nBob;20"), t([], "name;age"), t([{ a: "1" }], "a\n1\n\n"), t([{ a: "", b: "2" }], "a;b\n;2")]),
  c("route-matcher", "api", 3, "The router", "Match `path` against `pattern` (such as `\"/users/:id\"`). Return the dictionary of parameters, `{}` if there are none, or `null` / `None` if it does not match.", ["pattern", "path"],
    [t({ id: "42" }, "/users/:id", "/users/42"), t(null, "/users/:id", "/posts/42"), t({}, "/health", "/health"), t(null, "/users/:id", "/users/42/posts"), t({ u: "1", p: "9" }, "/users/:u/posts/:p", "/users/1/posts/9")]),
  c("validate-body", "api", 3, "Checkpoint", "Validate `body` and return the list of errors, in this order: `\"email required\"` if `email` is missing or empty, else `\"email invalid\"` if it has no `@`; then `\"age required\"` if `age` is missing, else `\"age invalid\"` if it is below 18.", ["body"],
    [t([], { email: "a@b.com", age: 20 }), t(["email required", "age required"], {}), t(["email invalid", "age invalid"], { email: "ab", age: 12 }), t(["email required"], { email: "", age: 18 }), t(["age invalid"], { email: "a@b", age: 0 })]),
  c("escape-html", "pro", 3, "Anti-XSS shield", "Escape `text` so it can be displayed safely: `&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `\"` → `&quot;`.", ["text"],
    [t("&lt;script&gt;", "<script>"), t("a &amp; b", "a & b"), t("&quot;ok&quot;", "\"ok\""), t("&amp;lt;", "&lt;"), t("", "")]),
  c("log-levels", "pro", 3, "Read the logs", "Each line looks like `\"date LEVEL message\"`. Return the number of lines per level. Ignore lines with fewer than 3 words.", ["lines"],
    [t({ ERROR: 2, INFO: 1 }, ["2025-01-01 ERROR database lost", "2025-01-01 INFO back online", "2025-01-02 ERROR disk"]), t({}, []), t({ WARN: 1 }, ["corrupted", "2025-01-01 WARN slow", ""]), t({ INFO: 2 }, ["d INFO a b c", "d INFO ERROR"])]),

  // ───────────── Tier 4: professional ─────────────
  c("spiral-matrix", "bases", 4, "The spiral staircase", "Return the elements of `matrix` read in a spiral, clockwise from the top-left corner.", ["matrix"],
    [t([1, 2, 3, 6, 9, 8, 7, 4, 5], [[1, 2, 3], [4, 5, 6], [7, 8, 9]]), t([], []), t([1, 2, 3], [[1, 2, 3]]), t([1, 2, 3], [[1], [2], [3]]), t([1, 2, 3, 4, 8, 7, 6, 5], [[1, 2, 3, 4], [5, 6, 7, 8]])]),
  c("rpn-calculator", "bases", 4, "Reverse Polish notation", "Evaluate `tokens` written in reverse Polish notation. Operators: `+`, `-`, `*`. Numbers are given as strings. For example, `3 4 + 2 *` is 14.", ["tokens"],
    [t(14, ["3", "4", "+", "2", "*"]), t(5, ["5"]), t(-1, ["2", "3", "-"]), t(21, ["1", "2", "+", "3", "4", "+", "*"]), t(-6, ["-2", "3", "*"])]),
  c("maze-path", "algo", 4, "The maze", "In `grid`, 0 is free and 1 is a wall. Return the minimum number of steps (up, down, left, right) from the top-left corner to the bottom-right corner, or -1. Both corners are free.", ["grid"],
    [t(4, [[0, 0, 0], [1, 1, 0], [1, 1, 0]]), t(-1, [[0, 1], [1, 0]]), t(0, [[0]]), t(2, [[0, 0], [0, 0]]), t(10, [[0, 0, 0], [1, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 0]])]),
  c("coin-change", "algo", 4, "Pay the mercenaries", "Return the minimum number of `coins` needed to make `amount` (each value can be reused), or -1 if it is impossible.", ["coins", "amount"],
    [t(3, [1, 2, 5], 11), t(-1, [2], 3), t(0, [1], 0), t(2, [1, 3, 4], 6), t(3, [5, 10, 25], 60)]),
  c("atomic-transfers", "data", 4, "Atomic transactions", "Apply each transfer (`from`, `to`, `amount`) to `balances` and return the final balances. A transfer is rejected entirely if funds are insufficient or if either account does not exist.", ["balances", "transfers"],
    [t({ a: 50, b: 50 }, { a: 100, b: 0 }, [{ from: "a", to: "b", amount: 50 }]), t({ a: 10, b: 0 }, { a: 10, b: 0 }, [{ from: "a", to: "b", amount: 11 }]), t({ a: 10 }, { a: 10 }, [{ from: "a", to: "z", amount: 5 }]), t({ a: 0, b: 0, c: 10 }, { a: 10, b: 0, c: 0 }, [{ from: "a", to: "b", amount: 10 }, { from: "a", to: "c", amount: 1 }, { from: "b", to: "c", amount: 10 }]), t({ a: 5 }, { a: 5 }, [])]),
  c("deploy-order", "data", 4, "Deployment order", "`services` maps each service to the list of its dependencies. Return a start order where dependencies come first; at each step, take the first ready service in alphabetical order. If there is a cycle, return `[]`.", ["services"],
    [t(["db", "api", "web"], { web: ["api"], api: ["db"], db: [] }), t([], { a: ["b"], b: ["a"] }), t([], {}), t(["a", "b", "c"], { c: [], b: [], a: [] }), t(["b", "a", "c"], { a: ["b"], b: [], c: [] })]),
  c("rate-limiter", "api", 4, "The rate limiter", "`times` is the ascending list of seconds at which requests arrive. A request is accepted if fewer than `limit` requests were accepted during the last `window` seconds (a request at time `x` no longer counts at `x + window`). Return the list of decisions (booleans).", ["times", "limit", "window"],
    [t([true, true, false, true], [0, 1, 2, 10], 2, 10), t([], [], 5, 10), t([true, false, false, true], [0, 1, 2, 3], 1, 3), t([true, true, true], [5, 5, 5], 3, 1), t([false], [1], 0, 1)]),
  c("retry-backoff", "api", 4, "Exponential backoff", "`responses` holds the HTTP codes of successive attempts. On a 5xx, wait 1 s, then 2 s, 4 s… and try again, with at most `retries` retries. Any other code stops. Return `{ attempts, waited, success }`; `success` is true only if the last code received is a 2xx.", ["responses", "retries"],
    [t({ attempts: 3, waited: 3, success: true }, [500, 503, 200], 5), t({ attempts: 1, waited: 0, success: true }, [200], 3), t({ attempts: 1, waited: 0, success: false }, [404, 200], 3), t({ attempts: 3, waited: 3, success: false }, [500, 500, 500, 200], 2), t({ attempts: 1, waited: 0, success: false }, [500, 200], 0)]),
  c("lru-cache", "pro", 4, "The LRU cache", "Simulate a cache holding `capacity` entries. `operations` contains `[\"set\", key, value]` or `[\"get\", key]`. Reading or writing a key makes it the most recent; beyond capacity, the least recent key is evicted. Return the list of `get` results (`null` / `None` when missing).", ["capacity", "operations"],
    [t([1, null, 3], 2, [["set", "a", 1], ["set", "b", 2], ["get", "a"], ["set", "c", 3], ["get", "b"], ["get", "c"]]), t([null], 1, [["get", "x"]]), t([2], 1, [["set", "a", 1], ["set", "a", 2], ["get", "a"]]), t([null, 1], 2, [["set", "a", 0], ["set", "b", 2], ["set", "a", 1], ["set", "c", 3], ["get", "b"], ["get", "a"]])]),
  c("role-permissions", "pro", 4, "Roles and inheritance", "`roles` maps a role to `{ inherits: [roles], permissions: [strings] }`. Return true if `role` has `permission`, directly or through inheritance. An unknown role has no rights, and inheritance cycles must not hang your code.", ["roles", "role", "permission"],
    [t(true, { admin: { inherits: ["editor"], permissions: ["delete"] }, editor: { inherits: [], permissions: ["write"] } }, "admin", "write"), t(false, { admin: { inherits: ["editor"], permissions: ["delete"] }, editor: { inherits: [], permissions: ["write"] } }, "editor", "delete"), t(false, {}, "ghost", "read"), t(false, { a: { inherits: ["b"], permissions: [] }, b: { inherits: ["a"], permissions: [] } }, "a", "read"), t(true, { a: { inherits: ["b"], permissions: [] }, b: { inherits: ["c"], permissions: [] }, c: { inherits: [], permissions: ["read"] } }, "a", "read")]),
];

/**
 * Challenge ids used before the project moved to English. They are still sent by a
 * database that has not run the `arena_english` migration, and by saved guest battles.
 */
export const LEGACY_IDS: Record<string, string> = {
  somme: "array-sum", "pair-impair": "odd-even", occurrences: "count-items", "sans-doublon": "unique-ids",
  "famille-statut": "status-family", "joindre-url": "join-url", "masquer-secret": "mask-secret",
  voyelles: "count-vowels", "deux-sommes": "two-sum", dichotomie: "binary-search", "grouper-service": "group-by-team",
  "meilleur-client": "top-customer", "mot-de-passe": "strong-password", cesar: "caesar-cipher", romains: "roman-numerals",
  parentheses: "balanced-brackets", "sous-chaine": "longest-substring", jointure: "left-join", csv: "parse-csv",
  routeur: "route-matcher", validation: "validate-body", "echapper-html": "escape-html", journaux: "log-levels",
  spirale: "spiral-matrix", polonaise: "rpn-calculator", labyrinthe: "maze-path", monnaie: "coin-change",
  transactions: "atomic-transfers", dependances: "deploy-order", limiteur: "rate-limiter", reessais: "retry-backoff",
  "cache-lru": "lru-cache", droits: "role-permissions",
};

export const challengeById = (id: string) => challenges.find((x) => x.id === (LEGACY_IDS[id] ?? id));
