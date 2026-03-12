/**
 * Escapes HTML special characters to prevent XSS
 */
function escapeHtml(str: string): string {
	return str.replace(/[&<>'"`=\/]/g, (char) => {
		const escapeMap: { [key: string]: string } = {
			"&": "&amp;",
			"<": "&lt;",
			">": "&gt;",
			'"': "&quot;",
			"'": "&#39;",
			"`": "&#96;",
			"=": "&#61;",
			"/": "&#47;",
		};
		return escapeMap[char] || char;
	});
}

/**
 * Returns the HTML body for the contact confirmation email.
 * @param name The recipient's first name.
 * @param baseUrl Absolute website base URL for email-safe assets.
 */
export function sendEmailToUser(name: string, baseUrl: string): string {
	const safeName = escapeHtml(name.trim() || "");
	const normalizedBaseUrl = baseUrl.replace(/\/+$/, "") || "https://witzo.ai";
	const logoUrl = `${normalizedBaseUrl}/assets/logo/witzo-logo.svg`;

	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You from Witzo</title>
</head>
<body style="margin:0; padding:0; background-color:#f5f7fb; font-family:Arial, sans-serif; color:#333333;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#f5f7fb; margin:0; padding:24px 0;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:600px; max-width:600px; background-color:#ffffff; border-radius:16px; overflow:hidden;">
          <tr>
            <td style="padding:28px 32px 18px; background:linear-gradient(135deg, #120b14 0%, #2a1134 100%);">
              <img src="${logoUrl}" alt="Witzo" width="160" style="display:block; width:160px; max-width:100%; height:auto; border:0;" />
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 16px; font-size:16px; line-height:1.7;">Hi ${safeName},</p>
              <p style="margin:0 0 16px; font-size:16px; line-height:1.7;">
                Thank you for getting in touch with us through the <strong>Witzo website</strong>. We&apos;ve received your details and appreciate your interest in our AI solutions.
              </p>
              <p style="margin:0 0 16px; font-size:16px; line-height:1.7;">
                Our team is currently reviewing your request and will get back to you shortly to assist further. In the meantime, if you have any questions or need immediate support, feel free to reply to this email.
              </p>
              <p style="margin:0 0 24px; font-size:16px; line-height:1.7;">
                We look forward to connecting with you soon.
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid #e5e7eb; margin-top:24px;">
                <tr>
                  <td style="padding-top:20px; font-size:14px; line-height:1.7; color:#4b5563;">
                    Warm regards,<br />
                    <strong style="color:#111827;">The Witzo Team</strong><br />
                    <span style="font-style:italic; color:#6b7280;">Powered by Webomindapps</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

/**
 * Returns the HTML body for the admin notification email.
 * @param data The sanitized contact form data.
 */
export const sendEmailToAdmin = (fullName: string, email: string, phone: string, message: string) => {
	const sanitizedData = {
		fullName: escapeHtml(fullName.trim()),
		email: escapeHtml(email.trim()),
		phone: escapeHtml(phone.trim()),
		message: escapeHtml(message.trim()),
	};

	return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Demo Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Name:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Email:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Phone:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd; vertical-align: top;"><strong>Message:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.message.replace(/\n/g, "<br>")}</td>
            </tr>
          </table>
        </div>
      `;
};
