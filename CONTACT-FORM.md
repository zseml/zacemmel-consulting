# Contact form setup

The homepage form posts JSON to `/api/contact`. The managed Azure Static Web Apps Function validates and normalizes the fields, rejects a filled honeypot, applies a best-effort per-instance limit of five submissions per IP address per hour, saves the inquiry to the `ContactSubmissions` Azure Table, and then attempts to notify the configured recipient through Azure Communication Services Email. The response reports success only after the table row is created. If email delivery fails, the saved row remains with `EmailStatus` set to `pending` or `failed` and the Function logs only a non-sensitive row identifier.

## Azure portal configuration

1. Open the existing **Zac Emmel Consulting** Static Web App in the Azure portal.
2. Open **Configuration** → **Application settings** → **+ Add**.
3. Add these four settings exactly. Paste values into the portal only; do not add them to Git or frontend code.

   - `CONTACT_STORAGE_CONNECTION_STRING`: the connection string for the Azure Storage account that will hold the table.
   - `ACS_CONNECTION_STRING`: the Azure Communication Services connection string.
   - `CONTACT_FROM_EMAIL`: a sender address from the verified ACS Email domain.
   - `CONTACT_TO_EMAIL`: `zac@zacemmel.com`.

4. Save the settings and restart the Static Web App if the portal presents that option.
5. In the Storage account, confirm that the application identity/connection string can create the `ContactSubmissions` table. The Function creates the table on the first real submission.
6. In Azure Communication Services Email, verify the sender domain and confirm that `CONTACT_FROM_EMAIL` exactly matches an allowed sender address.

The repository workflow deploys the public site from `src/` and the managed API from `api/`. The Python 3.10 runtime is selected by `src/staticwebapp.config.json` for compatibility with older managed Static Web Apps resources.

## Verification after deployment

1. Wait for the GitHub Actions deployment to finish successfully.
2. Open `https://zacemmel.com/#contact` and submit a real test inquiry using a disposable test message. Use a real name and email, and do not enter sensitive information.
3. Confirm the browser shows `Thanks. Your inquiry was received.`
4. In the Storage account, open **Tables** → `ContactSubmissions` and confirm a new row exists with the expected fields and `EmailStatus` of `sent`.
5. Confirm the notification arrived at `zac@zacemmel.com`. If it did not, inspect the row's `EmailStatus` and the Static Web App's Application Insights logs. Do not expose connection strings or submitted message contents in logs.
6. Test invalid email and invalid website URL submissions, and verify that they are rejected without creating a row. Submit the form with the hidden field filled through developer tools and verify that no row is created.

## Current limits

The rate limit is intentionally small and best effort: managed Functions can run on multiple instances, so this in-memory counter is not a global abuse-control system. The honeypot and server-side limits are proportionate for the initial site. If abuse becomes material, add a managed bot or gateway service rather than treating the current limiter as a guarantee.

Azure Communication Services Email is currently available but Microsoft has announced its retirement for September 30, 2028. This implementation follows the requested ACS settings and keeps email delivery isolated in one Function helper so it can be replaced later.

The form is not considered production-verified until the table row and the real email notification have both been confirmed.
