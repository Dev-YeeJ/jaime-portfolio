/**
 * The email a contact form message arrives as.
 *
 * Everything a visitor typed is escaped before it goes into the HTML. Without
 * that, a message could carry its own links or markup and pass them off as part
 * of this layout. Tables and inline styles because that is what mail clients
 * render reliably.
 */

type ContactEmail = {
  name: string;
  email: string;
  topic: string;
  message: string;
  siteUrl: string;
};

const ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ENTITIES[char]);

export function contactEmailText({ name, email, message, siteUrl }: ContactEmail) {
  return [message, "", "—", name, email, `Sent from ${siteUrl}`].join("\n");
}

export function contactEmailHtml(input: ContactEmail) {
  const name = escapeHtml(input.name);
  const email = escapeHtml(input.email);
  const topic = escapeHtml(input.topic);
  // Outlook ignores `white-space`, so line breaks have to be real tags.
  const message = escapeHtml(input.message).replace(/\r\n|\r|\n/g, "<br>");
  const siteUrl = escapeHtml(input.siteUrl);
  // Encoded so an address cannot add its own ?subject= or &bcc= to the link.
  const mailto = `mailto:${escapeHtml(encodeURIComponent(input.email).replace("%40", "@"))}`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>New portfolio message</title>
</head>
<body style="margin:0; padding:0; background-color:#f1f5f9;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px; background-color:#ffffff; border:1px solid #e2e8f0; border-radius:12px; font-family:Arial, Helvetica, sans-serif; text-align:left; word-break:break-word;">
          <tr>
            <td style="padding:28px 28px 20px;">
              <p style="margin:0 0 8px; font-size:12px; font-weight:bold; letter-spacing:1px; text-transform:uppercase; color:#2563eb;">New portfolio message</p>
              <h1 style="margin:0; font-size:22px; line-height:1.35; color:#0f172a;">${topic}</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 20px; font-size:14px; line-height:1.6; color:#475569;">
              <strong style="color:#0f172a;">${name}</strong><br>
              <a href="${mailto}" style="color:#2563eb;">${email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 24px;">
              <div style="padding:18px; background-color:#f8fafc; border-left:3px solid #2563eb; font-size:15px; line-height:1.65; color:#0f172a;">${message}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 28px 28px;">
              <a href="${mailto}" style="display:inline-block; padding:12px 22px; background-color:#2563eb; border-radius:999px; font-size:14px; font-weight:bold; color:#ffffff; text-decoration:none;">Reply to ${name}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px; border-top:1px solid #e2e8f0; font-size:12px; color:#64748b;">
              Sent from the contact form on <a href="${siteUrl}" style="color:#64748b;">${siteUrl.replace(/^https?:\/\//, "")}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
