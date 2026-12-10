// Rewrite `import { A, B } from 'erp-miniapp-ui'` in a built Storybook into per-component subpaths
// (`erp-miniapp-ui/button`, `erp-miniapp-ui/charts/bar-chart`), matching package.json "exports".
// Storybook 11 only knows the package name (or a per-component JSDoc `@import`), so without this
// the docs show `from 'erp-miniapp-ui'` (no root export, does not resolve) or, with "private": true,
// the story's own `@/components/...` / `./x` import. Both get mapped by export name.
// shortcut: edits Storybook's internal output layout (services/core/*, manifests/*); recheck after a Storybook upgrade.
// Usage: node scripts/fix-manifest-imports.mjs <storybook-static dir> [project root]
import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { join, basename } from "node:path"
import { exportSubpaths } from "./export-subpaths.mjs"

const [outDir, root = process.cwd()] = process.argv.slice(2)
const PKG = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).name

const subpathOf = exportSubpaths(root, PKG)

const esc = PKG.replace(/[/@]/g, "\\$&")
// the package root, the `@/components/...` alias, or a relative import from a story file
const RE = new RegExp(
  `import (type )?\\{([^}]*)\\} from '(?:${esc}|@/components/[^']+|\\.{1,2}/[^']+)';`,
  "g"
)
let unknown = new Set(),
  count = 0
const rewrite = (s) =>
  s.replace(RE, (_, type = "", list) => {
    const groups = new Map()
    for (const spec of list
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)) {
      const name = spec.split(/\s+as\s+/)[0]
      const sub = subpathOf.get(name) ?? (unknown.add(name), PKG)
      groups.set(sub, [...(groups.get(sub) ?? []), spec])
    }
    count++
    return [...groups]
      .map(
        ([sub, specs]) => `import ${type}{ ${specs.join(", ")} } from '${sub}';`
      )
      .join("\n")
  })
const walk = (v) =>
  typeof v === "string"
    ? rewrite(v)
    : Array.isArray(v)
      ? v.map(walk)
      : v && typeof v === "object"
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
        : v

// Storybook still writes service files for `!manifest` components (overview/); skip those
const inManifest = new Set(
  Object.keys(
    JSON.parse(readFileSync(join(outDir, "manifests/components.json"), "utf8"))
      .components
  )
)
const files = [
  ...["docgen", "story-docs"].flatMap((d) =>
    readdirSync(join(outDir, "services/core", d))
      .filter((f) => inManifest.has(basename(f, ".json")))
      .map((f) => join(outDir, "services/core", d, f))
  ),
  join(outDir, "manifests/components.json"),
  join(outDir, "manifests/components.html"),
]
for (const f of files) {
  const raw = readFileSync(f, "utf8")
  writeFileSync(
    f,
    f.endsWith(".json")
      ? JSON.stringify(walk(JSON.parse(raw)), null, 2)
      : rewrite(raw)
  )
}
console.log(`rewrote ${count} import statements`)
if (unknown.size) {
  console.error(`no subpath for: ${[...unknown].join(", ")}`)
  process.exit(1)
}
