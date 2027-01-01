# Setup

How to wire `erp-miniapp-ui` into an app: CSS, providers, theme. Install and peer dependencies are in `../../README.md`.
Each component page says if it needs an optional peer.

## CSS (Tailwind v4)

The package ships Tailwind class names, not compiled CSS. Put these four lines in the app's main CSS file.

Vite (`src/index.css`):

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "erp-miniapp-ui/styles.css";
@source "../node_modules/erp-miniapp-ui/dist";
```

Next.js App Router (`src/app/globals.css`):

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "erp-miniapp-ui/styles.css";
@source "../../node_modules/erp-miniapp-ui/dist";
```

- The `@source` path goes from the CSS file's directory to `node_modules/erp-miniapp-ui/dist`: one `../` per directory level between the CSS file and the folder that holds `node_modules`. In a monorepo `node_modules` may sit higher up.
- To ship only the classes you use, list component files instead, e.g. `@source "../node_modules/erp-miniapp-ui/dist/components/ui/button.js";`. A component that uses other components needs those files listed too.
- `styles.css` already includes `shadcn/tailwind.css`; do not import it again.
- Fonts: `--font-sans` is `"Inter Variable"`. Load it (e.g. `@fontsource-variable/inter`) or override `--font-sans`.

## Providers

| Provider            | Import                     | When                                                                                                       |
| ------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `SidebarProvider`   | `erp-miniapp-ui/sidebar`   | Required around `Sidebar` / `AppSidebar` (`useSidebar` throws without it). `AppShell` already includes it. |
| `Toaster`           | `erp-miniapp-ui/toast`     | Render once at the root to use toasts; then call `toast.add()` anywhere.                                   |
| `TooltipProvider`   | `erp-miniapp-ui/tooltip`   | Optional: shares one open delay between tooltips.                                                          |
| `DirectionProvider` | `erp-miniapp-ui/direction` | Only for right-to-left layouts.                                                                            |

Next.js: the providers are client components, so put them in a `"use client"` file and wrap `children` in the root layout.

```tsx
// src/app/providers.tsx
"use client"

import type { ReactNode } from "react"
import { Toaster } from "erp-miniapp-ui/toast"
import { TooltipProvider } from "erp-miniapp-ui/tooltip"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      {children}
      <Toaster />
    </TooltipProvider>
  )
}
```

```tsx
// src/app/layout.tsx
import type { ReactNode } from "react"
import "./globals.css"
import { Providers } from "./providers"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
```

## Theme

- Dark mode is the `.dark` class on `<html>` (the `dark:` variant is `&:is(.dark *)`). Toggle the class yourself.
- `.light` on an element inside `.dark` gives that part of the page the light tokens. Add `bg-background text-foreground` to the same element, because its text color is otherwise inherited from the dark page. Only tokens switch: `dark:` classes, including those inside the components, still apply there.
- To rebrand, override the tokens in your CSS after the `erp-miniapp-ui/styles.css` import:

```css
:root,
.light {
  --primary: #0a7d3c;
}

.dark {
  --primary: #22c55e;
}
```

### Tokens

<!-- tokens -->
