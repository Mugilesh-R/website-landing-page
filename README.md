# BrainwaysTech Website Development Landing Page

## Files
- `index.html` — responsive landing page with SEO metadata and enquiry form.
- `google-apps-script.gs` — receives form submissions and appends them to Google Sheets.

## Connect the form to Google Sheets
1. Create a Google Sheet for website leads.
2. Open **Extensions → Apps Script**. Paste the contents of `google-apps-script.gs`.
3. In the script, replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the ID from the Sheet URL.
4. Save, then choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**, then deploy and authorize it.
6. Copy the Web app URL ending in `/exec`.
7. In `index.html`, replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL.
8. Commit and push the files to GitHub. Deploy with Vercel.

The form's HTML element ID is `websiteLeadForm`. The status element ID is `leadFormStatus`.
The Apps Script creates a tab named `Website Leads` and adds its header row automatically.

## Important
- Keep your existing main website `robots.txt`, `sitemap.xml`, and `vercel.json` unchanged when adding this page to your current site.
- Place this `index.html` inside the `website-development/` folder in your main website repository to publish it at `/website-development/`.
- This landing page currently uses a text logo placeholder. Replace the `.brandmark` / brand text with the existing logo path from your website repository.
- Test a submission in the live site and confirm a new row appears in the Google Sheet.
