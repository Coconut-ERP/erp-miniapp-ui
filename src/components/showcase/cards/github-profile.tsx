import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";

const EMAILS = ["m@shadcn.com", "m@gmail.com"];

export function GithubProfile() {
  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Manage your profile information.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="profile" onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="profile-name">Name</FieldLabel>
              <Input id="profile-name" placeholder="shadcn" />
              <FieldDescription>
                Your name may appear around GitHub where you contribute or are mentioned. You can remove it at any
                time.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-email">Public Email</FieldLabel>
              <Select defaultValue={EMAILS[0]}>
                <SelectTrigger id="profile-email" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {EMAILS.map((email) => (
                      <SelectItem key={email} value={email}>
                        {email}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldDescription>
                You can manage verified email addresses in your <a href="#email-settings">email settings</a>.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-bio">Bio</FieldLabel>
              <Textarea id="profile-bio" placeholder="Tell us a little bit about yourself" />
              <FieldDescription>
                You can <span>@mention</span> other users and organizations to link to them.
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" form="profile">
          Save Profile
        </Button>
      </CardFooter>
    </Card>
  );
}
