import { ImageIcon, PlusIcon } from "lucide-react";

import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";

export function ObservabilityCard() {
  return (
    <Card className="relative w-full max-w-md overflow-hidden pt-0">
      {/* Upstream uses a remote Unsplash photo; a local gradient avoids an external request. */}
      <div className="flex aspect-video w-full items-center justify-center bg-linear-to-br from-primary/70 via-primary/40 to-muted text-primary-foreground/70">
        <ImageIcon className="size-10" />
      </div>
      <CardHeader>
        <CardTitle>Observability Plus is replacing Monitoring</CardTitle>
        <CardDescription>
          Switch to the improved way to explore your data, with natural language. Monitoring will no longer be
          available on the Pro plan in November, 2025
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button>
          Create Query <PlusIcon data-icon="inline-end" />
        </Button>
        <Badge variant="secondary" className="ml-auto">
          Warning
        </Badge>
      </CardFooter>
    </Card>
  );
}
