import { formatCount, kesariPageLoad, kesariStats } from './siteStats.js'

// Case studies distinguish user-reported measurements from verified code-level contributions.
export const CASE_STUDIES = {
  'kesari-select-backend': {
    number: '01',
    title: 'Improving a live travel platform at the backend',
    subtitle: 'Laravel API performance, ERPNext upgrade, production investigation and image delivery for Kesari Select.',
    period: '2025 — Present',
    category: 'Client platform',
    tone: 'green',
    stack: ['Laravel', 'PHP', 'MongoDB', 'ERPNext', 'React', 'Apache', 'AWS S3'],
    intro:
      'I work on the backend and production reliability of Kesari Select’s Travel Assist Platform (TAP), which supplies travel packages and content to the public website. My work spans the Laravel API layer, ERP integration, performance investigations and media delivery.',
    metrics: [
      { value: '~5×', label: 'Faster repeat API responses', detail: 'Observed after cache warm-up' },
      { value: '~0.09s', label: 'Cached package detail response', detail: 'Compared with about 0.5s before caching' },
      { value: '0', label: 'Gallery images served locally', detail: 'After package gallery migration to S3' },
      { value: 'v13 → v14', label: 'ERPNext upgrade', detail: 'TAP integration retained' },
    ],
    challenge:
      'Public pages were repeatedly rebuilding package and CMS responses, while large gallery images were also being delivered by the application server. During traffic surges, that combination increased pressure on the live service. The first investigation suggested a database bottleneck, but later evidence showed that traffic volume and image delivery were the main causes of a separate slowdown.',
    approach:
      'I investigated production behaviour using application and server logs, database signals and resource checks. I then cached frequently requested public API responses, added safe cache invalidation paths, improved the internal log viewer, upgraded the connected ERPNext system, and moved available package gallery assets to AWS S3. I verified the migrated public image links against their source files and retained the original filenames.',
    decisions: [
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
      'Repeat public API responses became about five times faster after the cache warmed up, with the same response content. After the gallery migration and package refresh, package gallery images in the live listing were served from S3 rather than the application server. The work also improved production diagnosis and delivered the ERPNext upgrade while keeping TAP connected.',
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
