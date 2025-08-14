import { sendEmailToAdmin, sendEmailToUser } from "@/email-template/contact-form";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface SidebarEmailRequest {
	firstName: string;
	email: string;
	phone: string;
	message: string;
}

function validateSidebarEmailRequest(data: Partial<SidebarEmailRequest>): {
	isValid: boolean;
	missingFields: string[];
} {
	const requiredFields = ["firstName", "email", "phone", "message"];
	const missingFields = requiredFields.filter(
		(field) =>
			!data[field as keyof SidebarEmailRequest] ||
			typeof data[field as keyof SidebarEmailRequest] !== "string" ||
			(data[field as keyof SidebarEmailRequest] as string).trim().length === 0,
	);
	return { isValid: missingFields.length === 0, missingFields };
}

function isValidEmail(email: string): boolean {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

function sanitizeHtml(str: string): string {
	return str
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#x27;")
		.replace(/\//g, "&#x2F;");
}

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
		const { isValid, missingFields } = validateSidebarEmailRequest(body);

		if (!isValid) {
			return NextResponse.json(
				{ error: `Missing or invalid required fields: ${missingFields.join(", ")}` },
				{ status: 400 },
			);
		}

		const { firstName, email, phone, message } = body as SidebarEmailRequest;

		if (!isValidEmail(email)) {
			return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
		}

		const sanitizedData = {
			firstName: sanitizeHtml(firstName.trim()),
			email: email.trim().toLowerCase(),
			phone: sanitizeHtml(phone.trim()),
			message: sanitizeHtml(message.trim()),
		};

		const transporter = createTransporter();
		await transporter.verify();

		const emailPromises = [
			// Email to admin
			transporter.sendMail({
				from: `"${process.env.MAIL_FROM_NAME || "Demo Requests"}" <${process.env.MAIL_FROM_ADDRESS}>`,
				to: process.env.ADMIN_EMAIL || "info@witzo.ai",
				subject: `New Sidebar Contact from ${sanitizedData.firstName}`,
				html: sendEmailToAdmin(
					sanitizedData.firstName,
					"", // no last name
					sanitizedData.email,
					sanitizedData.phone,
					"", // no industry
					sanitizedData.message,
				),
			}),
			// Confirmation email to user
			transporter.sendMail({
				from: `"${process.env.MAIL_FROM_NAME || "Demo Requests"}" <${process.env.MAIL_FROM_ADDRESS}>`,
				to: sanitizedData.email,
				subject: "Your Request Has Been Received",
				html: sendEmailToUser(sanitizedData.firstName),
			}),
		];

		const results = await Promise.allSettled(emailPromises);
		const failedEmails = results.filter((r) => r.status === "rejected");

		if (failedEmails.length === results.length) {
			return NextResponse.json({ error: "Failed to send emails" }, { status: 500 });
		}

		transporter.close();

		return NextResponse.json({ success: true, message: "Request submitted successfully" });
	} catch (error) {
		console.error("Sidebar Contact API error:", error);
		return NextResponse.json({ error: "Internal server error" }, { status: 500 });
	}
}
