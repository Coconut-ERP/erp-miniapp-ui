// Map every export name of the component sources to its package subpath
// (`Button` -> `erp-miniapp-ui/button`, `BarChart` -> `erp-miniapp-ui/charts/bar-chart`), matching package.json "exports".
import { readFileSync, readdirSync } from "node:fs"
import { join, basename } from "node:path"

export const exportSubpaths = (root, PKG) => {
  const subpathOf = new Map()
  for (const [dir, prefix] of [
    ["src/components/ui", ""],
    ["src/components/charts", "charts/"],
    ["src/components/composed", "composed/"],
  ]) {
    for (const f of readdirSync(join(root, dir))) {
      if (!f.endsWith(".tsx") || f.includes(".stories.")) continue
      const src = readFileSync(join(root, dir, f), "utf8")
      const names = [
        ...[...src.matchAll(/^export\s*\{([^}]*)\}/gm)].flatMap((m) =>
          m[1].split(",")
        ),
        ...[
          ...src.matchAll(
            /^export\s+(?:async\s+)?(?:function|const|class|type|interface)\s+(\w+)/gm
          ),
        ].map((m) => m[1]),
      ]
        .map((n) =>
          n
            .trim()
            .replace(/^type\s+/, "")
            .split(/\s+as\s+/)
            .pop()
        )
        .filter(Boolean)
      for (const n of names) {
        const sub = `${PKG}/${prefix}${basename(f, ".tsx")}`
        if (subpathOf.has(n) && subpathOf.get(n) !== sub)
          throw new Error(`${n} exported by ${subpathOf.get(n)} and ${sub}`)
        subpathOf.set(n, sub)
      }
    }
  }
  return subpathOf
}
