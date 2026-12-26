# Harbor Supply Business Operations Demo

A responsive React demo for browsing wholesale accounts, delivery locations, and invoices. It uses MUI for interface components, Lucide for icons, and local fixtures for demo data; it has no backend or authentication.

## Run locally

```sh
npm install
npm run dev
```

## Pages

- `/customers` — searchable, filterable, sortable customer directory.
- `/customers/:id` — customer profile and its Delivery addresses and Invoicing tabs. The invoice tab shows only invoices for that customer.
- `/vendors` — searchable, filterable, sortable vendor directory.
- `/vendors/:id` — vendor profile and its Delivery addresses and Invoicing tabs. The invoice tab shows only invoices for that vendor.
- `/delivery-addresses` — searchable delivery address directory with owner filters.
- `/delivery-addresses/:id` — delivery address details with a link to its owning account.
- `/invoicing/customer-sales-invoices` and `/invoicing/customer-sales-invoices/:id` — customer sales invoice list and details.
- `/invoicing/vendor-invoices` and `/invoicing/vendor-invoices/:id` — vendor invoice list and details.
- `/account` — static profile page for the fictional demo user.

The left navigation groups master data and invoicing and can be collapsed. The top-right demo-user menu links to the profile and selects Light, Dark, or Catppuccin Latte, Frappé, Macchiato, and Mocha themes. Sidebar collapse and theme preferences persist in local storage.

Customer and vendor records and delivery addresses use local JSON fixtures in `src/features/masterdata/`; invoices and the demo profile use typed local fixtures. Invoice values are sample data, not accounting calculations or workflows.

## Checks

```sh
npm run build
npm run lint
npm test
npm run format:check
```
