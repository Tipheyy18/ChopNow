# Deploy ChopNow to Render

ChopNow can be deployed as one Node web service. The service serves the built
Vite frontend and the sample catalog API from the same URL. Catalog data is
read-only sample data; this does not add a database, real authentication, or
persistent orders.

## Test the production server locally

```powershell
npm run build
npm start
```

Open the URL printed by the server. Check `/api/health`, `/api/meals`, and
`/api/restaurants` on that same host. The `/login`, `/account`, and management
routes should also load directly after a refresh.

## Deploy from GitHub

1. Commit and push the project to the GitHub repository you want to deploy.
2. Sign in to Render and choose **New +** → **Blueprint**.
3. Connect the ChopNow GitHub repository and select the branch to deploy.
4. Render reads `render.yaml`, builds the Vite app, and starts the combined
   frontend/API server.
5. Wait for the service health check to pass, then open the `onrender.com` URL
   shown on the service page.
6. Verify that the app URL, `/api/health`, `/api/meals`, and
   `/api/restaurants` all load.

The first deployment requires your Render account and GitHub authorization.
Keep those credentials private; do not paste them into chat or commit them.
Free services may take a short time to wake after inactivity.
