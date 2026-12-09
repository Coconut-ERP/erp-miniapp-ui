import { DonutChart } from "../../charts/donut-chart";
import { Badge } from "../../ui/badge";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";
import { Progress } from "../../ui/progress";

// Shades of --primary stand in for upstream's --chart-1..4 (not defined in this library).
const SEGMENTS = [
  { label: "Chrome", value: 275, color: "var(--primary)", className: "bg-primary" },
  { label: "Safari", value: 200, color: "color-mix(in oklab, var(--primary) 70%, var(--card))", className: "bg-primary/70" },
  { label: "Firefox", value: 287, color: "color-mix(in oklab, var(--primary) 45%, var(--card))", className: "bg-primary/45" },
  { label: "Edge", value: 173, color: "color-mix(in oklab, var(--primary) 25%, var(--card))", className: "bg-primary/25" },
];

const total = SEGMENTS.reduce((sum, s) => sum + s.value, 0);
const top = SEGMENTS.reduce((max, s) => (s.value > max.value ? s : max));
const topShare = Math.round((top.value / total) * 100);

export function PieChartCard() {
  return (
    <Card>
      <CardHeader className="pb-0">
        <CardTitle>Browser Share</CardTitle>
        <CardDescription>January - June 2026</CardDescription>
        <CardAction>
          <Badge variant="outline">{top.label}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4 pt-0">
        <DonutChart
          segments={SEGMENTS}
          size={180}
          thickness={36}
          className="sm:flex-col"
          aria-label="Browser share"
          center={
            <>
              <span className="text-2xl font-bold tabular-nums">{total.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">Visitors</span>
            </>
          }
        />
        <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
          {SEGMENTS.map((s) => (
            <span key={s.label} className="inline-flex items-center gap-1.5">
              <span className={`size-2 rounded-xs ${s.className}`} />
              {s.label}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-2">
        <div className="flex items-center text-xs">
          <span className="font-medium">{top.label}</span>
          <span className="ml-auto text-muted-foreground tabular-nums">{topShare}%</span>
        </div>
        <Progress value={topShare} indicatorClassName={top.className} />
      </CardFooter>
    </Card>
  );
}
