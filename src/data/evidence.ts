const portfolio = "https://github.com/lluc898/portfolio";
const nomads = "https://github.com/lluc898/nomads";
const mergedPrs = "/pulls?q=is%3Apr+is%3Amerged";
const nomadsContractsPr = 106;
const nomadsDeployPr = 114;

export const evidence = {
  countedAt: "2026-12-11",
  counts: {
    nomadsMergedPrs: 59,
    nomadsClosedIssues: 57,
    nomadsAuditIssuesClosed: 32,
    nomadsBotIssuesClosed: 12,
    portfolioMergedPrs: 5,
  },
  nomadsFacts: {
    languages: 8,
    contractsPr: nomadsContractsPr,
    deployPr: nomadsDeployPr,
  },
  links: {
    portfolioPrs: portfolio + mergedPrs,
    nomadsPrs: nomads + mergedPrs,
    portfolioCi: portfolio + "/blob/main/.github/workflows/ci.yml",
    portfolioAudit: portfolio + "/blob/main/docs/audits/2026-12-auditoria-portfolio.md",
    nomadsRepo: nomads,
    nomadsAbout: nomads + "#qué-es-viajeroshub",
    nomadsArchitecture: nomads + "#arquitectura",
    nomadsScreenshots: nomads + "#capturas",
    nomadsTesting: nomads + "#pruebas-y-ci",
    nomadsCi: nomads + "/actions/workflows/ci.yml",
    nomadsAudits: nomads + "/tree/main/docs/audits",
    nomadsContractsPr: nomads + `/pull/${nomadsContractsPr}`,
    nomadsDeployPr: nomads + `/pull/${nomadsDeployPr}`,
    nomadsDemo: "https://viajes.llucbosch.com",
    githubProfile: "https://github.com/lluc898",
  },
  events: {
    portfolioAuditIssue: "2026-12-10T14:31:46Z",
    portfolioNomadsIssue: "2026-12-10T14:43:12Z",
    portfolioAuditReportPr: "2026-12-10T15:07:10Z",
    portfolioImplementationPr: "2026-12-10T15:28:48Z",
    portfolioImplementationMerge: "2026-12-10T15:59:34Z",
    nomadsSearchFiltersIssue: "2026-12-08T09:59:48Z",
    nomadsSearchFiltersWebPr: "2026-12-08T10:07:54Z",
    nomadsSearchFiltersWebMerge: "2026-12-08T10:23:23Z",
    nomadsSearchFiltersMobileIssue: "2026-12-08T10:25:02Z",
    nomadsSearchFiltersMobilePr: "2026-12-08T10:50:28Z",
    nomadsSearchFiltersMobileMerge: "2026-12-08T10:59:06Z",
  },
} as const;

export const portfolioRun = [
  { key: "auditIssue", date: evidence.events.portfolioAuditIssue, kind: "Issue", number: 4, href: portfolio + "/issues/4" },
  { key: "nomadsIssue", date: evidence.events.portfolioNomadsIssue, kind: "Issue", number: 5, href: portfolio + "/issues/5" },
  { key: "auditReport", date: evidence.events.portfolioAuditReportPr, kind: "PR", number: 7, href: portfolio + "/pull/7" },
  { key: "implementation", date: evidence.events.portfolioImplementationPr, kind: "PR", number: 8, href: portfolio + "/pull/8" },
  { key: "published", date: evidence.events.portfolioImplementationMerge },
] as const;

export const nomadsTask = [
  { key: "webIssue", date: evidence.events.nomadsSearchFiltersIssue, kind: "Issue", number: 25, href: nomads + "/issues/25" },
  { key: "webPr", date: evidence.events.nomadsSearchFiltersWebPr, kind: "PR", number: 27, href: nomads + "/pull/27" },
  { key: "webMerge", date: evidence.events.nomadsSearchFiltersWebMerge, number: 27 },
  { key: "mobileIssue", date: evidence.events.nomadsSearchFiltersMobileIssue, kind: "Issue", number: 29, href: nomads + "/issues/29" },
  { key: "mobilePr", date: evidence.events.nomadsSearchFiltersMobilePr, kind: "PR", number: 31, href: nomads + "/pull/31" },
  { key: "mobileMerge", date: evidence.events.nomadsSearchFiltersMobileMerge, number: 31 },
] as const;
