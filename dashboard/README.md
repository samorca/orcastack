# OrcaStack Platform

This standalone frontend has a static OrcaStack home page at `/`. Use **Open
dashboard** to enter the interactive DevSecOps dashboard at `/dashboard`.

## Run the app

```sh
cd dashboard
npm install
npm run dev
```

Open `http://localhost:3002` to view the home page. Open
`http://localhost:3002/dashboard` to view the dashboard. The dashboard starts in
interactive demo mode with sample data. Demo pipeline runs are stored in the
current page session and do not execute jobs or create cloud resources.

To build and run the dashboard as a container:

```sh
docker build -t orcastack:latest .
docker run -d --name orcastack-dashboard -p 3002:80 orcastack:latest
```

Open `http://localhost:3002`. Stop the container with
`docker stop orcastack-dashboard`.

## Deploy to Kubernetes

The Kubernetes manifest expects the locally built image to be present in the
cluster's containerd image store. From the repository root, import it and apply
the dashboard resources:

```sh
docker save orcastack:latest -o /tmp/orcastack-image.tar
sudo -A ctr -n k8s.io images import /tmp/orcastack-image.tar
kubectl apply -f infra/kubernetes/dashboard.yaml
kubectl -n orcastack rollout status deployment/orcastack-dashboard
```

The dashboard is exposed on NodePort `30082` at
`http://<node-ip>:30082`.

Use the theme button in the header to switch between light and dark mode. The
selected theme is saved in this browser. The AtonixCorp logo is used for the
dashboard's browser-tab icon.

## Connect the DevOps runner

In another terminal, run the runner service from the Go module:

```sh
cd devops
ORCASTACK_RUNNER_WORKSPACE="$PWD" go run ./cmd/orcastack-runner
```

The runner listens on port `8086` by default. In the dashboard, select
**Connect runner** to load pipeline/job data from its API. Set
`VITE_RUNNER_API_URL` in `devops/dashboard/.env.local` if the runner uses a
different URL. The runner currently accepts the `api-test` workflow, which runs
`go test ./...` in `ORCASTACK_RUNNER_WORKSPACE`; only start this workflow when
you intend to execute those tests.

To connect the AtonixCorp Agent, configure the runner process with
`ATONIX_AGENT_API_URL` and `ATONIX_AGENT_API_TOKEN`. The dashboard reads model
readiness and submits advisory predictions through runner-side proxy routes;
the bearer token is never sent to browser code. Predictions require a model
version promoted to production and real telemetry. The current runner provides
pipeline/job status only, so its demo metrics are not used as infrastructure
recommendation input.

## Open it from Cloud

The Cloud dashboard’s **DevSecOps** navigation entry opens this standalone app.
For local development it points to `http://localhost:3002`. Set
`NEXT_PUBLIC_DEVSECOPS_DASHBOARD_URL` when building the Cloud frontend to point to
the deployed dashboard URL.

Dashboard metrics and platform/service-health panels are illustrative until
connected to their respective live services. Runner connection status and pipeline
runs are live when the runner API is connected.
