# Contact form setup (EmailJS)

The React contact form is already added. To receive submissions in your inbox, connect it to your own EmailJS account:

1. Create an account at https://www.emailjs.com/ and verify your email address.
2. In **Email Services**, add/connect the inbox where you want portfolio messages delivered. Copy the **Service ID**.
3. In **Email Templates**, create a template. Set **To Email** to your own receiving email address. Use these values in the template:
   - Subject: `Portfolio message: {{subject}}`
   - From Name: `{{from_name}}`
   - Reply To: `{{reply_to}}`
   - Message/body:

     ```text
     You received a new message from your portfolio.

     Name: {{from_name}}
     Email: {{from_email}}
     Subject: {{subject}}

     Message:
     {{message}}
     ```

   Save the template and copy its **Template ID**.
4. Open **Account** in EmailJS and copy your **Public Key**.
5. In the portfolio root folder (the same folder as `package.json`), create a file named `.env`. Copy these lines and replace the example values with your real IDs/keys:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

6. Save `.env`, stop the Vite server if it is running, then start it again with `npm run dev`.
7. Submit a test message from your local portfolio and check the receiving inbox (including Spam).

The `.env` file is ignored by Git. Do not share your account password or any private key. EmailJS's Public Key is designed for browser-side use; apply the sending limits and allowed-domain settings available in your EmailJS account before publishing.

## Template variable names must match exactly

`from_name`, `from_email`, `subject`, `message`, and `reply_to`.

The form validates required fields in the browser and shows sending, success, and error states. The form cannot deliver email until the three EmailJS values above are configured.
