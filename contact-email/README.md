# Contact form email (Google Apps Script)

When someone fills the contact form, `affluenthub001@gmail.com` gets a "New Contact Submission" email with their
name, email, phone, company, service, budget, goal, the page they sent it from and the time. It has Reply on
WhatsApp and Reply by email buttons, and Reply in Gmail goes straight to the person.

The site is a static export with no server, so a small Google Apps Script does the sending from your own Google account.

## Set up (about 5 minutes)

1. Sign in to Google with the account that should send these emails (for example affluenthub001@gmail.com).
2. Open https://script.google.com, click **New project**, delete the sample code and paste all of `Code.gs`.
   Check `TO` at the top is the inbox you want (it is `affluenthub001@gmail.com`). Click **Save**.
3. In the function menu above the editor choose **testSend**, click **Run**, then **Review permissions** and allow.
   The script only asks to send email as you. A sample email should reach `TO` within a minute.
4. Click **Deploy > New deployment**, choose the gear icon > **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
5. Open `components/Site.jsx`, find `var MAIL_SCRIPT = '';` near the top and paste the URL between the quotes.
   Rebuild and upload the site. Fill the form once yourself to check.

Until step 5 is done the form keeps using FormSubmit (plain-looking emails).

## Good to know

- If you edit `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** so the live URL picks up the change.
- Gmail lets a free account send about 100 emails a day through a script (Workspace accounts about 1,500). That is far above a normal enquiry volume.
- The Web app URL is public, so the script checks the details, strips line breaks and HTML, and ignores the hidden spam field the form already has.
