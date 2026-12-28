"""Python reference solutions: each one must pass every test in the catalogue."""
import json, re, sys, heapq
from collections import Counter, OrderedDict, deque

def lru(cap, ops):
    c, out = OrderedDict(), []
    for op in ops:
        k = op[1]
        if op[0] == "get":
            if k in c: c.move_to_end(k)
            out.append(c.get(k))
        else:
            c[k] = op[2]; c.move_to_end(k)
            if len(c) > cap: c.popitem(last=False)
    return out

def group_by_team(es):
    r = {}
    for e in es: r.setdefault(e["team"], []).append(e["name"])
    return r

def top_customer(cs):
    r = Counter()
    for x in cs: r[x["customer"]] += x["amount"]
    return min(r, key=lambda k: (-r[k], k)) if r else None

def parse_query(q):
    q = q.removeprefix("?")
    return {p.partition("=")[0]: p.partition("=")[2] for p in q.split("&") if p}

def caesar(s, k):
    f = lambda ch, b: chr((ord(ch) - b + k) % 26 + b)
    return "".join(f(x, 97) if "a" <= x <= "z" else f(x, 65) if "A" <= x <= "Z" else x for x in s)

def roman(n):
    r = ""
    for v, s in [(1000,"M"),(900,"CM"),(500,"D"),(400,"CD"),(100,"C"),(90,"XC"),(50,"L"),(40,"XL"),(10,"X"),(9,"IX"),(5,"V"),(4,"IV"),(1,"I")]:
        r += s * (n // v); n %= v
    return r

def balanced(s):
    p, m = [], {")": "(", "]": "[", "}": "{"}
    for x in s:
        if x in "([{": p.append(x)
        elif x in m and (not p or p.pop() != m[x]): return False
    return not p

def longest(s):
    return max((j - i for i in range(len(s)) for j in range(i + 1, len(s) + 1) if len(set(s[i:j])) == j - i), default=0)

def csv(s):
    h, *l = s.split("\n"); h = h.split(";")
    return [dict(zip(h, x.split(";"))) for x in l if x]

def match_route(m, c):
    m, c = m.split("/"), c.split("/")
    if len(m) != len(c): return None
    r = {}
    for a, b in zip(m, c):
        if a.startswith(":"): r[a[1:]] = b
        elif a != b: return None
    return r

def validate(c):
    e = []
    if not c.get("email"): e.append("email required")
    elif "@" not in c["email"]: e.append("email invalid")
    if "age" not in c: e.append("age required")
    elif c["age"] < 18: e.append("age invalid")
    return e

def spiral(m):
    r = []
    while m:
        r += m[0]; m = [list(x) for x in zip(*m[1:])][::-1]
    return r

def rpn(js):
    p = []
    for j in js:
        if j in ("+", "-", "*"):
            b, a = p.pop(), p.pop(); p.append(a + b if j == "+" else a - b if j == "-" else a * b)
        else: p.append(int(j))
    return p[0]

def maze(g):
    q, vu = deque([(0, 0, 0)]), {(0, 0)}
    while q:
        y, x, d = q.popleft()
        if (y, x) == (len(g) - 1, len(g[0]) - 1): return d
        for a, b in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
            if 0 <= a < len(g) and 0 <= b < len(g[0]) and not g[a][b] and (a, b) not in vu:
                vu.add((a, b)); q.append((a, b, d + 1))
    return -1

def coin_change(ps, m):
    d = [0] + [10**9] * m
    for i in range(1, m + 1): d[i] = min([d[i - p] + 1 for p in ps if p <= i], default=10**9)
    return d[m] if d[m] < 10**9 else -1

def transfer(s, vs):
    s = dict(s)
    for v in vs:
        if v["from"] in s and v["to"] in s and s[v["from"]] >= v["amount"]:
            s[v["from"]] -= v["amount"]; s[v["to"]] += v["amount"]
    return s

def deploy_order(s):
    r = []
    while len(r) < len(s):
        p = sorted(k for k in s if k not in r and all(d in r for d in s[k]))
        if not p: return []
        r.append(p[0])
    return r

def rate_limiter(ts, mx, f):
    ok, r = [], []
    for x in ts:
        a = sum(1 for o in ok if o > x - f) < mx
        r.append(a)
        if a: ok.append(x)
    return r

def retry(rs, mx):
    n, w = 0, 0
    while rs[n] >= 500 and n < mx: w += 2 ** n; n += 1
    return {"attempts": n + 1, "waited": w, "success": 200 <= rs[n] < 300}

def has_permission(roles, role, perm, vus=()):
    if role in vus or role not in roles: return False
    r = roles[role]
    return perm in r["permissions"] or any(has_permission(roles, h, perm, (*vus, role)) for h in r["inherits"])

def js(x):
    try: return json.loads(x)
    except ValueError: return {"error": "invalid json"}

def median(v):
    v = sorted(v); n = len(v)
    return None if not n else v[n // 2] if n % 2 else (v[n // 2 - 1] + v[n // 2]) / 2

def nested_sum(l): return sum(nested_sum(x) if isinstance(x, list) else x for x in l)

def rest(m, i, ex): return 405 if m not in ("GET", "DELETE") else 404 if i not in ex else 200 if m == "GET" else 204

SOL = {
    "array-sum": sum, "odd-even": lambda n: "odd" if n % 2 else "even", "maximum": lambda l: max(l, default=None),
    "palindrome": lambda m: m.lower() == m.lower()[::-1], "count-items": lambda l: dict(Counter(l)),
    "unique-ids": lambda l: list(dict.fromkeys(l)),
    "status-family": lambda n: {2: "success", 3: "redirect", 4: "client error", 5: "server error"}.get(n // 100, "unknown"),
    "join-url": lambda a, b: a.rstrip("/") + "/" + b.lstrip("/"),
    "snake-case": lambda s: re.sub(r"[A-Z]", lambda m: "_" + m[0].lower(), s),
    "mask-secret": lambda s: "*" * len(s) if len(s) <= 4 else "*" * (len(s) - 4) + s[-4:],
    "fizzbuzz": lambda n: [("Fizz" * (i % 3 == 0) + "Buzz" * (i % 5 == 0)) or i for i in range(1, n + 1)],
    "count-vowels": lambda s: sum(x in "aeiou" for x in s.lower()),
    "two-sum": lambda l, c: next([i, j] for i in range(len(l)) for j in range(i + 1, len(l)) if l[i] + l[j] == c),
    "binary-search": lambda l, c: l.index(c) if c in l else -1,
    "group-by-team": group_by_team, "top-customer": top_customer, "query-string": parse_query,
    "pagination": lambda e, p, n: {"data": e[(p - 1) * n:p * n], "page": p, "pages": -(-len(e) // n)},
    "semver": lambda a, b: (lambda x, y: (x > y) - (x < y))(*[[int(n) for n in v.split(".")] for v in (a, b)]),
    "strong-password": lambda m: len(m) >= 8 and all(re.search(r, m) for r in ("[A-Z]", "[a-z]", "[0-9]")),
    "caesar-cipher": caesar, "roman-numerals": roman, "balanced-brackets": balanced, "longest-substring": longest,
    "left-join": lambda cl, co: [{"name": c["name"], "total": sum(o["amount"] for o in co if o["customer_id"] == c["id"])} for c in cl],
    "parse-csv": csv, "route-matcher": match_route, "validate-body": validate,
    "escape-html": lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;"),
    "log-levels": lambda l: dict(Counter(x.split()[1] for x in l if len(x.split()) >= 3)),
    "spiral-matrix": spiral, "rpn-calculator": rpn, "maze-path": maze, "coin-change": coin_change, "atomic-transfers": transfer,
    "deploy-order": deploy_order, "rate-limiter": rate_limiter, "retry-backoff": retry, "lru-cache": lru, "role-permissions": has_permission,
    # Lessons
    "variables": lambda a, b: a * b, "conditions": lambda v: "down" if v <= 0 else "wounded" if v < 50 else "ready",
    "loops": lambda l: sum(v > 0 for v in l), "lists-and-text": lambda s: "".join(m[0] for m in s.split(" ")).upper(),
    "dictionaries": lambda a, b: {k: a.get(k, 0) + b.get(k, 0) for k in {**a, **b}},
    "filter-and-map": lambda j, m: [x["name"] for x in j if x["level"] >= m], "errors": js,
    "sorting-and-complexity": lambda s, k: sorted(s, reverse=True)[:k], "recursion": nested_sum,
    "using-apis": lambda r: [u["email"] for u in r["body"]["users"]] if r["status"] == 200 else [], "rest-design": rest,
    "information-systems": lambda c, f: list(dict.fromkeys(x["customer_id"] for x in f if x["customer_id"] not in {k["id"] for k in c})),
    "testing": median, "security": lambda c, a: {k: v for k, v in c.items() if k in a},
    "clean-code": lambda m, p: 0 if m == "standard" and p >= 5000 else {"standard": 500, "express": 1200, "pickup": 0}.get(m, -1),
    "reliability": lambda e: sum({x["id"]: x["amount"] for x in e}.values()),
}

bad = []
for ex in json.load(sys.stdin):
    if ex["id"] not in SOL:
        bad.append(f"{ex['id']}: missing solution"); continue
    for i, t in enumerate(ex["tests"]):
        got = json.loads(json.dumps(SOL[ex["id"]](*t["args"])))
        if got != t["expected"]: bad.append(f"{ex['id']} #{i}: {got!r} != {t['expected']!r}")
print("\n".join(bad))
sys.exit(bool(bad))
