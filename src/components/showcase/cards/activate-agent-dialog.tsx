import { CheckCircle2Icon } from "lucide-react";

import { Alert, AlertDescription } from "../../ui/alert";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";

const agentFeatures = [
  {
    id: "code-reviews",
    content: (
      <>
        <strong>Code reviews</strong> with full codebase context to catch <strong>hard-to-find</strong> bugs.
      </>
    ),
  },
  {
    id: "code-suggestions",
    content: (
      <>
        <strong>Code suggestions</strong> validated in sandboxes before you merge.
      </>
    ),
  },
  {
    id: "root-cause",
    content: (
      <>
        <strong>Root-cause analysis</strong> for production issues with deployment context.{" "}
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          Requires Observability Plus
        </Badge>
      </>
    ),
  },
];

export function ActivateAgentDialog() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ship faster &amp; safer with Vercel Agent</CardTitle>
        <CardDescription>
          Your use is subject to Vercel&apos;s{" "}
          <a href="#" className="underline underline-offset-4">
            Public Beta Agreement
          </a>{" "}
          and{" "}
          <a href="#" className="underline underline-offset-4">
            AI Product Terms
          </a>
          .
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col">
          {agentFeatures.map((feature) => (
            <li key={feature.id} className="flex gap-2.5 py-2">
              <CheckCircle2Icon className="size-5 shrink-0 fill-primary text-primary-foreground" />
              <p className="text-sm leading-relaxed text-muted-foreground *:[strong]:font-medium *:[strong]:text-foreground">
                {feature.content}
              </p>
            </li>
          ))}
        </ul>
        <Alert>
          <AlertDescription>
            Pro teams get $100 in Vercel Agent trial credit for 2 weeks after activation.
          </AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Enable with $100 credits</Button>
      </CardFooter>
    </Card>
  );
}
