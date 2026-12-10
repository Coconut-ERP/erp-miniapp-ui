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

// Make a Storybook snippet standalone: no `args`, no `fn()`.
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
    ts.forEachChild(n, visit)
  }
  visit(sf)
  let out = text
  for (const [a, b] of cuts.reverse()) out = out.slice(0, a) + out.slice(b)
  if (/\bargs\b/.test(out)) fail(`${id}: snippet still uses \`args\`:\n${out}`)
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
  const bindings = storyImports(x.docs.path)
  const used = new Set(stories.flatMap((s) => [...usedNames(s.snippet)]))
  const imports = importBlock(bindings, used)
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
      `\n## Import\n\n\`\`\`tsx\n${imports}\n\`\`\``,
      `\n## Props\n\n${propsLine}`,
      `\n## Examples\n`,
      ...stories.map(
        (s) => `### ${s.name}\n\n\`\`\`tsx\n${s.snippet}\n\`\`\`\n`
      ),
    ].join("\n")
  )
}

// typecheck every page's imports and examples against dist
const checkDir = resolve("node_modules/.tmp/agent-docs-check")
rmSync(checkDir, { recursive: true, force: true })
mkdirSync(checkDir, { recursive: true })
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
    include: ["*.tsx"],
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
  "Setup (install, peer dependencies, CSS `@source`, subpath imports) is in `../../README.md`.",
]
for (const g of GROUPS) {
  idx.push("", `## ${g}`, "")
  for (const x of comps.filter((c) => c.group === g))
    idx.push(`- [${x.c.name}](${pageOf.get(x.id)}): ${x.c.summary ?? ""}`)
}
for (const g of ["hooks", "lib"]) {
  idx.push("", `## ${g}`, "")
  for (const f of ls(`dist/${g}`))
    idx.push(
      `- [${pkg.name}/${g}/${f.replace(".d.ts", "")}](${relative(outDir, `dist/${g}/${f}`)})`
    )
}
write("llms.txt", idx.join("\n") + "\n")

// self-check: every link in llms.txt resolves to a file
const broken = [...idx.join("\n").matchAll(/\]\(([^)]+)\)/g)]
  .map((m) => m[1])
  .filter((l) => !existsSync(join(outDir, l)))
if (broken.length) fail(`broken links in llms.txt: ${broken.join(", ")}`)

console.log(`wrote ${comps.length} pages + llms.txt to ${outDir}`)
if (noStories.length) console.warn(`no examples: ${noStories.join(", ")}`)
