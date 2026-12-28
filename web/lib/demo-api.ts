import { YEAR_TOTAL } from "@/lib/home-sample";
import { NextResponse } from "next/server";
import providers from "./demo-providers.json";

/** Sample answers for the demonstration (see lib/demo.ts). People and companies are made up. Dates follow today. */
const DAY = 86_400_000;
const HOUR = 3_600_000;
const ago = (days: number, hours = 0) => new Date(Date.now() - days * DAY - hours * HOUR);
const at = (days: number, hours = 0) => ago(days, hours).toISOString();
const day = (days: number) => ago(days).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });

/** What each role may do; the same table as the API (api/src/modules/auth/domain/permission.ts). */
const ROLES: Record<string, string[]> = {
  "admin": [
    "credits.view",
    "credits.manage",
    "webhooks.view",
    "webhooks.manage",
    "integrations.view",
    "integrations.manage",
    "api_keys.manage",
    "settings.manage",
    "billing.view",
    "billing.payments.view",
    "billing.manage",
    "nfse.companies.view",
    "nfse.companies.manage",
    "nfse.certificates.view",
    "nfse.certificates.manage",
    "nfse.invoices.view",
    "nfse.invoices.issue",
    "nfe.documents.view",
    "nfe.documents.issue",
    "nfe.documents.manage"
  ],
  "developer": [
    "credits.view",
    "webhooks.view",
    "webhooks.manage",
    "integrations.view",
    "integrations.manage",
    "api_keys.manage",
    "billing.view",
    "billing.payments.view",
    "nfse.companies.view",
    "nfse.companies.manage",
    "nfse.certificates.view",
    "nfse.invoices.view",
    "nfse.invoices.issue",
    "nfe.documents.view",
    "nfe.documents.issue",
    "nfe.documents.manage"
  ],
  "billing": [
    "credits.view",
    "credits.manage",
    "webhooks.view",
    "billing.view",
    "billing.payments.view",
    "billing.manage",
    "nfse.companies.view",
    "nfse.invoices.view",
    "nfe.documents.view"
  ],
  "viewer": [
    "credits.view",
    "billing.view",
    "nfse.companies.view",
    "nfse.invoices.view",
    "nfe.documents.view"
  ]
};
const PERMISSIONS = ROLES.admin.filter((permission) => !/^(billing|credits|nfe)\./.test(permission));

const session = () => ({
  status: "authenticated",
  context: { authUserId: "demo", activeTenantId: "demo", role: "admin", permissions: PERMISSIONS, availableTenants: [] },
  activeTenantId: "demo",
  availableTenants: [{ tenantId: "demo", membershipId: "demo", role: "admin", establishmentName: "Estúdio Exemplo" }],
  permissions: PERMISSIONS,
  expiresAt: new Date(Date.now() + DAY).toISOString(),
  csrfToken: "demo",
  user: { name: "Ana Ribeiro", email: "ana@example.com" },
  profile: { name: "Ana Ribeiro", email: "ana@example.com" },
});

const company = () => ({
  id: "c1", tenantId: "demo", legalName: "Ana Ribeiro", tradeName: "Estúdio Exemplo", taxId: "11222333000181",
  taxRegime: "MEI", simplesRate: null, simpleNational: true, environment: "test", status: "ready", setupGaps: [], certificateId: "k1", dpsSeries: "1", municipalReg: "123456",
  municipalityCode: "3550308", defaultServiceCode: "080201", addressStreet: "Avenida Paulista", addressNumber: "1000",
  addressDistrict: "Bela Vista", addressCity: "São Paulo", addressState: "SP", addressZip: "01310100",
  createdAt: at(80), updatedAt: at(2),
});

const note = (index: number, daysAgo: number, name: string, taxId: string, description: string, amount: number, status: string, extra: object = {}) => ({
  id: `n${index}`, tenantId: "demo", companyId: "c1", type: "nfse", externalId: null,
  customerSnapshot: { taxId, name, email: "cliente@example.com" }, customerName: name, customerTaxId: taxId, serviceDescription: description,
  serviceSnapshot: { description, code: "080201", municipalityCode: "3550308" },
  amount, competenceDate: day(daysAgo), status, nfseNumber: status === "authorized" ? 130 - index : null,
  lastErrorCode: null, lastErrorMessage: null, lastEmailStatus: status === "authorized" ? "sent" : null, authorizedAt: status === "authorized" ? at(daysAgo, index) : null,
  createdAt: at(daysAgo, index), updatedAt: at(daysAgo, index), ...extra,
});

const notes = () => [
  note(1, 0, "Maria Souza", "52998224725", "Curso de fotografia", 497, "authorized"),
  note(2, 0, "João Lima", "11144477735", "Assinatura mensal", 89, "processing"),
  note(3, 1, "Padaria Estrela", "11444777000161", "Consultoria", 450, "authorized"),
  note(4, 2, "Clínica Teste", "11222333000181", "Mentoria", 1200, "rejected", {
    lastErrorCode: "E0310", lastErrorMessage: "E0310 - O município não aceita o código de serviço escolhido.",
  }),
  note(5, 3, "Escola Prado", "11444777000161", "Oficina de vídeo", 2100, "authorized"),
  note(6, 4, "Carla Mendes", "52998224725", "Curso de fotografia", 497, "authorized"),
];

const certificate = () => ({
  id: "k1", companyId: "c1", serialNumber: "00", issuer: "AC Exemplo", subject: "Ana Ribeiro", fingerprint: "00",
  validFrom: at(80), validUntil: at(-285), status: "active", createdAt: at(80), purpose: "company",
});

const fiscalProfile = () => ({
  id: "f1", tenantId: "demo", companyId: "c1", taxRegime: "MEI", simpleNational: true, specialTaxRegime: null,
  ibsCbsRegularOption: false, ibsCbsRegularFrom: null, validFrom: day(80), validUntil: null, source: "user",
  reviewStatus: "approved", reviewedBy: null, reviewedAt: at(80), createdAt: at(80),
});

/** Same figures as the home page. The 2027 MEI limit comes from a web search, not yet checked in the law: confirm it before using it anywhere real. */
const meiLimit = () => {
  const year = Number(day(0).slice(0, 4));
  const limit = year < 2027 ? 81000 : 110000;
  const manual = 4500;
  return {
    applicable: true, year, limit, toleranceLimit: limit * 1.2, proportional: false, openingDate: null,
    revenue: { total: YEAR_TOTAL, corvo: YEAR_TOTAL - manual, portal: 0, manual },
    remaining: limit - YEAR_TOTAL, percentUsed: Math.round((YEAR_TOTAL * 1000) / limit) / 10, status: "ok",
  };
};

const connection = () => ({
  id: "g1", provider: "hotmart", environment: "test", companyId: "c1", state: "active", externalAccountId: null,
  activeFrom: at(30), webhookUrl: "https://example.com/webhook", createdAt: at(30),
});

const members = () => [
  { id: "m1", email: "ana@example.com", name: "Ana Ribeiro", role: "admin", isOwner: true, createdAt: at(80) },
  { id: "m2", email: "bruno@example.com", name: "Bruno Alves", role: Object.keys(ROLES).find((role) => role !== "admin") ?? "admin", createdAt: at(40) },
];

const overview = () => ({
  period: "7d", from: day(6), to: day(0), timezone: "America/Sao_Paulo",
  counts: { authorized: 11, rejected: 1, processing: 1 },
  dailyActivity: [2, 1, 3, 0, 2, 3, 2].map((count, index) => ({ date: day(6 - index), count })),
  recentInvoices: notes(),
});

/** `undefined` means the demonstration has nothing for this route. */
function sample(route: string): unknown {
  const list = notes();
  const invoice = route.match(/^invoices\/(n\d+)$/);
  if (invoice) return list.find((item) => item.id === invoice[1]);
  if (/^companies\/c1$/.test(route)) return company();
  if (/certificates$/.test(route)) return [certificate()];
  if (/^companies\/c1\/dps-sequence$/.test(route)) return { series: "1", lastNumber: 129 };
  if (/^companies\/c1\/mei-limit$/.test(route)) return meiLimit();
  if (/^companies\/c1\/accountant-package$/.test(route)) return { email: "contador@example.com", lastSentMonth: null };
  if (/^companies\/c1\/fiscal-profile$/.test(route)) return [fiscalProfile()];
  if (/^integrations\/connections\/g1$/.test(route)) return connection();
  switch (route) {
    case "auth/session": return session();
    case "companies": return [company()];
    case "invoices": return list;
    case "invoices/overview": return overview();
    case "settings": return { proxyMode: false, defaultDpsSeries: null, effectiveDefaultDpsSeries: "1", proxyModeAvailable: false };
    case "integrations/providers": return providers;
    case "integrations/connections": return [connection()];
    case "auth/members": return members();
    case "auth/permissions": return { roles: ROLES };
    default: return undefined;
  }
}

const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export function demoResponse(route: string, method: string, search: URLSearchParams): NextResponse {
  if (method !== "GET") return json({ statusCode: 403, code: "ERROR_DEMO_MODE", message: "Demonstration: nothing is issued or saved" }, 403);
  const data = sample(route);
  if (data === undefined) return EMPTY_LISTS.test(route) ? json({ data: [], pagination: { nextCursor: null } }) : json({ statusCode: 404, code: "ERROR_DEMO_MODE", message: "Not in the demonstration" }, 404);
  const status = search.get("status");
  if (route === "invoices" && status) return json({ data: (data as { status: string }[]).filter((item) => status.split(",").includes(item.status)), pagination: { nextCursor: null } });
  return json(Array.isArray(data) ? { data, pagination: { nextCursor: null } } : { data });
}

/** Lists that open empty, with the screen's own "nothing here yet". */
const EMPTY_LISTS = /^(customers|schedules|imports|integrations\/operations|mcp\/connections|webhooks|audit-events|auth\/(api-keys|members|memberships|invitations|oauth\/providers)|webhook-deliveries|.*\/(events|rules|operations|deliveries|service-favorites|service-tax-profiles|runs|sends))$/;
