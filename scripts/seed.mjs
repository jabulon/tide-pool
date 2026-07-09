#!/usr/bin/env node
// One-off seed script for Tide Pool Meditation.
// Mints the Wix API token in-process (never logged) and drives REST calls to
// install apps, create CMS collections, seed Bookings/Blog/CMS/Forms content.
//
// Usage: node scripts/seed.mjs <step>
//   steps: apps | cms-collections | cms-seed | bookings-staff | bookings-services
//          bookings-sessions | blog | forms | verify | all

import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const wixConfig = JSON.parse(readFileSync(new URL("../wix.config.json", import.meta.url)));
const SITE_ID = wixConfig.siteId;

let TOKEN;
function getToken() {
  if (TOKEN) return TOKEN;
  TOKEN = execSync(`npx @wix/cli@latest token --site "${SITE_ID}"`, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  }).trim();
  return TOKEN;
}

async function api(method, path, body) {
  const res = await fetch(`https://www.wixapis.com${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "wix-site-id": SITE_ID,
      "Content-Type": "application/json",
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  return { ok: res.ok, status: res.status, json };
}

const seedContent = JSON.parse(
  readFileSync("/private/tmp/claude-501/-Users-elia-git-tide-pool/67555c11-aa93-4e50-ba12-92312aa3539e/scratchpad/seed-content.json", "utf8"),
);

// ── Step: install apps ──────────────────────────────────────────────────────
const APP_IDS = {
  bookings: "13d21c63-b5ec-5912-8397-c3a5ddb27a97",
  blog: "14bcded7-0066-7c35-14d7-466cb3f09103",
  forms: "225dd912-7dea-4738-8688-4b8c6955ffc2",
};

async function installApps() {
  for (const [name, appDefId] of Object.entries(APP_IDS)) {
    const result = await api("POST", "/apps-installer-service/v1/app-instance/install", {
      tenant: { tenantType: "SITE", id: SITE_ID },
      appInstance: { appDefId },
    });
    console.log(`install ${name}:`, result.status, result.ok ? "ok" : JSON.stringify(result.json).slice(0, 300));
  }
}

// ── Step: CMS collections ───────────────────────────────────────────────────
const COLLECTIONS = [
  {
    id: "MeditationSession",
    displayName: "Meditation Session",
    fields: [
      { key: "title", displayName: "Title", type: "TEXT" },
      { key: "date", displayName: "Date", type: "TEXT" },
      { key: "dawnTime", displayName: "Dawn Time", type: "TEXT" },
      { key: "tideState", displayName: "Tide State", type: "TEXT" },
      { key: "duration", displayName: "Duration", type: "NUMBER" },
      { key: "spotsRemaining", displayName: "Spots Remaining", type: "NUMBER" },
      { key: "seasonTag", displayName: "Season Tag", type: "TEXT" },
      { key: "description", displayName: "Description", type: "TEXT" },
    ],
  },
  {
    id: "Testimonial",
    displayName: "Testimonial",
    fields: [
      { key: "name", displayName: "Name", type: "TEXT" },
      { key: "sessionsAttended", displayName: "Sessions Attended", type: "NUMBER" },
      { key: "quote", displayName: "Quote", type: "TEXT" },
    ],
  },
  {
    id: "OriginStory",
    displayName: "Origin Story",
    fields: [
      { key: "heading", displayName: "Heading", type: "TEXT" },
      { key: "body", displayName: "Body", type: "TEXT" },
    ],
  },
  {
    id: "FaqItem",
    displayName: "FAQ Item",
    fields: [
      { key: "question", displayName: "Question", type: "TEXT" },
      { key: "answer", displayName: "Answer", type: "TEXT" },
    ],
  },
];

async function createCollections() {
  for (const collection of COLLECTIONS) {
    const result = await api("POST", "/wix-data/v2/collections", { collection });
    console.log(`collection ${collection.id}:`, result.status, result.ok ? "ok" : JSON.stringify(result.json).slice(0, 300));
  }
}

async function fixCollectionPermissions() {
  for (const collection of COLLECTIONS) {
    const result = await api("PATCH", `/wix-data/v2/collections/${collection.id}`, {
      dataCollection: {
        id: collection.id,
        permissions: { insert: "ADMIN", update: "ADMIN", remove: "ADMIN", read: "ANYONE" },
      },
      fieldMask: { paths: ["permissions"] },
    });
    console.log(`permissions ${collection.id}:`, result.status, result.ok ? "ok" : JSON.stringify(result.json).slice(0, 300));
  }
}

async function seedCms() {
  const inserts = [
    ...seedContent.sessions.map((s) => ({ collectionId: "MeditationSession", data: s })),
    ...seedContent.testimonials.map((t) => ({ collectionId: "Testimonial", data: t })),
    [{ collectionId: "OriginStory", data: seedContent.originStory }][0],
    ...seedContent.faq.map((f) => ({ collectionId: "FaqItem", data: f })),
  ];
  for (const item of inserts) {
    const result = await api("POST", "/wix-data/v2/items", {
      dataCollectionId: item.collectionId,
      dataItem: { data: item.data },
    });
    console.log(`insert ${item.collectionId} "${item.data.title ?? item.data.name ?? item.data.heading ?? item.data.question}":`, result.status, result.ok ? "ok" : JSON.stringify(result.json).slice(0, 300));
  }
}

// ── Step: bookings staff ────────────────────────────────────────────────────
async function getOrCreateStaff() {
  const query = await api("POST", "/bookings/v1/staff-members/query", { query: {} });
  const existing = (query.json?.staffMembers ?? []).find((s) => s.name === "Nia Pascoe");
  if (existing) {
    console.log("staff Nia Pascoe: exists", existing.resourceId);
    return existing.resourceId;
  }
  const result = await api("POST", "/bookings/v1/staff-members", {
    staffMember: {
      name: "Nia Pascoe",
      description: "Founder and lead guide. Former physiotherapist; leads every dawn session at Sennen Cove.",
    },
  });
  console.log("staff Nia Pascoe:", result.status, result.ok ? result.json?.staffMember?.resourceId : JSON.stringify(result.json).slice(0, 300));
  return result.json?.staffMember?.resourceId;
}

// ── Step: bookings services ─────────────────────────────────────────────────
async function createServices() {
  const staffResourceId = await getOrCreateStaff();
  if (!staffResourceId) {
    console.error("No staff resourceId — aborting service creation");
    return;
  }

  const dawnSession = await api("POST", "/_api/bookings/v2/services", {
    service: {
      type: "CLASS",
      name: "Dawn Session",
      tagLine: "Guided dawn meditation, timed to the ocean's rhythm",
      description:
        "A guided group meditation at first light on the clifftop above Sennen Cove, breathing paced to the live wave sets below. Sessions run 45-60 minutes depending on season. Winter sessions include blankets and ginger tea.",
      defaultCapacity: 10,
      onlineBooking: { enabled: true, requireManualApproval: false, allowMultipleRequests: false },
      schedule: { availabilityConstraints: { sessionDurations: [45, 50, 55, 60] } },
      payment: {
        rateType: "NO_FEE",
        options: { online: false, inPerson: true, deposit: false, pricingPlan: false },
      },
      locations: [{ type: "BUSINESS" }],
      staffMemberIds: [staffResourceId],
    },
  });
  console.log(
    "service Dawn Session:",
    dawnSession.status,
    dawnSession.ok
      ? { id: dawnSession.json?.service?._id, slug: dawnSession.json?.service?.mainSlug?.name, scheduleId: dawnSession.json?.service?.schedule?.id }
      : JSON.stringify(dawnSession.json).slice(0, 500),
  );

  const privateSession = await api("POST", "/_api/bookings/v2/services", {
    service: {
      type: "APPOINTMENT",
      name: "Private Session",
      tagLine: "A dedicated dawn slot for one to four people",
      description:
        "The same shelter, the same tide, the same seven-second cycle — booked directly for your own group of up to four, rather than joining a scheduled session.",
      defaultCapacity: 1,
      onlineBooking: { enabled: true, requireManualApproval: false, allowMultipleRequests: false },
      schedule: { availabilityConstraints: { sessionDurations: [45] } },
      payment: {
        rateType: "NO_FEE",
        options: { online: false, inPerson: true, deposit: false, pricingPlan: false },
      },
      locations: [{ type: "BUSINESS" }],
      staffMemberIds: [staffResourceId],
    },
  });
  console.log(
    "service Private Session:",
    privateSession.status,
    privateSession.ok
      ? { id: privateSession.json?.service?._id, slug: privateSession.json?.service?.mainSlug?.name }
      : JSON.stringify(privateSession.json).slice(0, 500),
  );

  return { dawnSession: dawnSession.json?.service, privateSession: privateSession.json?.service };
}

// ── Step: CLASS calendar events (one per group session) ────────────────────
async function createSessionEvents() {
  const staffResourceId = await getOrCreateStaff();
  const query = await api("POST", "/_api/bookings/v2/services/query", {
    query: { filter: { name: "Dawn Session" } },
  });
  const dawnService = query.json?.services?.[0];
  if (!dawnService) {
    console.error("Dawn Session service not found — run bookings-services first");
    return;
  }
  const scheduleId = dawnService.schedule?.id;
  console.log("Using Dawn Session scheduleId:", scheduleId);

  const groupSessions = seedContent.sessions.filter((s) => !s.title.startsWith("Private Session"));
  for (const session of groupSessions) {
    const [h, m] = session.dawnTime.split(":").map(Number);
    const startLocal = `${session.date}T${session.dawnTime}:00`;
    const endDate = new Date(Date.UTC(2000, 0, 1, h, m));
    endDate.setMinutes(endDate.getMinutes() + session.duration);
    const endLocal = `${session.date}T${String(endDate.getUTCHours()).padStart(2, "0")}:${String(endDate.getUTCMinutes()).padStart(2, "0")}:00`;

    const result = await api("POST", "/calendar/v3/events", {
      event: {
        scheduleId,
        type: "CLASS",
        title: session.title,
        start: { localDate: startLocal },
        end: { localDate: endLocal },
        resources: [{ id: staffResourceId, permissionRole: "WRITER" }],
        totalCapacity: session.spotsRemaining,
      },
    });
    console.log(`event ${session.title} (${session.date}):`, result.status, result.ok ? "ok" : JSON.stringify(result.json).slice(0, 300));
  }
}

// ── Step: blog posts ─────────────────────────────────────────────────────────
function textNode(id, text) {
  return { type: "TEXT", id, nodes: [], textData: { text, decorations: [] } };
}
function paragraphNode(id, text) {
  return { type: "PARAGRAPH", id, nodes: [textNode("", text)], paragraphData: {} };
}

async function seedBlog() {
  const membersResult = await api("GET", "/members/v1/members?paging.limit=1");
  const memberId = membersResult.json?.members?.[0]?.id ?? membersResult.json?.members?.[0]?._id;
  if (!memberId) {
    console.error("No member found for blog author — cannot seed blog posts", JSON.stringify(membersResult.json).slice(0, 300));
    return;
  }
  console.log("blog author memberId:", memberId);

  const draftPosts = seedContent.blogPosts.map((post, i) => ({
    title: post.title,
    memberId,
    richContent: {
      nodes: [
        paragraphNode(`p-${i}-1`, post.excerpt),
        paragraphNode(`p-${i}-2`, `Filed under ${post.category}. Published ${post.date}.`),
      ],
    },
  }));

  const result = await api("POST", "/blog/v3/bulk/draft-posts/create", { draftPosts, publish: true });
  console.log("blog bulk create:", result.status, result.ok ? JSON.stringify(result.json).slice(0, 400) : JSON.stringify(result.json).slice(0, 500));
}

// ── Step: contact form ──────────────────────────────────────────────────────
async function createContactForm() {
  const fieldIds = {
    name: "f1a1a1a1-0000-4000-8000-000000000001",
    email: "f1a1a1a1-0000-4000-8000-000000000002",
    preferredSessionType: "f1a1a1a1-0000-4000-8000-000000000003",
    experienceLevel: "f1a1a1a1-0000-4000-8000-000000000004",
    message: "f1a1a1a1-0000-4000-8000-000000000005",
    submit: "f1a1a1a1-0000-4000-8000-000000000006",
  };

  const created = await api("POST", "/form-schema-service/v4/forms", {
    form: {
      name: "Contact Form",
      namespace: "wix.form_app.form",
      enabled: true,
      spamFilterProtectionLevel: "ADVANCED",
      formFields: [
        {
          id: fieldIds.name,
          hidden: false,
          identifier: "CONTACTS_FIRST_NAME",
          fieldType: "INPUT",
          inputOptions: {
            target: "name",
            pii: true,
            required: true,
            inputType: "STRING",
            stringOptions: { componentType: "TEXT_INPUT", textInputOptions: { label: "Name", showLabel: true } },
          },
        },
        {
          id: fieldIds.email,
          hidden: false,
          identifier: "CONTACTS_EMAIL",
          fieldType: "INPUT",
          inputOptions: {
            target: "email",
            pii: true,
            required: true,
            inputType: "STRING",
            stringOptions: { validation: { format: "EMAIL", enum: [] }, componentType: "TEXT_INPUT", textInputOptions: { label: "Email", showLabel: true } },
          },
        },
        {
          id: fieldIds.preferredSessionType,
          hidden: false,
          identifier: "PREFERRED_SESSION_TYPE",
          fieldType: "INPUT",
          inputOptions: {
            target: "preferred_session_type",
            pii: false,
            required: false,
            inputType: "STRING",
            stringOptions: {
              componentType: "DROPDOWN",
              dropdownOptions: {
                label: "Session interest",
                options: [
                  { id: "f1a1a1a1-1000-4000-8000-000000000001", value: "group", label: "Morning group practice" },
                  { id: "f1a1a1a1-1000-4000-8000-000000000002", value: "private", label: "Private 1:1 session" },
                  { id: "f1a1a1a1-1000-4000-8000-000000000003", value: "other", label: "General inquiry" },
                ],
              },
            },
          },
        },
        {
          id: fieldIds.experienceLevel,
          hidden: false,
          identifier: "EXPERIENCE_LEVEL",
          fieldType: "INPUT",
          inputOptions: {
            target: "experience_level",
            pii: false,
            required: false,
            inputType: "STRING",
            stringOptions: {
              componentType: "DROPDOWN",
              dropdownOptions: {
                label: "Experience level",
                options: [
                  { id: "f1a1a1a1-2000-4000-8000-000000000001", value: "first_time", label: "First time" },
                  { id: "f1a1a1a1-2000-4000-8000-000000000002", value: "some_experience", label: "Some experience" },
                  { id: "f1a1a1a1-2000-4000-8000-000000000003", value: "regular", label: "Regular practitioner" },
                ],
              },
            },
          },
        },
        {
          id: fieldIds.message,
          hidden: false,
          identifier: "TEXT_AREA",
          fieldType: "INPUT",
          inputOptions: {
            target: "message",
            pii: false,
            required: false,
            inputType: "STRING",
            stringOptions: { componentType: "TEXT_INPUT", textInputOptions: { label: "Message", showLabel: true } },
          },
        },
        {
          id: fieldIds.submit,
          hidden: false,
          identifier: "SUBMIT_BUTTON",
          fieldType: "DISPLAY",
          displayOptions: { displayFieldType: "PAGE_NAVIGATION", pageNavigationOptions: { submitText: "Send message" } },
        },
      ],
      steps: [
        {
          id: "f1a1a1a1-3000-4000-8000-000000000001",
          name: "Page 1",
          hidden: false,
          layout: {
            large: {
              items: [
                { fieldId: fieldIds.name, row: 0, column: 0, width: 6, height: 1 },
                { fieldId: fieldIds.email, row: 0, column: 6, width: 6, height: 1 },
                { fieldId: fieldIds.preferredSessionType, row: 1, column: 0, width: 6, height: 1 },
                { fieldId: fieldIds.experienceLevel, row: 1, column: 6, width: 6, height: 1 },
                { fieldId: fieldIds.message, row: 2, column: 0, width: 12, height: 1 },
                { fieldId: fieldIds.submit, row: 3, column: 0, width: 12, height: 1 },
              ],
            },
          },
        },
      ],
      submitSettings: {
        submitSuccessAction: "THANK_YOU_MESSAGE",
        thankYouMessageOptions: {
          durationInSeconds: 8,
          richContent: {
            nodes: [
              paragraphNode("thanks-1", "Noted. We will send you the meeting point and what to bring before your session."),
            ],
          },
        },
      },
    },
  });

  console.log("form create:", created.status, created.ok ? created.json?.form?.id : JSON.stringify(created.json).slice(0, 500));
  const formId = created.json?.form?.id;
  const revision = created.json?.form?.revision;
  if (!formId) return;

  const patched = await api("PATCH", `/form-schema-service/v4/forms/${formId}`, {
    form: {
      revision,
      postSubmissionTriggers: {
        upsertContact: {
          fieldsMapping: {
            name: { contactField: "FIRST_NAME" },
            email: { contactField: "EMAIL", emailInfo: { tag: "UNTAGGED" } },
          },
          labels: [],
        },
      },
    },
  });
  console.log("form patch triggers:", patched.status, patched.ok ? "ok" : JSON.stringify(patched.json).slice(0, 500));
  console.log("FORM_ID:", formId);
}

async function status() {
  const cmsCounts = {};
  for (const c of COLLECTIONS) {
    const r = await api("POST", "/wix-data/v2/items/query", { dataCollectionId: c.id, query: { paging: { limit: 100 } } });
    cmsCounts[c.id] = r.json?.dataItems?.length ?? r.json?.items?.length ?? JSON.stringify(r.json).slice(0, 200);
  }
  console.log("CMS counts:", cmsCounts);

  const services = await api("POST", "/_api/bookings/v2/services/query", { query: {} });
  console.log("Services:", (services.json?.services ?? []).map((s) => ({ name: s.name, id: s.id, type: s.type })));

  const events = await api("POST", "/calendar/v3/events/query", { query: { filter: {} }, });
  console.log("Calendar events count:", events.json?.events?.length, events.ok ? "" : JSON.stringify(events.json).slice(0,300));

  const posts = await api("POST", "/blog/v3/posts/query", { query: { paging: { limit: 100 } } });
  console.log("Blog posts:", (posts.json?.posts ?? []).map((p) => p.title));

  const forms = await api("POST", "/form-schema-service/v4/forms/query", { query: { paging: { limit: 20 } } });
  console.log("Forms:", (forms.json?.forms ?? []).map((f) => ({ id: f.id, name: f.name })));
}

const STEP = process.argv[2];
const steps = {
  apps: installApps,
  "cms-collections": createCollections,
  "cms-seed": seedCms,
  "bookings-staff": getOrCreateStaff,
  "bookings-services": createServices,
  "bookings-sessions": createSessionEvents,
  blog: seedBlog,
  forms: createContactForm,
  status,
  inspectRaw,
  wipeAll,
  listLeftoverEvents,
  patchExistingForm,
  "fix-permissions": fixCollectionPermissions,
};

if (!STEP) {
  console.error("Usage: node scripts/seed.mjs <step> — known steps:", Object.keys(steps));
  process.exit(1);
} else if (steps[STEP]) {
  await steps[STEP]();
} else {
  console.error("Unknown step:", STEP, "known:", Object.keys(steps));
  process.exit(1);
}

async function inspectRaw() {
  const r = await api("POST", "/wix-data/v2/items/query", { dataCollectionId: "OriginStory", query: { paging: { limit: 5 } } });
  console.log(JSON.stringify(r.json, null, 2).slice(0, 1500));
  const s = await api("POST", "/_api/bookings/v2/services/query", { query: { paging: { limit: 2 } } });
  console.log(JSON.stringify(s.json, null, 2).slice(0, 1500));
  const ev = await api("POST", "/calendar/v3/events/query", { query: { filter: {}, paging: { limit: 2 } } });
  console.log(JSON.stringify(ev.json, null, 2).slice(0, 1000));
  const p = await api("POST", "/blog/v3/posts/query", { query: { paging: { limit: 2 } } });
  console.log(JSON.stringify(p.json, null, 2).slice(0, 1000));
  const f = await api("GET", "/form-schema-service/v4/forms");
  console.log("forms GET:", JSON.stringify(f.json).slice(0,500));
}

// ── Cleanup: wipe everything this script created, for a clean reseed ───────
// User-authorized one-off cleanup of the duplicate seed data created by an
// accidental double-run of this script (see conversation) — not a general
// destructive helper, only ever intended to run once against fresh seed data.
async function patchExistingForm() {
  const forms = await api("POST", "/form-schema-service/v4/forms/query", {
    query: { paging: { limit: 20 } },
    namespace: "wix.form_app.form",
  });
  const form = (forms.json?.forms ?? []).find((f) => f.name === "Contact Form");
  if (!form) {
    console.error("Contact Form not found");
    return;
  }
  const patched = await api("PATCH", `/form-schema-service/v4/forms/${form.id}`, {
    form: {
      revision: form.revision,
      postSubmissionTriggers: {
        upsertContact: {
          fieldsMapping: {
            name: { contactField: "FIRST_NAME" },
            email: { contactField: "EMAIL", emailInfo: { tag: "UNTAGGED" } },
          },
          labels: [],
        },
      },
    },
  });
  console.log("patch existing form:", patched.status, patched.ok ? "ok" : JSON.stringify(patched.json).slice(0, 500));
  console.log("FORM_ID:", form.id);
}

async function listLeftoverEvents() {
  const events = await api("POST", "/calendar/v3/events/query", { query: { filter: {}, paging: { limit: 100 } } });
  const first = events.json?.events?.[0];
  if (!first) {
    console.log("no leftover events");
    return;
  }
  console.log("full event:", JSON.stringify(first));
  const single = await api("GET", `/calendar/v3/events/${first.id}`);
  console.log("GET single:", single.status, JSON.stringify(single.json).slice(0, 1000));
}

async function wipeAll() {
  const events = await api("POST", "/calendar/v3/events/query", { query: { filter: {}, paging: { limit: 100 } } });
  for (const ev of events.json?.events ?? []) {
    const r = await api("DELETE", `/calendar/v3/events/${ev.id}`);
    console.log("delete event", ev.title, ev.id, r.status);
  }

  const services = await api("POST", "/_api/bookings/v2/services/query", { query: { paging: { limit: 100 } } });
  for (const s of services.json?.services ?? []) {
    const r = await api("DELETE", `/_api/bookings/v2/services/${s.id}`);
    console.log("delete service", s.name, s.id, r.status, r.ok ? "" : JSON.stringify(r.json).slice(0, 200));
  }

  const posts = await api("POST", "/blog/v3/posts/query", { query: { paging: { limit: 100 } } });
  for (const p of posts.json?.posts ?? []) {
    const r = await api("DELETE", `/blog/v3/posts/${p.id}`);
    console.log("delete post", p.title, p.id, r.status);
  }

  for (const c of COLLECTIONS) {
    const items = await api("POST", "/wix-data/v2/items/query", { dataCollectionId: c.id, query: { paging: { limit: 100 } } });
    const ids = (items.json?.dataItems ?? []).map((i) => i.id);
    if (ids.length) {
      const r = await api("POST", "/wix-data/v2/bulk/items/remove", { dataCollectionId: c.id, dataItemIds: ids });
      console.log("bulk remove", c.id, ids.length, r.status);
    }
  }

  const forms = await api("POST", "/form-schema-service/v4/forms/query", {
    query: { paging: { limit: 100 } },
    namespace: "wix.form_app.form",
  });
  console.log("forms found for delete:", (forms.json?.forms ?? []).length, forms.ok ? "" : JSON.stringify(forms.json).slice(0, 300));
  for (const f of forms.json?.forms ?? []) {
    const r = await api("DELETE", `/form-schema-service/v4/forms/${f._id ?? f.id}`);
    console.log("delete form", f.name, f._id ?? f.id, r.status);
  }
}
