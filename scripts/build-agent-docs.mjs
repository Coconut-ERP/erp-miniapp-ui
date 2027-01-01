// Turn a built Storybook manifest into agent docs: dist/docs/llms.txt + one Markdown page per public component.
// shortcut: reads Storybook's internal manifest layout (manifests/*, services/core/story-docs/*); recheck after a Storybook upgrade.
// The file name comes from the story file path, not the id: composed ids drop hyphens (composed-selectfield).
// Usage: node scripts/build-agent-docs.mjs <storybook-static dir> [out dir = dist/docs]
import {
  readFileSync,
  writeFileSync,
  readdirSync,
  existsSync,
  mkdirSync,
  rmSync,
} from "node:fs"
import { join, dirname, relative, basename, resolve } from "node:path"
import { spawnSync } from "node:child_process"
import ts from "typescript"
import { exportSubpaths } from "./export-subpaths.mjs"

const [sbDir, outDir = "dist/docs"] = process.argv.slice(2)
const fail = (msg) => {
  console.error(`build-agent-docs: ${msg}`)
  process.exit(1)
}
if (!sbDir) fail("usage: build-agent-docs.mjs <storybook-static dir> [out dir]")

const manifestFile = join(sbDir, "manifests/components.json")
if (!existsSync(manifestFile))
  fail(`${manifestFile} not found (run build-storybook first)`)
const manifest = JSON.parse(readFileSync(manifestFile, "utf8"))
if (manifest.v !== 1)
  fail(`unsupported manifest version v=${manifest.v}, expected 1`)

const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const GROUPS = ["ui", "charts", "composed"]
const MAX_EXAMPLES = 4
const readRef = (ref) => {
  const [file, pointer = ""] = ref.split("#")
  let v = JSON.parse(readFileSync(resolve(dirname(manifestFile), file), "utf8"))
  for (const k of pointer.split("/").filter(Boolean)) v = v?.[k]
  return v
}

// pass 1: collect public components and their page paths
const comps = []
for (const [id, c] of Object.entries(manifest.components)) {
  const group = GROUPS.find((g) => id.startsWith(`${g}-`))
  if (!group) continue
  const docs = c.stories?.$ref && readRef(c.stories.$ref)
  if (!docs?.path) fail(`${id}: no story docs in the manifest`)
  const name = basename(docs.path, ".stories.tsx")
  comps.push({ id, group, file: name, c, docs })
}
const pageOf = new Map(
  comps.map((x) => [x.id, `components/${x.group}/${x.file}.md`])
)

const subpathOf = exportSubpaths(process.cwd(), pkg.name)

// Make a Storybook snippet standalone: no `args`, no `fn` spies.
const cleanSnippet = (snippet, id) => {
  const text = snippet
    .replace(/\bfn\(\)/g, "() => {}")
    .replace(/\(args\)/g, "()")
  const sf = ts.createSourceFile(
    "s.tsx",
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const cuts = []
  const visit = (n) => {
    const isArgs = (e) => ts.isIdentifier(e) && e.text === "args"
    const root = (e) => {
      while (
        ts.isPropertyAccessExpression(e) ||
        ts.isCallExpression(e) ||
        ts.isParenthesizedExpression(e) ||
        ts.isAsExpression(e) ||
        ts.isNonNullExpression(e)
      )
        e = e.expression
      return e
    }
    if (ts.isExpressionStatement(n) && isArgs(root(n.expression)))
      return void cuts.push([n.getFullStart(), n.getEnd()])
    if (ts.isJsxSpreadAttribute(n) && isArgs(n.expression))
      return void cuts.push([n.getFullStart(), n.getEnd()])
    // `fn(impl)` (storybook spy around a handler): keep the handler
    if (
      ts.isCallExpression(n) &&
      ts.isIdentifier(n.expression) &&
      n.expression.text === "fn" &&
      n.arguments.length === 1
    )
      return void cuts.push([
        n.getStart(),
        n.getEnd(),
        n.arguments[0].getText(),
      ])
    ts.forEachChild(n, visit)
  }
  visit(sf)
  let out = text
  for (const [a, b, put = ""] of cuts.reverse())
    out = out.slice(0, a) + put + out.slice(b)
  if (/\bargs\b/.test(out)) fail(`${id}: snippet still uses \`args\`:\n${out}`)
  if (/\bfn\(/.test(out)) fail(`${id}: snippet still uses \`fn(\`:\n${out}`)
  return out
}

// Identifiers a snippet references (not property names or JSX attribute names).
const usedNames = (code) => {
  const sf = ts.createSourceFile(
    "s.tsx",
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const names = new Set()
  const visit = (n) => {
    if (ts.isIdentifier(n)) {
      const p = n.parent
      const skip =
        (ts.isPropertyAccessExpression(p) && p.name === n) ||
        (ts.isJsxAttribute(p) && p.name === n) ||
        (ts.isPropertyAssignment(p) && p.name === n)
      if (!skip) names.add(n.text)
    }
    ts.forEachChild(n, visit)
  }
  visit(sf)
  return names
}

// Import bindings of a story file: local name -> { module, imported, typeOnly }.
// Local paths (`@/components/..`, `./x`) and the package itself map to the package subpath by export name.
const storyImports = (file) => {
  const sf = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  )
  const map = new Map()
  for (const st of sf.statements) {
    if (!ts.isImportDeclaration(st) || !st.importClause) continue
    const spec = st.moduleSpecifier.text
    const c = st.importClause
    const local = /^(@\/|\.{1,2}\/)/.test(spec) || spec === pkg.name
    const add = (name, imported, typeOnly) => {
      // `@/lib/x` and `@/hooks/x` are the package's lib/ and hooks/ subpaths
      const lib = /^@\/(lib|hooks)\/([\w-]+)$/.exec(spec)
      const module = lib
        ? `${pkg.name}/${lib[1]}/${lib[2]}`
        : local
          ? subpathOf.get(imported)
          : spec
      if (!module) return // not in the package: tsc reports it if an example uses it
      map.set(name, { module, imported, typeOnly: typeOnly || c.isTypeOnly })
    }
    if (c.name) map.set(c.name.text, { module: spec, imported: "default" })
    if (c.namedBindings && ts.isNamespaceImport(c.namedBindings))
      map.set(c.namedBindings.name.text, { module: spec, imported: "*" })
    if (c.namedBindings && ts.isNamedImports(c.namedBindings))
      for (const e of c.namedBindings.elements)
        add(e.name.text, (e.propertyName ?? e.name).text, e.isTypeOnly)
  }
  return map
}

const importBlock = (bindings, used) => {
  const byModule = new Map()
  for (const name of [...used].sort()) {
    const b = bindings.get(name)
    if (b)
      byModule.set(b.module, [
        ...(byModule.get(b.module) ?? []),
        { name, ...b },
      ])
  }
  const stmts = [...byModule]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([module, bs]) => {
      const d = bs.find((b) => b.imported === "default")
      const ns = bs.find((b) => b.imported === "*")
      const named = bs
        .filter((b) => b.imported !== "default" && b.imported !== "*")
        .map(
          (b) =>
            `${b.typeOnly ? "type " : ""}${b.imported === b.name ? b.name : `${b.imported} as ${b.name}`}`
        )
      const parts = [
        d?.name,
        ns && `* as ${ns.name}`,
        named.length && `{ ${named.join(", ")} }`,
      ].filter(Boolean)
      return `import ${parts.join(", ")} from "${module}";`
    })
  return ['"use client";', ...stmts].join("\n")
}

// Optional peers a dist file needs, following relative imports through dist.
const optionalPeers = new Set(
  Object.keys(pkg.peerDependenciesMeta ?? {}).filter(
    (k) => pkg.peerDependenciesMeta[k].optional
  )
)
const peerCache = new Map()
const peersOf = (file, seen = new Set()) => {
  if (seen.has(file)) return new Set()
  seen.add(file)
  const found = new Set()
  const src = readFileSync(file, "utf8")
  for (const m of src.matchAll(
    /(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g
  )) {
    const spec = m[1]
    if (spec.startsWith(".")) {
      const next = resolve(dirname(file), spec)
      if (existsSync(next)) for (const p of peersOf(next, seen)) found.add(p)
      continue
    }
    const name = spec.startsWith("@")
      ? spec.split("/").slice(0, 2).join("/")
      : spec.split("/")[0]
    if (optionalPeers.has(name)) found.add(name)
  }
  return found
}
const peerNote = (x) => {
  const jsPath = `dist/components/${x.group}/${x.file}.js`
  if (!existsSync(jsPath)) fail(`${jsPath} missing (run build:lib first)`)
  if (!peerCache.has(jsPath))
    peerCache.set(jsPath, [...peersOf(resolve(jsPath))].sort())
  const peers = peerCache.get(jsPath)
  return peers.length
    ? `\n\nRequires the optional peer${peers.length > 1 ? "s" : ""} ${peers.map((p) => `\`${p}\``).join(", ")}: ${peers.map((p) => `\`npm install ${p}\``).join(", ")}`
    : ""
}
const peerPages = []

const dts = (x) => `dist/components/${x.group}/${x.file}.d.ts`

rmSync(outDir, { recursive: true, force: true })
const write = (rel, text) => {
  const f = join(outDir, rel)
  mkdirSync(dirname(f), { recursive: true })
  writeFileSync(f, text)
}

// pass 2: pages
const noStories = []
const checks = []
for (const x of comps) {
  const page = pageOf.get(x.id)
  const dtsPath = dts(x)
  if (!existsSync(dtsPath)) fail(`${dtsPath} missing (run build:lib first)`)
  const description = (x.c.description ?? "").replace(
    /\[([^\]]+)\]\(\?path=\/docs\/([\w-]+)--docs\)/g,
    (_, text, id) => {
      const target = pageOf.get(id)
      return target ? `[${text}](${relative(dirname(page), target)})` : text
    }
  )
  const stories = Object.values(x.docs.stories ?? {})
    .filter((s) => s.snippet)
    .slice(0, MAX_EXAMPLES)
    .map((s) => ({ ...s, snippet: cleanSnippet(s.snippet, x.id) }))
  if (!stories.length) noStories.push(x.id)
  const note = peerNote(x)
  if (note)
    peerPages.push(`${x.id}: ${note.match(/`([^`]+)`(?=[,:])/g).join(" ")}`)
  const bindings = storyImports(x.docs.path)
  const used = new Set(stories.flatMap((s) => [...usedNames(s.snippet)]))
  const imports = importBlock(bindings, used)
  // a consumer has the package and its peers; other imports (zod…) get an install note, test tooling fails
  const extra = new Set()
  for (const m of imports.matchAll(/from "([^"]+)"/g)) {
    const root = m[1].startsWith("@")
      ? m[1].split("/").slice(0, 2).join("/")
      : m[1].split("/")[0]
    if (/^(@?storybook|@storybook\/|@?vitest|@testing-library\/)/.test(root))
      fail(`${x.id}: example imports test tooling ${m[1]}`)
    if (root !== pkg.name && !(root in pkg.peerDependencies)) extra.add(root)
  }
  const extraNote = extra.size
    ? `\n\nThe examples also use ${[...extra].map((p) => `\`${p}\``).join(", ")}, which this package does not depend on: \`npm install ${[...extra].join(" ")}\``
    : ""
  checks.push({
    id: x.id,
    code: `${imports}\n\n${stories.map((s) => `export ${s.snippet}`).join("\n\n")}\n`,
  })
  const dtsText = readFileSync(dtsPath, "utf8")
  const hasJsdoc = dtsText.includes("/**")
  // `X.Props` / `ComponentProps<…>` spread in, but not indexed (`ComponentProps<…>["variant"]`)
  const inherits = /\.Props\b(?!\[)|ComponentProps<[^>]*>(?!\[)/.test(dtsText)
  const dtsLink = `[${basename(dtsPath)}](${relative(dirname(join(outDir, page)), dtsPath)})`
  const propsLine =
    hasJsdoc && !inherits
      ? `Every prop has JSDoc in ${dtsLink}.`
      : `Types are in ${dtsLink}. The props are those of the underlying Base UI part or HTML element${dtsText.includes("VariantProps") ? ", plus the variants listed there" : ""}${hasJsdoc ? "; the props added on top have JSDoc" : ""}.`
  write(
    page,
    [
      `# ${x.c.name}`,
      x.c.summary ? `\n${x.c.summary}` : "",
      description ? `\n${description}` : "",
      `\n## Import\n\n\`\`\`tsx\n${imports}\n\`\`\`${peerNote(x)}${extraNote}`,
      `\n## Props\n\n${propsLine}`,
      `\n## Examples\n`,
      ...stories.map(
        (s) => `### ${s.name}\n\n\`\`\`tsx\n${s.snippet}\n\`\`\`\n`
      ),
    ].join("\n")
  )
}

// setup page: hand-written docs/agent/setup.md + token table generated from src/styles.css
const setupSrc = readFileSync("docs/agent/setup.md", "utf8")
if (!setupSrc.includes("<!-- tokens -->"))
  fail("docs/agent/setup.md has no <!-- tokens --> placeholder")
const css = readFileSync("src/styles.css", "utf8")
const tokens = (selector) => {
  const body = new RegExp(`^${selector}(?:,[^{]*)? \\{([^}]*)\\}`, "m").exec(
    css
  )?.[1]
  if (!body) fail(`src/styles.css: no ${selector} block`)
  return new Map(
    [...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].trim(),
    ])
  )
}
const light = tokens(":root")
const dark = tokens("\\.dark")
const names = [...new Set([...light.keys(), ...dark.keys()])]
const cell = (v) => (v ? `\`${v}\`` : "same")
const tokenTable = [
  "| Token | Light | Dark |",
  "| --- | --- | --- |",
  ...names.map((n) => {
    const d = dark.get(n)
    return `| \`${n}\` | ${cell(light.get(n))} | ${d === undefined || d === light.get(n) ? "same" : cell(d)} |`
  }),
].join("\n")
write("setup.md", setupSrc.replace("<!-- tokens -->", tokenTable))

// typecheck every page's imports and examples against dist
const checkDir = resolve("node_modules/.tmp/agent-docs-check")
rmSync(checkDir, { recursive: true, force: true })
mkdirSync(checkDir, { recursive: true })
// tsx blocks of setup.md: file named by a leading `// path/name.tsx` comment, so relative imports between blocks resolve
;[...setupSrc.matchAll(/```tsx\n([\s\S]*?)```/g)].forEach((m, i) => {
  const name = /^\/\/ \S*?([\w-]+)\.tsx\n/.exec(m[1])?.[1] ?? `setup-${i}`
  checks.push({ id: name, code: m[1] })
})
writeFileSync(join(checkDir, "css.d.ts"), 'declare module "*.css"\n') // setup.md layout imports ./globals.css
for (const { id, code } of checks)
  writeFileSync(join(checkDir, `${id}.tsx`), code)
writeFileSync(
  join(checkDir, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      jsx: "react-jsx",
      module: "esnext",
      target: "es2022",
      moduleResolution: "bundler",
      strict: true,
      noUnusedLocals: true,
      noEmit: true,
      skipLibCheck: true,
      types: [],
    },
    include: ["*.tsx", "css.d.ts"],
  })
)
const tsc = spawnSync(resolve("node_modules/.bin/tsc"), ["-p", checkDir], {
  encoding: "utf8",
})
if (tsc.status !== 0)
  fail(
    `examples do not typecheck (files in ${checkDir}):\n${tsc.stdout}${tsc.stderr}`
  )

// llms.txt
const ls = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".d.ts"))
        .sort()
    : []
const idx = [
  `# ${pkg.name}`,
  `@doc-version: ${pkg.version}`,
  "",
  "Install and peer dependencies are in `../../README.md`.",
  "",
  "- [Setup](setup.md): CSS, providers, theme tokens. Read first.",
]
for (const g of GROUPS) {
  idx.push("", `## ${g}`, "")
  for (const x of comps.filter((c) => c.group === g))
    idx.push(`- [${x.c.name}](${pageOf.get(x.id)}): ${x.c.summary ?? ""}`)
}
for (const g of ["hooks", "lib"]) {
  idx.push("", `## ${g}`, "")
  for (const f of ls(`dist/${g}`)) {
    const sub = `${pkg.name}/${g}/${f.replace(".d.ts", "")}`
    // each export with its JSDoc: `/** text */ export declare function name`, or a re-export (`/** text */ import …; export { name }`)
    const dtsText = readFileSync(`dist/${g}/${f}`, "utf8")
    // the comment body may not cross a `*/`, so a JSDoc never swallows the next declaration
    const matches = [
      ...dtsText.matchAll(
        /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*(?:import [^;]+;\s*)?export (?:declare (?:function|const) (\w+)|\{ (\w+) \})/g
      ),
    ]
    const documented = new Set(matches.map((m) => m[2] ?? m[3]))
    const exported = [
      ...dtsText.matchAll(
        /export (?:declare (?:function|const) (\w+)|\{ ([^}]+) \})/g
      ),
    ].flatMap((m) => (m[1] ? [m[1]] : m[2].split(",").map((n) => n.trim())))
    const undocumented = exported.filter((n) => !documented.has(n))
    if (undocumented.length)
      fail(
        `dist/${g}/${f}: exports need a JSDoc line for llms.txt: ${undocumented.join(", ")}`
      )
    const docs = matches.map(
      (m) =>
        `\`${m[2] ?? m[3]}\`: ${m[1]
          .replace(/^\s*\* ?/gm, "")
          .replace(/\s+/g, " ")
          .trim()}`
    )
    const peers = [
      ...peersOf(resolve(`dist/${g}/${f.replace(".d.ts", ".js")}`)),
    ]
    const peer = peers.length
      ? ` Requires the optional peer ${peers.map((p) => `\`${p}\``).join(", ")}.`
      : ""
    idx.push(
      `- [${sub}](${relative(outDir, `dist/${g}/${f}`)}): ${docs.join(" ")}${peer}`
    )
  }
}
write("llms.txt", idx.join("\n") + "\n")

// self-check: every link in llms.txt resolves to a file
const broken = [...idx.join("\n").matchAll(/\]\(([^)]+)\)/g)]
  .map((m) => m[1])
  .filter((l) => !existsSync(join(outDir, l)))
if (broken.length) fail(`broken links in llms.txt: ${broken.join(", ")}`)

console.log(`wrote ${comps.length} pages + llms.txt to ${outDir}`)
console.log(`peer notes on ${peerPages.length} pages:\n${peerPages.join("\n")}`)
if (noStories.length) console.warn(`no examples: ${noStories.join(", ")}`)
