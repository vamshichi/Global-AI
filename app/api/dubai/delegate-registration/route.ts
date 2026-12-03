
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendDelegateLead } from "@/lib/dubai-google-sheets";

export const runtime = "nodejs";

// Dubai event configuration
const EVENT_NAME = "AI GRCS Summit Dubai 2027";
const EVENT_DATE = process.env.DUBAI_EVENT_DATE || "To be announced";
const EVENT_VENUE = process.env.DUBAI_EVENT_VENUE || "Venue to be announced";
const EVENT_WEBSITE =
  process.env.DUBAI_WEBSITE_URL || "https://aigrcssummit.in/dubai";

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

const allowedHearAboutOptions = [
  "LinkedIn",
  "Social Media",
  "Email Invitation",
  "Colleague / Peer",
  "Event Website",
  "Other",
];

const allowedSolutionsOptions = [
  "AI Governance",
  "Regulatory Compliance",
  "Model Risk",
  "Data Privacy / DPDP",
  "AI Security",
  "Audit and Assurance",
  "Sector-Specific AI",
  "Cybersecurity",
  "Agentic AI",
  "Other",
];

const blockedEmailDomains = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "ymail.com",
  "outlook.com",
  "hotmail.com",
  "hotmail.co.in",
  "live.com",
  "live.in",
  "icloud.com",
  "me.com",
  "mac.com",
  "aol.com",
  "protonmail.com",
  "proton.me",
  "gmx.com",
  "mail.com",
  "yandex.com",
  "rediffmail.com",
  "rediff.com",
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid registration submission.",
        },
        { status: 400 }
      );
    }

    // Form fields
    const fullName = cleanString(body.fullName);
    const organisation = cleanString(body.organisation);
    const jobTitle = cleanString(body.jobTitle);
    const email = cleanString(body.email).toLowerCase();
    const phoneNumber = cleanString(body.phoneNumber);
    const heardFrom = cleanString(body.heardFrom);
    const referralCode = cleanString(body.referralCode);

    const agreeTerms = body.agreeTerms;
    const marketingConsent = body.marketingConsent;

    // Validate solutions array
    if (
      body.solutionsInterested !== undefined &&
      !Array.isArray(body.solutionsInterested)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid solutions selection.",
        },
        { status: 400 }
      );
    }

    const rawSolutions: unknown[] = Array.isArray(
  body.solutionsInterested
)
  ? body.solutionsInterested
  : [];

  // Validate every value before converting to string[]
if (
  rawSolutions.some(
    (solution) =>
      typeof solution !== "string" ||
      !allowedSolutionsOptions.includes(solution)
  )
) {
  return NextResponse.json(
    {
      success: false,
      message: "Invalid solution selected.",
    },
    { status: 400 }
  );
}

    // Now TypeScript knows all values are strings
const solutionsInterested: string[] = [
  ...new Set(rawSolutions as string[]),
];

    if (
      solutionsInterested.some(
        (solution) =>
          typeof solution !== "string" ||
          !allowedSolutionsOptions.includes(solution)
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid solution selected.",
        },
        { status: 400 }
      );
    }

    // Required fields
    if (
      !fullName ||
      !organisation ||
      !jobTitle ||
      !email ||
      !phoneNumber ||
      !heardFrom
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Terms validation
    if (agreeTerms !== true) {
      return NextResponse.json(
        {
          success: false,
          message: "Please accept the Terms and Conditions.",
        },
        { status: 400 }
      );
    }

    if (typeof marketingConsent !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid marketing consent value.",
        },
        { status: 400 }
      );
    }

    // Length validation
    if (
      fullName.length > 150 ||
      organisation.length > 200 ||
      jobTitle.length > 150 ||
      email.length > 254 ||
      phoneNumber.length > 30 ||
      heardFrom.length > 100 ||
      referralCode.length > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields are too long.",
        },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Business email validation
    const emailDomain = email.split("@")[1]?.toLowerCase();

    if (!emailDomain || blockedEmailDomains.has(emailDomain)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please use your official company or business email address. Personal email addresses such as Gmail, Yahoo and Outlook are not accepted.",
        },
        { status: 400 }
      );
    }

    // Phone validation
    const phoneDigits = phoneNumber.replace(/\D/g, "");

    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid phone number.",
        },
        { status: 400 }
      );
    }

    // Referral source validation
    if (!allowedHearAboutOptions.includes(heardFrom)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid referral source.",
        },
        { status: 400 }
      );
    }

    // SMTP configuration
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    const fromEmail = process.env.SMTP_FROM || smtpUser;
    const teamEmail =
      process.env.DUBAI_TEAM_EMAIL ||
      process.env.TEAM_EMAIL ||
      "info@globalbusinesssummits.com";

    if (!smtpUser || !smtpPass || !fromEmail || !teamEmail) {
      console.error(
        "Dubai delegate registration: SMTP configuration is incomplete."
      );

      return NextResponse.json(
        {
          success: false,
          message: "Email service is not configured.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const safe = (value: string) => escapeHtml(value);

    const submittedAt = new Date().toLocaleString("en-AE", {
      timeZone: "Asia/Dubai",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const solutionsText = solutionsInterested.length
      ? solutionsInterested.join(", ")
      : "Not specified";

    const solutionsHtml = solutionsInterested.length
      ? solutionsInterested
          .map((solution) => `<li>${safe(solution)}</li>`)
          .join("")
      : "<li>Not specified</li>";

    const marketingConsentText = marketingConsent ? "Yes" : "No";

    // Save Dubai delegate lead to Dubai Google Sheet
    try {
      await appendDelegateLead({
        submittedAt,
        fullName,
        organisation,
        jobTitle,
        email,
        phoneNumber,
        heardFrom,
        referralCode,
        solutionsInterested,
        agreeTerms,
        marketingConsent,
      });
    } catch (error) {
      console.error("Dubai Google Sheets save failed:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to save registration. Please try again.",
        },
        { status: 503 }
      );
    }

    // Internal notification email
    await transporter.sendMail({
      from: `"${EVENT_NAME}" <${fromEmail}>`,
      to: teamEmail,
      replyTo: email,
      subject: `New Dubai Delegate Registration — ${fullName}`,

      text: `
NEW DUBAI DELEGATE REGISTRATION

PERSONAL DETAILS
Full Name: ${fullName}
Company / Organisation: ${organisation}
Job Title: ${jobTitle}
Email: ${email}
Phone Number: ${phoneNumber}

REGISTRATION DETAILS
Where did you hear about us?: ${heardFrom}
Referral Code: ${referralCode || "Not provided"}
Solutions Interested In: ${solutionsText}

CONSENT DETAILS
Terms and Conditions: Accepted
Marketing Consent: ${marketingConsentText}

Submitted At: ${submittedAt}

${EVENT_NAME}
Date: ${EVENT_DATE}
Venue: ${EVENT_VENUE}
      `.trim(),

      html: `
        <div style="font-family:Arial,sans-serif;color:#222;max-width:700px;margin:auto;line-height:1.6;">
          <div style="background:#102A56;padding:24px;color:#fff;">
            <h2 style="margin:0;color:#fff;">New Dubai Delegate Registration</h2>
            <p style="margin:8px 0 0;color:#dbe6f5;">
              A new delegate registration has been submitted.
            </p>
          </div>

          <div style="padding:24px;">
            <h3 style="color:#102A56;">Personal Details</h3>

            <table cellpadding="10" cellspacing="0" style="border-collapse:collapse;width:100%;">
              <tr><td><strong>Full Name</strong></td><td>${safe(fullName)}</td></tr>
              <tr><td><strong>Organisation</strong></td><td>${safe(organisation)}</td></tr>
              <tr><td><strong>Job Title</strong></td><td>${safe(jobTitle)}</td></tr>
              <tr><td><strong>Email</strong></td><td>${safe(email)}</td></tr>
              <tr><td><strong>Phone</strong></td><td>${safe(phoneNumber)}</td></tr>
            </table>

            <h3 style="color:#102A56;margin-top:28px;">Registration Details</h3>

            <table cellpadding="10" cellspacing="0" style="border-collapse:collapse;width:100%;">
              <tr><td><strong>How they heard about us</strong></td><td>${safe(heardFrom)}</td></tr>
              <tr><td><strong>Referral Code</strong></td><td>${safe(referralCode || "Not provided")}</td></tr>
            </table>

            <h3 style="color:#102A56;margin-top:28px;">Solutions Interested In</h3>
            <ul>${solutionsHtml}</ul>

            <h3 style="color:#102A56;margin-top:28px;">Consent Details</h3>
            <p>Terms and Conditions: Accepted</p>
            <p>Marketing Consent: ${marketingConsentText}</p>
            <p><strong>Submitted At:</strong> ${safe(submittedAt)}</p>

            <hr style="border:none;border-top:1px solid #eee;margin:24px 0;" />

            <p style="color:#666;font-size:13px;">
              ${safe(EVENT_NAME)}<br/>
              ${safe(EVENT_DATE)} · ${safe(EVENT_VENUE)}
            </p>
          </div>
        </div>
      `,
    });

    // Dubai delegate thank-you email
    await transporter.sendMail({
      from: `"Global Business Summits Group" <${fromEmail}>`,
      to: email,
      subject: `Thank You for Registering | ${EVENT_NAME}`,

      text: `
Dear ${fullName},

Greetings from ${EVENT_NAME}!

Thank you for registering for ${EVENT_NAME} — an exclusive gathering of senior leaders focused on AI regulations, enterprise governance, and AI security.

Date: ${EVENT_DATE}
Venue: ${EVENT_VENUE}

Website: ${EVENT_WEBSITE}

Your registration request has been received. A team member will be in touch with you shortly with further confirmation.

We look forward to welcoming you to the summit.

Warm regards,
Team Global Business Summits Group
      `.trim(),

      html: `
        <div style="font-family:Arial,sans-serif;color:#263247;max-width:650px;margin:auto;line-height:1.7;border:1px solid #e8edf5;">

          <div style="background:#102A56;padding:28px 32px;">
            <h2 style="margin:0;color:#ffffff;font-size:22px;">
              ${safe(EVENT_NAME)}
            </h2>

            <p style="margin:8px 0 0;color:#dbe6f5;font-size:13px;">
              Governance | Risk | Compliance | Security
            </p>
          </div>

          <div style="padding:32px;">
            <p>Dear ${safe(fullName)},</p>

            <p>
              Greetings from <strong>${safe(EVENT_NAME)}!</strong>
            </p>

            <p>
              Thank you for registering for ${safe(EVENT_NAME)} —
              an exclusive gathering of senior leaders focused on
              AI regulations, enterprise governance, and AI security.
            </p>

            <div style="background:#f3f6fc;padding:20px 24px;margin:24px 0;border-left:4px solid #3E6BFF;">
              <p style="margin:0 0 10px;">
                <strong>Date:</strong> ${safe(EVENT_DATE)}
              </p>

              <p style="margin:0;">
                <strong>Venue:</strong> ${safe(EVENT_VENUE)}
              </p>
            </div>

            <p>
              <strong>Website:</strong>
              <a href="${safe(EVENT_WEBSITE)}" style="color:#315fce;">
                ${safe(EVENT_WEBSITE)}
              </a>
            </p>

            <p>
              Your registration request has been received.
              A team member will be in touch with you shortly
              with further confirmation.
            </p>

            <p>We look forward to welcoming you to the summit.</p>

            <p style="margin-top:28px;">
              Warm regards,<br/>
              <strong>Team Global Business Summits Group</strong>
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your Dubai delegate registration has been submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Dubai delegate registration error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to process registration right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
