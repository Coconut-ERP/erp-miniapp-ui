import * as React from "react";
import {
  ContainerIcon,
  CopyIcon,
  DownloadIcon,
  InfoIcon,
  MonitorIcon,
  MoreHorizontalIcon,
  PlusIcon,
  ServerIcon,
  ShareIcon,
  ZapIcon,
} from "lucide-react";

import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../../ui/empty";
import { Field, FieldDescription, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import { Separator } from "../../ui/separator";
import { Spinner } from "../../ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../ui/tooltip";

const CLONE_OPTIONS = [
  { value: "https", label: "HTTPS", url: "https://github.com/shadcn-ui/ui.git", hint: "Clone using the web URL." },
  { value: "ssh", label: "SSH", url: "git@github.com:shadcn-ui/ui.git", hint: "Use a password-protected SSH key." },
  { value: "cli", label: "GitHub CLI", url: "gh repo clone shadcn-ui/ui", hint: "Work fast with our official CLI." },
] as const;

export function CodespacesCard() {
  const [isCreatingCodespace, setIsCreatingCodespace] = React.useState(false);
  return (
    <TooltipProvider>
      <Card>
        <CardContent>
          <Tabs defaultValue="codespaces">
            <TabsList className="w-full">
              <TabsTrigger value="codespaces">Codespaces</TabsTrigger>
              <TabsTrigger value="local">Local</TabsTrigger>
            </TabsList>
            <TabsContent value="codespaces">
              <div className="flex items-center gap-2.5 px-1 pt-2 pb-3">
                <div className="flex flex-1 flex-col gap-1">
                  <div className="text-sm leading-snug font-medium">Codespaces</div>
                  <p className="text-sm text-muted-foreground">Your workspaces in the cloud</p>
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label="Create a codespace">
                      <PlusIcon />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">Create a codespace on main</TooltipContent>
                </Tooltip>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label="More options">
                      <MoreHorizontalIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <PlusIcon />
                        New with options...
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ContainerIcon />
                        Configure container
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ZapIcon />
                        Set up prebuilds
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <ServerIcon />
                        Manage codespaces
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ShareIcon />
                        Share deep link
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <InfoIcon />
                        What are codespaces?
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <Separator className="-mx-2 my-2 w-auto!" />
              <Empty className="p-4">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <ServerIcon />
                  </EmptyMedia>
                  <EmptyTitle>No codespaces</EmptyTitle>
                  <EmptyDescription>
                    You don&apos;t have any codespaces with this repository checked out
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button
                    size="sm"
                    onClick={() => {
                      setIsCreatingCodespace(true);
                      setTimeout(() => setIsCreatingCodespace(false), 2000);
                    }}
                    disabled={isCreatingCodespace}
                  >
                    {isCreatingCodespace ? <Spinner data-icon="inline-start" /> : null}
                    Create Codespace
                  </Button>
                  <a href="#learn-more" className="text-xs text-muted-foreground underline underline-offset-4">
                    Learn more about codespaces
                  </a>
                </EmptyContent>
              </Empty>
              <Separator className="-mx-2 my-2 w-auto!" />
              <div className="p-1.5 text-xs text-muted-foreground">
                Codespace usage for this repository is paid for by <span className="font-medium">shadcn</span>.
              </div>
            </TabsContent>
            <TabsContent value="local">
              <Tabs defaultValue="https">
                <TabsList variant="line" className="w-full justify-start border-b *:[button]:flex-0">
                  {CLONE_OPTIONS.map((o) => (
                    <TabsTrigger key={o.value} value={o.value}>
                      {o.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <div className="rounded-md border bg-muted/30 p-2">
                  {CLONE_OPTIONS.map((o) => (
                    <TabsContent key={o.value} value={o.value}>
                      <Field className="gap-2">
                        <FieldLabel htmlFor={`clone-${o.value}`} className="sr-only">
                          {o.label} URL
                        </FieldLabel>
                        <div className="relative">
                          <Input id={`clone-${o.value}`} defaultValue={o.url} readOnly className="pr-9" />
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label="Copy"
                            className="absolute top-1/2 right-1 -translate-y-1/2"
                          >
                            <CopyIcon />
                          </Button>
                        </div>
                        <FieldDescription>{o.hint}</FieldDescription>
                      </Field>
                    </TabsContent>
                  ))}
                </div>
              </Tabs>
              <Separator className="-mx-2 my-2 w-auto!" />
              <div className="flex flex-col">
                <Button variant="ghost" size="sm" className="justify-start gap-1.5">
                  <MonitorIcon data-icon="inline-start" />
                  Open with GitHub Desktop
                </Button>
                <Button variant="ghost" size="sm" className="justify-start gap-1.5">
                  <DownloadIcon data-icon="inline-start" />
                  Download ZIP
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </TooltipProvider>
  );
}
