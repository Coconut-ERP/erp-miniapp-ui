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

const sub = (x) =>
  `${pkg.name}/${x.group === "ui" ? "" : `${x.group}/`}${x.file}`
const dts = (x) => `dist/components/${x.group}/${x.file}.d.ts`

rmSync(outDir, { recursive: true, force: true })
const write = (rel, text) => {
  const f = join(outDir, rel)
  mkdirSync(dirname(f), { recursive: true })
  writeFileSync(f, text)
}

// pass 2: pages
const noStories = []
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
  const own = `import { ${x.c.name} } from '${sub(x)}';`
  const lines = (x.docs.import ?? "")
    .split("\n")
    .filter((l) => l.includes(`from '${pkg.name}`))
  if (!lines.some((l) => l.includes(`'${sub(x)}'`))) lines.push(own)
  const stories = Object.values(x.docs.stories ?? {})
    .filter((s) => s.snippet)
    .slice(0, MAX_EXAMPLES)
  if (!stories.length) noStories.push(x.id)
  write(
    page,
    [
      `# ${x.c.name}`,
      x.c.summary ? `\n${x.c.summary}` : "",
      description ? `\n${description}` : "",
      `\n## Import\n\n\`\`\`tsx\n${lines.join("\n")}\n\`\`\``,
      `\n## Props\n\nEvery prop has JSDoc in [${basename(dtsPath)}](${relative(dirname(join(outDir, page)), dtsPath)}).`,
      `\n## Examples\n`,
      ...stories.map(
        (s) => `### ${s.name}\n\n\`\`\`tsx\n${s.snippet}\n\`\`\`\n`
      ),
    ].join("\n")
  )
}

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
