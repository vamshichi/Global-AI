import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendSpeakerNominationLead } from "@/lib/google-sheets";

export const runtime = "nodejs";

const smtpPort = Number(process.env.SMTP_PORT || 587);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: smtpPort,
  secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

function escapeHtml(value: string) {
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

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid form submission." },
        { status: 400 }
      );
    }

    const nomineeName = cleanString(body.nomineeName);
    const currentTitle = cleanString(body.currentTitle);
    const organisation = cleanString(body.organisation);
    const email = cleanString(body.email);
    const phone = cleanString(body.phone);
    const linkedin = cleanString(body.linkedin);
    const nominatedBy = cleanString(body.nominatedBy);
    const sessionFormat = cleanString(body.sessionFormat);
    const agendaTheme = cleanString(body.agendaTheme);
    const proposedTopic = cleanString(body.proposedTopic);
    const biography = cleanString(body.biography);
    const experience = cleanString(body.experience);
    const profileLink = cleanString(body.profileLink);
    const consent = body.consent;

    // Required fields + consent
    if (
      !nomineeName ||
      !currentTitle ||
      !organisation ||
      !email ||
      !sessionFormat ||
      !agendaTheme ||
      !proposedTopic ||
      !biography ||
      consent !== true
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required fields and provide consent.",
        },
        { status: 400 }
      );
    }

    // Length and format validation
    if (
      nomineeName.length > 200 ||
      currentTitle.length > 200 ||
      organisation.length > 200 ||
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length > 30 ||
      linkedin.length > 500 ||
      nominatedBy.length > 200 ||
      sessionFormat.length > 100 ||
      agendaTheme.length > 150 ||
      proposedTopic.length > 5000 ||
      biography.length > 5000 ||
      experience.length > 5000 ||
      profileLink.length > 500
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more fields are invalid or too long.",
        },
        { status: 400 }
      );
    }

    const teamEmail = process.env.TEAM_EMAIL;
    const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;

    if (
      !teamEmail ||
      !fromEmail ||
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS
    ) {
      console.error("Speaker nomination: SMTP configuration is missing.");

      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Save nomination to Google Sheets ("Speaker Nominations" tab)
    try {
      const sheetResult = await appendSpeakerNominationLead({
        submittedAt,
        nomineeName,
        currentTitle,
        organisation,
        email,
        phone,
        linkedin,
        nominatedBy,
        sessionFormat,
        agendaTheme,
        proposedTopic,
        biography,
        experience,
        profileLink,
        consent,
      });

      console.log("Speaker nomination successfully saved:", sheetResult);
    } catch (sheetError) {
      console.error("Speaker nomination Google Sheets error:", sheetError);

      return NextResponse.json(
        {
          success: false,
          message: "Unable to save the nomination. Please try again.",
        },
        { status: 503 }
      );
    }

    const safe = (value: string | undefined) =>
      escapeHtml(value?.trim() || "Not provided");

    // The nomination is already saved, so email problems must not report a failed submission
    try {
      // 1. Notify the event team
      await transporter.sendMail({
        from: `"Global AI GRCS Summit" <${fromEmail}>`,
        to: teamEmail,
        replyTo: email,
        subject: `New Speaker Nomination — ${nomineeName}`,
        html: `
        <div style="font-family:Arial,sans-serif;color:#222;max-width:700px;margin:auto;line-height:1.6">
          <h2 style="color:#3E6BFF">New Speaker Nomination</h2>

          <p>A new speaker nomination has been submitted for
          <strong>Global AI GRCS Summit India 2027</strong>.</p>

          <h3>Nominee Details</h3>
          <table style="width:100%;border-collapse:collapse">
            ${[
              ["Nominee Name", nomineeName],
              ["Current Title", currentTitle],
              ["Organisation", organisation],
              ["Professional Email", email],
              ["Phone", phone],
              ["LinkedIn", linkedin],
              ["Nominated By", nominatedBy],
              ["Session Format", sessionFormat],
              ["Agenda Theme", agendaTheme],
              ["Proposed Topic", proposedTopic],
              ["Biography", biography],
              ["Experience / Credentials", experience],
              ["Profile / Headshot Link", profileLink],
              ["Submitted At", submittedAt],
            ]
              .map(
                ([label, value]) => `
                  <tr>
                    <td style="padding:10px;border:1px solid #ddd;font-weight:bold;vertical-align:top">
                      ${safe(label)}
                    </td>
                    <td style="padding:10px;border:1px solid #ddd;white-space:pre-wrap;overflow-wrap:anywhere">
                      ${safe(value)}
                    </td>
                  </tr>
                `
              )
              .join("")}
          </table>

          <p style="margin-top:24px;color:#666">
            <strong>Event:</strong> Global AI GRCS Summit India 2027<br/>
            <strong>Date:</strong> 21 January 2027<br/>
            <strong>Venue:</strong> Mumbai, India
          </p>
        </div>
      `,
      });

      // 2. Confirm receipt to the nominee
      await transporter.sendMail({
        from: `"Global AI GRCS Summit India 2027" <${fromEmail}>`,
        to: email,
        subject: "Speaker Nomination Received — Global AI GRCS Summit India 2027",
        html: `
        <div style="font-family:Arial,sans-serif;color:#222;max-width:600px;margin:auto;line-height:1.8">
          <h2 style="color:#3E6BFF">
            Thank you, ${safe(nomineeName)}.
          </h2>

          <p>We have received your speaker nomination for
          <strong>Global AI GRCS Summit India 2027</strong>.</p>

          <p>Our content team will review the submission and contact
          the nominee or nominator if there is a suitable opportunity.</p>

          <div style="background:#f5f7ff;padding:20px;margin:24px 0">
            <p><strong>Event:</strong> Global AI GRCS Summit India 2027</p>
            <p><strong>Date:</strong> 21 January 2027</p>
            <p><strong>Venue:</strong> Mumbai, India</p>
            <p><strong>Proposed Topic:</strong> ${safe(proposedTopic)}</p>
          </div>

          <p>Please note that submitting a nomination does not guarantee
          a speaking opportunity.</p>

          <p>Regards,<br/>
          <strong>Global AI GRCS Summit Team</strong></p>
        </div>
      `,
      });
    } catch (emailError) {
      console.error("Speaker nomination email error (nomination was saved):", emailError);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Speaker nomination submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Speaker nomination error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to submit the nomination right now. Please try again.",
      },
      { status: 500 }
    );
  }
}