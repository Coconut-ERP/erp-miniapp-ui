import { BarChart } from "../../charts/bar-chart";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";

const HOURS = ["10pm", "11pm", "12am", "1am", "2am", "3am", "4am", "5am", "6am"];
const DEEP = [0, 20, 40, 30, 10, 25, 15, 5, 0];
const LIGHT = [30, 10, 0, 5, 20, 10, 25, 35, 20];
const REM = [0, 0, 10, 15, 30, 20, 10, 15, 25];

const STATS = [
  { label: "Deep", value: "2h 10m" },
  { label: "Light", value: "3h 48m" },
  { label: "REM", value: "1h 26m" },
  { label: "Score", value: "84" },
];

export function SleepReport() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sleep Report</CardTitle>
        <CardDescription>Last night · 7h 24m</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {/* Library BarChart groups series side by side (upstream stacks them). */}
        <BarChart
          categories={HOURS}
          series={[
            { name: "Deep", data: DEEP, className: "bg-primary" },
            { name: "Light", data: LIGHT, className: "bg-primary/60" },
            { name: "REM", data: REM, className: "bg-primary/30" },
          ]}
          height={128}
          barClassName="w-1 rounded-t-xs"
          aria-label="Sleep stages by hour"
        />
        <div className="grid grid-cols-4 gap-2">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-sm font-medium tabular-nums">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Badge variant="outline">Good</Badge>
        <Button variant="outline" size="sm" className="ml-auto">
          Details
        </Button>
      </CardFooter>
    </Card>
  );
}
