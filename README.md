# AI Enterprise Control Tower POC

A small React dashboard POC for an AI-led platform with four primary areas:

- Control Center: enterprise overview and human approvals.
- Transform AI: legacy application and infrastructure modernization planning.
- Secure AI: SBOM analysis, vulnerability testing, and remediation planning.
- Operate AI: monitoring, prediction, and self-healing recommendations.

The current POC uses mocked agent outputs so it can demo the product flow without API keys. The UI is ready for a backend agent layer such as OpenAI Agents SDK.

## Run With Docker

```bash
docker compose up --build
```

Open:

```text
http://localhost:3000
```

If Docker keeps showing an older UI, rebuild without cache:

```bash
docker compose build --no-cache
docker compose up
```

## Run Locally

```bash
npm install
npm run dev
```

## Dashboard Flow

The top dashboard navigation has four buttons:

1. Control Center
2. Transform AI
3. Secure AI
4. Operate AI

Control Center is overview-only. It does not run agents. It shows enterprise metrics, AI workspace entry points, and the Approval Center.

Agent runs happen inside the AI workflow screens:

- Transform AI has its own `Run Transform AI agents` action.
- Secure AI has its own `Run Secure AI agents` action and SBOM analysis flow.
- Operate AI has its own `Run Operate AI agents` action.

## Transform AI Flow

Transform AI demonstrates modernization planning:

1. Review sample legacy inputs such as app inventory, WebLogic topology, and Terraform network dependencies.
2. Run Transform AI agents.
3. Review modernization waves, target state, readiness, and agent trace.
4. Send the modernization plan to the Control Center Approval Center.

## Secure AI Flow

Secure AI demonstrates SBOM-driven vulnerability testing:

1. Upload artifacts such as `package-lock.json`, `pom.xml`, `requirements.txt`, `Dockerfile`, CycloneDX JSON, SPDX JSON, or scanner reports.
2. Select `Use sample` if you want the demo artifacts.
3. Select `Run Secure AI`.
4. Review the generated component inventory.
5. Review vulnerability feed correlation from sources such as NVD, OSV, GitHub advisories, and vendor advisories.
6. Send the prepared remediation to the Control Center Approval Center.

## Operate AI Flow

Operate AI demonstrates predictive operations:

1. Review sample telemetry inputs such as metrics, release events, and incident history.
2. Run Operate AI agents.
3. Review predicted incidents, likely root cause, confidence, and self-heal plan.
4. Send the self-healing action to the Control Center Approval Center.

In a production implementation, these UI screens would call backend agents that run tools such as Syft, Trivy, Grype, dependency scanners, container scanners, cloud inventory APIs, observability APIs, and CI/CD or ticketing integrations. This POC keeps those results mocked so the flow can be demoed without credentials or external integrations.
