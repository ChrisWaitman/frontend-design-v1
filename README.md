# Harbor Supply Business Directory

A responsive React application for browsing wholesale customer and vendor master data. It uses MUI for interface components, Lucide for icons, and local JSON fixtures as its data source.

## Run locally

```sh
npm install
npm run dev
```

## Available pages

- `/customers` and `/vendors` — searchable, status-filterable, sortable account directories.
- `/customers/:id` and `/vendors/:id` — account profile, business address, contact, and commercial details.
- `/delivery-addresses` — searchable, owner-filterable delivery location directory.
- `/delivery-addresses/:id` — delivery details with a link to the owning account.

Customer and vendor details include a Delivery addresses tab. Example records are stored in `src/features/masterdata/accounts/data/` and `src/features/masterdata/delivery-addresses/data/`.

## Checks

```sh
npm run build
npm run lint
npm test
npm run format:check
```
