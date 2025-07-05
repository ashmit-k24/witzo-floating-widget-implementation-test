import { sendEmailToAdmin, sendEmailToUser } from "@/email-template/contact-form";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Types for better type safety
interface EmailRequest {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	industry: string;
	message: string;
}

// Validation function
function validateEmailRequest(data: Partial<EmailRequest>): data is EmailRequest {
	const requiredFields = ["firstName", "lastName", "email", "phone", "industry", "message"];

	return requiredFields.every(
		(field) =>
			data[field as keyof EmailRequest] &&
			typeof data[field as keyof EmailRequest] === "string" &&
			(data[field as keyof EmailRequest] as string).trim().length > 0,
	);
}

// Email validation
function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

// Sanitize HTML to prevent XSS
function sanitizeHtml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#x27;")
		.replace(/\//g, "&#x2F;");
}

// Create transporter with better error handling
function createTransporter() {
	const requiredEnvVars = ["MAIL_HOST", "MAIL_PORT", "MAIL_USERNAME", "MAIL_PASSWORD", "MAIL_FROM_ADDRESS"];

	for (const envVar of requiredEnvVars) {
		if (!process.env[envVar]) {
			throw new Error(`Missing required environment variable: ${envVar}`);
		}
	}

	return nodemailer.createTransport({
		host: process.env.MAIL_HOST,
		port: Number(process.env.MAIL_PORT),
		secure: Number(process.env.MAIL_PORT) === 465, // Use secure for port 465
		auth: {
			user: process.env.MAIL_USERNAME,
			pass: process.env.MAIL_PASSWORD,
		},
		tls: {
			rejectUnauthorized: false,
		},
		// Add connection timeout
		connectionTimeout: 10000,
		greetingTimeout: 5000,
	});
}

export async function POST(request: NextRequest) {
	try {
		// Parse and validate request body
		const body = await request.json();

		if (!validateEmailRequest(body)) {
			return NextResponse.json({ error: "Missing or invalid required fields" }, { status: 400 });
		}

		const { firstName, lastName, email, phone, industry, message } = body as EmailRequest;

		// Validate email format
		if (!isValidEmail(email)) {
			return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
		}

		// Sanitize input data
		const sanitizedData = {
			firstName: sanitizeHtml(firstName.trim()),
			lastName: sanitizeHtml(lastName.trim()),
			email: email.trim().toLowerCase(),
			phone: sanitizeHtml(phone.trim()),
			industry: sanitizeHtml(industry.trim()),
			message: sanitizeHtml(message.trim()),
		};

		// Create transporter
		const transporter = createTransporter();

		// Verify transporter configuration
		try {
			await transporter.verify();
		} catch (verifyError) {
			console.error("SMTP configuration error:", verifyError);
			return NextResponse.json({ error: "Email service configuration error" }, { status: 500 });
		}

		// Send emails with Promise.allSettled for better error handling
		const emailPromises = [
			transporter.sendMail({
				from: `"${process.env.MAIL_FROM_NAME || "Demo Requests"}" <${process.env.MAIL_FROM_ADDRESS}>`,
				to: process.env.ADMIN_EMAIL || "vivek563maurya@gmail.com",
				subject: `New Demo Request from ${sanitizedData.firstName} ${sanitizedData.lastName}`,
				html: sendEmailToAdmin(
					sanitizedData.firstName,
					sanitizedData.lastName,
					sanitizedData.email,
					sanitizedData.phone,
					sanitizedData.industry,
					sanitizedData.message,
				),
			}),
			transporter.sendMail({
				from: `"${process.env.MAIL_FROM_NAME || "Demo Requests"}" <${process.env.MAIL_FROM_ADDRESS}>`,
				to: sanitizedData.email, // Send to actual user email
				subject: "Your Demo Request Has Been Received",
				html: sendEmailToUser(`${sanitizedData.firstName} ${sanitizedData.lastName}`),
			}),
		];

		const results = await Promise.allSettled(emailPromises);

		// Check if any emails failed
		const failedEmails = results.filter((result) => result.status === "rejected");

		if (failedEmails.length > 0) {
			console.error("Some emails failed to send:", failedEmails);
			// Still return success if at least one email was sent
			if (failedEmails.length === results.length) {
				return NextResponse.json({ error: "Failed to send emails" }, { status: 500 });
			}
		}

		// Close transporter
		transporter.close();

		return NextResponse.json({
			success: true,
			message: "Demo request submitted successfully",
		});
	} catch (error) {
		console.error("API error:", error);

		// Return different error messages based on error type
		if (error instanceof SyntaxError) {
			return NextResponse.json({ error: "Invalid JSON in request body" }, { status: 400 });
		}

		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
