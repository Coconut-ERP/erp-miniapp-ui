import { LineChart } from "../../charts/line-chart";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "../../ui/card";

const MONTHS = ["January", "February", "March", "April", "May", "June"];
const VISITORS = [186, 305, 237, 73, 209, 214];

export function AnalyticsCard() {
  return (
    <Card className="mx-auto w-full max-w-sm data-[size=sm]:pb-0" size="sm">
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
        <CardDescription>
          418.2K Visitors <Badge>+10%</Badge>
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            View Analytics
          </Button>
        </CardAction>
      </CardHeader>
      <LineChart
        data={VISITORS}
        categories={MONTHS}
        stroke="var(--primary)"
        strokeWidth={1.5}
        fill="var(--primary)"
        className="aspect-[1/0.35] h-auto"
        aria-label="Monthly visitors"
      />
    </Card>
  );
}
