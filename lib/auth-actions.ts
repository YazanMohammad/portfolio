"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import { prisma } from "@/lib/db";
import { hash } from "bcryptjs";
import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";

import { rateLimit } from "@/lib/ratelimit";
import { headers } from "next/headers";

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        const ip = (await headers()).get("x-forwarded-for") || "unknown";
        const limit = await rateLimit(`login:${ip}`, 5, 15 * 60 * 1000); // 5 attempts per 15 mins

        if (!limit.success) {
            return "Too many login attempts. Please try again later.";
        }

        await signIn("credentials", formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return "Invalid credentials.";
                default:
                    return "Something went wrong.";
            }
        }
        throw error;
    }
}

export async function requestPasswordReset(prevState: any, formData: FormData) {
    const username = formData.get("username") as string;
    if (!username) return { message: "Username is required", success: false };

    // Only allow "root" or "admin" usernames
    if (username !== "root" && username !== "admin") {
        return { message: "Invalid username. Must be 'root' or 'admin'", success: false };
    }

    const user = await prisma.admin.findUnique({ where: { username } });
    if (!user) return { message: "User not found", success: false };

    // Generate token
    const resetToken = randomBytes(32).toString("hex");
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour
    const expiryTime = resetTokenExpiry.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short"
    });

    await prisma.admin.update({
        where: { username },
        data: { resetToken, resetTokenExpiry },
    });

    // Email configuration
    const gmailAddress = "ybmoh03@gmail.com";

    // Log token for dev environment (backup)
    console.log(`\n\n=== PASSWORD RESET TOKEN FOR ${username} ===`);
    console.log(`Token: ${resetToken}`);
    console.log(`===========================================\n\n`);

    // Premium HTML Email Template
    const emailHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Password Reset</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0f172a; padding: 40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border-radius: 16px; border: 1px solid rgba(6, 182, 212, 0.2); overflow: hidden;">
                    <!-- Header -->
                    <tr>
                        <td style="background: linear-gradient(90deg, rgba(6, 182, 212, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%); padding: 30px 40px; border-bottom: 1px solid rgba(6, 182, 212, 0.2);">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td>
                                        <div style="display: inline-block; background: linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%); padding: 12px; border-radius: 12px; border: 1px solid rgba(6, 182, 212, 0.3);">
                                            <span style="font-size: 24px;">🔐</span>
                                        </div>
                                    </td>
                                    <td align="right">
                                        <span style="color: #22d3ee; font-weight: 600; font-size: 14px;">PORTFOLIO ADMIN</span>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    
                    <!-- Content -->
                    <tr>
                        <td style="padding: 40px;">
                            <h1 style="margin: 0 0 10px 0; color: #f1f5f9; font-size: 28px; font-weight: 700;">
                                Password Reset Request
                            </h1>
                            <p style="margin: 0 0 30px 0; color: #94a3b8; font-size: 16px; line-height: 1.6;">
                                Hello <strong style="color: #22d3ee;">${username}</strong>, someone requested a password reset for your admin account.
                            </p>
                            
                            <!-- Token Box -->
                            <div style="background: rgba(6, 182, 212, 0.05); border: 1px solid rgba(6, 182, 212, 0.2); border-radius: 12px; padding: 24px; margin-bottom: 24px;">
                                <p style="margin: 0 0 12px 0; color: #94a3b8; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
                                    Your Reset Token
                                </p>
                                <p style="margin: 0; background: #0f172a; color: #22d3ee; font-family: 'Courier New', monospace; font-size: 14px; padding: 16px; border-radius: 8px; word-break: break-all; border: 1px solid rgba(6, 182, 212, 0.3);">
                                    ${resetToken}
                                </p>
                            </div>
                            
                            <!-- Info Cards -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 30px;">
                                <tr>
                                    <td width="48%" style="background: rgba(245, 158, 11, 0.05); border: 1px solid rgba(245, 158, 11, 0.2); border-radius: 8px; padding: 16px;">
                                        <p style="margin: 0 0 4px 0; color: #fbbf24; font-size: 12px; font-weight: 600;">⏱️ EXPIRES</p>
                                        <p style="margin: 0; color: #f1f5f9; font-size: 14px;">${expiryTime}</p>
                                    </td>
                                    <td width="4%"></td>
                                    <td width="48%" style="background: rgba(147, 51, 234, 0.05); border: 1px solid rgba(147, 51, 234, 0.2); border-radius: 8px; padding: 16px;">
                                        <p style="margin: 0 0 4px 0; color: #a78bfa; font-size: 12px; font-weight: 600;">👤 USERNAME</p>
                                        <p style="margin: 0; color: #f1f5f9; font-size: 14px;">${username}</p>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="margin: 0; color: #64748b; font-size: 14px; line-height: 1.6;">
                                Copy the token above and paste it on the password reset page to set a new password. If you didn't request this, you can safely ignore this email.
                            </p>
                        </td>
                    </tr>
                    
                    <!-- Footer -->
                    <tr>
                        <td style="background: rgba(15, 23, 42, 0.5); padding: 24px 40px; border-top: 1px solid rgba(6, 182, 212, 0.1);">
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td>
                                        <p style="margin: 0; color: #475569; font-size: 12px;">
                                            © ${new Date().getFullYear()} Yazan Mohammad Portfolio
                                        </p>
                                    </td>
                                    <td align="right">
                                        <p style="margin: 0; color: #475569; font-size: 12px;">
                                            🔒 Secure Admin System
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
            from: `Yazan Portfolio <${gmailAddress}>`,
            to: gmailAddress,
            subject: "🔐 Password Reset Request - Portfolio Admin",
            html: emailHTML,
        });
        return { message: "Reset token sent to your email!", success: true };
    } catch (error) {
        console.error("Email send error:", error);
        return { message: "Failed to send email. Check server console for token.", success: true };
    }
}



export async function resetPassword(prevState: any, formData: FormData) {
    const token = formData.get("token") as string;
    const password = formData.get("password") as string;

    if (!token || !password) return { message: "Missing fields", success: false };

    const user = await prisma.admin.findFirst({
        where: {
            resetToken: token,
            resetTokenExpiry: { gt: new Date() },
        },
    });

    if (!user) return { message: "Invalid or expired token", success: false };

    const hashedPassword = await hash(password, 10);

    await prisma.admin.update({
        where: { id: user.id },
        data: {
            password: hashedPassword,
            resetToken: null,
            resetTokenExpiry: null,
        },
    });

    return { message: "Password reset successful! You can now login.", success: true };
}


import { redirect } from "next/navigation";

export async function logout() {
    await signOut({ redirect: false });
    redirect("/");
}

