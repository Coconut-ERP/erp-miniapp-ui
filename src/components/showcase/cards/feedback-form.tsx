import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter } from "../../ui/card";
import { Field, FieldGroup, FieldLabel } from "../../ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";

const TOPICS = [
  { value: "ai", label: "AI" },
  { value: "accounts-and-access-controls", label: "Accounts and Access Controls" },
  { value: "billing", label: "Billing" },
  { value: "cdn", label: "CDN (Firewall, Caching)" },
  { value: "ci-cd", label: "CI/CD (Builds, Deployments, Environment Variables)" },
  { value: "dashboard-interface", label: "Dashboard Interface (Navigation, UI Issues)" },
  { value: "domains", label: "Domains" },
  { value: "frameworks", label: "Frameworks" },
  { value: "marketplace-and-integrations", label: "Marketplace and Integrations" },
  { value: "observability", label: "Observability (Observability, Logs, Monitoring)" },
  { value: "storage", label: "Storage" },
];

export function FeedbackForm() {
  return (
    <Card>
      <CardContent>
        <form id="feedback-form" onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="feedback-topic">Topic</FieldLabel>
              <Select>
                <SelectTrigger id="feedback-topic" className="w-full">
                  <SelectValue placeholder="Select a topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {TOPICS.map((t) => (
                      <SelectItem key={t.value} value={t.value}>
                        {t.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="feedback-message">Feedback</FieldLabel>
              <Textarea id="feedback-message" placeholder="Your feedback helps us improve..." />
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" form="feedback-form">
          Submit
        </Button>
      </CardFooter>
    </Card>
  );
}
