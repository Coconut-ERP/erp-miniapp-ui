import { BarChart } from "../../charts/bar-chart";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../ui/card";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const DESKTOP = [186, 305, 237, 73, 209, 214];
const MOBILE = [80, 200, 120, 190, 130, 140];

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const desktopTotal = sum(DESKTOP);
const mobileTotal = sum(MOBILE);
const desktopDelta = Math.round(((desktopTotal - mobileTotal) / mobileTotal) * 100);

const STATS = [
  { label: "Desktop", value: desktopTotal.toLocaleString() },
  { label: "Mobile", value: mobileTotal.toLocaleString() },
  { label: "Mix Delta", value: `${desktopDelta > 0 ? "+" : ""}${desktopDelta}%` },
];

export function BarChartCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Traffic channels</CardTitle>
        <CardDescription className="line-clamp-2 text-sm leading-snug">
          Monthly desktop and mobile traffic for the last six months—compare volume and mix across platforms and
          devices at a glance.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 pt-0">
        <BarChart
          categories={MONTHS}
          series={[
            { name: "Desktop", data: DESKTOP, className: "bg-primary" },
            { name: "Mobile", data: MOBILE, className: "bg-primary/40" },
          ]}
          height={180}
          showLegend
          barClassName="w-4 rounded-t-md"
          aria-label="Monthly desktop and mobile traffic"
        />
        <div className="grid w-full grid-cols-3 divide-x divide-border/60">
          {STATS.map((s) => (
            <div key={s.label} className="px-2 text-center">
              <div className="text-[0.65rem] text-muted-foreground uppercase">{s.label}</div>
              <div className="text-sm font-medium tabular-nums">{s.value}</div>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">View report</Button>
      </CardFooter>
    </Card>
  );
}
