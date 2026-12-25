# Connect the enquiry form to your private Google Sheet

You need a Google account that BSB Technologies controls and about 15 minutes. You never have to publish or share the sheet, and no password or key goes into the website.

```
Website form  ->  Apps Script web app (runs as you)  ->  your private sheet
```

## Part 1: Create the sheet and the script

1. **Create the sheet.** Go to <https://sheets.new> while signed in to the business account. Name it `BSB Technologies — Customer Leads`. Leave sharing on **Restricted**.
2. **Leads worksheet and column headers.** You don't need to make these. The `setup` function in step 6 creates the worksheet, all 15 columns, the frozen header, filters, status dropdown, colours and date formats.
3. **Open Apps Script.** In the sheet, choose **Extensions > Apps Script**.
4. **Install the code.** Delete everything in `Code.gs`, paste in the whole of [`Code.gs`](./Code.gs) from this folder and save.
5. **Set the permissions file.** Open **Project Settings** (the gear), tick **Show "appsscript.json" manifest file in editor**, go back to the editor, open `appsscript.json` and replace its contents with [`appsscript.json`](./appsscript.json) from this folder. Save.
6. **Run setup.** Choose `setup` in the function list at the top and press **Run**. Google asks you to authorise the script. Because you wrote it yourself, Google may say it hasn't verified the app: choose **Advanced**, then **Go to (project name)**, and allow it.

   `setup` also saves the spreadsheet ID in **Project Settings > Script Properties** as `SPREADSHEET_ID`. It stays there, away from the website and this repository. You can run `setup` again at any time; it never deletes leads.
7. **Check it.** Choose `addSampleLead` and press **Run**. One row marked "Test entry, please delete" should appear in the sheet.

## Part 2: Validation and spam protection

These work without any setup:

| Protection | What it does |
| --- | --- |
| Server-side checks | Every field is checked again in Apps Script, with length limits and fixed lists |
| Formula protection | Text starting with `=`, `+`, `-` or `@` is stored as plain text |
| Duplicate protection | Resending the same enquiry never creates a second row |
| Honeypot and timing | Forms filled in by simple bots are turned away |
| Rate limits | 5 enquiries an hour per email or phone, and 30 every 10 minutes overall |

Apps Script can't see a visitor's IP address, so it can't limit by IP. If you start getting spam, add Cloudflare Turnstile, which is free:

1. In the Cloudflare dashboard, open **Turnstile**, add a widget and enter your website's domain (for GitHub Pages: `YOUR-USERNAME.github.io`).
2. Add the **secret key** in Apps Script under **Project Settings > Script Properties**, named `TURNSTILE_SECRET`.
3. Add the **site key** on GitHub under **Settings > Secrets and variables > Actions > Variables**, named `TURNSTILE_SITE_KEY`, then run the deploy workflow again.

Do steps 2 and 3 together. With only one of them, enquiries fail or go unchecked.

## Part 3: Deploy the web app

1. In Apps Script, choose **Deploy > New deployment**, then the gear, then **Web app**.
2. Set **Execute as** to **Me** and **Who has access** to **Anyone**.

   "Anyone" lets visitors *send* an enquiry. It doesn't let them open the sheet, and the script has no function that returns saved data.
3. Press **Deploy** and copy the **Web app URL**. It ends in `/exec`.
4. Open that URL in a private browser window. You should see `{"ok":true,"service":"BSB Technologies enquiries"}`. If you see a Google sign-in page, the access setting is wrong. Some Google Workspace accounts don't allow "Anyone"; the Workspace admin has to permit it.

## Part 4: Connect the website

The simplest way is to paste the `/exec` URL into `enquiryEndpoint` in `config/company.ts` and push. To set it without changing code:

1. On GitHub, open the repository and go to **Settings > Secrets and variables > Actions > Variables**.
2. Add a repository **variable** (not a secret, because it's public in the website anyway) named `ENQUIRY_ENDPOINT` with the `/exec` URL.
3. Open **Actions > Deploy website > Run workflow**.

For local work, put the same URL in `.env.local` as `NEXT_PUBLIC_ENQUIRY_ENDPOINT`.

## Part 5: Test on the live website

Use made-up details, not a real customer's.

1. **A real enquiry.** Fill in the form on the live contact page and send it. Wait for the thank-you message.
2. **The row.** Open the sheet. There should be exactly one new row, with status `New` and the correct India time.
3. **Double click.** Send another enquiry and click the button several times quickly. Only one row should appear.
4. **Failure.** Turn off your internet connection and send the form. You should see the error message, with everything you typed still there. Reconnect and send again: one row should appear.
5. **Privacy.** Open the sheet's link in a private window. Google should ask you to request access.

Then delete the test rows.

## Email notifications (optional)

Add a Script Property named `NOTIFY_EMAIL` with the address that should be told about new enquiries. The email goes out only after the row is saved. If it fails, the enquiry stays saved and the customer still sees the thank-you message. Remove the property to stop the emails.

## Managing leads

- Change **Lead Status** with the dropdown. The colour follows.
- Double-click a cell in **Follow-up Date** to choose a date.
- Use **Internal Notes** for anything the customer shouldn't see. Nothing in the sheet is shown on the website.
- Use the filter arrows in the header, for example to see only `New` leads.
- Don't rename the `Leads` worksheet, reorder the columns or edit the Lead ID column. The script relies on them.
- To give a colleague access, use **Share** and add their email address. Never choose "Anyone with the link".
- To handle a deletion request, delete the row, any notification email and any copies.

## Updating the script later

1. Paste the new code and save.
2. Choose **Deploy > Manage deployments**, press the pencil, set **Version** to **New version** and press **Deploy**.

Don't create a *new deployment*: that gives you a different URL, and the website would keep using the old one.

If you change the options in the form, change them in both `lib/enquiry.ts` and `Code.gs`. `npm test` fails if they don't match.

## If something goes wrong

| What you see | Likely cause |
| --- | --- |
| The form always shows the error message | `ENQUIRY_ENDPOINT` is missing, or the website wasn't deployed again after you added it |
| The error message, and a CORS error in the browser console | **Who has access** isn't **Anyone**, or the script stopped before replying. Check **Executions** in Apps Script |
| `Run setup() first` in Executions | Step 6 was missed |
| `The Leads worksheet is missing` in Executions | The worksheet was renamed. Name it `Leads` again |
| Your own repeated tests stop working | You reached 5 in an hour for one email or phone. Wait, or use other sample details |
