# Frontend integration

This repository contains two independent React/Vite clients:

- The root-level `src/` application uses mock services and local demo data. Its service methods do not call the FastAPI backend.
- `frontend/` contains a separate client and a shared HTTP wrapper in `frontend/src/services/api.js`. Its base URL defaults to `http://localhost:8000/api` and can be overridden with `VITE_API_URL`.

The clients should not be treated as interchangeable; run the client whose behavior you intend to test.

## Run the API client

```powershell
cd frontend
npm install
npm run dev
```

Run the backend separately using the instructions in the root [README](../README.md). If necessary, create `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000/api
```

The API currently permits local origins on ports `5173`, `5174`, and `3000`.

## API conventions

- API paths are prefixed with `/api`.
- The `frontend/src/services/api.js` wrapper adds a bearer token from `localStorage` when present.
- Protected routes expect `Authorization: Bearer <token>`.
- Multipart resume upload must use `FormData`; do not set a JSON `Content-Type` for that request.
- Refer to [API documentation](API-documentation/README.md) and `/docs` for the current routes and schemas.

## Integration limitations

Several backend endpoints currently accept user or application identifiers in query/path parameters without deriving ownership from the authenticated user. Confirm authorization behavior before wiring these flows to real accounts or exposing the service publicly. The root-level mock UI is useful for visual prototyping only and does not validate API integration.
