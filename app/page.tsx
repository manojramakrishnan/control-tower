"use client";

import { useMemo, useState, type ChangeEvent, type ReactNode } from "react";

type PillarKey = "transform" | "secure" | "operate";
type ViewKey = "control" | PillarKey;
type ActionState = "Ready" | "Approved" | "Blocked";
type Stage = "Ready" | "Analyzing" | "Complete";
type Severity = "Critical" | "High" | "Medium";

type WorkItem = {
  title: string;
  estate: string;
  signal: string;
  recommendation: string;
  impact: string;
  confidence: number;
  severity: Severity;
};

type Pillar = {
  key: PillarKey;
  label: string;
  purpose: string;
  activeAgents: number;
  risk: number;
  coverage: number;
  result: string;
  accent: string;
  agents: string[];
  work: WorkItem[];
};

type AgentAction = {
  id: string;
  pillar: PillarKey;
  action: string;
  owner: string;
  benefit: string;
  blastRadius: string;
  state: ActionState;
};

const navItems: Array<{
  key: ViewKey;
  label: string;
  description: string;
}> = [
  {
    key: "control",
    label: "Control Center",
    description: "Enterprise overview and approvals",
  },
  {
    key: "transform",
    label: "Transform AI",
    description: "Modernization planning",
  },
  {
    key: "secure",
    label: "Secure AI",
    description: "SBOM and vulnerability testing",
  },
  {
    key: "operate",
    label: "Operate AI",
    description: "Prediction and self-healing",
  },
];

const pillars: Pillar[] = [
  {
    key: "transform",
    label: "Transform AI",
    purpose: "Modernize legacy applications and infrastructure.",
    activeAgents: 4,
    risk: 68,
    coverage: 74,
    result: "3 modernization waves ready",
    accent: "border-cyan-500",
    agents: [
      "Legacy Discovery Agent",
      "Code Modernization Agent",
      "Infra Transformation Agent",
      "Migration Planner Agent",
    ],
    work: [
      {
        title: "PaymentsCore monolith",
        estate: "Java 8, WebLogic, Oracle RAC",
        signal: "Tight coupling across billing, refunds, and settlement.",
        recommendation:
          "Extract settlement APIs first, containerize stateless jobs, and move batch orchestration to Kubernetes CronJobs.",
        impact: "Reduces release coupling by 42%",
        confidence: 87,
        severity: "High",
      },
      {
        title: "Claims batch platform",
        estate: "COBOL bridge, shell jobs, NFS shares",
        signal: "Nightly failures cluster around file locks and manual retries.",
        recommendation:
          "Wrap batch dependencies behind event contracts and replace shared files with managed object storage.",
        impact: "Removes 11 manual recovery steps",
        confidence: 82,
        severity: "Medium",
      },
    ],
  },
  {
    key: "secure",
    label: "Secure AI",
    purpose: "Continuously identify and remediate vulnerabilities.",
    activeAgents: 5,
    risk: 81,
    coverage: 91,
    result: "7 exposures prioritized",
    accent: "border-rose-500",
    agents: [
      "SBOM Analysis Agent",
      "Vulnerability Detection Agent",
      "Patch Recommendation Agent",
      "Policy Guardrail Agent",
      "Remediation PR Agent",
    ],
    work: [
      {
        title: "Container base image drift",
        estate: "orders-api:prod-2026.05",
        signal:
          "Critical OpenSSL and glibc findings remain in inherited base layer.",
        recommendation:
          "Rebuild from hardened UBI image, pin patched packages, and open a remediation pull request.",
        impact: "Closes 5 critical CVEs",
        confidence: 93,
        severity: "Critical",
      },
      {
        title: "Identity policy expansion",
        estate: "Non-prod deployment role",
        signal: "Wildcard permissions added outside approved change window.",
        recommendation:
          "Revert wildcard statement, add scoped deploy permissions, and attach drift alert.",
        impact: "Restores least privilege",
        confidence: 89,
        severity: "High",
      },
    ],
  },
  {
    key: "operate",
    label: "Operate AI",
    purpose: "Monitor, predict, and self-heal non-prod and prod environments.",
    activeAgents: 6,
    risk: 54,
    coverage: 88,
    result: "2 incidents prevented",
    accent: "border-emerald-500",
    agents: [
      "Monitoring Agent",
      "Prediction Agent",
      "Runbook Agent",
      "Self-Healing Agent",
    ],
    work: [
      {
        title: "Checkout latency forecast",
        estate: "prod checkout service",
        signal: "p95 latency projected to breach SLO in 47 minutes.",
        recommendation:
          "Pre-scale checkout workers, drain one noisy node, and warm cache keys for top journeys.",
        impact: "Avoids predicted SLO breach",
        confidence: 91,
        severity: "High",
      },
      {
        title: "Inventory queue saturation",
        estate: "non-prod integration env",
        signal: "Consumer lag rising after failed schema replay.",
        recommendation:
          "Pause replay, roll back schema contract, and restart consumers with safe offset checkpoint.",
        impact: "Restores test environment health",
        confidence: 84,
        severity: "Medium",
      },
    ],
  },
];

const initialActions: AgentAction[] = [
  {
    id: "modernize-payments",
    pillar: "transform",
    action: "Generate migration wave plan for PaymentsCore",
    owner: "Migration Planner Agent",
    benefit: "Creates API extraction backlog and target runtime map.",
    blastRadius: "Planning only",
    state: "Ready",
  },
  {
    id: "patch-orders",
    pillar: "secure",
    action: "Open remediation PR for orders-api base image",
    owner: "Remediation PR Agent",
    benefit: "Patches critical image findings with version pinning.",
    blastRadius: "One service",
    state: "Ready",
  },
  {
    id: "scale-checkout",
    pillar: "operate",
    action: "Pre-scale checkout workers and drain noisy node",
    owner: "Self-Healing Agent",
    benefit: "Prevents projected SLO breach before customer impact.",
    blastRadius: "Prod checkout",
    state: "Ready",
  },
];

const traceByPillar: Record<PillarKey, string[]> = {
  transform: [
    "Discovery agent mapped 18 legacy dependencies across app and infra.",
    "Code agent found 6 API boundaries with low data coupling.",
    "Infra agent proposed Kubernetes, managed database, and batch orchestration targets.",
    "Planner produced 3 migration waves with rollback checkpoints.",
  ],
  secure: [
    "SBOM agent normalized uploaded artifacts into CycloneDX components.",
    "Detection agent correlated SBOM, image scan, and IAM drift findings.",
    "Policy agent ranked issues by exploitability and business criticality.",
    "Remediation agent prepared a pull request and validation checklist.",
  ],
  operate: [
    "Monitoring agent summarized logs, metrics, traces, and recent deployments.",
    "Prediction agent forecasted SLO breach using latency and saturation trends.",
    "Runbook agent selected a proven recovery path from incident history.",
    "Self-healing agent prepared controlled actions for approval.",
  ],
};

const controlMetrics = [
  { label: "Legacy assets analyzed", value: "18", detail: "+4 this run" },
  { label: "Critical exposures", value: "7", detail: "5 patchable" },
  { label: "Predicted incidents", value: "3", detail: "2 preventable" },
  { label: "Agent confidence", value: "88%", detail: "+6%" },
];

const transformMetrics = [
  { label: "Applications assessed", value: "12", detail: "3 high priority" },
  { label: "Infra dependencies", value: "46", detail: "18 tightly coupled" },
  { label: "Modernization waves", value: "3", detail: "phased rollout" },
  { label: "Release risk reduced", value: "42%", detail: "projected" },
];

const secureMetrics = [
  { label: "Artifacts loaded", value: "3", detail: "repo, image, SBOM" },
  { label: "Components found", value: "42", detail: "11 direct, 31 transitive" },
  { label: "Feed matches", value: "9", detail: "NVD, OSV, GHSA" },
  { label: "Priority fixes", value: "3", detail: "1 critical, 2 high" },
];

const operateMetrics = [
  { label: "Signals monitored", value: "128", detail: "logs, metrics, traces" },
  { label: "SLO risk", value: "47m", detail: "checkout forecast" },
  { label: "Auto-heal candidates", value: "4", detail: "2 approved patterns" },
  { label: "MTTR reduction", value: "31%", detail: "projected" },
];

const transformInputs = [
  {
    name: "legacy-app-inventory.csv",
    type: "Application and owner inventory",
    status: "Parsed",
  },
  {
    name: "weblogic-domain.xml",
    type: "Runtime and deployment topology",
    status: "Mapped",
  },
  {
    name: "terraform-network.tf",
    type: "Infrastructure dependency map",
    status: "Analyzed",
  },
];

const transformWaves = [
  {
    wave: "Wave 1",
    scope: "Extract settlement API and containerize stateless jobs",
    target: "Kubernetes service + managed secrets",
    readiness: "87%",
  },
  {
    wave: "Wave 2",
    scope: "Move batch orchestration away from WebLogic scheduler",
    target: "Kubernetes CronJobs + event contracts",
    readiness: "74%",
  },
  {
    wave: "Wave 3",
    scope: "Decompose refunds and billing into independent services",
    target: "API gateway + service mesh policies",
    readiness: "62%",
  },
];

const acceptedArtifacts = [
  "package-lock.json",
  "pom.xml",
  "requirements.txt",
  "Dockerfile",
  "container image tag",
  "CycloneDX JSON",
  "SPDX JSON",
];

const sampleArtifacts = [
  {
    name: "package-lock.json",
    type: "Node dependency lockfile",
    source: "orders-api repo",
  },
  {
    name: "Dockerfile",
    type: "Container build manifest",
    source: "orders-api image",
  },
  {
    name: "cyclonedx-orders-api.json",
    type: "CycloneDX SBOM",
    source: "CI artifact",
  },
];

const secureStages = [
  "Upload artifact evidence",
  "Generate or normalize SBOM",
  "Correlate with vulnerability feeds",
  "Prioritize exploitable risk",
  "Prepare remediation action",
];

const sbomComponents = [
  {
    component: "openssl",
    version: "3.0.12-r2",
    ecosystem: "alpine",
    scope: "container base image",
    status: "Patch available",
  },
  {
    component: "spring-web",
    version: "5.3.29",
    ecosystem: "maven",
    scope: "application dependency",
    status: "Upgrade recommended",
  },
  {
    component: "lodash",
    version: "4.17.20",
    ecosystem: "npm",
    scope: "transitive dependency",
    status: "Patch available",
  },
  {
    component: "glibc",
    version: "2.36-r5",
    ecosystem: "alpine",
    scope: "container base image",
    status: "No runtime exposure",
  },
];

const feedMatches: Array<{
  id: string;
  source: string;
  severity: Severity;
  component: string;
  reason: string;
  fix: string;
}> = [
  {
    id: "CVE-2026-1188",
    source: "NVD + vendor advisory",
    severity: "Critical",
    component: "openssl",
    reason: "Public-facing service inherits vulnerable base image layer.",
    fix: "Rebuild image on patched base and rotate the affected runtime layer.",
  },
  {
    id: "GHSA-93q8-gq69-wqmw",
    source: "GitHub Advisory",
    severity: "High",
    component: "lodash",
    reason: "Reachable through request normalization path in orders-api.",
    fix: "Upgrade lodash to 4.17.21 and run API regression tests.",
  },
  {
    id: "OSV-2026-441",
    source: "OSV",
    severity: "Medium",
    component: "spring-web",
    reason: "Present in runtime classpath but endpoint exposure is limited.",
    fix: "Upgrade Spring Framework in the next controlled release window.",
  },
];

const operateInputs = [
  {
    name: "checkout-prod-metrics.json",
    type: "Latency, saturation, and error rate time series",
    status: "Streaming",
  },
  {
    name: "release-events.yaml",
    type: "Recent deploy and feature flag changes",
    status: "Correlated",
  },
  {
    name: "incident-history.csv",
    type: "Prior incidents, runbooks, and recovery steps",
    status: "Indexed",
  },
];

const operatePredictions = [
  {
    service: "checkout-api",
    signal: "p95 latency will breach SLO in 47 minutes",
    cause: "Noisy node plus cache miss spike after promotion",
    action: "Pre-scale workers, drain node, and warm top journey cache keys",
    confidence: "91%",
    severity: "High" as Severity,
  },
  {
    service: "inventory-sync",
    signal: "Consumer lag rising in non-prod integration environment",
    cause: "Schema replay failed after contract mismatch",
    action: "Pause replay, roll back schema, restart consumers at checkpoint",
    confidence: "84%",
    severity: "Medium" as Severity,
  },
  {
    service: "notification-worker",
    signal: "Retry queue growth indicates downstream throttle risk",
    cause: "Third-party API rate limit window changed",
    action: "Switch to backoff policy and reduce parallel dispatchers",
    confidence: "78%",
    severity: "Medium" as Severity,
  },
];

function severityClass(severity: Severity) {
  if (severity === "Critical") {
    return "bg-rose-100 text-rose-800 ring-rose-200";
  }

  if (severity === "High") {
    return "bg-amber-100 text-amber-900 ring-amber-200";
  }

  return "bg-sky-100 text-sky-800 ring-sky-200";
}

function stageClass(stage: Stage, active: boolean) {
  if (stage === "Complete" || active) {
    return "border-[#99b7a6] bg-[#f0f7f1]";
  }

  if (stage === "Analyzing") {
    return "border-amber-200 bg-amber-50";
  }

  return "border-[#dfe4da] bg-[#fbfcf9]";
}

function ScreenShell({
  activeView,
  setView,
  eyebrow,
  title,
  description,
  children,
}: {
  activeView: ViewKey;
  setView: (view: ViewKey) => void;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f6f7f4] text-[#151816]">
      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <header className="grid gap-4 border-b border-[#d9ded4] pb-4 xl:grid-cols-[1fr_auto] xl:items-end">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase text-[#526058]">
              {eyebrow}
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-[#101412] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-[#536059] sm:text-base">
              {description}
            </p>
          </div>

          <nav
            aria-label="Dashboard areas"
            className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
          >
            {navItems.map((item) => (
              <button
                aria-current={activeView === item.key ? "page" : undefined}
                className={`rounded-md border px-4 py-3 text-left text-sm shadow-sm transition ${
                  activeView === item.key
                    ? "border-[#203b30] bg-[#203b30] text-white"
                    : "border-[#cfd6ca] bg-white text-[#151816] hover:bg-[#eef2ea]"
                }`}
                key={item.key}
                onClick={() => setView(item.key)}
                type="button"
              >
                <span className="block font-semibold">{item.label}</span>
                <span
                  className={`mt-1 block text-xs ${
                    activeView === item.key ? "text-[#dbe7dc]" : "text-[#68746c]"
                  }`}
                >
                  {item.description}
                </span>
              </button>
            ))}
          </nav>
        </header>

        {children}
      </div>
    </main>
  );
}

function MetricGrid({
  metrics,
}: {
  metrics: Array<{ label: string; value: string; detail: string }>;
}) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <article
          className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm"
          key={metric.label}
        >
          <p className="text-xs font-medium uppercase text-[#68746c]">
            {metric.label}
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <strong className="text-3xl font-semibold">{metric.value}</strong>
            <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-medium text-[#425047]">
              {metric.detail}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}

function AgentRunPanel({
  pillar,
  runCount,
  running,
  onRun,
}: {
  pillar: Pillar;
  runCount: number;
  running: boolean;
  onRun: () => void;
}) {
  return (
    <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">Agent Run</h2>
          <p className="mt-1 text-xs text-[#68746c]">
            Run #{runCount} / {pillar.activeAgents} agents in scope
          </p>
        </div>
        <span
          className={`rounded-md px-2 py-1 text-xs font-semibold ${
            running
              ? "bg-amber-100 text-amber-900"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {running ? "Running" : "Ready"}
        </span>
      </div>
      <button
        className="mt-4 w-full rounded-md bg-[#13251d] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#203b30] disabled:cursor-wait disabled:bg-[#748078]"
        disabled={running}
        onClick={onRun}
        type="button"
      >
        {running ? "Agents running" : `Run ${pillar.label} agents`}
      </button>
    </section>
  );
}

function AgentTrace({
  events,
  running,
}: {
  events: string[];
  running: boolean;
}) {
  return (
    <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold">Agent Trace</h2>
        <span
          className={`rounded-md px-2 py-1 text-xs font-semibold ${
            running
              ? "bg-amber-100 text-amber-900"
              : "bg-emerald-100 text-emerald-800"
          }`}
        >
          {running ? "Streaming" : "Complete"}
        </span>
      </div>
      <ol className="mt-4 grid gap-3">
        {events.map((event, index) => (
          <li className="grid grid-cols-[28px_1fr] gap-3" key={event}>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#203b30] text-xs font-semibold text-white">
              {index + 1}
            </span>
            <p className="pt-1 text-sm leading-6 text-[#465149]">{event}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ApprovalCenter({
  actions,
  onApprove,
  onBlock,
}: {
  actions: AgentAction[];
  onApprove: (id: string) => void;
  onBlock: (id: string) => void;
}) {
  return (
    <aside className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold">Approval Center</h2>
          <p className="mt-1 text-xs text-[#68746c]">
            Supervised actions prepared by agents
          </p>
        </div>
        <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
          {actions.length}
        </span>
      </div>

      <div className="mt-4 grid gap-3">
        {actions.map((action) => {
          const pillar = pillars.find((item) => item.key === action.pillar);

          return (
            <article
              className={`rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-3 ${
                pillar?.accent ?? "border-l-[#dfe4da]"
              } border-l-4`}
              key={action.id}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold leading-5">
                  {action.action}
                </h3>
                <span
                  className={`rounded-md px-2 py-1 text-xs font-semibold ${
                    action.state === "Approved"
                      ? "bg-emerald-100 text-emerald-800"
                      : action.state === "Blocked"
                        ? "bg-zinc-200 text-zinc-700"
                        : "bg-amber-100 text-amber-900"
                  }`}
                >
                  {action.state}
                </span>
              </div>
              <p className="mt-3 text-xs font-medium text-[#68746c]">
                {action.owner}
              </p>
              <p className="mt-2 text-sm leading-6">{action.benefit}</p>
              <p className="mt-2 text-xs text-[#68746c]">
                Blast radius: {action.blastRadius}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  className="rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e] disabled:bg-[#9aa59d]"
                  disabled={action.state !== "Ready"}
                  onClick={() => onApprove(action.id)}
                  type="button"
                >
                  Approve
                </button>
                <button
                  className="rounded-md border border-[#cfd6ca] bg-white px-3 py-2 text-xs font-semibold transition hover:bg-[#eef2ea] disabled:text-[#9aa59d]"
                  disabled={action.state !== "Ready"}
                  onClick={() => onBlock(action.id)}
                  type="button"
                >
                  Hold
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </aside>
  );
}

function ControlCenterScreen({
  setView,
  actions,
  approvedCount,
  onApprove,
  onBlock,
}: {
  setView: (view: ViewKey) => void;
  actions: AgentAction[];
  approvedCount: number;
  onApprove: (id: string) => void;
  onBlock: (id: string) => void;
}) {
  return (
    <ScreenShell
      activeView="control"
      description="An overview-only dashboard for enterprise risk, AI workspaces, and human-approved remediation actions."
      eyebrow="AI Enterprise Control Tower"
      setView={setView}
      title="Control Center"
    >
      <MetricGrid metrics={controlMetrics} />

      <section className="grid gap-5 xl:grid-cols-[340px_1fr_380px]">
        <aside className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold">Dashboard Areas</h2>
          <div className="mt-4 grid gap-2">
            {navItems.map((item) => (
              <button
                className={`rounded-md border px-3 py-3 text-left transition ${
                  item.key === "control"
                    ? "border-[#203b30] bg-[#203b30] text-white"
                    : "border-[#dfe4da] bg-[#fbfcf9] hover:bg-[#eef3ed]"
                }`}
                key={item.key}
                onClick={() => setView(item.key)}
                type="button"
              >
                <span className="block text-sm font-semibold">
                  {item.label}
                </span>
                <span
                  className={`mt-1 block text-xs leading-5 ${
                    item.key === "control" ? "text-[#dbe7dc]" : "text-[#68746c]"
                  }`}
                >
                  {item.description}
                </span>
              </button>
            ))}
          </div>
        </aside>

        <section className="rounded-lg border border-[#dfe4da] bg-white shadow-sm">
          <div className="border-b border-[#e1e7dd] p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase text-[#68746c]">
                  Enterprise Summary
                </p>
                <h2 className="mt-1 text-2xl font-semibold">
                  12 agent findings ready for review
                </h2>
              </div>
              <div className="rounded-md bg-[#f4f6f1] px-3 py-2 text-sm">
                <span className="block text-xs text-[#68746c]">Approved</span>
                <strong>{approvedCount} actions</strong>
              </div>
            </div>
          </div>

          <div className="grid gap-4 p-4 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                className={`rounded-lg border border-[#dfe4da] border-l-4 ${pillar.accent} bg-[#fbfcf9] p-4`}
                key={pillar.key}
              >
                <h3 className="text-lg font-semibold">{pillar.label}</h3>
                <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#68746c]">
                  {pillar.purpose}
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-md bg-white px-3 py-2 ring-1 ring-[#e0e6dc]">
                    <span className="block text-xs text-[#68746c]">Risk</span>
                    <strong>{pillar.risk}/100</strong>
                  </div>
                  <div className="rounded-md bg-white px-3 py-2 ring-1 ring-[#e0e6dc]">
                    <span className="block text-xs text-[#68746c]">
                      Coverage
                    </span>
                    <strong>{pillar.coverage}%</strong>
                  </div>
                </div>
                <button
                  className="mt-4 w-full rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e]"
                  onClick={() => setView(pillar.key)}
                  type="button"
                >
                  Open {pillar.label}
                </button>
              </article>
            ))}
          </div>
        </section>

        <ApprovalCenter
          actions={actions}
          onApprove={onApprove}
          onBlock={onBlock}
        />
      </section>
    </ScreenShell>
  );
}

function TransformAIScreen({
  setView,
  runCount,
  running,
  onRun,
  onSendToApproval,
}: {
  setView: (view: ViewKey) => void;
  runCount: number;
  running: boolean;
  onRun: () => void;
  onSendToApproval: () => void;
}) {
  const pillar = pillars[0];

  return (
    <ScreenShell
      activeView="transform"
      description="Analyze legacy application evidence, map infrastructure dependencies, and produce modernization waves."
      eyebrow="Transform AI"
      setView={setView}
      title="Legacy transformation workspace"
    >
      <MetricGrid metrics={transformMetrics} />

      <section className="grid gap-5 xl:grid-cols-[340px_1fr_360px]">
        <aside className="flex flex-col gap-5">
          <AgentRunPanel
            onRun={onRun}
            pillar={pillar}
            runCount={runCount}
            running={running}
          />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold">Transformation Inputs</h2>
            <div className="mt-4 grid gap-2">
              {transformInputs.map((input) => (
                <div
                  className="rounded-md border border-[#e0e6dc] bg-[#fbfcf9] px-3 py-2"
                  key={input.name}
                >
                  <p className="text-sm font-semibold">{input.name}</p>
                  <p className="mt-1 text-xs leading-5 text-[#68746c]">
                    {input.type}
                  </p>
                  <span className="mt-2 inline-flex rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                    {input.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </aside>

        <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-[#68746c]">
                Modernization Plan
              </p>
              <h2 className="mt-1 text-2xl font-semibold">
                3 migration waves ready
              </h2>
            </div>
            <span className="rounded-md bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-800">
              {running ? "Refreshing" : "Current"}
            </span>
          </div>

          <div className="mt-5 grid gap-4">
            {transformWaves.map((wave) => (
              <article
                className="rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-4"
                key={wave.wave}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{wave.wave}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#465149]">
                      {wave.scope}
                    </p>
                  </div>
                  <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                    {wave.readiness} ready
                  </span>
                </div>
                <div className="mt-4 rounded-md bg-white p-3 ring-1 ring-[#e0e6dc]">
                  <p className="text-xs font-semibold uppercase text-[#68746c]">
                    Target State
                  </p>
                  <p className="mt-2 text-sm leading-6">{wave.target}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-5">
          <AgentTrace events={traceByPillar.transform} running={running} />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold">Prepared Action</h2>
            <p className="mt-2 text-sm leading-6 text-[#465149]">
              Send the PaymentsCore modernization plan to the Control Center for
              human approval before backlog creation.
            </p>
            <button
              className="mt-4 w-full rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e]"
              onClick={onSendToApproval}
              type="button"
            >
              Send to Approval Center
            </button>
          </section>
        </aside>
      </section>
    </ScreenShell>
  );
}

function SecureAIScreen({
  setView,
  runCount,
  running,
  secureStage,
  artifactNames,
  onRun,
  onUpload,
  onUseSample,
  onSendToApproval,
}: {
  setView: (view: ViewKey) => void;
  runCount: number;
  running: boolean;
  secureStage: Stage;
  artifactNames: string[];
  onRun: () => void;
  onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
  onUseSample: () => void;
  onSendToApproval: () => void;
}) {
  const pillar = pillars[1];

  return (
    <ScreenShell
      activeView="secure"
      description="Upload application artifacts, generate or normalize an SBOM, correlate vulnerability feeds, and prepare remediations."
      eyebrow="Secure AI"
      setView={setView}
      title="SBOM and vulnerability analysis"
    >
      <MetricGrid
        metrics={secureMetrics.map((metric) =>
          metric.label === "Artifacts loaded"
            ? { ...metric, value: String(artifactNames.length) }
            : metric,
        )}
      />

      <section className="grid gap-5 xl:grid-cols-[360px_1fr_360px]">
        <aside className="flex flex-col gap-5">
          <AgentRunPanel
            onRun={onRun}
            pillar={pillar}
            runCount={runCount}
            running={running}
          />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Artifact Intake</h2>
                <p className="mt-1 text-xs text-[#68746c]">
                  Evidence accepted by the SBOM Agent
                </p>
              </div>
              <span
                className={`rounded-md px-2 py-1 text-xs font-semibold ${
                  secureStage === "Complete"
                    ? "bg-emerald-100 text-emerald-800"
                    : secureStage === "Analyzing"
                      ? "bg-amber-100 text-amber-900"
                      : "bg-sky-100 text-sky-800"
                }`}
              >
                {secureStage}
              </span>
            </div>

            <div className="mt-4 grid gap-2">
              {acceptedArtifacts.map((artifact) => (
                <span
                  className="rounded-md bg-[#f4f6f1] px-3 py-2 text-xs font-medium text-[#465149]"
                  key={artifact}
                >
                  {artifact}
                </span>
              ))}
            </div>

            <label className="mt-5 block rounded-lg border border-dashed border-[#aeb9ae] bg-[#fbfcf9] p-4 text-sm">
              <span className="block font-semibold">Upload artifacts</span>
              <span className="mt-1 block text-xs leading-5 text-[#68746c]">
                Select lockfiles, SBOM JSON, Dockerfiles, manifests, or scan
                reports from the application build.
              </span>
              <input
                className="mt-4 w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#203b30] file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white"
                multiple
                onChange={onUpload}
                type="file"
              />
            </label>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                className="rounded-md border border-[#cfd6ca] bg-white px-3 py-2 text-xs font-semibold transition hover:bg-[#eef2ea]"
                onClick={onUseSample}
                type="button"
              >
                Use sample
              </button>
              <button
                className="rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e] disabled:bg-[#9aa59d]"
                disabled={artifactNames.length === 0 || running}
                onClick={onRun}
                type="button"
              >
                {running ? "Analyzing" : "Run Secure AI"}
              </button>
            </div>

            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase text-[#68746c]">
                Loaded Artifacts
              </h3>
              <div className="mt-3 grid gap-2">
                {artifactNames.map((name) => {
                  const sample = sampleArtifacts.find(
                    (artifact) => artifact.name === name,
                  );

                  return (
                    <div
                      className="rounded-md border border-[#e0e6dc] bg-[#fbfcf9] px-3 py-2"
                      key={name}
                    >
                      <p className="text-sm font-semibold">{name}</p>
                      <p className="mt-1 text-xs text-[#68746c]">
                        {sample?.type ?? "Uploaded artifact"} /{" "}
                        {sample?.source ?? "local upload"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </aside>

        <section className="flex min-w-0 flex-col gap-5">
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">Analysis Flow</h2>
                <p className="mt-1 text-xs text-[#68746c]">
                  What Secure AI does after artifacts are submitted
                </p>
              </div>
              <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                SBOM Agent + Vulnerability Agent
              </span>
            </div>
            <ol className="mt-5 grid gap-3 md:grid-cols-5">
              {secureStages.map((stage, index) => {
                const active =
                  secureStage === "Analyzing" && index > 0 && index < 4;

                return (
                  <li
                    className={`rounded-lg border p-3 ${stageClass(
                      secureStage,
                      active,
                    )}`}
                    key={stage}
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#203b30] text-xs font-semibold text-white">
                      {index + 1}
                    </span>
                    <p className="mt-3 text-sm font-semibold leading-5">
                      {stage}
                    </p>
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">
                  Generated Component Inventory
                </h2>
                <p className="mt-1 text-xs text-[#68746c]">
                  Normalized SBOM components from uploaded evidence
                </p>
              </div>
              <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                CycloneDX normalized
              </span>
            </div>

            <div className="mt-4 overflow-auto rounded-lg border border-[#dfe4da]">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-[#f4f6f1] text-xs uppercase text-[#68746c]">
                  <tr>
                    <th className="px-3 py-3 font-semibold">Component</th>
                    <th className="px-3 py-3 font-semibold">Version</th>
                    <th className="px-3 py-3 font-semibold">Ecosystem</th>
                    <th className="px-3 py-3 font-semibold">Scope</th>
                    <th className="px-3 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0e6dc] bg-white">
                  {sbomComponents.map((component) => (
                    <tr key={`${component.component}-${component.version}`}>
                      <td className="px-3 py-3 font-semibold">
                        {component.component}
                      </td>
                      <td className="px-3 py-3">{component.version}</td>
                      <td className="px-3 py-3">{component.ecosystem}</td>
                      <td className="px-3 py-3">{component.scope}</td>
                      <td className="px-3 py-3">
                        <span className="rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                          {component.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        <aside className="flex flex-col gap-5">
          <AgentTrace events={traceByPillar.secure} running={running} />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold">
                  Vulnerability Correlation
                </h2>
                <p className="mt-1 text-xs text-[#68746c]">
                  Feed matches ranked by runtime risk
                </p>
              </div>
              <span className="rounded-md bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-800">
                1 critical
              </span>
            </div>

            <div className="mt-4 grid gap-3">
              {feedMatches.map((match) => (
                <article
                  className="rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-3"
                  key={match.id}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold">{match.id}</h3>
                      <p className="mt-1 text-xs text-[#68746c]">
                        {match.source}
                      </p>
                    </div>
                    <span
                      className={`rounded-md px-2 py-1 text-xs font-semibold ring-1 ${severityClass(
                        match.severity,
                      )}`}
                    >
                      {match.severity}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase text-[#68746c]">
                    {match.component}
                  </p>
                  <p className="mt-2 text-sm leading-6">{match.reason}</p>
                  <div className="mt-3 rounded-md bg-white p-3 ring-1 ring-[#e0e6dc]">
                    <p className="text-xs font-semibold uppercase text-[#68746c]">
                      Agent fix
                    </p>
                    <p className="mt-2 text-sm leading-6">{match.fix}</p>
                  </div>
                </article>
              ))}
            </div>

            <button
              className="mt-4 w-full rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e]"
              onClick={onSendToApproval}
              type="button"
            >
              Send to Approval Center
            </button>
          </section>
        </aside>
      </section>
    </ScreenShell>
  );
}

function OperateAIScreen({
  setView,
  runCount,
  running,
  onRun,
  onSendToApproval,
}: {
  setView: (view: ViewKey) => void;
  runCount: number;
  running: boolean;
  onRun: () => void;
  onSendToApproval: () => void;
}) {
  const pillar = pillars[2];

  return (
    <ScreenShell
      activeView="operate"
      description="Monitor signals, predict incidents, select runbooks, and prepare self-healing actions for approval."
      eyebrow="Operate AI"
      setView={setView}
      title="Monitoring, prediction, and self-healing workspace"
    >
      <MetricGrid metrics={operateMetrics} />

      <section className="grid gap-5 xl:grid-cols-[340px_1fr_360px]">
        <aside className="flex flex-col gap-5">
          <AgentRunPanel
            onRun={onRun}
            pillar={pillar}
            runCount={runCount}
            running={running}
          />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold">Telemetry Inputs</h2>
            <div className="mt-4 grid gap-2">
              {operateInputs.map((input) => (
                <div
                  className="rounded-md border border-[#e0e6dc] bg-[#fbfcf9] px-3 py-2"
                  key={input.name}
                >
                  <p className="text-sm font-semibold">{input.name}</p>
                  <p className="mt-1 text-xs leading-5 text-[#68746c]">
                    {input.type}
                  </p>
                  <span className="mt-2 inline-flex rounded-md bg-[#eef2ea] px-2 py-1 text-xs font-semibold">
                    {input.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </aside>

        <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase text-[#68746c]">
                Predictive Operations
              </p>
              <h2 className="mt-1 text-2xl font-semibold">
                3 risks correlated from live signals
              </h2>
            </div>
            <span className="rounded-md bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-800">
              {running ? "Refreshing" : "Current"}
            </span>
          </div>

          <div className="mt-5 grid gap-4">
            {operatePredictions.map((prediction) => (
              <article
                className="rounded-lg border border-[#dfe4da] bg-[#fbfcf9] p-4"
                key={prediction.service}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {prediction.service}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#465149]">
                      {prediction.signal}
                    </p>
                  </div>
                  <span
                    className={`rounded-md px-2 py-1 text-xs font-semibold ring-1 ${severityClass(
                      prediction.severity,
                    )}`}
                  >
                    {prediction.severity}
                  </span>
                </div>
                <div className="mt-4 grid gap-3 lg:grid-cols-2">
                  <div className="rounded-md bg-white p-3 ring-1 ring-[#e0e6dc]">
                    <p className="text-xs font-semibold uppercase text-[#68746c]">
                      Root Cause Hypothesis
                    </p>
                    <p className="mt-2 text-sm leading-6">
                      {prediction.cause}
                    </p>
                  </div>
                  <div className="rounded-md bg-white p-3 ring-1 ring-[#e0e6dc]">
                    <p className="text-xs font-semibold uppercase text-[#68746c]">
                      Self-Heal Plan
                    </p>
                    <p className="mt-2 text-sm leading-6">
                      {prediction.action}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm font-medium text-[#284c3e]">
                  {prediction.confidence} confidence
                </p>
              </article>
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-5">
          <AgentTrace events={traceByPillar.operate} running={running} />
          <section className="rounded-lg border border-[#dfe4da] bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold">Prepared Action</h2>
            <p className="mt-2 text-sm leading-6 text-[#465149]">
              Send the checkout pre-scale and node drain action to the Control
              Center for human approval before production execution.
            </p>
            <button
              className="mt-4 w-full rounded-md bg-[#203b30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#284c3e]"
              onClick={onSendToApproval}
              type="button"
            >
              Send to Approval Center
            </button>
          </section>
        </aside>
      </section>
    </ScreenShell>
  );
}

export default function Home() {
  const [view, setView] = useState<ViewKey>("control");
  const [actions, setActions] = useState<AgentAction[]>(initialActions);
  const [runningPillar, setRunningPillar] = useState<PillarKey | null>(null);
  const [runCounts, setRunCounts] = useState<Record<PillarKey, number>>({
    transform: 1,
    secure: 1,
    operate: 1,
  });
  const [secureStage, setSecureStage] = useState<Stage>("Complete");
  const [artifactNames, setArtifactNames] = useState(
    sampleArtifacts.map((artifact) => artifact.name),
  );

  const approvedCount = useMemo(
    () => actions.filter((action) => action.state === "Approved").length,
    [actions],
  );

  function runPillarAgents(pillar: PillarKey) {
    setRunningPillar(pillar);

    if (pillar === "secure") {
      setSecureStage("Analyzing");
    }

    window.setTimeout(() => {
      setRunCounts((current) => ({
        ...current,
        [pillar]: current[pillar] + 1,
      }));
      setRunningPillar(null);

      if (pillar === "secure") {
        setSecureStage("Complete");
      }
    }, 1000);
  }

  function approveAction(id: string) {
    setActions((current) =>
      current.map((action) =>
        action.id === id ? { ...action, state: "Approved" } : action,
      ),
    );
  }

  function blockAction(id: string) {
    setActions((current) =>
      current.map((action) =>
        action.id === id ? { ...action, state: "Blocked" } : action,
      ),
    );
  }

  function addAction(action: AgentAction) {
    setActions((current) => {
      if (current.some((item) => item.id === action.id)) {
        return current;
      }

      return [action, ...current];
    });
    setView("control");
  }

  function handleArtifactUpload(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []).map(
      (file) => file.name,
    );

    if (selectedFiles.length > 0) {
      setArtifactNames(selectedFiles);
      setSecureStage("Ready");
    }
  }

  function loadSampleArtifacts() {
    setArtifactNames(sampleArtifacts.map((artifact) => artifact.name));
    setSecureStage("Ready");
  }

  if (view === "transform") {
    return (
      <TransformAIScreen
        onRun={() => runPillarAgents("transform")}
        onSendToApproval={() =>
          addAction({
            id: "transform-wave-plan",
            pillar: "transform",
            action: "Approve PaymentsCore modernization wave plan",
            owner: "Migration Planner Agent",
            benefit:
              "Creates a controlled modernization backlog with dependency and rollback checkpoints.",
            blastRadius: "Planning only",
            state: "Ready",
          })
        }
        runCount={runCounts.transform}
        running={runningPillar === "transform"}
        setView={setView}
      />
    );
  }

  if (view === "secure") {
    return (
      <SecureAIScreen
        artifactNames={artifactNames}
        onRun={() => runPillarAgents("secure")}
        onSendToApproval={() =>
          addAction({
            id: "sbom-remediation",
            pillar: "secure",
            action: "Open SBOM remediation PR for orders-api",
            owner: "SBOM Remediation Agent",
            benefit:
              "Upgrades vulnerable components and attaches SBOM evidence to the change record.",
            blastRadius: "orders-api build pipeline",
            state: "Ready",
          })
        }
        onUpload={handleArtifactUpload}
        onUseSample={loadSampleArtifacts}
        runCount={runCounts.secure}
        running={runningPillar === "secure"}
        secureStage={secureStage}
        setView={setView}
      />
    );
  }

  if (view === "operate") {
    return (
      <OperateAIScreen
        onRun={() => runPillarAgents("operate")}
        onSendToApproval={() =>
          addAction({
            id: "operate-checkout-heal",
            pillar: "operate",
            action: "Approve checkout pre-scale and node drain",
            owner: "Self-Healing Agent",
            benefit:
              "Prevents the predicted checkout SLO breach before customer impact.",
            blastRadius: "Prod checkout",
            state: "Ready",
          })
        }
        runCount={runCounts.operate}
        running={runningPillar === "operate"}
        setView={setView}
      />
    );
  }

  return (
    <ControlCenterScreen
      actions={actions}
      approvedCount={approvedCount}
      onApprove={approveAction}
      onBlock={blockAction}
      setView={setView}
    />
  );
}
