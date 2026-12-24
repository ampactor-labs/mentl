// edits.mjs — programs and what a person does to them next, each a chance for a
// session to keep something the edit should have undone. An edit is a list of
// states; a state is the text of the program, or its files by name. After each
// one a session must answer as a compiler started over that state does
// (ide/test-shim.mjs).
const E = `effect E {
  op() -> Int
}

handler one {
  op() => resume(7),
}
`;
const TRUST = `effect Trust {
  untrusted(v: String) -> Bool
}

type Untrusted = String where untrusted(self)

type Trusted = String where !untrusted(self)

fn read_cmd() -> Untrusted = "rm -rf /"

fn exec(cmd: Trusted) = len(cmd)
`;
const BANK = (arm, extra = '') => `effect Bank {
  got() -> [Int]
}

handler bank with buf = [0, 0] {
  got() => ${arm},
}

fn poke() with !Mutate = list_set(got(), 0, 5)

fn main() = len(poke() ~> bank)
${extra}`;
const PUT = (arm) => `effect Put {
  put(Int) -> ()
}

handler put_in(xs) {
  put(v) => ${arm},
}

fn quiet() with !Mutate = put(3)

fn main() = {
  let xs = [1, 2]
  quiet() ~> put_in(xs)
  len(xs)
}
`;
const ASK = (arm, other = '') => `effect Ask {
  ask() -> Int
}

handler first {
  ask() => ${arm},
}
${other}
fn body() = ask() + 1

fn calm() with !Alloc = body()

fn main() = calm() ~> first
`;
const TWO = (name, arm) => `effect A {
  one() -> Int
}

effect B {
  two() -> Int
}

handler first {
  one() => ${arm},
}

handler ${name} {
  two() => resume(2),
}

fn both() = one() + two()

fn main() = both() ~> first ~> ${name}
`;
// A program whose handler chain ends in the member named.
const ASKS = (last) => `effect Ask {
  ask(n: Int) -> Int
}

effect Tell {
  tell(n: Int) -> Int
}

handler fixed {
  ask(n) => resume(n + 1),
}

handler told with seen = 0 {
  tell(n) => resume(seen) with seen = seen + n,
}

handler both = fixed ~> ${last}

fn main() = ask(1) + tell(2) + len([1, 2]) ~> both
`;
// A program whose own function takes a name, and calls one.
const TOTAL = (name, used = 'total') => `let table = [1, 2, 3]

fn ${name}(xs) = xs |> map({ x => x * 2 }) |> fold(0, (a, b) => a + b)

fn main() = ${used}(table) + table[0]
`;
// A module value that stands away from `main`, whose clause its initializer owes.
const TABLE = (clause, n) => `fn main() ${clause}= len(table)

fn one() = 1

let table = [1, 2]

fn two() = 2

fn other() = ${n}
`;
const POS = 'type Positive = Int where 0 < self\n\nfn inv(n: Positive) = 100 / n\n\n';
// A program whose own general function updates a record of a declared type.
const UPDATE = (den, writes, uses) => `type Positive = Int where 0 < self

type R = {den: ${den}, n: Int}

fn part(r: R) = 100 / r.den

fn with_it(r, d) = {...r, ${writes}: d}

fn main() = ${uses}
`;
const THREAD = (arm) => `import threading

effect Tally {
  bump() -> Int
}

handler tally with n = 0 {
  bump() => ${arm},
}

fn both() = (bump()) >< (bump())

fn main() = (both() ~> parallel_compose ~> tally) |> { (a, b) => a + b }
`;
const SHAPE = (variants) => `type Shape = ${variants}

fn area(s) = match s {
  Dot => 0,
  Line(n) => n,
}

fn main() = area(Dot)
`;
const FAR = {
  'maths.mn': 'effect Ask {\n  get() -> Int\n}\n\nhandler fixed {\n  get() => resume(5),\n}\n\nfn risky() = 100 / get()\n',
};
export const edits = {
  modval: ['let table = make_list(1)\n\nfn main() = len(list_set(table, 0, 3))\n', 'let table = make_list(1)\n\nfn main() = len(list_set(table, 0, "x"))\n', 'let table = make_list(1)\n\nfn main() = len(list_set(table, 0, 4))\n'],
  monoget: ['let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = len(list_set(table, 0, 3))\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = len(list_set(table, 0, "x"))\n'],
  mononew: ['let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = 3\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = len(get() ++ "ab")\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = get() + 3\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn main() = 3\n'],
  monotwo: ['let table = make_list(1)\n\nfn get() = table[0]\n\nfn put(x: Int) = list_set(table, 0, x)\n\nfn main() = len(put(3)) + get()\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn put(x: String) = list_set(table, 0, x)\n\nfn main() = len(put("a")) + len(get())\n', 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn put(x: String) = list_set(table, 0, x)\n\nfn main() = len(put("a")) + get()\n'],
  monochain: ['let outer = make_list(1)\n\nlet inner = [outer]\n\nfn seen() = inner[0][0]\n\nfn main() = len(list_set(outer, 0, 3))\n', 'let outer = make_list(1)\n\nlet inner = [outer]\n\nfn seen() = inner[0][0]\n\nfn main() = len(list_set(outer, 0, "x"))\n', 'let outer = make_list(1)\n\nlet inner = [outer]\n\nfn seen() = inner[0][0] + 1\n\nfn main() = len(list_set(outer, 0, "x"))\n'],
  monofiles: [{ 'main.mn': 'import cells\n\nfn main() = len(list_set(table, 0, 3))\n', 'cells.mn': 'let table = make_list(1)\n\nfn get() = table[0]\n' }, { 'main.mn': 'import cells\n\nfn main() = len(list_set(table, 0, "x"))\n', 'cells.mn': 'let table = make_list(1)\n\nfn get() = table[0]\n' }, { 'main.mn': 'import cells\n\nfn main() = len(list_set(table, 0, "x"))\n', 'cells.mn': 'let table = make_list(1)\n\nfn get() = table[0]\n\nfn five() = get() + 5\n' }],
  hooks: [`${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add() = list_set(hooks, 0, () => op())\n\nfn quiet() with !E = run_all()\n\nfn main() = {\n  let _ = add()\n  quiet() ~> one\n}\n`, `${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add() = list_set(hooks, 0, () => 5)\n\nfn quiet() with !E = run_all()\n\nfn main() = {\n  let _ = add()\n  quiet() ~> one\n}\n`, `${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add() = list_set(hooks, 0, () => op())\n\nfn quiet() with !E = run_all()\n\nfn main() = {\n  let _ = add()\n  quiet() ~> one\n}\n`],
  hookarg: [`${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add(f) = list_set(hooks, 0, f)\n\nfn main() = {\n  let _ = add(() => 5)\n  run_all()\n}\n`, `${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add(f) = list_set(hooks, 0, f)\n\nfn main() = {\n  let _ = add(() => op())\n  run_all()\n}\n`, `${E}\nlet hooks = make_list(1)\n\nfn run_all() = hooks[0]()\n\nfn add(f) = list_set(hooks, 0, f)\n\nfn main() = {\n  let _ = add(() => op())\n  run_all() ~> one\n}\n`],
  fieldrow: [`${E}\ntype Holds = Holds(() -> Int)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => op())) ~> one\n`, `${E}\ntype Holds = Holds(() -> Int)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => 5))\n`, `${E}\ntype Holds = Holds(() -> Int)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => op()))\n`],
  recrow: [`${E}\ntype Rig = {go: () -> Int}\n\nfn use_it(r: Rig) = r.go()\n\nfn main() = use_it(Rig{go: () => op()}) ~> one\n`, `${E}\ntype Rig = {go: () -> Int}\n\nfn use_it(r: Rig) = r.go()\n\nfn main() = use_it(Rig{go: () => 5})\n`, `${E}\ntype Rig = {go: () -> Int}\n\nfn use_it(r: Rig) = r.go()\n\nfn main() = use_it(Rig{go: () => op()})\n`],
  aliasrow: [`${E}\ntype Thunk = () -> Int\n\ntype Holds = Holds(Thunk)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => op())) ~> one\n`, `${E}\ntype Thunk = () -> Int\n\ntype Holds = Holds(Thunk)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => 5))\n`, `${E}\ntype Thunk = () -> Int\n\ntype Holds = Holds(Thunk)\n\nfn use_it(h) = match h {\n  Holds(f) => f(),\n}\n\nfn main() = use_it(Holds(() => op()))\n`],
  aliasparam: [`${E}\ntype Thunk = () -> Int\n\nfn run_it(f: Thunk) = f()\n\nfn main() = run_it(() => op()) ~> one\n`, `${E}\ntype Thunk = () -> Int\n\nfn run_it(f: Thunk) = f()\n\nfn main() = run_it(() => 5)\n`, `${E}\ntype Thunk = () -> Int\n\nfn run_it(f: Thunk) = f()\n\nfn main() = run_it(() => op())\n`],
  genfield: ['type Box = Box(a)\n\nfn open_it(b) = match b {\n  Box(v) => v,\n}\n\nfn main() = open_it(Box(3))\n', 'type Box = Box(a)\n\nfn open_it(b) = match b {\n  Box(v) => v,\n}\n\nfn main() = len(open_it(Box("abc")))\n'],
  typelate: ['fn f(x) = Dot\n\nfn main() = 3\n', 'fn f(x) = Dot\n\nfn main() = 3\n\ntype Shape = Dot | Line(Int)\n'],
  typelate2: ['fn f(x: Nope) = 1\n\nfn main() = f(3)\n', 'fn f(x: Nope) = 1\n\nfn main() = f(3)\n\ntype Nope = Int\n', 'fn f(x: Nope) = 1\n\nfn main() = f(3)\n\ntype Nope = String\n', 'fn f(x: Nope) = 1\n\nfn main() = f(3)\n'],
  typelate3: ['type Pair = Pair(Nope, Int)\n\nfn first(p) = match p {\n  Pair(a, _) => a,\n}\n\nfn main() = 3\n', 'type Pair = Pair(Nope, Int)\n\nfn first(p) = match p {\n  Pair(a, _) => a,\n}\n\nfn main() = 3\n\ntype Nope = Int\n'],
  typelate4: ['effect Ask {\n  ask(Nope) -> Nope\n}\n\nfn main() = 3\n', 'effect Ask {\n  ask(Nope) -> Nope\n}\n\nfn main() = 3\n\ntype Nope = Int\n'],
  typelate5: ['fn main() = {\n  let k: Nope = 3\n  k\n}\n', 'fn main() = {\n  let k: Nope = 3\n  k\n}\n\ntype Nope = Int where 0 < self\n', 'fn main() = {\n  let k: Nope = 3\n  k\n}\n\ntype Nope = Int where 5 < self\n'],
  typegone: ['type Shape = Dot | Line(Int)\n\nfn area(s: Shape) = match s {\n  Dot => 0,\n  Line(n) => n,\n}\n\nfn main() = area(Dot)\n', 'fn area(s: Shape) = match s {\n  Dot => 0,\n  Line(n) => n,\n}\n\nfn main() = area(Dot)\n'],
  efflate: ['fn f() with !Ask = 3\n\nfn main() = f()\n', 'fn f() with !Ask = 3\n\nfn main() = f()\n\neffect Ask {\n  ask() -> Int\n}\n'],
  claimcall: ['fn loose(n: Int) -> Int = 100 / n\n\nfn kept(n: Int) -> Int = 7\n\nfn main() = loose(5) + kept(0)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn kept(n: Int) -> Int = 7\n\nfn main() = loose(0) + kept(0)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn kept(n: Int) -> Int = 7\n\nfn main() = loose(5) + kept(0)\n'],
  claimnew: ['fn loose(n: Int) -> Int = 100 / n\n\nfn main() = loose(5)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn main() = loose(5)\n\nfn other() = loose(0)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn main() = loose(5)\n'],
  claimrelay: ['fn loose(n: Int) -> Int = 100 / n\n\nfn relay(m: Int) = loose(m)\n\nfn main() = relay(5)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn relay(m: Int) = loose(m)\n\nfn main() = relay(0)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn relay(m: Int) = loose(m)\n\nfn main() = relay(5)\n'],
  claimarm: ['effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(5),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n', 'effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(0),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n', 'effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(5),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n'],
  claimhandler: ['effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(5),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n', 'effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(5),\n}\n\nhandler k {\n  get() => resume(0),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n', 'effect Ask {\n  get() -> Int\n}\n\nhandler h {\n  get() => resume(5),\n}\n\nfn risky() = 100 / get()\n\nfn main() = risky() ~> h\n'],
  claimstate: ['effect Count {\n  tick() -> Int\n}\n\nhandler counter with n = 5 {\n  tick() => resume(n) with n = 6,\n}\n\nfn risky() = 100 / tick()\n\nfn main() = risky() ~> counter\n', 'effect Count {\n  tick() -> Int\n}\n\nhandler counter with n = 5 {\n  tick() => resume(n) with n = 0,\n}\n\nfn risky() = 100 / tick()\n\nfn main() = risky() ~> counter\n'],
  claimlist: ['fn first(xs) = xs[0]\n\nfn main() = first([4, 2])\n', 'fn first(xs) = xs[0]\n\nfn main() = first([])\n', 'fn first(xs) = xs[0]\n\nfn main() = first([4])\n'],
  claimfn: ['fn loose(n: Int) -> Int = 100 / n\n\nfn applied(f, n) = f(n)\n\nfn main() = applied(loose, 5)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn applied(f, n) = f(n)\n\nfn main() = applied(loose, 0)\n'],
  claimhanded: [`${POS}fn inc(n: Int) = n + 1\n\nfn less_one(f, n) = f(n - 1)\n\nfn main() = less_one(inv, 3)\n`, `${POS}fn inc(n: Int) = n + 1\n\nfn less_one(f, n) = f(n - 1)\n\nfn main() = less_one(inc, 3)\n`, `${POS}fn inc(n: Int) = n + 1\n\nfn less_one(f, n) = f(n - 1)\n\nfn main() = less_one(inv, 3)\n`],
  claimupdate: [
    UPDATE('Positive', 'den', 'part(with_it(R{den: 5, n: 1}, 4))'),
    UPDATE('Positive', 'den', 'part(with_it(R{den: 5, n: 1}, 0))'),
    UPDATE('Int', 'den', 'part(with_it(R{den: 5, n: 1}, 0))'),
    UPDATE('Positive', 'den', 'part(with_it(R{den: 5, n: 1}, 0))'),
    UPDATE('Positive', 'n', 'part(with_it(R{den: 5, n: 1}, 0))'),
    UPDATE('Positive', 'den', 'part(with_it(R{den: 5, n: 1}, 0))'),
    UPDATE('Positive', 'den', 'with_it({den: 5, n: 1}, 0).n'),
    UPDATE('Positive', 'den', 'part({...R{den: 5, n: 1}, den: 0})'),
    UPDATE('Positive', 'den', '3'),
  ],
  claimtwofiles: [{ 'main.mn': 'import lib_a\n\nfn main() = loose(5)\n', 'lib_a.mn': 'fn loose(n: Int) -> Int = 100 / n\n' }, { 'main.mn': 'import lib_a\n\nfn main() = loose(0)\n', 'lib_a.mn': 'fn loose(n: Int) -> Int = 100 / n\n' }],
  negarm: [`${E}\nfn quiet() with !E = 5\n\nfn main() = quiet()\n`, `${E}\nfn quiet() with !E = op()\n\nfn main() = quiet() ~> one\n`, `${E}\nfn quiet() with !E = 5\n\nfn main() = quiet()\n`],
  generic: ['effect Keep {\n  put(a)\n  got() -> a\n}\n\nhandler kept with held = [] {\n  put(v) => resume() with held = held ++ [v],\n  got() => resume(last(held)),\n}\n\nfn fill() = put(3)\n\nfn main() = {\n  fill()\n  got()\n} ~> kept\n', 'effect Keep {\n  put(a)\n  got() -> a\n}\n\nhandler kept with held = [] {\n  put(v) => resume() with held = held ++ [v],\n  got() => resume(last(held)),\n}\n\nfn fill() = put("abc")\n\nfn main() = {\n  fill()\n  len(got())\n} ~> kept\n'],
  label: ['effect Trust {\n  untrusted(v: String) -> Bool\n}\n\ntype Untrusted = String where untrusted(self)\n\ntype Trusted = String where !untrusted(self)\n\nfn read_cmd() -> Untrusted = "rm"\n\nfn exec(cmd: Trusted) = len(cmd)\n\nfn relay(c) = exec(c)\n\nfn main() = relay("ls")\n', 'effect Trust {\n  untrusted(v: String) -> Bool\n}\n\ntype Untrusted = String where untrusted(self)\n\ntype Trusted = String where !untrusted(self)\n\nfn read_cmd() -> Untrusted = "rm"\n\nfn exec(cmd: Trusted) = len(cmd)\n\nfn relay(c) = exec(c)\n\nfn main() = relay(read_cmd())\n', 'effect Trust {\n  untrusted(v: String) -> Bool\n}\n\ntype Untrusted = String where untrusted(self)\n\ntype Trusted = String where !untrusted(self)\n\nfn read_cmd() -> Untrusted = "rm"\n\nfn exec(cmd: Trusted) = len(cmd)\n\nfn relay(c) = exec(c)\n\nfn main() = relay("ls")\n'],
  nestedgen: ['fn outer(x) = {\n  fn get() = x\n  get()\n}\n\nfn main() = outer(3)\n', 'fn outer(x) = {\n  fn get() = x\n  get()\n}\n\nfn main() = len(outer("abc"))\n'],
  mainadd: ['fn loose(n: Int) -> Int = 100 / n\n\nfn uses() = loose(5)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn uses() = loose(5)\n\nfn main() = uses()\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn uses() = loose(5)\n'],
  mainname: ['fn loose(n: Int) -> Int = 100 / n\n\nfn start() = loose(5)\n', 'fn loose(n: Int) -> Int = 100 / n\n\nfn main() = loose(5)\n'],
  armmem: [BANK('resume([0, 0])'), BANK('resume(buf)'), BANK('resume([0, 0])')],
  armmemtwo: [BANK('resume([0, 0])'), BANK('resume([0, 0])', '\nhandler other(xs) {\n  got() => resume(xs),\n}\n'), BANK('resume([0, 0])')],
  armwrites: [PUT('resume()'), PUT('{\n    let _ = list_set(xs, 0, v)\n    resume()\n  }'), PUT('resume()')],
  armtwice: [ASK('resume(1)'), ASK('resume(1) + resume(2)'), ASK('resume(1)')],
  armother: [ASK('resume(1)'), ASK('resume(1)', '\nhandler second {\n  ask() => resume(1) + resume(2),\n}\n'), ASK('resume(1)')],
  labelcall: [`${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it(read_cmd())\n`, `${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it("ls")\n`, `${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it(read_cmd())\n`],
  labelgone: [`${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it("ls")\n\nfn other() = run_it(read_cmd())\n`, `${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it("ls")\n`, `${TRUST}\nfn run_it(c) = exec(c)\n\nfn main() = run_it("ls")\n\nfn other() = run_it(read_cmd())\n`],
  labelfiles: [{ 'main.mn': `import sink\n\nfn main() = run_it("ls")\n`, 'sink.mn': `${TRUST}\nfn run_it(c) = exec(c)\n` }, { 'main.mn': `import sink\n\nfn main() = run_it(read_cmd())\n`, 'sink.mn': `${TRUST}\nfn run_it(c) = exec(c)\n` }],
  labelstate: [`${TRUST}\neffect Keep {\n  kept() -> String\n}\n\nhandler keep with s = "ls" {\n  kept() => resume(s),\n}\n\nfn go() = exec(kept())\n\nfn main() = go() ~> keep\n`, `${TRUST}\neffect Keep {\n  kept() -> String\n}\n\nhandler keep with s = "ls" {\n  kept() => resume(read_cmd()),\n}\n\nfn go() = exec(kept())\n\nfn main() = go() ~> keep\n`],
  learned: [`${POS}fn wrap(x) = inv(x)\n\nfn main() = wrap(5)\n`, `${POS}fn wrap(x) = inv(x)\n\nfn main() = wrap(0)\n`, `${POS}fn wrap(x) = if x > 0 { inv(x) } else { 0 }\n\nfn main() = wrap(0)\n`],
  bound: [`${POS}fn main() = inv(0 + 5)\n`, `${POS.replace('0 < self', '9 < self')}fn main() = inv(0 + 5)\n`, `${POS}fn main() = inv(0 + 5)\n`],
  answers: [`${POS}fn five() = 5\n\nfn main() = inv(five())\n`, `${POS}fn five() = 0\n\nfn main() = inv(five())\n`, `${POS}fn five() -> Positive = 5\n\nfn main() = inv(five())\n`],
  helpermut: ['fn fill(buf) = list_set(buf, 0, 1)\n\nfn quiet(xs) with !Mutate = fill(xs)\n\nfn main() = len(quiet([1, 2]))\n', 'fn fill(buf) = buf\n\nfn quiet(xs) with !Mutate = fill(xs)\n\nfn main() = len(quiet([1, 2]))\n', 'fn fill(buf) = list_set(buf, 0, 1)\n\nfn quiet(xs) with !Mutate = fill(xs)\n\nfn main() = len(quiet([1, 2]))\n'],
  statelate: [`${E}\nfn main() = op() ~> two\n`, `${E}\nfn main() = op() ~> two\n\nhandler two {\n  op() => resume(2),\n}\n`],
  oplate: ['fn body() = ask() + 1\n\nfn main() = 3\n', 'fn body() = ask() + 1\n\nfn main() = 3\n\neffect Ask {\n  ask() -> Int\n}\n', 'fn body() = ask() + 1\n\nfn main() = body()\n\neffect Ask {\n  ask() -> Int\n}\n'],
  mention: ['// Doubles what `helper` answers.\nfn twice() = 2\n\nfn main() = twice()\n', '// Doubles what `helper` answers.\nfn twice() = 2\n\nfn main() = twice()\n\nfn helper() = 1\n', '// Doubles what `helper` answers.\nfn twice() = 2\n\nfn main() = twice()\n'],
  twin: ['fn five() = 5\n\nfn five() = 6\n\nfn main() = five()\n', 'fn five() = 5\n\nfn six() = 6\n\nfn main() = five()\n', 'fn five() = 5\n\nfn five() = 6\n\nfn main() = five()\n'],
  twinfiles: [{ 'main.mn': 'import ops\n\nfn main() = five()\n', 'ops.mn': 'fn five() = 5\n' }, { 'main.mn': 'import ops\n\nfn five() = 6\n\nfn main() = five()\n', 'ops.mn': 'fn five() = 5\n' }, { 'main.mn': 'import ops\n\nfn main() = five()\n', 'ops.mn': 'fn five() = 5\n' }],
  rowalias: [`${E}\neffect F {\n  fop() -> Int\n}\n\ntype Both = E + F\n\nfn quiet() with !Both = 3\n\nfn main() = quiet()\n`, `${E}\neffect F {\n  fop() -> Int\n}\n\ntype Both = E + F\n\nfn quiet() with !Both = fop()\n\nfn main() = quiet()\n`, `${E}\neffect F {\n  fop() -> Int\n}\n\ntype Both = E + E\n\nfn quiet() with !Both = fop()\n\nfn main() = 3\n`],
  chain: [`${E}\neffect F {\n  fop() -> Int\n}\n\nhandler two {\n  fop() => resume(2),\n}\n\nhandler both = one ~> two\n\nfn main() = op() + fop() ~> both\n`, `${E}\neffect F {\n  fop() -> Int\n}\n\nhandler two {\n  fop() => resume(2),\n}\n\nhandler both = one\n\nfn main() = op() + fop() ~> both\n`],
  cycle: ['let a = b\n\nlet b = 3\n\nfn main() = a\n', 'let a = b\n\nlet b = a\n\nfn main() = 3\n', 'let a = b\n\nlet b = 3\n\nfn main() = a\n'],
  mutual: ['fn even(n) = if n == 0 { true } else { odd(n - 1) }\n\nfn odd(n) = if n == 0 { false } else { even(n - 1) }\n\nfn main() = if even(4) { 1 } else { 0 }\n', 'fn even(n) = if n == 0 { true } else { odd(n - 1) }\n\nfn odd(n) = n == 1\n\nfn main() = if even(4) { 1 } else { 0 }\n', 'fn even(n) = if n == 0 { true } else { odd(n - 1) }\n\nfn odd(n) = if n == 0 { "no" } else { even(n - 1) }\n\nfn main() = if even(4) { 1 } else { 0 }\n'],
  thread: [THREAD('resume(n)'), THREAD('resume(n) with n = n + 1'), THREAD('resume(n)')],
  arena: ['import arena\n\nlet kept = make_list(1)\n\nfn note(x) = 3\n\nfn main() = {\n  let n = note([1, 2]) ~> arena\n  n\n}\n', 'import arena\n\nlet kept = make_list(1)\n\nfn note(x) = len(list_set(kept, 0, x))\n\nfn main() = {\n  let n = note([1, 2]) ~> arena\n  n\n}\n'],
  hole: ['type Percent = Int where 0 <= self && self <= 100\n\nfn takes(p: Percent) -> Int = p\n\nfn main() = takes(??)\n', 'type Percent = Int where 0 <= self && self <= 100\n\nfn takes(p: Percent) -> Int = p\n\nfn main() = takes(30)\n', 'type Percent = Int where 0 <= self && self <= 100\n\nfn takes(p: Percent) -> Int = p\n\nfn main() = takes(300)\n'],
  ctor: [SHAPE('Dot | Line(Int)'), SHAPE('Dot | Line(Int) | Box(Int, Int)'), SHAPE('Dot | Line(String)')],
  farclaim: [{ 'main.mn': 'import maths\n\nfn main() = risky() ~> fixed\n', ...FAR }, { 'main.mn': 'import maths\n\nhandler mine {\n  get() => resume(0),\n}\n\nfn main() = risky() ~> fixed\n', ...FAR }, { 'main.mn': 'import maths\n\nfn main() = risky() ~> fixed\n', ...FAR }],
  unbraced: ['fn one() = 1\n\nfn two() = 2\n\nfn main() = one() + two()\n', 'fn one() = {\n\nfn two() = 2\n\nfn main() = one() + two()\n', 'fn one() = 1\n\nfn two() = 2\n\nfn main() = one() + two()\n'],
  opentext: ['fn one() = 1\n\nfn two() = "two"\n\nfn main() = one()\n', 'fn one() = 1\n\nfn two() = """two\n\nfn main() = one()\n', 'fn one() = 1\n\nfn two() = "two"\n\nfn main() = one()\n'],
  twosources: [
    `${TRUST}\nfn other_cmd() -> Untrusted = "rm"\n\nfn run_it(c) = exec(c)\n\nfn first() = run_it(read_cmd())\n\nfn second() = run_it(other_cmd())\n\nfn main() = first() + second()\n`,
    `${TRUST}\nfn other_cmd() -> Untrusted = "rm"\n\nfn run_it(c) = exec(c)\n\nfn first() = run_it(read_cmd()) + 1\n\nfn second() = run_it(other_cmd())\n\nfn main() = first() + second()\n`,
    `${TRUST}\nfn other_cmd() -> Untrusted = "rm"\n\nfn run_it(c) = exec(c)\n\nfn first() = run_it("ls") + 1\n\nfn second() = run_it(other_cmd())\n\nfn main() = first() + second()\n`,
  ],
  lastline: ['fn six() = 6\n\nfn main() = six()\n', 'fn main() = six()\n\n\nfn six() = 6', 'fn six() = 6\n\nfn main() = six()\n', 'fn main() = six() }\n\nfn six() = 6'],
  sharedlist: [
    'fn share(xs, ys) = {\n  list_set(ys, 0, 0)\n  100 / xs[0]\n}\n\nfn main() = share([4], [5])\n',
    'fn share(xs, ys) = {\n  list_set(ys, 0, 0)\n  100 / xs[0]\n}\n\nfn main() = {\n  let one = [4]\n  share(one, one)\n}\n',
    'fn share(xs, ys) = {\n  list_set(ys, 0, 0)\n  100 / xs[0]\n}\n\nfn main() = share([4], [5])\n',
  ],
  ownlist: [
    'fn mark(ys) = {\n  let mine = [4]\n  list_set(ys, 0, 0)\n  100 / mine[0]\n}\n\nfn main() = mark([5])\n',
    'fn mark(ys) = {\n  let mine = [4]\n  list_set(ys, 0, 0)\n  100 / mine[0]\n}\n\nfn main() = {\n  let f = mark\n  f([5])\n}\n',
    'fn mark(ys) = {\n  let mine = [4]\n  list_set(ys, 0, 0)\n  100 / mine[0]\n}\n\nfn main() = mark([5])\n',
  ],
  openbrace: [
    'fn hz(k) -> Int = match k {\n\nfn frame(buf, k) = {\n\nfn rig(sr) = {\n  one: sr,\n   two(sr),\n}\n\n}\n\nfn main(argv) = {\n  if len(argv) > 1 { 2 } else { 3 }\n}\n',
    'fn hz(k) -> Int = match k {\n\nfn frame(buf, k) = {\n\nfn rig(sr) = {\n  one: sr,\n   two(sr),\n}\n\n}\n\nfn main(argv) = {\n',
    'fn hz(k) -> Int = k\n\nfn frame(buf, k) = {\n\nfn rig(sr) = {\n  one: sr,\n   two(sr),\n}\n\n}\n\nfn main(argv) = {\n',
  ],
  nolastline: [
    'type Facts = {room: String}\n\nfn current(facts: Facts) = match facts.room {\n  "a" => 1,\n  _ => 2,\n}\n\nfn notice(facts: Facts) = facts |> current',
    'type Facts = {room: String}\n\nfn current(facts:`stage` Facts) = match facts.room {\n  "a" => 1,\n  _ => 2,\n}\n\nfn notice(facts: Facts) = facts |> current',
    'type Facts = {room: String}\n\nfn current(facts: Facts) = match facts.room {\n  "a" => 1,\n  _ => 2,\n}\n\nfn notice(facts: Facts) = facts |> current',
  ],
  swallowed: [
    'type Facts = {room: String}\n\nfn current(facts: Facts) = match facts.room {\nfn current(facts: Facts) = match facts.room {\n  "a" => 1,\n  _ => 2,\n}\n\nfn notice(facts: Facts) = facts |> current',
    'type Facts = {room: String}\n\nfn current(facts: Facts) = match facts.room {\nfn current(facts:`stage` Facts) = match facts.room {\n  "a" => 1,\n  _ => 2,\n}\n\nfn notice(facts: Facts) = facts |> current',
  ],
  importtwice: [
    'import io\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
    'import fs\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
    'import io\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
    '\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
  ],
  importabove: [
    'import strings\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
    'import io\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
    'import strings\n\nimport io\n\nfn main() = {\n  print_string("a\\n")\n  0\n}\n',
  ],
  tailcomment: [
    'fn six() = 6\n\nfn main() = six()\n\n// About `six`, and `none`.\n',
    'fn six() = 6\n\nfn main() = six()\n\n// About `six`, and `none`.\nfn late() = 7\n',
    'fn six() = 6\n\nfn main() = six()\n\n// About `six`, and `none`.\n// More.\n',
    'fn six() = 6\n\nfn main() = six()\n\n// About `six`, and `none`.\n  |> len\n',
    'fn six() = 6\n\nfn main() = six()\n',
  ],
  writtenword: [
    '// The `room` is cold.\nfn six() = 6\n\nfn label() = "a cold room"\n\nfn main() = six()\n',
    '// The `room` is cold.\nfn six() = 6\n\nfn label() = "a cold place"\n\nfn main() = six()\n',
    '// The `room` is cold.\nfn six() = 6\n\nfn label() = "a cold place"\n\nfn main() = six()\n\nfn late() = "no $room"\n',
    '// The `$room` is cold.\nfn six() = 6\n\nfn label() = "a cold room"\n\nfn main() = six()\n\nfn late() = "no $room"\n',
    '// The `$room` is cold.\nfn six() = 6\n\nfn label() = "a cold room"\n\nfn main() = six()\n\nfn late() = "none"\n',
    '// The `$room` is cold.\nfn six() = 6\n\nfn main() = six()\n\nfn room() = "none"\n',
    '// The `$room` is cold.\nfn six() = 6\n\nfn main() = six()\n\nfn place() = "none"\n',
  ],
  tailstring: [
    'fn one() = 1\n\nfn main() = one()\n\nfn two() = {\n  """two\n',
    'fn one() = 2\n\nfn main() = one()\n\nfn two() = {\n  """two\n',
    'fn one() = 2\n\nfn main() = one()\n\nfn two() = {\n  """two\nfn three() = 3\n',
    'fn one() = 2\n\nfn main() = one()\n\nfn two() = {\n  """two"""\n}\n',
  ],
  emptied: ['fn six() = 6\n\nfn main() = six()\n', '', 'fn six() = 6\n\nfn main() = six()\n', '\n\n', '// Only words.\n', 'fn main() = 3\n'],
  blanked: [
    'fn six() = 6\n\nfn seven() = 7\n\n// Runs.\nfn main() = six()\n',
    'fn six() = 6\n\n\n\n// Runs.\nfn main() = six()\n',
    'fn six() = 6\n\n// About `main`.\n\n// Runs.\nfn main() = six()\n',
    'fn six() = 6\n\n  + 1\n\n// Runs.\nfn main() = six()\n',
  ],
  sharedline: [
    'fn one() = 1 fn two() = 2\n\nfn main() = one() + two()\n',
    'fn one() = 1 fn two() = 3\n\nfn main() = one() + two()\n',
    'fn one() = 1\n\nfn main() = one() + two()\n',
  ],
  stage: ['fn double(x) = x * 2\n\nfn main() = 5\n  |> double\n', 'fn double(x) = x * 2\n\nfn main() = 5\n  |> double\n  |> double\n', 'fn double(x) = x * 2\n\nfn main() = 5\n  |> double\n  |> double\n  |> len\n'],
  tied: [
    'fn one(n: Int) = n + 1\n\nfn two(n: Int) = n + 2\n\nfn three(n: Int) = n + 3\n\nfn main() = 5 |> ??\n',
    'fn one(n: Int) = n + 9\n\nfn two(n: Int) = n + 2\n\nfn three(n: Int) = n + 3\n\nfn main() = 5 |> ??\n',
    'fn one(n: Int) = n + 9\n\nfn two(n: Int) with !Alloc = n + 2\n\nfn three(n: Int) = "{n}"\n\nfn main() = 5 |> ??\n',
    'fn one(n: Int) = n + 9\n\nfn two(n: Int) with !Alloc = n + 2\n\nfn three(n: Int) = n\n\nfn main() = 5 |> { 0 => 1, n => ?? }\n',
  ],
  restson: [
    'fn base(n: Int) = n + 1\n\nfn mid(n: Int) with !Alloc = base(n)\n\nfn late(n: Int) with !Alloc = mid(n) + base(n)\n\nfn main() with !Alloc = late(3)\n',
    'fn base(n: Int) = n + 1\n\nfn mid(n: Int) with !Alloc = base(n) + 2\n\nfn late(n: Int) with !Alloc = mid(n) + base(n)\n\nfn main() with !Alloc = late(3)\n',
    'fn base(n: Int) = n + 2\n\nfn mid(n: Int) = base(n) + 2\n\nfn late(n: Int) with !Alloc = mid(n) + base(n)\n\nfn main() with !Alloc = late(3)\n',
    'fn base(n: Int) = n + 2\n\nfn mid(n: Int) with !Alloc + !Trap = base(n) + 2\n\nfn late(n: Int) with !Alloc = mid(n) + base(n)\n\nfn main() with !Alloc = late(3)\n',
  ],
  twonamed: [
    TWO('second', 'resume(1)'),
    TWO('first', 'resume(1)'),
    TWO('first', 'resume(1) + resume(1)'),
    TWO('second', 'resume(1) + resume(1)'),
  ],
  primitive: [
    'fn half(n: Int) = float_of_int(n) * 0.5\n\nfn main() = if half(3) > 1.0 { 1 } else { 0 }\n',
    'fn half(n: Int) = float_of_int(n) * 0.5\n\nfn main() = if half(3) > 1.0 { 1 } else { 0 }\n\nfn float_of_int() = 7\n',
    'fn half(n: Int) = float_of_int(n) * 0.25\n\nfn main() = if half(3) > 1.0 { 1 } else { 0 }\n\nfn float_of_int() = 7\n',
    'fn half(n: Int) = float_of_int(n) * 0.25\n\nfn main() = if half(3) > 1.0 { 1 } else { 0 }\n',
  ],
  chainitself: [ASKS('told'), ASKS('both'), ASKS('told')],
  subscript: [TOTAL('total'), TOTAL('list_index'), TOTAL('list_index', 'list_index'), TOTAL('total')],
  errorwords: [TOTAL('total'), TOTAL('trap'), TOTAL('trap', 'trap'), TOTAL('total')],
  clause: [
    TABLE('', 1),
    TABLE('with !Alloc ', 1),
    TABLE('with !Alloc ', 2),
    TABLE('', 2),
    TABLE('with !Alloc ', 2),
  ],
  misread: [
    'fn six() = 6\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
    'fn six() = 6 $ + "a"\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
    'fn six() = 7 $ + "a"\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
    'fn six() = 7 + "a"\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
    'fn six() = "7\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
    'fn six() = 7\n\nfn seven() = six() + 1\n\nfn main() = seven()\n',
  ],
  farquotes: [
    'fn one() = 1\n\nfn two() = """two\n\nfn three() = 3\n\nfn main() = one()\n',
    'fn one() = 1\n\nfn two() = """two\n\nfn three() = 3\n\nfn main() = one()\n\nfn last() = """x"""\n',
    'fn one() = 1\n\nfn two() = """two\n\nfn three() = 3\n\nfn main() = one()\n\nfn last() = "x"\n',
    'fn one() = 1\n\nfn two() = """two"""\n\nfn three() = 3\n\nfn main() = one()\n\nfn last() = "x"\n',
  ],
  misreadkept: [
    'fn six() = 6\n\nfn label() = "\\d" + six()\n\nfn main() = six()\n',
    'fn six() = [6]\n\nfn label() = "\\d" + six()\n\nfn main() = len(six())\n',
    'fn six() = [6]\n\nfn label() = "d" + six()\n\nfn main() = len(six())\n',
    'fn six() = [6]\n\nfn label() = "d"\n\nfn main() = len(six())\n',
  ],
};
