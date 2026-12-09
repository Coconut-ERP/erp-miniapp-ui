import { Avatar, AvatarFallback } from "../../ui/avatar";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../../ui/card";

// Fallback initials only — upstream loads github.com avatars; we keep the story offline.
const USERNAMES = [
  "shadcn", "vercel", "nextjs", "tailwindlabs", "typescript-lang", "eslint", "prettier", "babel",
  "webpack", "rollup", "parcel", "vite", "react", "vue", "angular", "solid",
];

export function Contributors() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>
          Contributors <Badge variant="secondary">312</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {USERNAMES.map((username) => (
            <Avatar key={username} title={username}>
              <AvatarFallback className="uppercase">{username.charAt(0)}</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <a href="#contributors" className="text-sm underline underline-offset-4">
          + 810 contributors
        </a>
      </CardFooter>
    </Card>
  );
}
