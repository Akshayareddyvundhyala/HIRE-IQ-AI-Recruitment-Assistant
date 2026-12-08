# Frontend API services

This Vite client contains an HTTP wrapper in `api.js`. It defaults to `http://localhost:8000/api`, supports JSON requests, and adds a bearer token from `localStorage` when one is present. Set `VITE_API_URL` in `frontend/.env` to override the base URL.

For resume uploads, send `FormData` directly and let the browser set the multipart content type. The generic JSON wrapper is not suitable for file uploads.

See the repository's [frontend integration guide](../../../docs/FRONTEND_INTEGRATION_GUIDE.md) and [API reference](../../../docs/API-documentation/README.md) for setup and current routes.
