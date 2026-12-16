export type PageRoute =
  | 'home'
  | 'pos'
  | 'startup'
  | 'cctv'
  | 'infrastructure'
  | 'crm'
  | 'onestop'
  | 'products'
  | 'services';

export type ProductCategory = 'all' | 'pos' | 'cctv' | 'web_app' | 'hardware';

export interface ProductCatalogEntry {
  id: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  deploymentType: string;
  idealFor: string;
  quoteNeed: 'it_only' | 'pos_only' | 'both_bundle';
  hasPosDemo?: boolean;
}

export type ServiceCategory =
  | 'all'
  | 'automation'
  | 'it_pc_support'
  | 'consulting'
  | 'web_app_cctv';

export interface ServiceCatalogEntry {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  quoteNeed: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency';
}

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'pos', label: 'POS Systems' },
  { id: 'cctv', label: 'CCTV & Surveillance' },
  { id: 'web_app', label: 'Webpages & Apps' },
  { id: 'hardware', label: 'IT & Network Hardware' },
];

export const PRODUCTS_CATALOG: ProductCatalogEntry[] = [
  {
    id: 'prod-pos-apex',
    category: 'pos',
    categoryLabel: 'POS Systems',
    name: 'Plan A Dual-Screen POS Terminal & App',
    tagline: 'Countertop touchscreen register with integrated customer display and live cloud POS software.',
    description:
      'Complete point-of-sale station engineered for cafes, restaurants, and retail shops. Includes our POS software app, customer-facing tap/tip display, thermal receipt printer, cash drawer, and 2D barcode scanner.',
    highlights: [
      'Dual HD touch displays (15.6" staff + 10.1" customer screen)',
      'Offline store-and-forward mode keeps checkout running without internet',
      'Real-time inventory sync, modifiers, tipping, and digital receipts',
      'EMV chip, Apple Pay, Google Pay, and contactless card support',
    ],
    deploymentType: 'Hardware + Cloud App',
    idealFor: 'Cafes, restaurants, retail shops, and multi-lane storefronts',
    quoteNeed: 'pos_only',
    hasPosDemo: true,
  },
  {
    id: 'prod-pos-mobile',
    category: 'pos',
    categoryLabel: 'POS Systems',
    name: 'Handheld Mobile POS & Receipt Printer',
    tagline: 'Wireless tableside and line-busting terminal with built-in 58mm thermal printer.',
    description:
      'Take orders and accept tap or chip payments anywhere on the floor, patio, or pop-up market. Connects over Wi-Fi and 4G LTE cellular backup.',
    highlights: [
      'Built-in contactless NFC, EMV chip reader, and barcode scanner',
      'Integrated high-speed thermal receipt printer',
      'All-day battery with rapid USB-C charging dock',
      'Syncs live with your main Plan A POS register and kitchen display',
    ],
    deploymentType: 'Wireless Terminal',
    idealFor: 'Table-service restaurants, patios, pop-up shops, and delivery teams',
    quoteNeed: 'pos_only',
  },
  {
    id: 'prod-cctv-4k',
    category: 'cctv',
    categoryLabel: 'CCTV & Surveillance',
    name: '4K Commercial IP CCTV & NVR Kit',
    tagline: 'Ultra-HD indoor and outdoor security cameras with local NVR storage and mobile remote view.',
    description:
      'Protect your storefront, warehouse, cash counter, and entryways with crisp 4K PoE surveillance cameras, smart motion alerts, and encrypted smartphone monitoring.',
    highlights: [
      '4 to 16+ weatherproof 4K PoE turret and bullet IP cameras',
      'Color night vision with wide dynamic range for doorways and counters',
      'Dedicated NVR recorder with continuous retention and zero mandatory cloud fees',
      'Secure iOS, Android, and desktop live view from anywhere',
    ],
    deploymentType: 'Cameras + NVR + Mobile App',
    idealFor: 'Retail stores, restaurants, offices, clinics, and warehouses',
    quoteNeed: 'it_only',
  },
  {
    id: 'prod-cctv-access',
    category: 'cctv',
    categoryLabel: 'CCTV & Surveillance',
    name: 'Smart Entry & POS-Linked Video Monitoring',
    tagline: 'Entryway intercom cameras and register-over-counter surveillance integration.',
    description:
      'Pair overhead cash-register cameras with smart door entry alerts so owners can review shift handoffs, deliveries, and after-hours motion events cleanly.',
    highlights: [
      'High-detail counter lens to verify cash and parcel handoffs',
      'Instant phone push alerts for after-hours motion detection',
      'Role-based viewing permissions for owners and store managers',
      'Clean Cat6 PoE structured cabling included during installation',
    ],
    deploymentType: 'Security System',
    idealFor: 'Small businesses, pharmacies, salons, and multi-shift storefronts',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'prod-webpage-business',
    category: 'web_app',
    categoryLabel: 'Webpages & Apps',
    name: 'Business Webpage & Online Storefront',
    tagline: 'Fast, mobile-ready company website with custom domain, SSL security, and lead capture.',
    description:
      'Launch a polished web presence tailored for your brand—from clean service brochures and appointment booking pages to online product catalogs connected to your POS.',
    highlights: [
      'Responsive desktop and mobile design built for fast page loads',
      'Custom domain configuration (e.g. yourbusiness.com) with HTTPS SSL',
      'Contact forms, quote requests, maps, and online booking flows',
      'Search-engine friendly page structure and metadata setup',
    ],
    deploymentType: 'Web Platform',
    idealFor: 'Startups, local service providers, restaurants, and boutiques',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'prod-custom-app',
    category: 'web_app',
    categoryLabel: 'Webpages & Apps',
    name: 'Custom Business Web & Mobile App',
    tagline: 'Tailored portals, customer ordering apps, and internal workflow tools for growing teams.',
    description:
      'Replace scattered spreadsheets with custom software built around your exact operations—whether a customer loyalty and ordering app or an internal dispatch and inventory portal.',
    highlights: [
      'Cross-platform web apps and mobile-friendly PWAs for staff or customers',
      'Secure user accounts, role permissions, and cloud database storage',
      'Automated notifications, order tracking, and PDF/receipt generation',
      'Integrates cleanly with POS, email, and accounting workflows',
    ],
    deploymentType: 'Custom Software',
    idealFor: 'Startups, multi-branch operators, service fleets, and specialty retailers',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'prod-network-gateway',
    category: 'hardware',
    categoryLabel: 'IT & Network Hardware',
    name: 'Dual-WAN Business Router & Wi-Fi 6 System',
    tagline: 'Commercial firewall and mesh Wi-Fi with automatic LTE cellular backup.',
    description:
      'Eliminate dead zones and dropped card transactions. Separates guest Wi-Fi, staff laptops, CCTV cameras, and POS terminals onto secure isolated networks.',
    highlights: [
      'Automatic cellular LTE failover keeps POS and phones online if fiber drops',
      'Isolated VLANs for PCI-ready POS traffic, staff, CCTV, and guests',
      'Ceiling or wall-mounted commercial Wi-Fi 6 access points',
      'Neat rack or wall-cabinet installation with labeled patch cabling',
    ],
    deploymentType: 'Network Hardware',
    idealFor: 'Every brick-and-mortar shop, cafe, clinic, and startup office',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'prod-workstation-kit',
    category: 'hardware',
    categoryLabel: 'IT & Network Hardware',
    name: 'Office PC, Laptop & Backup NAS Bundle',
    tagline: 'Pre-configured business computers, monitors, printers, and local cloud backup storage.',
    description:
      'Ready-to-work office computers provisioned with your company email, security software, shared drives, and automated encrypted backups before delivery.',
    highlights: [
      'Windows 11 Pro workstations, mini-PCs, or MacBooks ready out of the box',
      'Dual-monitor desk setups, docking stations, and laser office printers',
      'On-site NAS and encrypted cloud backup for critical business files',
      'Standardized user profiles and security policies across your team',
    ],
    deploymentType: 'Office Hardware',
    idealFor: 'New office openings, growing startups, and accounting/admin teams',
    quoteNeed: 'it_only',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'automation', label: 'Office Automation' },
  { id: 'it_pc_support', label: 'IT & PC Support' },
  { id: 'consulting', label: 'IT Consulting' },
  { id: 'web_app_cctv', label: 'Web, App, POS & CCTV' },
];

export const SERVICES_CATALOG: ServiceCatalogEntry[] = [
  {
    id: 'srv-office-automation',
    number: '01',
    category: 'automation',
    categoryLabel: 'Office Automation Service',
    title: 'Office Automation Service',
    summary: 'Eliminate repetitive manual tasks across billing, intake forms, scheduling, and accounting.',
    description:
      'We connect your daily business tools—email, calendars, POS sales, CRM records, digital forms, and accounting software—so invoices, reports, and notifications run automatically without manual copy-pasting.',
    deliverables: [
      'Automated invoicing, payment reminders, and QuickBooks / Xero sync',
      'Digital client onboarding forms routed straight to email and cloud folders',
      'Google Workspace & Microsoft 365 shared drives, calendars, and email rules',
      'Automated daily sales summaries, inventory alerts, and document backups',
    ],
    idealFor: 'Small offices, clinics, agencies, and retail owners spending hours on admin work',
    quoteNeed: 'it_only',
  },
  {
    id: 'srv-it-consulting',
    number: '02',
    category: 'consulting',
    categoryLabel: 'IT Consulting Service',
    title: 'IT Consulting Service',
    summary: 'Practical technology roadmaps, vendor selection, security reviews, and budget planning.',
    description:
      'Get clear, unbiased guidance before investing in new software, hardware, or office buildouts. We help founders and business owners choose reliable systems that fit their budget and scale smoothly.',
    deliverables: [
      'New office & storefront IT architecture planning and cabling blueprints',
      'Software, cloud, telecom, and POS vendor evaluation without lock-in traps',
      'Cybersecurity posture review, MFA enforcement, and PCI-DSS readiness',
      'IT cost optimization to eliminate duplicate or unused SaaS subscriptions',
    ],
    idealFor: 'Startups, expanding multi-site businesses, and owners planning renovations',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'srv-it-support',
    number: '03',
    category: 'it_pc_support',
    categoryLabel: 'IT Support',
    title: 'Managed IT Support',
    summary: 'Dependable remote and onsite support for your networks, cloud accounts, and business systems.',
    description:
      'Keep your team productive with one direct line to engineers who know your setup. From Wi-Fi troubleshooting and firewall rules to employee onboarding and cloud permissions, we handle your day-to-day IT.',
    deliverables: [
      'Direct phone and remote desktop helpdesk for your entire team',
      'Business router, switch, VPN, and commercial Wi-Fi administration',
      'Google Workspace & Microsoft 365 account setup, security, and migrations',
      'Endpoint security monitoring, ransomware defense, and cloud backup recovery',
    ],
    idealFor: 'Small businesses and startups (3–100 staff) without an internal IT department',
    quoteNeed: 'it_only',
  },
  {
    id: 'srv-pc-support',
    number: '04',
    category: 'it_pc_support',
    categoryLabel: 'PC Support',
    title: 'PC & Workstation Support',
    summary: 'Fast troubleshooting, hardware upgrades, OS recovery, and printer setup for office computers.',
    description:
      'Whether a staff laptop slows down, a desktop fails to boot, or a shared office printer keeps dropping offline, our technicians diagnose and fix Windows and Mac workstation issues quickly.',
    deliverables: [
      'Desktop and laptop diagnostics, SSD/RAM upgrades, and OS clean installs',
      'Virus, malware, and adware cleanup with endpoint protection setup',
      'Safe data transfer from aging computers to new office workstations',
      'Network printer, label printer, and document scanner configuration',
    ],
    idealFor: 'Offices, retail back-offices, clinics, and individual business workstations',
    quoteNeed: 'it_only',
  },
  {
    id: 'srv-pos-deployment',
    number: '05',
    category: 'web_app_cctv',
    categoryLabel: 'POS Implementation',
    title: 'POS Setup, Training & Support',
    summary: 'End-to-end POS configuration, menu/SKU import, payment pairing, and staff training.',
    description:
      'We do more than ship a box. Our team builds your product catalog or menu, cables your countertop terminals and kitchen printers, verifies payment processing, and trains your staff before opening day.',
    deliverables: [
      'Complete SKU, barcode, modifier, tax, and table-layout programming',
      'Countertop cabling, thermal receipt printer, and cash drawer installation',
      'LTE internet failover setup so card payments stay online during ISP outages',
      'Hands-on staff training and ongoing phone support for register issues',
    ],
    idealFor: 'New openings and businesses switching away from slow or costly legacy POS systems',
    quoteNeed: 'pos_only',
  },
  {
    id: 'srv-web-app-dev',
    number: '06',
    category: 'web_app_cctv',
    categoryLabel: 'Webpage & App Service',
    title: 'Webpage & Custom App Development',
    summary: 'Design, build, domain hosting, and maintenance for business websites and custom apps.',
    description:
      'From a clean company webpage that brings in local leads to a custom web or mobile app for customer bookings, orders, or internal workflows—we design, deploy, and maintain it under one roof.',
    deliverables: [
      'Custom responsive business websites, landing pages, and online catalogs',
      'Custom web applications and mobile-ready customer or staff portals',
      'Domain DNS management, SSL certificates, email routing, and cloud hosting',
      'Ongoing content updates, feature additions, and database backups',
    ],
    idealFor: 'Businesses launching online or replacing outdated websites and manual spreadsheets',
    quoteNeed: 'both_bundle',
  },
  {
    id: 'srv-cctv-install',
    number: '07',
    category: 'web_app_cctv',
    categoryLabel: 'CCTV Installation & Cabling',
    title: 'CCTV Installation & Structured Cabling',
    summary: 'Clean Cat6 network wiring, camera mounting, NVR configuration, and mobile viewing setup.',
    description:
      'Professional physical installation for commercial security cameras and office Ethernet drops. We plan camera angles to cover entrances, aisles, and POS counters without blind spots or messy exposed wires.',
    deliverables: [
      'Site walkthrough and optimal blind-spot-free camera placement plan',
      'Concealed Cat6 PoE cabling, patch panel termination, and cable testing',
      'NVR recording schedules, motion zones, and smartphone app pairing',
      'Integration with your business firewall for secure encrypted remote access',
    ],
    idealFor: 'Storefronts, restaurants, offices, salons, and warehouses',
    quoteNeed: 'it_only',
  },
];
