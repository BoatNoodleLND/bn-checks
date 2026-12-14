# Boat Noodle Checks · set-up guide

One website with 4 parts: **Daily Check**, **AROI Walk** (monthly QSE check), **Food Safety Manual**, **Reports**.
No login. Works on PC and phone.

```
index.html          Start page
daily-check.html    Daily Check (customer happiness, food safety, cleaning schedule, pest prep)
aroi-walk.html      AROI Walk · 70 checks · DC + Outlet Manager
aroi-review.html    AROI Walk review session · v0.4 checkpoints · decision + what to change + why
manual.html         Food Safety Manual (module chapters, QA documents, print forms)
throughput.html     Throughput Check (peak bottleneck: count per station per 15 min, POS, result, CSV for the Excel log)
survey.html         Regular Bowl customer survey (5 questions + receipt checks, Round A / B)
report.html         Reports by outlet and month, CSV download (incl. Regular Bowl survey)
js/config.js        Settings: outlet list, phone link (API_URL)
js/aroi-items.js    The 70 AROI Walk checks (edit after the 2 Dec meeting)
js/aroi-review-items.js  The v0.4 checkpoints (77 + 6 extras) for the review session
js/store.js         Saves results (OneDrive folder on PC, web link on phone)
apps-script/Code.gs Optional web service for phones (Google)
guides/  forms/     PDFs used by the manual
data/               Results (one small file per check). Do not rename or edit.
```

## Online link (Claude artifact)
https://claude.ai/artifact/KAgKdeb1SWAkzuQeQJLZ16 · published 1 Dec 2026.
Results save to the link's shared online record. Staff need Contributor access (Share menu) to save.
The online version has no PDFs (Food Safety Manual and print forms stay in this OneDrive folder).

## How results are saved

| Device | How it saves | Set-up |
|---|---|---|
| PC / laptop (Chrome or Edge) | Into the shared OneDrive **data** folder, like BSD Board | Step 1 + 2 |
| Phone | Sent through a web link (phones cannot write to OneDrive folders from a browser) | Step 3 + 4 |

If there is no connection, the result is kept in the browser and sent later.

## Step 1 · Put the folder in OneDrive (PC users)
1. Copy this whole folder into a shared OneDrive / SharePoint folder, e.g. `Business Support Division - Boat Noodle Checks`.
2. Everyone who uses a PC syncs that folder (same as BSD Board).

## Step 2 · Connect on each PC (first time only)
1. Open `index.html` with Chrome or Edge from the synced folder.
2. Click **Connect shared folder** and choose the **data** folder.
3. After restarting the browser, click the yellow chip once to reconnect.

## Step 3 · Phone link (website)
Phones need the pages on the internet. Use GitHub Pages (free):
1. Create a GitHub account, then a new repository, e.g. `bn-checks`.
2. **Add file > Upload files**: drag in everything in this folder **except `data/`**. Commit.
3. **Settings > Pages > Branch: main / root > Save**. After 1–2 minutes the link is
   `https://<account>.github.io/bn-checks/`. Share it with outlets (WhatsApp, QR code on the wall).

Note: anyone with the link can open the pages (you chose no login).

## Step 4 · Where phone results go (choose one)
**Option A · Google Sheet (free, works today)**
1. Create a Google Sheet "Boat Noodle Checks" with the company Google account.
2. Extensions > Apps Script. Paste `apps-script/Code.gs`. Save.
3. Deploy > New deployment > Web app. Execute as **Me**, Who has access **Anyone**. Copy the URL.
4. Paste the URL into `js/config.js` → `API_URL: "https://script.google.com/..."`. Upload `js/config.js` to GitHub again.
5. Each check type gets a tab (checks, foodsafety, aroiwalk, aroiwalk_items...). Photos go to a Drive folder.
   PCs connected to the OneDrive folder also read these results, so Reports show both.

**Option B · Power Automate into the same OneDrive data folder (needs Premium licence, ask IT)**
1. New flow: trigger **When a HTTP request is received** (method POST).
2. Action **Create file** (OneDrive for Business): folder `/…/Boat Noodle Checks/data/@{triggerBody()?['col']}`,
   file name `@{triggerBody()?['id']}.json`, content `@{triggerBody()?['data']}`.
3. Response: status 200, body `{"ok":true}`.
4. Paste the flow URL into `API_URL`. Then all results, PC and phone, sit in one OneDrive folder.

## Add outlets
In `js/config.js`: `OUTLETS: ["TRX", "OU", ...]`.

## Change the AROI Walk checks
Edit `js/aroi-items.js` (or ask Claude to regenerate it from the Excel after the meeting).

Version 1.0 · 1 Dec 2026 · L&D (Wan)
