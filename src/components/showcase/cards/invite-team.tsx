import { CopyIcon, PlusIcon } from "lucide-react";

import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";
import { Field, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Separator } from "../../ui/separator";

const INVITES = [
  { email: "alex@example.com", role: "editor" },
  { email: "sam@example.com", role: "viewer" },
];

export function InviteTeam() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite Team</CardTitle>
        <CardDescription>Add members to your workspace</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-3">
          {INVITES.map((invite) => (
            <div key={invite.email} className="flex items-center gap-2">
              <Input defaultValue={invite.email} className="flex-1" aria-label="Email" />
              <Select defaultValue={invite.role}>
                <SelectTrigger className="w-24" aria-label="Role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent position="popper" align="end">
                  <SelectGroup>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        <Button variant="outline">
          <PlusIcon data-icon="inline-start" />
          Add another
        </Button>
        <Separator />
        <Field>
          <FieldLabel htmlFor="invite-link">Or share invite link</FieldLabel>
          <div className="relative">
            <Input id="invite-link" defaultValue="https://app.co/invite/x8f2k" readOnly className="pr-9" />
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Copy link"
              className="absolute top-1/2 right-1 -translate-y-1/2"
            >
              <CopyIcon />
            </Button>
          </div>
        </Field>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Send Invites</Button>
      </CardFooter>
    </Card>
  );
}
