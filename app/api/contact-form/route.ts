import { sendEmailToAdmin, sendEmailToUser } from "@/email-template/contact-form";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Types
interface EmailRequest {
	firstName: string;
	lastName?: string;
	email: string;
	phone: string;
	industry?: string;
	message: string;
}

// Enhanced validation
function validateEmailRequest(data: Partial<EmailRequest>): { isValid: boolean; missingFields: string[] } {
	const requiredFields = ["firstName", "lastName", "email", "phone", "industry", "message"];
	const missingFields = requiredFields.filter(
		(field) =>
			!data[field as keyof EmailRequest] ||
			typeof data[field as keyof EmailRequest] !== "string" ||
			(data[field as keyof EmailRequest] as string).trim().length === 0,
	);
	return { isValid: missingFields.length === 0, missingFields };
}

// Email validation
function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

// Sanitize HTML
function sanitizeHtml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#x27;")
		.replace(/\//g, "&#x2F;");
}

// Env var checker
function checkRequiredEnvVars(vars: string[]) {
	const missingVars: string[] = [];
	for (const envVar of vars) {
		const value = process.env[envVar];
		if (!value || value.trim().length === 0) {
			missingVars.push(envVar);
		}
	}
	if (missingVars.length > 0) {
		throw new Error(`Missing required environment variables: ${missingVars.join(", ")}`);
	}
}

// Create transporter
function createTransporter() {
	checkRequiredEnvVars(["MAIL_HOST", "MAIL_PORT", "MAIL_USERNAME", "MAIL_PASSWORD", "MAIL_FROM_ADDRESS"]);

	return nodemailer.createTransport({
		host: process.env.MAIL_HOST,
		port: Number(process.env.MAIL_PORT),
		secure: Number(process.env.MAIL_PORT) === 465,
		auth: {
			user: process.env.MAIL_USERNAME,
			pass: process.env.MAIL_PASSWORD,
		},
		tls: { rejectUnauthorized: false },
		connectionTimeout: 10000,
		greetingTimeout: 5000,
	});
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const { isValid, missingFields } = validateEmailRequest(body);

		if (!isValid) {
			return NextResponse.json(
				{ error: `Missing or invalid required fields: ${missingFields.join(", ")}` },
				{ status: 400 },
			);
		}

		const { firstName, lastName, email, phone, industry, message } = body as EmailRequest;

		if (!isValidEmail(email)) {
			return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
		}

		const sanitizedData = {
			firstName: sanitizeHtml(firstName.trim()),
			lastName: sanitizeHtml(lastName?.trim() || ""),
			email: email.trim().toLowerCase(),
			phone: sanitizeHtml(phone.trim()),
			industry: sanitizeHtml(industry?.trim() || ""),
			message: sanitizeHtml(message.trim()),
		};

		const transporter = createTransporter();
		await transporter.verify();

		const emailPromises = [
			transporter.sendMail({
				from: `"${process.env.MAIL_FROM_NAME || "Demo Requests"}" <${process.env.MAIL_FROM_ADDRESS}>`,
				to: ["mani@webomindapps.com", "ramya@webomindapps.com", "sales@webomindapps.com", "info@witzo.ai"].join(", "),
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
				to: sanitizedData.email,
				subject: "Your Demo Request Has Been Received",
				html: sendEmailToUser(`${sanitizedData.firstName} ${sanitizedData.lastName}`),
			}),
		];

		const results = await Promise.allSettled(emailPromises);
		const failedEmails = results.filter((result) => result.status === "rejected");

		if (failedEmails.length === results.length) {
			return NextResponse.json({ error: "Failed to send emails" }, { status: 500 });
		}

		transporter.close();

		return NextResponse.json({ success: true, message: "Demo request submitted successfully" });
	} catch (error) {
		console.error("API error:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
