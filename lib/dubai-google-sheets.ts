export interface DelegateLead {
  submittedAt: string;
  fullName: string;
  organisation: string;
  jobTitle: string;
  email: string;
  phoneNumber: string;
  heardFrom: string;
  referralCode: string;
  solutionsInterested: string[];
  agreeTerms: boolean;
  marketingConsent: boolean;
}

export interface SponsorshipLead {
  submittedAt: string;
  fullName: string;
  organisation: string;
  jobTitle: string;
  email: string;
  phoneNumber: string;
  companyWebsite: string;
  sponsorInterest: string[];
  sponsorLevel: string[];
  sponsorObjectives: string;
}

export interface SpeakerNominationLead {
  submittedAt: string;
  nomineeName: string;
  currentTitle: string;
  organisation: string;
  email: string;
  phone: string;
  linkedin: string;
  nominatedBy: string;
  sessionFormat: string;
  agendaTheme: string;
  proposedTopic: string;
  biography: string;
  experience: string;
  profileLink: string;
  consent: boolean;
}

export interface GoogleSheetsResponse {
  success: boolean;
  message?: string;
  row?: number;
  sheet?: string;
  version?: string;
}

type LeadType = "delegate" | "sponsorship" | "speaker";

// Tab each lead type must land in. Used to detect a stale Apps Script deployment.
const EXPECTED_SHEET: Record<LeadType, string> = {
  delegate: "Delegate Leads",
  sponsorship: "Sponsorship Leads",
  speaker: "Speaker Nominations",
};

// Shared Google Sheets configuration
function getGoogleSheetsConfig() {
  const url = process.env.DUBAI_GOOGLE_SCRIPT_URL?.trim();
  const token = process.env.DUBAI_GOOGLE_SCRIPT_SECRET?.trim();

  if (!url) {
    throw new Error("DUBAI_GOOGLE_SCRIPT_URL is missing");
  }

  if (!token) {
    throw new Error("DUBAI_GOOGLE_SCRIPT_SECRET is missing");
  }

  if (!url.endsWith("/exec")) {
    throw new Error(
      "Invalid Google Apps Script URL. Use the deployed /exec URL."
    );
  }

  return { url, token };
}

// Shared function to save leads
async function saveLead(
  data: object,
  type: LeadType
): Promise<GoogleSheetsResponse> {
  const { url, token } = getGoogleSheetsConfig();

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...data,
      type,
      token,
    }),
    redirect: "follow",
    cache: "no-store",
  });

  const responseText = await response.text();

  console.log("Google Sheets HTTP status:", response.status);
  console.log("Google Sheets response:", responseText);

  let result: GoogleSheetsResponse;

  try {
    result = JSON.parse(responseText);
  } catch {
    throw new Error(
      "Google Apps Script returned an invalid response: " +
        responseText.slice(0, 300)
    );
  }

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Unable to save lead to Google Sheets"
    );
  }

  // Guard against an outdated deployment writing to the wrong tab
  if (result.sheet !== EXPECTED_SHEET[type]) {
    throw new Error(
      `Lead saved to "${result.sheet}" but expected "${EXPECTED_SHEET[type]}". ` +
        `Redeploy the Apps Script as a new version. (script version: ${
          result.version ?? "unknown"
        })`
    );
  }

  return result;
}

// Delegate registration
export async function appendDelegateLead(
  data: DelegateLead
): Promise<GoogleSheetsResponse> {
  return saveLead(data, "delegate");
}

// Sponsorship enquiry
export async function appendSponsorshipLead(
  lead: SponsorshipLead
): Promise<GoogleSheetsResponse> {
  return saveLead(lead, "sponsorship");
}

// Speaker nomination
export async function appendSpeakerNominationLead(
  lead: SpeakerNominationLead
): Promise<GoogleSheetsResponse> {
  return saveLead(lead, "speaker");
}