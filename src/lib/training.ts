import type { Exercise, TestCase } from "./arena/challenges";
import type { Language, Tier } from "./arena/rules";

export interface TrainingLesson extends Exercise {
  id: string;
  tier: Tier;
  /** What the lesson teaches, one entry per paragraph. */
  theory: string[];
  example: Record<Language, string>;
  hint: string;
}

const t = (expected: unknown, ...args: unknown[]): TestCase => ({ args, expected });

/** The array order is the order of the path, from beginner to professional. */
export const training: TrainingLesson[] = [
  {
    id: "variables", tier: 1, title: "Variables and functions",
    theory: [
      "A variable keeps a value under a name. A function receives parameters, does some work, then hands back a result with `return`.",
      "Every battle follows this model: your `solution` function is called, and what it returns is compared with the expected result. Printing is not returning.",
    ],
    example: {
      javascript: "function damage(strength, weapon) {\n  const total = strength + weapon;\n  return total;\n}\n\ndamage(10, 5); // 15",
      python: "def damage(strength, weapon):\n    total = strength + weapon\n    return total\n\ndamage(10, 5)  # 15",
    },
    prompt: "A warrior hits with their `strength`, multiplied by the number of `hits`. Return the total damage.",
    params: ["strength", "hits"], tests: [t(30, 10, 3), t(0, 5, 0), t(7, 7, 1)],
    hint: "Multiplication is written `*`. Don't forget `return`.",
  },
  {
    id: "conditions", tier: 1, title: "Conditions",
    theory: [
      "A program makes decisions with `if` and `else`. Compare values with `===` in JavaScript and `==` in Python.",
      "The order of your checks matters: the first one that is true wins. Start with the strictest case.",
    ],
    example: {
      javascript: "function rank(points) {\n  if (points >= 100) {\n    return \"gold\";\n  } else if (points >= 50) {\n    return \"silver\";\n  }\n  return \"bronze\";\n}",
      python: "def rank(points):\n    if points >= 100:\n        return \"gold\"\n    elif points >= 50:\n        return \"silver\"\n    return \"bronze\"",
    },
    prompt: "Return `\"down\"` if `health` is 0 or less, `\"wounded\"` if it is below 50, otherwise `\"ready\"`.",
    params: ["health"], tests: [t("down", 0), t("wounded", 49), t("ready", 50), t("down", -10), t("ready", 100)],
    hint: "Check `health <= 0` first, then `health < 50`.",
  },
  {
    id: "loops", tier: 1, title: "Loops",
    theory: [
      "A loop repeats some work for each element. The most common pattern is the accumulator: a variable starts from a neutral value and is updated on every pass.",
      "Always think about the empty list: the loop never runs, so your starting value becomes the answer.",
    ],
    example: {
      javascript: "let total = 0;\nfor (const x of [4, 6]) {\n  total += x;\n}\n// total is 10",
      python: "total = 0\nfor x in [4, 6]:\n    total += x\n# total is 10",
    },
    prompt: "`health` lists the health of each enemy. Return how many are still standing (health strictly above 0).",
    params: ["health"], tests: [t(2, [10, 0, 5]), t(0, []), t(0, [0, -3]), t(3, [1, 1, 1])],
    hint: "Start a counter at 0 and add 1 whenever the value is above 0.",
  },
  {
    id: "lists-and-text", tier: 1, title: "Lists and text",
    theory: [
      "Text becomes a list with `split`, and a list becomes text again with `join`. Once split, each piece can be transformed on its own.",
      "Indices start at 0: the first element is `words[0]`.",
    ],
    example: {
      javascript: "\"red black\".split(\" \");       // [\"red\", \"black\"]\n[\"a\", \"b\"].join(\"-\");         // \"a-b\"\n\"fire\"[0].toUpperCase();      // \"F\"",
      python: "\"red black\".split(\" \")       # [\"red\", \"black\"]\n\"-\".join([\"a\", \"b\"])         # \"a-b\"\n\"fire\"[0].upper()            # \"F\"",
    },
    prompt: "Return the uppercase initials of the words in `name`, which are separated by a single space. For example, `\"ada lovelace\"` gives `\"AL\"`.",
    params: ["name"], tests: [t("AL", "ada lovelace"), t("G", "grace"), t("JVN", "John von neumann")],
    hint: "Split on the space, take the character at index 0 of each word, then join with an empty string.",
  },
  {
    id: "dictionaries", tier: 2, title: "Objects and dictionaries",
    theory: [
      "An object (JavaScript) or dictionary (Python) links keys to values. Finding a key is almost instant, even among millions of entries.",
      "JSON data, configuration files and indexes are all built this way: you will meet this structure everywhere at work.",
    ],
    example: {
      javascript: "const stock = { iron: 3 };\nstock.wood = 5;\nstock[\"gold\"] ?? 0;        // 0 if the key is missing\nObject.entries(stock);     // [[\"iron\", 3], [\"wood\", 5]]",
      python: "stock = {\"iron\": 3}\nstock[\"wood\"] = 5\nstock.get(\"gold\", 0)       # 0 if the key is missing\nlist(stock.items())        # [(\"iron\", 3), (\"wood\", 5)]",
    },
    prompt: "Merge two stocks `a` and `b`, adding up the quantities of the keys they share.",
    params: ["a", "b"], tests: [t({ iron: 5, wood: 1 }, { iron: 3 }, { iron: 2, wood: 1 }), t({}, {}, {}), t({ gold: 1 }, { gold: 1 }, {})],
    hint: "Copy `a`, then go through `b`, adding to the existing value, or to 0 if the key is missing.",
  },
  {
    id: "filter-and-map", tier: 2, title: "Filter and transform",
    theory: [
      "Instead of writing a loop, describe the result: keep what matters, then transform it. In JavaScript, use `filter` and `map`. In Python, use a list comprehension.",
      "These operations create a new list and leave the original untouched, which avoids bugs that are hard to track down.",
    ],
    example: {
      javascript: "[1, 2, 3, 4]\n  .filter((n) => n % 2 === 0)\n  .map((n) => n * 10); // [20, 40]",
      python: "[n * 10 for n in [1, 2, 3, 4] if n % 2 == 0]\n# [20, 40]",
    },
    prompt: "Each player has a `name` and a `level`. Return the names of the players whose level is at least `minimum`.",
    params: ["players", "minimum"],
    tests: [t(["Ada"], [{ name: "Ada", level: 9 }, { name: "Bob", level: 2 }], 5), t([], [], 1), t(["Ada", "Bob"], [{ name: "Ada", level: 5 }, { name: "Bob", level: 5 }], 5)],
    hint: "Filter on the level first, then keep only the name.",
  },
  {
    id: "errors", tier: 2, title: "Error handling",
    theory: [
      "In production, data is sometimes broken. Professional code plans for failure: `try / catch` in JavaScript, `try / except` in Python.",
      "Only catch what you know how to handle, as close as possible to the risky operation. An error swallowed in silence is worse than a crash.",
    ],
    example: {
      javascript: "try {\n  JSON.parse(\"{broken\");\n} catch (error) {\n  console.log(error.message);\n}",
      python: "import json\n\ntry:\n    json.loads(\"{broken\")\nexcept json.JSONDecodeError as error:\n    print(error)",
    },
    prompt: "Parse the JSON in `text` and return the result. If it is invalid, return `{ \"error\": \"invalid json\" }`.",
    params: ["text"], tests: [t({ a: 1 }, "{\"a\": 1}"), t({ error: "invalid json" }, "{oops"), t([1, 2], "[1, 2]"), t({ error: "invalid json" }, "")],
    hint: "Put the parsing in the `try` and the fallback answer in the `catch` / `except`.",
  },
  {
    id: "sorting-and-complexity", tier: 2, title: "Sorting and complexity",
    theory: [
      "Complexity measures how the work grows with the data. Going through a list: O(n). Two nested loops: O(n²). Sorting: O(n log n). Searching a sorted list by halving it: O(log n).",
      "For 1 million elements, O(n²) means a trillion operations. Sorting first often changes everything. Careful: in JavaScript, `sort()` without a function compares values as text.",
    ],
    example: {
      javascript: "[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]\n[10, 9, 1].sort();                // [1, 10, 9]: a trap!",
      python: "sorted([10, 9, 1])                  # [1, 9, 10]\nsorted([\"bb\", \"a\"], key=len)       # [\"a\", \"bb\"]",
    },
    prompt: "Return the `k` highest `scores`, from highest to lowest.",
    params: ["scores", "k"], tests: [t([100, 20], [9, 100, 20], 2), t([], [1, 2], 0), t([5], [5], 3), t([10, 9, 1], [1, 10, 9], 3)],
    hint: "Sort in descending order, then take a slice of the first `k`.",
  },
  {
    id: "recursion", tier: 3, title: "Recursion",
    theory: [
      "A recursive function calls itself on a smaller problem. It needs a base case that stops, and a call that moves closer to it.",
      "It is the natural tool for nested structures: folders, menus, comment threads, trees.",
    ],
    example: {
      javascript: "function factorial(n) {\n  if (n <= 1) return 1;        // base case\n  return n * factorial(n - 1); // smaller problem\n}",
      python: "def factorial(n):\n    if n <= 1:\n        return 1                # base case\n    return n * factorial(n - 1) # smaller problem",
    },
    prompt: "`items` contains numbers and nested lists, with no depth limit. Return the sum of all the numbers.",
    params: ["items"], tests: [t(10, [1, [2, [3, 4]]]), t(0, []), t(0, [[], [[]]]), t(6, [1, 2, 3])],
    hint: "For each element: if it is a list (`Array.isArray` / `isinstance(x, list)`), add `solution(x)`, otherwise add the number.",
  },
  {
    id: "using-apis", tier: 3, title: "Using an API",
    theory: [
      "An HTTP API answers with a status code and a body, almost always in JSON. The professional reflex is to check the status before touching the body.",
      "In JavaScript you call an API with `fetch`, in Python with `requests` or `httpx`. Here the response is already given to you, so focus on reading it.",
    ],
    example: {
      javascript: "const response = await fetch(\"/api/users/1\");\nif (!response.ok) throw new Error(`HTTP ${response.status}`);\nconst user = await response.json();",
      python: "response = requests.get(\"https://example.dev/api/users/1\")\nresponse.raise_for_status()\nuser = response.json()",
    },
    prompt: "`response` has a `status` and a `body`. If the status is 200, return the list of `email` values found in `body.users`. Otherwise, return an empty list.",
    params: ["response"],
    tests: [t(["a@x.com", "b@x.com"], { status: 200, body: { users: [{ email: "a@x.com" }, { email: "b@x.com" }] } }), t([], { status: 500, body: null }), t([], { status: 200, body: { users: [] } })],
    hint: "Check the status first: when it is 500, `body` is empty and reading it would crash your code.",
  },
  {
    id: "rest-design", tier: 3, title: "Designing a REST API",
    theory: [
      "REST organizes an API around resources (`/articles`, `/articles/12`) and verbs: GET reads, POST creates, PUT replaces, DELETE removes.",
      "The status code is part of the contract: 200 read succeeded, 201 created, 204 success without content, 404 resource not found, 405 method not allowed.",
    ],
    example: {
      javascript: "app.get(\"/articles/:id\", (req, res) => {\n  const article = articles[req.params.id];\n  if (!article) return res.status(404).end();\n  res.status(200).json(article);\n});",
      python: "@app.get(\"/articles/{id}\")\ndef read(id: str):\n    if id not in articles:\n        raise HTTPException(status_code=404)\n    return articles[id]",
    },
    prompt: "For the resource `id` and the list of `existing` ids, return the right status code: any `method` other than `GET` or `DELETE` → 405; missing resource → 404; `GET` → 200; `DELETE` → 204.",
    params: ["method", "id", "existing"], tests: [t(200, "GET", 1, [1, 2]), t(204, "DELETE", 2, [1, 2]), t(404, "GET", 9, [1]), t(405, "PATCH", 9, [1])],
    hint: "Check in the order of the statement: the method, then existence, then the action.",
  },
  {
    id: "information-systems", tier: 3, title: "Information systems",
    theory: [
      "An information system stores its data in tables linked by identifiers. A foreign key (`customer_id`) points to the primary key (`id`) of another table, so the same data is never copied everywhere.",
      "In SQL, `JOIN` brings tables together. In code, you build an index by identifier and look things up in it: O(n + m) instead of O(n × m).",
    ],
    example: {
      javascript: "// SELECT p.title, a.name FROM posts p\n// JOIN authors a ON a.id = p.author_id\nconst byId = new Map(authors.map((a) => [a.id, a]));\nposts.map((p) => ({\n  title: p.title,\n  name: byId.get(p.author_id).name,\n}));",
      python: "# SELECT p.title, a.name FROM posts p\n# JOIN authors a ON a.id = p.author_id\nby_id = {a[\"id\"]: a for a in authors}\n[{\"title\": p[\"title\"],\n  \"name\": by_id[p[\"author_id\"]][\"name\"]} for p in posts]",
    },
    prompt: "Each invoice has a `customer_id`. Return the orphan `customer_id` values, those missing from the `id` of `customers`, in order and without duplicates.",
    params: ["customers", "invoices"],
    tests: [t([9], [{ id: 1 }], [{ customer_id: 1 }, { customer_id: 9 }, { customer_id: 9 }]), t([], [], []), t([3, 2], [{ id: 1 }], [{ customer_id: 3 }, { customer_id: 2 }])],
    hint: "Put the known `id` values in a `Set` / `set`, then go through the invoices.",
  },
  {
    id: "testing", tier: 4, title: "Tests and edge cases",
    theory: [
      "An automated test describes an expected behavior and checks it after every change. It protects the team as the code evolves.",
      "Bugs live at the edges: empty, zero, negative, duplicate, single element, missing value. Write those cases before the code and your function will be right the first time.",
    ],
    example: {
      javascript: "test(\"an empty list has no average\", () => {\n  expect(average([])).toBe(null);\n});",
      python: "def test_empty_list():\n    assert average([]) is None",
    },
    prompt: "Return the median of `values`: the middle element once sorted, or the average of the two middle ones if there is an even number of them. Empty list: `null` / `None`. The values are not sorted.",
    params: ["values"], tests: [t(3, [5, 3, 1]), t(2.5, [4, 1, 2, 3]), t(null, []), t(7, [7]), t(10, [2, 10, 100])],
    hint: "Sort a copy numerically, then tell even and odd counts apart with `% 2`.",
  },
  {
    id: "security", tier: 4, title: "Security",
    theory: [
      "Golden rule: never trust anything that comes from outside. Allow a known list rather than forbidding a list of dangers, which will always be incomplete.",
      "Never build an SQL query by gluing text together: use parameters. Never store a password in plain text, or a secret key in the code.",
    ],
    example: {
      javascript: "// Open to injection:\ndb.query(`SELECT * FROM users WHERE name = '${name}'`);\n// Safe:\ndb.query(\"SELECT * FROM users WHERE name = $1\", [name]);",
      python: "# Open to injection:\ncur.execute(f\"SELECT * FROM users WHERE name = '{name}'\")\n# Safe:\ncur.execute(\"SELECT * FROM users WHERE name = %s\", (name,))",
    },
    prompt: "A client sends a dictionary `body` to update their profile. Return only the fields listed in `allowed`, so they cannot give themselves a role.",
    params: ["body", "allowed"], tests: [t({ name: "Ada" }, { name: "Ada", role: "admin" }, ["name", "bio"]), t({}, { role: "admin" }, ["name"]), t({ name: "A", bio: "" }, { bio: "", name: "A" }, ["name", "bio"])],
    hint: "Go through the keys of `body` and copy only those in the allowed list. An empty value is still a present field.",
  },
  {
    id: "clean-code", tier: 4, title: "Clean code and review",
    theory: [
      "Code is read far more often than it is written. Clear names, short functions and early returns beat a comment that apologizes for confusing code.",
      "In a team, every change goes through a Git branch, a review and automated tests. Replacing a cascade of `if` with a lookup table is a classic review request.",
    ],
    example: {
      javascript: "const RATES = { standard: 0, premium: 0.1 };\n\nfunction discount(customer) {\n  return RATES[customer.type] ?? 0;\n}",
      python: "RATES = {\"standard\": 0, \"premium\": 0.1}\n\ndef discount(customer):\n    return RATES.get(customer[\"type\"], 0)",
    },
    prompt: "Return the shipping cost in cents for a delivery `mode`: `\"standard\"` 500, `\"express\"` 1200, `\"pickup\"` 0. When the `cart` reaches 5000 cents, `\"standard\"` becomes free. Unknown mode: -1.",
    params: ["mode", "cart"], tests: [t(500, "standard", 1000), t(0, "standard", 5000), t(1200, "express", 9000), t(0, "pickup", 10), t(-1, "drone", 10)],
    hint: "Handle free shipping with an early return, then read the price from a table.",
  },
  {
    id: "reliability", tier: 4, title: "Architecture and reliability",
    theory: [
      "In a distributed system, a message can arrive twice: the network drops, the client tries again. An idempotent operation gives the same result whether it runs once or ten times.",
      "The way to get there is a unique identifier per operation: if it has been seen, do nothing. Payments, message queues and webhooks all rely on this principle.",
    ],
    example: {
      javascript: "async function pay(key, amount) {\n  const existing = await db.payments.find(key);\n  if (existing) return existing;\n  return db.payments.create({ key, amount });\n}",
      python: "def pay(key, amount):\n    existing = db.payments.get(key)\n    if existing:\n        return existing\n    return db.payments.create(key=key, amount=amount)",
    },
    prompt: "Each event has an `id` and an `amount`. Some are delivered several times. Return the final balance, counting each `id` only once.",
    params: ["events"], tests: [t(30, [{ id: "a", amount: 10 }, { id: "b", amount: 20 }, { id: "a", amount: 10 }]), t(0, []), t(-5, [{ id: "x", amount: -5 }, { id: "x", amount: -5 }])],
    hint: "Keep the `id` values you have already processed in a `Set` / `set`.",
  },
];

export const lessonById = (id: string) => training.find((l) => l.id === id);
