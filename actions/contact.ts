"use server";

import { rateLimit } from "@/lib/ratelimit";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";

export async function sendContactEmail(formData: FormData) {
    const ip = (await headers()).get("x-forwarded-for") || "unknown";
    const honeypot = formData.get("website_url"); // Honeypot field

    // 1. Honeypot Check
    if (honeypot) {
        // Silently fail for bots
        return { success: true, message: "Message sent!" };
    }

    // 2. Rate Limiting Check (3 requests per hour per IP - stricter for contact)
    const limitResult = await rateLimit(`contact:${ip}`, 3, 60 * 60 * 1000);
    if (!limitResult.success) {
        return { success: false, message: "Too many messages sent. Please try again later." };
    }

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string || "No Subject";
    const message = formData.get("message") as string;

    if (!name || !email || !message) {
        return { success: false, message: "Missing required fields." };
    }

    // Save message to database
    try {
        await prisma.contactMessage.create({
            data: {
                name,
                email,
                subject,
                message,
                ip,
            },
        });
    } catch (error) {
        console.error("Failed to save contact message:", error);
    }

    // Console log for backup
    console.log(`\n=== CONTACT FORM SUBMISSION ===`);
    console.log(`From: ${name} <${email}>`);
    console.log(`Subject: ${subject}`);
    console.log(`Message: ${message}`);
    console.log(`IP: ${ip}`);
    console.log(`===============================\n`);

    // Email configuration
    const gmailAddress = "ybmoh03@gmail.com";
    const timestamp = new Date().toLocaleString("en-US", {
        dateStyle: "full",
        timeStyle: "short",
    });

    // Premium HTML Email Template
    const emailHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Message</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; border: 1px solid rgba(16, 185, 129, 0.2); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(90deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%); padding: 30px 40px; border-bottom: 1px solid rgba(16, 185, 129, 0.2);">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td>
                                        <div style="display: inline-block; background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%); padding: 12px; border-radius: 12px; border: 1px solid rgba(16, 185, 129, 0.3);">
                                            <span style="font-size: 24px;">💬</span>
                                        </div>
                                    </td>
                                    <td align="right">
                                        <span style="color: #10b981; font-weight: 600; font-size: 14px;">NEW MESSAGE</span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px;">
                            <h1 style="margin: 0 0 10px 0; color: #f1f5f9; font-size: 24px; font-weight: 700;">
                                ${subject}
                            </h1>
                            <p style="margin: 0 0 30px 0; color: #94a3b8; font-size: 14px;">
                                Received on ${timestamp}
                            </p>
                            
                            <!-- Sender Info Cards -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                                <tr>
                                    <td width="48%" style="background: rgba(16, 185, 129, 0.05); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 8px; padding: 16px;">
                                        <p style="margin: 0 0 4px 0; color: #10b981; font-size: 12px; font-weight: 600;">👤 FROM</p>
                                        <p style="margin: 0; color: #f1f5f9; font-size: 14px;">${name}</p>
                                    </td>
                                    <td width="4%"></td>
                                    <td width="48%" style="background: rgba(6, 182, 212, 0.05); border: 1px solid rgba(6, 182, 212, 0.2); border-radius: 8px; padding: 16px;">
                                        <p style="margin: 0 0 4px 0; color: #22d3ee; font-size: 12px; font-weight: 600;">📧 EMAIL</p>
                                        <p style="margin: 0; color: #f1f5f9; font-size: 14px;">
                                            <a href="mailto:${email}" style="color: #22d3ee; text-decoration: none;">${email}</a>
                                        </p>
                                    </td>
                                </tr>
                            </table>
                            
                            <!-- Message Box -->
                            <div style="background: rgba(6, 182, 212, 0.03); border: 1px solid rgba(6, 182, 212, 0.15); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                                <p style="margin: 0 0 12px 0; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
                                    Message Content
                                </p>
                                <p style="margin: 0; color: #e2e8f0; font-size: 15px; line-height: 1.8; white-space: pre-wrap;">
${message}
                                </p>
                            </div>
                            
                            <!-- Reply Button -->
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td align="center">
                                        <a href="mailto:${email}?subject=Re: ${subject}" style="display: inline-block; background: linear-gradient(90deg, #10b981 0%, #22d3ee 100%); color: #0f172a; font-weight: 600; font-size: 14px; padding: 14px 32px; border-radius: 8px; text-decoration: none;">
                                            Reply to ${name}
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background: rgba(15, 23, 42, 0.5); padding: 24px 40px; border-top: 1px solid rgba(16, 185, 129, 0.1);">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td>
                                        <p style="margin: 0; color: #475569; font-size: 12px;">
                                            📍 Sent from your Portfolio Contact Form
                                        </p>
                                    </td>
                                    <td align="right">
                                        <p style="margin: 0; color: #475569; font-size: 12px;">
                                            IP: ${ip}
                                        </p>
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
</html>
    `;

    try {
        const nodemailer = await import("nodemailer");

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: gmailAddress,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        await transporter.sendMail({
            from: `Portfolio Contact <${gmailAddress}>`,
            to: gmailAddress,
            replyTo: email,
            subject: `[Contact from Portfolio] ${subject}`,
            html: emailHTML,
        });

        return { success: true, message: "Message sent successfully!" };
    } catch (error) {
        console.error("Email send error:", error);
        return { success: false, message: "Failed to send message. Please try again later." };
    }
}

