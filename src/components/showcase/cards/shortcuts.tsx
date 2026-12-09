import * as React from "react";

import { Card, CardContent } from "../../ui/card";
import { Separator } from "../../ui/separator";

const SHORTCUTS = [
  { label: "Search", keys: ["⌘", "K"] },
  { label: "Quick Actions", keys: ["⌘", "J"] },
  { label: "New File", keys: ["⌘", "N"] },
  { label: "Save", keys: ["⌘", "S"] },
  { label: "Toggle Sidebar", keys: ["⌘", "B"] },
] as const;

export function Shortcuts() {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-3">
          <div className="text-sm font-medium">Shortcuts</div>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {SHORTCUTS.map(({ label, keys }, i) => (
              <React.Fragment key={label}>
                {i > 0 && <Separator />}
                <div className="flex items-center justify-between gap-2">
                  <span>{label}</span>
                  <div className="flex gap-1">
                    {keys.map((key) => (
                      <kbd
                        key={key}
                        className="pointer-events-none inline-flex h-5 min-w-5 items-center justify-center rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none"
                      >
                        {key}
                      </kbd>
                    ))}
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
