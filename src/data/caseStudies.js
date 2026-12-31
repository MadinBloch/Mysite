import { formatCount, kesariPageLoad, kesariStats } from './siteStats.js'

// Case studies distinguish user-reported measurements from verified code-level contributions.
export const CASE_STUDIES = {
  'kesari-select-backend': {
    number: '01',
    title: 'Laravel APIs, ERP integrations and production performance',
    subtitle: 'Backend features, ERP exports, approval workflows, production support, API caching and media delivery for Kesari Select.',
    period: '2025 — Present',
    category: 'Client platform',
    tone: 'green',
    stack: ['Laravel', 'PHP', 'MongoDB', 'ERPNext', 'React', 'Apache', 'AWS S3', 'Docker', 'MySQL', 'Nginx'],
    intro:
      'I work on Kesari Select’s Travel Assist Platform (TAP), which supports Sales, Land and Air Operations, Cashier, Product and Finance, and supplies travel packages and content to the public website. My work includes Laravel features, ERP integrations and exports, backend approval checks, production releases, performance investigations and media delivery.',
    metrics: [
      ...kesariStats.map(({ count, label, detail }) => ({ value: formatCount(count) + '+', label, detail })),
      { value: '700–1,000', label: 'Internal users', detail: 'Team-wide estimate' },
      { value: kesariPageLoad.before + 's → ' + kesariPageLoad.after + 's', label: 'Observed page load', detail: 'Earlier developer-reported workflow' },
      { value: '~5×', label: 'Faster repeat API responses', detail: 'Observed after cache warm-up' },
      { value: '~0.09s', label: 'Cached package detail response', detail: 'Compared with about 0.5s before caching' },
      { value: '0', label: 'Gallery images served locally', detail: 'After package gallery migration to S3' },
      { value: 'v13 → v14', label: 'ERPNext upgrade', detail: 'TAP integration retained' },
    ],
    challenge:
      'The platform needed reliable ERP exports, backend-enforced approvals and a way to recover records that arrived after scheduled export windows. Production releases also needed verification. More recently, public pages repeatedly rebuilt package and CMS responses while large gallery images were delivered by the application server. During a separate slowdown, the first suspicion was a database bottleneck, but later evidence pointed to traffic volume and image delivery instead.',
    approach:
      'I built and maintained Laravel features and ERP integrations, staged scheduled exports before delivery, added export logs and lookback checks for late records, and enforced approval rules in the backend. I handled releases and production verification. For later performance work, I compared application and server logs, database signals and resource checks; cached frequently requested public API responses; added safe cache invalidation; improved the internal log viewer; upgraded ERPNext from 13 to 14; and moved available package gallery assets to AWS S3. I checked migrated public image links against source files and retained original filenames.',
    decisions: [
      {
        title: 'Keep ERP exports and approvals reliable',
        body: 'I staged exports before delivery, added logs and lookback checks for late ERP records, and enforced approval rules in the backend. This made missed records easier to identify and recover.',
      },
      {
        title: 'Handle releases and verify production',
        body: 'I worked across Docker, AWS, Nginx, PHP-FPM and SSL during releases, then checked affected workflows after deployment.',
      },
      {
        title: 'Measure before deciding the cause',
        body: 'I compared application logs, access and error logs, database activity and server resource use. When later evidence did not support the initial database theory, I corrected the diagnosis instead of treating the first suspicion as fact.',
      },
      {
        title: 'Cache public data with clear expiry rules',
        body: 'I cached commonly requested package, CMS and supporting public responses. Data without a TAP refresh is retained for a limited period, empty package details are not cached, and relevant refresh actions clear the public cache so updated content can appear.',
      },
      {
        title: 'Keep cache controls narrow',
        body: 'I added a dedicated way for administrators to clear the public website cache without flushing unrelated application cache. Cache hit, miss and clear behaviour is covered by tests.',
      },
      {
        title: 'Move gallery delivery away from the app server',
        body: 'I migrated available package gallery images to S3, preserved filenames, checked the new public links against the originals and updated the related package records. Items that were missing or invalid were not silently replaced.',
      },
      {
        title: 'Keep operations visibility useful',
        body: 'I improved the admin log viewer with contextual log lines, search progress, a live status view and server statistics. I also reduced refresh frequency so the monitoring page itself adds less routine load.',
      },
      {
        title: 'Upgrade ERP without breaking TAP integration',
        body: 'I upgraded ERPNext from version 13 to 14 and checked that the configured TAP integration continued to exchange the required business data after the upgrade.',
      },
    ],
    takeaway:
      'The work covers both the earlier TAP delivery and ERP workflow improvements and the newer production performance work. One optimized workflow’s observed page load fell from about 15 seconds to 3 seconds. Repeat public API responses became about five times faster after cache warm-up, with the same response content. Package gallery images in the live listing moved to S3, and ERPNext was upgraded from version 13 to 14 while keeping TAP connected.',
    note: 'Performance figures are observed project measurements, not a guarantee for every request. Internal infrastructure sizing, traffic timestamps, log excerpts, private endpoints and operational access details are intentionally not published.',
    ctaUrl: 'https://www.kesariselect.com/',
    ctaLabel: 'View public client website',
  },
  'email-campaign-engine': {
    number: '02',
    title: 'Excel imports and queued email campaigns',
    subtitle: 'Laravel workers send campaigns in the background and give operators control over delivery.',
    period: '2025 — 2026',
    category: 'Internal platform',
    tone: 'cream',
    stack: ['Laravel', 'PHP', 'MySQL', 'Queues / Workers', 'Excel', 'Rich editor'],
    intro:
      'A campaign starts with an Excel file. Operators need validation, content prep, test sends, and progress — without blocking the browser on thousands of tasks.',
    metrics: [
      { value: '10K+', label: 'Recipient rows', detail: 'Inserted during batch test' },
      { value: '<4 sec', label: 'Database ingestion', detail: 'Reported benchmark' },
      { value: 'Pause / resume', label: 'Campaign control', detail: 'Status-aware workers' },
    ],
    challenge:
      'Importing spreadsheet data and delivering email are different workloads. Import had to be fast; sending had to be recoverable; operators needed progress and a safe stop.',
    approach:
      'Strict Excel validation and bulk inserts for 10K+ recipients (reported under four seconds). Actual sends run on Laravel Queues/Workers with pause/resume, rich editor, placeholders, test mail, and error handling.',
    decisions: [
      {
        title: 'Batch the database work',
        body: 'Problem: per-row inserts stall large imports. Choice: validate structure first, then bulk write. Result: 10K+ rows land quickly without locking the UI on query loops.',
      },
      {
        title: 'Queue sends; never fake instant delivery',
        body: 'Problem: import speed is easy to confuse with inbox delivery. Choice: workers own sending asynchronously. Result: operators get honest progress — import ≠ send.',
      },
      {
        title: 'Make campaign state visible',
        body: 'Problem: a silent bulk job is unusable in production. Choice: progress, pause/resume, and error visibility. Result: campaigns can be steered mid-flight.',
      },
      {
        title: 'Keep personalization checkable',
        body: 'Problem: bad templates waste a whole send. Choice: rich editor, {Name}/{Email} placeholders, and test mail. Result: content is verified before scale.',
      },
    ],
    takeaway:
      'A full campaign pipeline: fast recipient ingestion, asynchronous sending, operator controls, and clear progress. Deliverability and emails-per-second were not independently benchmarked.',
    note: '10K+ rows / under-four-second ingestion is developer-reported. Progress examples are illustrative, not live campaign analytics.',
    ctaUrl: null,
    ctaLabel: null,
  },
  'smart-print-operations': {
    number: '03',
    title: 'Consistent job sheets for print teams',
    subtitle: 'Improvements to inquiry intake, permissions and record recovery in an existing Laravel app.',
    period: 'May — June 2025',
    category: 'Operational software',
    tone: 'dark',
    stack: ['Laravel', 'MySQL', 'Eloquent', 'Blade', 'AJAX', 'RBAC'],
    intro:
      'Smart Print already existed. My job was day-to-day reliability: inquiry intake, role checks, recoverable deletes, and consistent job-sheet fields across existing flows.',
    metrics: [
      { value: '28', label: 'Authored Git commits', detail: 'Includes 22 non-merge commits' },
      { value: '2025', label: 'Contribution window', detail: 'May to June' },
    ],
    challenge:
      'Ops tools feel broken when permissions disagree across screens or a delete wipes history people still need. The work was in the paths users hit every day.',
    approach:
      'End-to-end prospect inquiry flow, safer role-permission storage, soft deletes, and job-sheet field fixes — while staying compatible with the existing Eloquent / Query Builder mix.',
    decisions: [
      {
        title: 'Prefer recoverable deletion',
        body: 'Problem: hard deletes erase operational history. Choice: soft deletes. Result: active lists stay clean without losing work people still reference.',
      },
      {
        title: 'Keep role checks consistent',
        body: 'Problem: UI and backend disagreed on who could act. Choice: scoped joins, safer permission updates, null-safe checks. Result: fewer inconsistent actions between screens.',
      },
      {
        title: 'Treat job data as a shared contract',
        body: 'Problem: Web/Other/print sheets drifted on the same fields. Choice: shared validation and VAT/extra behavior. Result: job sheets behave as one system.',
      },
    ],
    takeaway:
      'More reliable day-to-day print administration without claiming sole ownership of the product. Supported by the Smart Print Git contribution record.',
    note: 'Code contributions are verified; no invented productivity or revenue statistics.',
    ctaUrl: null,
    ctaLabel: null,
  },
}
