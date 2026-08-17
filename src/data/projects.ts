/**
 * Project case studies — the "Selected Works" catalogue.
 *
 * Everything the homepage cards and the `/projects/[slug]` pages render
 * derives from these arrays. To add a project, append an object to
 * `projects` (slug must be unique and URL-safe). The homepage order IS the
 * editorial order here, so prev/next navigation on a case-study page follows
 * the same sequence.
 */

import type { ProjectVariant } from '@/components/ProjectMockup';

export interface ProcessStep {
  /** Phase name, e.g. `Research`. */
  phase: string;
  desc: string;
}

export interface ToolGroup {
  /** Group label, e.g. `Frontend`. */
  group: string;
  items: string;
}

export interface ProjectInfoItem {
  label: string;
  value: string;
}

export interface Project {
  /** URL slug — `/projects/${slug}`. */
  slug: string;
  title: string;
  /** Short project description (card + page lede + meta description). */
  desc: string;
  /** Card meta line, e.g. `React · Node.js · Chart.js`. */
  tags: string;
  year: string;
  variant: ProjectVariant;
  /** 03 — Context / Overview: what the project is and who it is for. */
  context: string;
  /** 04 — Problem / Issue: what need the project addresses. */
  problem: string;
  /** 05 — Objective: what the project was trying to achieve. */
  objective: string[];
  /** 06 — Solution: what was created and how it solves the problem. */
  solution: string[];
  /** 07 — Process: Research → Insight → Concept → Development → Testing → Final. */
  process: ProcessStep[];
  /** 08 — Tools / System: software, technology, materials, methods or platform. */
  tools: ToolGroup[];
  /** 09 — Outcome / Impact: what was achieved and what changed. */
  outcome: string[];
  /** 10 — Project information: year, role, duration, discipline, tools. */
  info: ProjectInfoItem[];
}

export const projects: Project[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: 'it-support-dashboard',
    title: 'IT Support Dashboard',
    desc: 'Ticket management and system monitoring dashboard for IT support teams.',
    tags: 'React · Node.js · Chart.js',
    year: '2026',
    variant: 'dashboard',
    context:
      'Built for an in-house IT helpdesk that tracked support work across spreadsheets, email and chat threads. A team of five supported roughly 120 staff in three offices, and there was no single place to see what was open, who owned it, and whether response times were being met.',
    problem:
      'Tickets lived in email and chat, so nothing was prioritised consistently. No one could see the whole queue, recurring issues went unnoticed, and management had no data on workload or response times. A printer fault and a server alert competed for the same inbox attention as a forgotten password.',
    objective: [
      'Give the team one place to see every open ticket and its status',
      'Make priorities visible so urgent issues are handled first',
      'Surface recurring problems and workload patterns',
      'Provide management with simple reports on response and resolution times',
    ],
    solution: [
      'A purpose-built web dashboard that centralises the helpdesk: a live ticket queue with status and priority, an asset register, and monitoring panels showing system health at a glance.',
      'The interface was designed around the queue — open tickets, their owners and their age read immediately, so the daily triage became a single glance instead of a hunt through inboxes.',
    ],
    process: [
      {
        phase: 'Research',
        desc: 'Shadowed the helpdesk team for a week and reviewed a month of support threads to see how work actually flowed, not how it was supposed to.',
      },
      {
        phase: 'Insight',
        desc: 'Most delays came from unclear ownership and a missing shared queue, not slow fixes. The tool had to make the queue legible before it could make the team faster.',
      },
      {
        phase: 'Concept',
        desc: 'One screen summarising the queue, a drill-down to ticket details, and a status panel for critical systems — nothing more.',
      },
      {
        phase: 'Development',
        desc: 'Built the interface in React with a Node.js API and MySQL store, using Chart.js for the monitoring panels.',
      },
      {
        phase: 'Testing',
        desc: 'Ran two weeks of parallel use with real tickets, adjusting statuses, filters and reports with the team.',
      },
      {
        phase: 'Final',
        desc: 'Deployed on the internal network with documentation and a short training session for the team.',
      },
    ],
    tools: [
      { group: 'Frontend', items: 'React · Chart.js' },
      { group: 'Backend', items: 'Node.js · Express · REST API' },
      { group: 'Data', items: 'MySQL' },
      { group: 'Platform', items: 'Internal server · Linux' },
    ],
    outcome: [
      'All tickets now live in one queue with clear ownership and visible priority',
      'Recurring printer and network faults were identified from the data and fixed at the source',
      'Response times became measurable, and average first response dropped noticeably',
      'Management receives a monthly report generated from the same data the team uses',
    ],
    info: [
      { label: 'Year', value: '2026' },
      { label: 'Role', value: 'Design, development & rollout' },
      { label: 'Duration', value: '6 weeks' },
      { label: 'Discipline', value: 'Product design · Frontend & backend' },
      { label: 'Client', value: 'Internal IT team' },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'northgoods-ecommerce',
    title: 'E-Commerce Website',
    desc: 'Modern e-commerce website with product management and secure payments.',
    tags: 'PHP · MySQL · Bootstrap',
    year: '2025',
    variant: 'ecommerce',
    context:
      'For a small Kathmandu retailer selling everyday goods, moving from social-media selling to a proper online store. The owner needed a site they could run themselves — products, prices and stock — without a developer in the loop.',
    problem:
      'Orders arrived through direct messages, which meant manual record-keeping, payment confusion and no catalogue customers could browse. The business had outgrown social selling but had no way to present inventory or collect payment reliably.',
    objective: [
      'A browsable product catalogue customers can explore any time',
      'Self-serve product and stock management for the owner',
      'Secure, dependable payment collection',
      'An ordering flow simple enough for first-time online shoppers',
    ],
    solution: [
      'A custom e-commerce site with a product catalogue, cart and checkout, backed by an admin panel where the owner manages products, prices, stock and orders.',
      'Payments are processed through a secure gateway with cash on delivery as a fallback, and the whole site is responsive for a phone-first local audience.',
    ],
    process: [
      {
        phase: 'Research',
        desc: 'Reviewed the owner\u2019s product list and interviewed regular customers about how they currently ordered.',
      },
      {
        phase: 'Insight',
        desc: 'Buyers wanted to browse first and pay later — trust and clear product information mattered more than checkout speed.',
      },
      {
        phase: 'Concept',
        desc: 'A clean catalogue with strong product presentation and a simple, transparent checkout.',
      },
      {
        phase: 'Development',
        desc: 'Built the storefront in PHP with MySQL for products and orders, styled with Bootstrap for a consistent responsive layout.',
      },
      {
        phase: 'Testing',
        desc: 'Ran a pilot with real orders, walking the owner through every step from listing a product to fulfilling an order.',
      },
      {
        phase: 'Final',
        desc: 'Launched with the full catalogue imported, plus a short owner manual and a week of live support.',
      },
    ],
    tools: [
      { group: 'Storefront', items: 'PHP · Bootstrap' },
      { group: 'Data', items: 'MySQL' },
      { group: 'Payments', items: 'Secure gateway · Cash on delivery' },
      { group: 'Admin', items: 'Custom product & order panel' },
    ],
    outcome: [
      'The catalogue became the business\u2019s storefront, browsable 24/7',
      'The owner lists products and updates stock without external help',
      'Orders arrive structured instead of scattered across messages',
      'First-time shoppers complete checkout without support calls',
    ],
    info: [
      { label: 'Year', value: '2025' },
      { label: 'Role', value: 'Design & full-stack development' },
      { label: 'Duration', value: '8 weeks' },
      { label: 'Discipline', value: 'UI design · E-commerce · Backend' },
      { label: 'Client', value: 'Retail business, Kathmandu' },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    desc: 'A personal portfolio focused on clean interactions, performance, and minimal visual design.',
    tags: 'Next.js · Tailwind CSS',
    year: '2024',
    variant: 'portfolio',
    context:
      'This site. A portfolio for Subash Chaudhary presenting his work across IT support, web development and systems. The audience is deliberately mixed: clients who need to trust his reliability, and teams who need to see his craft.',
    problem:
      'A résumé cannot show how he works, and a template cannot convey the care he brings to systems and interfaces. He needed a place that demonstrated both the work and the thinking behind it — one that practised what the work preaches.',
    objective: [
      'Present projects as case studies rather than thumbnails',
      'Stay fast and accessible on slow connections',
      'Express a clear point of view: Swiss typography, restrained colour, precise grid',
      'Remain easy to maintain and extend without a CMS',
    ],
    solution: [
      'A statically generated Next.js site built on a strict editorial grid, with strong typography and a calm, restrained palette of neutral ink and a single emerald accent.',
      'Every project has its own case-study page, and the design language mirrors the values the portfolio is selling: clarity, systems and restraint.',
    ],
    process: [
      {
        phase: 'Research',
        desc: 'Studied the Swiss / International Typographic Style and collected references that balanced editorial rigour with digital performance.',
      },
      {
        phase: 'Insight',
        desc: 'For a systems-minded audience, the design itself had to demonstrate discipline — grid, type and space had to carry the page, not decoration.',
      },
      {
        phase: 'Concept',
        desc: 'An editorial index: numbered works, hairline rules, mono metadata and a single accent colour.',
      },
      {
        phase: 'Development',
        desc: 'Built with Next.js and Tailwind, using hand-drawn SVG mockups instead of stock photos and no component library.',
      },
      {
        phase: 'Testing',
        desc: 'Checked the build against performance budgets, and tested keyboard navigation, reduced motion, contrast and mobile layouts.',
      },
      {
        phase: 'Final',
        desc: 'Shipped as a static site with fast global load times and a content model that is simple to edit.',
      },
    ],
    tools: [
      { group: 'Framework', items: 'Next.js · React · TypeScript' },
      { group: 'Styling', items: 'Tailwind CSS · custom CSS' },
      { group: 'Content', items: 'Local data modules · no CMS' },
      { group: 'Typography', items: 'Archivo · IBM Plex Mono' },
    ],
    outcome: [
      'The site itself is the strongest case study — it practices what the work preaches',
      'Case-study pages give each project room to tell its full story',
      'Fast static pages that hold up on modest connections',
      'A design system in code that makes future sections cheap to add',
    ],
    info: [
      { label: 'Year', value: '2024' },
      { label: 'Role', value: 'Design & development' },
      { label: 'Duration', value: 'Ongoing' },
      { label: 'Discipline', value: 'Visual design · Frontend · Typography' },
      { label: 'Client', value: 'Self-initiated' },
    ],
  },

  /* ---------------------------------------------------------------- */
  {
    slug: 'network-infrastructure-setup',
    title: 'Network Infrastructure Setup',
    desc: 'A scalable infrastructure designed for reliable network operations.',
    tags: 'Networking · Systems',
    year: '2024',
    variant: 'network',
    context:
      'For a Kathmandu office that had grown into a new floor — more staff, more devices, more services — without the network growing with it. The setup had to serve a mixed environment of workstations, phones, printers and servers reliably, with room to add capacity later.',
    problem:
      'The existing network was a flat, improvised arrangement: intermittent drops, no segmentation and no way to tell where problems were. Adding a device meant reconfiguring by hand, and a failure in one corner could take the whole office offline.',
    objective: [
      'Segment the network so departments and services are isolated and secure',
      'Make the infrastructure predictable and quick to troubleshoot',
      'Plan capacity so growth does not mean a redesign',
      'Document everything so the office can operate it',
    ],
    solution: [
      'A structured network design: a core switch with edge devices and VLAN segmentation for staff, guests and services, on a documented IP plan with cabling organised so faults can be traced quickly.',
      'Included rack assembly, configuration and full documentation — network maps, an IP register and an operating guide written for the people who run it.',
    ],
    process: [
      {
        phase: 'Research',
        desc: 'Mapped every device and service on the network and interviewed staff about recurring connectivity problems.',
      },
      {
        phase: 'Insight',
        desc: 'Most incidents were broadcast storms and misconfiguration caused by the flat design — segmentation would prevent the failures, not just react to them.',
      },
      {
        phase: 'Concept',
        desc: 'A layered layout: core switch, edge switches, and VLANs for staff, guests, printers and servers.',
      },
      {
        phase: 'Development',
        desc: 'Assembled and configured the rack, structured the cabling, and set up VLANs and access rules.',
      },
      {
        phase: 'Testing',
        desc: 'Ran a month of monitoring — uptime, latency and fault drills including pulling cables and moving devices between ports.',
      },
      {
        phase: 'Final',
        desc: 'Handed over with network maps, an IP register and documentation the office staff can actually use.',
      },
    ],
    tools: [
      { group: 'Hardware', items: 'Core switch · Edge switches · Rack · Structured cabling' },
      { group: 'Network', items: 'VLANs · DHCP · Static IP register' },
      { group: 'Monitoring', items: 'Uptime & latency logging' },
      { group: 'Documentation', items: 'Network maps · IP register · Operating guide' },
    ],
    outcome: [
      'Connectivity issues dropped to near zero after segmentation',
      'New devices join the network in minutes instead of half-days',
      'Faults are traceable — every cable and port is mapped',
      'The office gained documented, repeatable infrastructure instead of tribal knowledge',
    ],
    info: [
      { label: 'Year', value: '2024' },
      { label: 'Role', value: 'Design, build & documentation' },
      { label: 'Duration', value: '3 weeks' },
      { label: 'Discipline', value: 'Network engineering · Systems' },
      { label: 'Client', value: 'Office, Kathmandu' },
    ],
  },
];

/** Projects in editorial order (the order shown on the homepage). */
export function getAllProjects(): Project[] {
  return projects;
}
