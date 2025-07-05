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
 */
export function sendEmailToUser(name: string): string {
	const safeName = escapeHtml(name.trim() || "");
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You from Webomindapps</title>
  <style>
    body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .btn { display: inline-block; padding: 10px 20px; background-color: #0073e6; color: #fff; text-decoration: none; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="container">
    <p>Hi ${safeName},</p>
    <p>Thank you for contacting <strong>Webomindapps</strong>, a leading website designing company. We provide services to 25+ countries across the globe.</p>
    <p>Our sales team will get in touch with you soon. In the meantime, feel free to explore our portfolio:</p>
    <p><a href="https://www.webomindapps.com/our-work-wordpress.html" class="btn">View Portfolio</a></p>
    <p>Thank you,<br/>Team Webomindapps Private Limited</p>
    <hr />
    <footer>
      <p>Webomindapps Private Limited<br/>
      <a href="https://www.webomindapps.com/">www.webomindapps.com</a><br/>
      <a href="mailto:info@webomindapps.com">info@webomindapps.com</a><br/>
      <a href="tel:+919353370081">+91-9353370081</a> / <a href="tel:+919353389029">+91-9353389029</a>
      </p>
    </footer>
  </div>
</body>
</html>`;
}

/**
 * Returns the HTML body for the admin notification email.
 * @param data The sanitized contact form data.
 */
export const sendEmailToAdmin = (
	firstName: string,
	lastName: string,
	email: string,
	phone: string,
	industry: string,
	message: string,
) => {
	const sanitizedData = {
		firstName: escapeHtml(firstName.trim()),
		lastName: escapeHtml(lastName.trim()),
		email: escapeHtml(email.trim()),
		phone: escapeHtml(phone.trim()),
		industry: escapeHtml(industry.trim()),
		message: escapeHtml(message.trim()),
	};

	return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Demo Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Name:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.firstName} ${sanitizedData.lastName}</td>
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
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Industry:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.industry}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd; vertical-align: top;"><strong>Message:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.message.replace(/\n/g, "<br>")}</td>
            </tr>
          </table>
        </div>
      `;
};
