import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";

const ITEMS = [
  { name: "Edge Requests", value: "$1.83K", percentage: 67.34 },
  { name: "Fast Data Transfer", value: "$952.51", percentage: 52.18 },
  { name: "Monitoring data points", value: "$901.20", percentage: 89.42 },
  { name: "Web Analytics Events", value: "$603.71", percentage: 45.67 },
  { name: "ISR Writes", value: "524.52K / 2M", percentage: 26.23 },
  { name: "Function Duration", value: "5.11 GB Hrs / 1K GB Hrs", percentage: 5.11 },
];

const CIRCUMFERENCE = 2 * Math.PI * 42.5;

function CircularGauge({ percentage }: { percentage: number }) {
  const stroke = (Math.min(Math.max(percentage, 0), 100) / 100) * CIRCUMFERENCE;
  return (
    <svg aria-hidden="true" fill="none" height="16" width="16" viewBox="0 0 100 100" className="-rotate-90">
      <circle cx="50" cy="50" r="42.5" strokeWidth="12" stroke="currentColor" className="opacity-20" />
      <circle
        cx="50"
        cy="50"
        r="42.5"
        strokeWidth="12"
        strokeLinecap="round"
        stroke="currentColor"
        strokeDasharray={`${stroke} ${CIRCUMFERENCE}`}
      />
    </svg>
  );
}

export function UsageCard() {
  return (
    <Card className="w-full max-w-sm gap-4">
      <CardHeader>
        <CardTitle className="px-1 text-sm">5 days remaining in cycle</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col">
          {ITEMS.map((item) => (
            <a key={item.name} href="#usage" className="flex items-center gap-2.5 rounded-md py-1.5 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-sm border bg-muted text-primary">
                <CircularGauge percentage={item.percentage} />
              </span>
              <span className="min-w-0 flex-1 truncate font-medium">{item.name}</span>
              <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">{item.value}</span>
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
