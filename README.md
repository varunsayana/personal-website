# Personal portfolio

The Next.js app serves the portfolio and the Payload editor at `/admin`. PostgreSQL stores the content. Uploaded photos and documents use a separate media volume.

## Run with Docker Compose

Create a local environment file and restrict its permissions:

```sh
umask 077
cp .env.example .env
```

Generate two values with `openssl rand -hex 32`. Put one in `POSTGRES_PASSWORD` and the other in `PAYLOAD_SECRET`, then start the app:

```sh
docker compose up -d --build --wait
```

Visit [the site](http://localhost:3000) and [the CMS](http://localhost:3000/admin). On the first deployment, create the owner account through the private connection before assigning a public domain. For access over Tailscale, set `WEB_BIND_ADDRESS` to the VM's Tailscale IPv4 address and open that address on `WEB_PORT`.

## Deploy with Coolify

1. Create a Git-based application using the portfolio repository and your release branch. Select the **Docker Compose** build pack, base directory `/`, and Compose location `/compose.yaml`.
2. Set the two secrets above in the resource's runtime environment. For the first deployment, configure the Tailscale bind address for private access. Choose a free `WEB_PORT` for each Compose deployment on this host.
3. Select **Deploy**. The web container applies the committed Payload migrations after PostgreSQL is healthy and starts Next.js when they succeed. Open the site and finish the owner account setup at `/admin`.
4. For public access, assign the site domain to the `web` service's internal port `3000` and route the domain to the Coolify proxy. GitHub App or webhook integration can trigger deployments on pushes to the selected branch. See the [Coolify Compose deployment guide](https://coolify.io/docs/applications/builds/docker-compose).

Use the same Coolify resource for redeployments to retain its named volumes. Back up both PostgreSQL and uploaded media before schema changes. Locally, use `docker compose logs web` to inspect migrations or startup failures.

## Redeploy to app-host

From this checkout, run `./scripts/deploy-app-host.sh` while connected to Tailscale. It copies the current source, including uncommitted files, and rebuilds the VM's Compose deployment using its existing environment and volumes. The app is available on port 3000 and the CMS at `/admin`.
