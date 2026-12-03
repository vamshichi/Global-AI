
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { appendSpeakerNominationLead } from "@/lib/dubai-google-sheets";

export const runtime = "nodejs";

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

    // Dubai event details
    const eventName = "Global AI GRCS Summit Dubai 2027";
    const eventDate =
      process.env.DUBAI_EVENT_DATE || "To be announced";
    const eventVenue =
      process.env.DUBAI_EVENT_VENUE || "Venue to be announced";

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

    // Dubai SMTP configuration
    const smtpHost =
      process.env.DUBAI_SMTP_HOST ||
      process.env.SMTP_HOST ||
      "smtp.gmail.com";

    const smtpPort = Number(
      process.env.DUBAI_SMTP_PORT ||
      process.env.SMTP_PORT ||
      587
    );

    const smtpUser =
      process.env.DUBAI_SMTP_USER ||
      process.env.SMTP_USER;

    const smtpPass =
      process.env.DUBAI_SMTP_PASS ||
      process.env.SMTP_PASS;

    const fromEmail =
      process.env.DUBAI_SMTP_FROM ||
      process.env.SMTP_FROM ||
      smtpUser;

    const teamEmail =
      process.env.DUBAI_TEAM_EMAIL ||
      "info@globalbusinesssummits.com";

    if (!teamEmail || !fromEmail || !smtpUser || !smtpPass) {
      console.error(
        "Dubai speaker nomination: SMTP configuration is missing."
      );

      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure:
        process.env.DUBAI_SMTP_SECURE === "true" ||
        process.env.SMTP_SECURE === "true" ||
        smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // Dubai local time
    const submittedAt = new Date().toLocaleString("en-AE", {
      timeZone: "Asia/Dubai",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // Save nomination to Dubai Google Sheets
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

      console.log(
        "Dubai speaker nomination successfully saved:",
        sheetResult
      );
    } catch (sheetError) {
      console.error(
        "Dubai speaker nomination Google Sheets error:",
        sheetError
      );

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

    // Email errors must not report a failed submission
    // because the nomination has already been saved.
    try {
      // 1. Notify Dubai event team
      await transporter.sendMail({
        from: `"${eventName}" <${fromEmail}>`,
        to: teamEmail,
        replyTo: email,
        subject: `New Dubai Speaker Nomination — ${nomineeName}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#222;max-width:700px;margin:auto;line-height:1.6">
            <div style="background:#102A56;padding:24px;color:#fff">
              <h2 style="margin:0;color:#fff">New Speaker Nomination</h2>
              <p style="margin:8px 0 0;color:#dbe6f5">
                A new speaker nomination has been submitted for the Dubai edition.
              </p>
            </div>

            <div style="padding:24px">
              <h3 style="color:#102A56">Nominee Details</h3>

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

              <div style="background:#f5f7fb;padding:18px;border-radius:8px;margin-top:24px">
                <h3 style="color:#102A56;margin-top:0">Dubai Event Details</h3>
                <p><strong>Event:</strong> ${safe(eventName)}</p>
                <p><strong>Date:</strong> ${safe(eventDate)}</p>
                <p><strong>Venue:</strong> ${safe(eventVenue)}</p>
                <p><strong>Location:</strong> Dubai, UAE</p>
              </div>
            </div>
          </div>
        `,
      });

      // 2. Confirmation email to nominee
      await transporter.sendMail({
        from: `"${eventName}" <${fromEmail}>`,
        to: email,
        subject: `Speaker Nomination Received — ${eventName}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#222;max-width:600px;margin:auto;line-height:1.8">
            <div style="background:#102A56;padding:24px;color:#fff">
              <h2 style="margin:0;color:#fff">
                Thank You, ${safe(nomineeName)}!
              </h2>
            </div>

            <div style="padding:24px">
              <p>
                We have successfully received your speaker nomination for
                <strong>${safe(eventName)}</strong>.
              </p>

              <p>
                Our content team will review the submission and contact
                the nominee or nominator if there is a suitable opportunity.
              </p>

              <div style="background:#f5f7fb;padding:20px;margin:24px 0;border-radius:8px">
                <p><strong>Event:</strong> ${safe(eventName)}</p>
                <p><strong>Date:</strong> ${safe(eventDate)}</p>
                <p><strong>Venue:</strong> ${safe(eventVenue)}</p>
                <p><strong>Location:</strong> Dubai, UAE</p>
                <p><strong>Proposed Topic:</strong> ${safe(proposedTopic)}</p>
              </div>

              <p>
                Please note that submitting a nomination does not guarantee
                a speaking opportunity.
              </p>

              <p>
                Regards,<br/>
                <strong>Dubai Summit Content Team</strong><br/>
                Global Business Summits
              </p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error(
        "Dubai speaker nomination email error (nomination was saved):",
        emailError
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Dubai speaker nomination submitted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Dubai speaker nomination error:", error);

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
