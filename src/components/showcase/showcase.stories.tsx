/**
 * Recreates the default canvas of https://ui.shadcn.com/create using only @erp/miniapp-ui.
 * Ported from shadcn/ui (MIT, © shadcn): apps/v4/registry/bases/radix/blocks/preview/
 */
import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActivateAgentDialog } from "./cards/activate-agent-dialog";
import { AnalyticsCard } from "./cards/analytics-card";
import { AnomalyAlert } from "./cards/anomaly-alert";
import { BarChartCard } from "./cards/bar-chart-card";
import { BookAppointment } from "./cards/book-appointment";
import { CodespacesCard } from "./cards/codespaces-card";
import { ContributionsActivity } from "./cards/contributions-activity";
import { Contributors } from "./cards/contributors";
import { EnvironmentVariables } from "./cards/environment-variables";
import { FeedbackForm } from "./cards/feedback-form";
import { FileUpload } from "./cards/file-upload";
import { GithubProfile } from "./cards/github-profile";
import { InviteTeam } from "./cards/invite-team";
import { Invoice } from "./cards/invoice";
import { NoTeamMembers } from "./cards/no-team-members";
import { NotFound } from "./cards/not-found";
import { ObservabilityCard } from "./cards/observability-card";
import { PieChartCard } from "./cards/pie-chart-card";
import { ReportBug } from "./cards/report-bug";
import { ShippingAddress } from "./cards/shipping-address";
import { Shortcuts } from "./cards/shortcuts";
import { SkeletonLoading } from "./cards/skeleton-loading";
import { SleepReport } from "./cards/sleep-report";
import { UIElements } from "./cards/ui-elements";
import { UsageCard } from "./cards/usage-card";
import { Visitors } from "./cards/visitors";
import { WeeklyFitnessSummary } from "./cards/weekly-fitness-summary";

function Showcase() {
  return (
    <div className="relative overflow-x-auto bg-muted">
      <div className="grid w-[2600px] grid-cols-7 items-start gap-6 p-6">
        <div className="flex flex-col gap-6">
          <CodespacesCard />
          <Invoice />
        </div>
        <div className="flex flex-col gap-6">
          <UIElements />
          <ObservabilityCard />
          <ShippingAddress />
        </div>
        <div className="flex flex-col gap-6">
          <EnvironmentVariables />
          <BarChartCard />
          <InviteTeam />
          <ActivateAgentDialog />
        </div>
        <div className="flex flex-col gap-6">
          <SkeletonLoading />
          <PieChartCard />
          <NoTeamMembers />
          <ReportBug />
          <Contributors />
        </div>
        <div className="flex flex-col gap-6">
          <FeedbackForm />
          <BookAppointment />
          <SleepReport />
          <GithubProfile />
        </div>
        <div className="flex flex-col gap-6">
          <WeeklyFitnessSummary />
          <FileUpload />
          <AnalyticsCard />
          <UsageCard />
          <Shortcuts />
        </div>
        <div className="flex flex-col gap-6">
          <AnomalyAlert />
          <Visitors />
          <ContributionsActivity />
          <NotFound />
        </div>
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Overview/Showcase",
  parameters: { layout: "fullscreen" },
};

export default meta;

export const Default: StoryObj = {
  render: () => <Showcase />,
};
