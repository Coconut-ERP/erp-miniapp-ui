import { LineChart } from "../../charts/line-chart";
import { Badge } from "../../ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";

const MONTHS = ["January", "February", "March", "April", "May", "June"];
const DESKTOP = [186, 305, 237, 73, 209, 214];

const latest = DESKTOP[DESKTOP.length - 1] ?? 0;
const previous = DESKTOP[DESKTOP.length - 2] ?? latest;
const trendPercent = previous === 0 ? 0 : Math.round(((latest - previous) / previous) * 100);

export function Visitors() {
  return (
    <Card className="pb-0">
      <CardHeader>
        <CardTitle>Visitors</CardTitle>
        <CardDescription>Last 6 months</CardDescription>
        <CardAction>
          <Badge variant={trendPercent >= 0 ? "secondary" : "destructive"}>
            {trendPercent > 0 ? "+" : ""}
            {trendPercent}% vs last month
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="px-0">
        <LineChart
          data={DESKTOP}
          categories={MONTHS}
          stroke="var(--primary)"
          strokeWidth={2}
          fill="var(--primary)"
          className="h-48"
          aria-label="Desktop visitors, last 6 months"
        />
      </CardContent>
    </Card>
  );
}
