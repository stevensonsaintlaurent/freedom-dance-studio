import { useRef, useState } from "react";
import { toast } from "react-toastify";

const STUDIO_NAME = "Freedom Dance Studio";
const API_URL = "https://api.web3forms.com/submit";

// Normalize field names for consistent matching.
const normalize = (value = "") =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

// Convert technical field names into readable labels.
const formatLabel = (value = "") => {
  const labels = {
    fullname: "Full Name",
    email: "Email Address",
    phone: "Phone Number",
    level: "Dance Experience",
    bookingtype: "Booking Type",
    bookingreference: "Booking Reference",
    eventprice: "Event Price",
    rentaldate: "Rental Date",
    starttime: "Start Time",
    endtime: "End Time",
    eventtype: "Event Type",
    numberofguests: "Number of Guests",
    studiopoliciesagreement: "Studio Policies",
    photovideorelease: "Photo & Video Release",
  };

  return (
    labels[normalize(value)] ||
    value
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replace(/[_-]/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
  );
};

// Format dates without timezone-related date changes.
const formatDate = (value) => {
  if (!value) return "";

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(`${value}T12:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Safely parse selected classes.
const parseClasses = (value) => {
  try {
    const parsed = JSON.parse(value || "[]");

    return Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item === "object")
      : [];
  } catch {
    return [];
  }
};

// Ignore empty fields and placeholder values.
const hasValue = (value) => {
  if (typeof value !== "string") return false;

  return ![
    "",
    "null",
    "undefined",
    "n/a",
    "see selected classes below",
    "see individual class prices",
  ].includes(value.trim().toLowerCase());
};

// Determine the type of website submission.
const getBookingTitle = (bookingType, classes) => {
  const type = normalize(bookingType);

  if (type.includes("rental")) {
    return "Studio Rental Inquiry";
  }

  if (type.includes("private")) {
    return "Private Lesson Request";
  }

  if (type.includes("membership")) {
    return "Membership Inquiry";
  }

  if (type.includes("instructor") || type.includes("application")) {
    return "Instructor / Application Inquiry";
  }

  if (
    type.includes("event") ||
    type.includes("workshop") ||
    type.includes("social") ||
    type.includes("concert")
  ) {
    return "Event Registration";
  }

  if (classes.length || type.includes("class")) {
    return "Dance Class Registration";
  }

  if (type.includes("contact")) {
    return "General Contact Inquiry";
  }

  return bookingType || "Website Inquiry";
};

// Create a professional, readable notification.
const buildNotification = (formData) => {
  const fields = new Map();

  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string") continue;

    const normalizedKey = normalize(key);

    if (!fields.has(normalizedKey)) {
      fields.set(normalizedKey, {
        label: key,
        values: [],
      });
    }

    if (hasValue(value)) {
      fields.get(normalizedKey).values.push(value.trim());
    }
  }

  const get = (...keys) => {
    for (const key of keys) {
      const value = fields.get(normalize(key))?.values.join(", ");

      if (hasValue(value)) return value;
    }

    return "";
  };

  const fullName =
    get("fullName", "name", "customerName") ||
    [get("firstName"), get("lastName")].filter(Boolean).join(" ") ||
    "Website Visitor";

  const email = get("email", "emailAddress");
  const phone = get("phone", "phoneNumber", "telephone");

  const bookingType = get("bookingType", "form_type");

  const classes = parseClasses(get("selectedClassesJson"));

  const title = getBookingTitle(bookingType, classes);

  const subject = `${STUDIO_NAME} | ${title} | ${fullName}`
    .replace(/[\r\n]+/g, " ")
    .slice(0, 200);

  const sections = [];

  const addSection = (heading, rows) => {
    const validRows = rows.filter(Boolean);

    if (validRows.length) {
      sections.push(`${heading}\n${"-".repeat(40)}\n${validRows.join("\n")}`);
    }
  };

  const line = (label, value) => (hasValue(value) ? `${label}: ${value}` : "");

  // Customer information.
  addSection("CUSTOMER INFORMATION", [
    line("Full Name", fullName),
    line("Email Address", email),
    line("Phone Number", phone),
    line("Dance Experience", get("level", "experience")),
  ]);

  // Booking information.
  addSection("BOOKING INFORMATION", [
    line("Request Type", title),
    line("Booking Reference", get("bookingReference")),
    line("Location", get("location")),
    !classes.length && line("Date", formatDate(get("date", "day"))),
    !classes.length && line("Time", get("time")),
    !classes.length && line("Instructor", get("instructor")),
    !classes.length && line("Dance Style", get("dance")),
  ]);

  // Multiple dance class registrations.
  if (classes.length) {
    const classDetails = classes.map((item, index) => {
      return [
        `CLASS ${index + 1}: ${item.dance || "Dance Class"}`,
        line("Date", formatDate(item.date)),
        line("Time", item.time),
        line("Instructor", item.instructor),
        line("Level", item.level),
        line("Regular Price", item.price),
      ]
        .filter(Boolean)
        .join("\n");
    });

    addSection(
      "SELECTED DANCE CLASSES",
      classDetails.map((details) => `${details}\n`),
    );

    // Calculate a regular total only for valid USD prices.
    const prices = classes.map((item) => {
      const value = String(item.price ?? "").trim();

      if (!/^\$?\d+(\.\d{1,2})?$/.test(value)) {
        return null;
      }

      return Math.round(Number(value.replace("$", "")) * 100);
    });

    const validPrices = prices.every(
      (price) => price !== null && Number.isFinite(price),
    );

    const total = validPrices
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(prices.reduce((sum, price) => sum + price, 0) / 100)
      : "";

    addSection("REGISTRATION SUMMARY", [
      `Total Classes: ${classes.length}`,
      line("Regular Total", total),
      "First-Class Promotion: Subject to eligibility",
      "Payment Status: Not verified by this submission",
    ]);
  } else {
    // Fallback if a class form does not provide valid JSON.
    addSection("CLASS SELECTION", [
      get("selectedClasses", "classSummary"),
      line("Class Count", get("classCount")),
    ]);
  }

  // Events, workshops and socials.
  addSection("EVENT INFORMATION", [
    line("Event Name", get("event", "eventName")),
    line("Event Type", get("eventType")),
    line("Event Details", get("eventHighlight")),
    line("Description", get("eventDescription")),
    line("Event Price", get("eventPrice")),
  ]);

  // Studio rentals.
  addSection("STUDIO RENTAL INFORMATION", [
    line("Rental Date", formatDate(get("rentalDate"))),
    line("Start Time", get("startTime")),
    line("End Time", get("endTime")),
    line("Duration", get("duration", "hours")),
    line("Number of Guests", get("numberOfGuests", "guests")),
    line("Rental Purpose", get("rentalPurpose", "purpose")),
    line("Rental Price", get("rentalPrice")),
  ]);

  // Customer message.
  addSection("CUSTOMER MESSAGE", [get("message", "comments", "notes")]);

  // Agreements.
  addSection("CUSTOMER AGREEMENTS", [
    line("Studio Policies", get("studioPoliciesAgreement")),
    line("Photo & Video Release", get("photoVideoRelease")),
    line("Terms & Conditions", get("termsAgreement")),
  ]);

  // Fields already processed or reserved by Web3Forms.
  const excludedFields = new Set(
    [
      "access_key",
      "subject",
      "from_name",
      "replyto",
      "redirect",
      "botcheck",
      "apikey",
      "h-captcha-response",
      "g-recaptcha-response",
      "cf-turnstile-response",
      "fullName",
      "name",
      "customerName",
      "firstName",
      "lastName",
      "email",
      "emailAddress",
      "phone",
      "phoneNumber",
      "telephone",
      "level",
      "experience",
      "bookingType",
      "form_type",
      "bookingReference",
      "location",
      "date",
      "day",
      "time",
      "instructor",
      "dance",
      "selectedClasses",
      "selectedClassesJson",
      "classSummary",
      "classCount",
      "event",
      "eventName",
      "eventType",
      "eventHighlight",
      "eventDescription",
      "eventPrice",
      "rentalDate",
      "startTime",
      "endTime",
      "duration",
      "hours",
      "numberOfGuests",
      "guests",
      "rentalPurpose",
      "purpose",
      "rentalPrice",
      "message",
      "comments",
      "notes",
      "studioPoliciesAgreement",
      "photoVideoRelease",
      "termsAgreement",
    ].map(normalize),
  );

  // Never include credentials or payment-card information.
  const isSensitive = (key) =>
    /password|secret|token|cardnumber|cvv|cvc|creditcard|ssn|socialsecurity/i.test(
      key,
    );

  // Support future forms without modifying this hook.
  const additionalDetails = [];

  for (const [key, field] of fields.entries()) {
    if (excludedFields.has(key) || isSensitive(key)) {
      continue;
    }

    const value = field.values.join(", ");

    if (!hasValue(value)) continue;

    additionalDetails.push(
      `${formatLabel(field.label)}: ${
        key.endsWith("date") ? formatDate(value) : value
      }`,
    );
  }

  addSection("ADDITIONAL INFORMATION", additionalDetails);

  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "long",
    timeStyle: "short",
  });

  const message = [
    STUDIO_NAME.toUpperCase(),
    title.toUpperCase(),
    "",
    "A new request has been received through our website.",
    "",
    ...sections.map((section) => `${section}\n`),
    "----------------------------------------",
    `Submitted: ${submittedAt} (Las Vegas time)`,
    "Source: Freedom Dance Studio Website",
    "Website: https://vegasfreedomdancestudio.com",
    "",
    "This is an automated notification.",
    "Please contact the customer to confirm their request.",
  ].join("\n");

  return {
    subject,
    message,
    fullName,
    email,
  };
};

const useOnSubmit = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Prevent accidental duplicate submissions.
  const submittingRef = useRef(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) {
      return { success: false, duplicate: true };
    }

    const form = event.currentTarget;

    submittingRef.current = true;
    setIsLoading(true);
    setSubmitted(false);

    try {
      const accessKey = import.meta.env.VITE_ACCESS_KEY;

      if (!accessKey) {
        throw new Error("The submission service is not configured.");
      }

      const originalFormData = new FormData(form);

      const notification = buildNotification(originalFormData);

      // Create a clean payload instead of sending raw fields.
      const payload = new FormData();

      payload.set("access_key", accessKey);
      payload.set("subject", notification.subject);
      payload.set("from_name", STUDIO_NAME);
      payload.set("message", notification.message);

      // Reply directly to the customer from the email.
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notification.email)) {
        payload.set("email", notification.email);
        payload.set("replyto", notification.email);
      }

      // Preserve existing spam-protection fields.
      const securityFields = [
        "botcheck",
        "h-captcha-response",
        "g-recaptcha-response",
        "cf-turnstile-response",
      ];

      securityFields.forEach((key) => {
        if (originalFormData.has(key)) {
          payload.set(key, originalFormData.get(key));
        }
      });

      // Preserve attachments if supported by your plan.
      for (const [key, value] of originalFormData.entries()) {
        if (value instanceof File && value.size > 0) {
          payload.append(key, value);
        }
      }

      const response = await fetch(API_URL, {
        method: "POST",
        body: payload,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to submit your request.");
      }

      toast.success("Thank you! Your request has been submitted successfully.");

      setSubmitted(true);
      form.reset();

      return {
        success: true,
        data,
      };
    } catch (error) {
      toast.error(error.message || "Something went wrong. Please try again.");

      return {
        success: false,
        error,
      };
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  return {
    onSubmit,
    isLoading,
    hidden: isLoading,
    submitted,
  };
};

export default useOnSubmit;
