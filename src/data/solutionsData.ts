import { HardwareItem, ServiceItem, CaseStudy, FaqItem } from '../types';

export const COMPANY_INFO = {
  name: 'Plan A Solution',
  legalName: 'Plan A Solution IT & POS Systems Inc.',
  domain: 'planasolution.com',
  hostUrl: 'https://planasolution.com',
  website: 'https://planasolution.com',
  email: 'online@planasolution.com',
  supportEmail: 'online@planasolution.com',
  phone: '647 229 1326',
  directPhone: '647 229 1326',
  hours: 'Technical Dispatch & Dedicated Support Available',
  officeHours: 'Mon - Fri: 8:00 AM - 7:00 PM EST',
  tagline: 'Enterprise-Grade IT & Next-Gen POS for Growing Businesses',
  heroImagePos: '/src/assets/images/pos_terminal_setup_1790913002947.jpg',
  heroImageIt: '/src/assets/images/it_solutions_workspace_1790913016128.jpg',
};

export const IT_SERVICES: ServiceItem[] = [
  {
    id: 'managed-it',
    title: 'Managed IT & Helpdesk Support',
    category: 'it',
    shortDesc: 'Proactive workstation monitoring, lightning-fast remote helpdesk, and dedicated local technician dispatch.',
    fullDesc: 'Eliminate downtime and internal frustration. We manage your laptops, desktops, operating system updates, license renewals, and printers with rapid response for critical issues.',
    iconName: 'Headphones',
    features: [
      'Unlimited remote helpdesk for staff questions & troubleshooting',
      'Automated OS security patching & third-party software updates',
      'Hardware lifecycle tracking & fast equipment provisioning',
      'Onsite technician dispatch when remote resolution is not enough'
    ],
    idealFor: 'Startups & small businesses with 5–100 employees without dedicated in-house IT'
  },
  {
    id: 'network-wifi',
    title: 'Commercial Wi-Fi & Network Infrastructure',
    category: 'it',
    shortDesc: 'High-density mesh Wi-Fi, low-latency commercial routers, and isolated guest vs. staff networks.',
    fullDesc: 'A slow or dropping connection hurts customer transactions and halts employee productivity. We engineer robust, enterprise-grade network architectures with automated dual-ISP failover.',
    iconName: 'Wifi',
    features: [
      'Dual-WAN router with automated LTE 4G/5G failover',
      'Secure VLAN segmentation (PCI compliant for POS, private for staff, throttled for guests)',
      'Structured Ethernet cabling & neat wall-mount server rack installation',
      'Zero-deadzone Wi-Fi 6 coverage across your entire store or office'
    ],
    idealFor: 'Retail storefronts, cafes, co-working offices, and fast-paced tech startups'
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Endpoint Protection',
    category: 'security',
    shortDesc: 'Modern EDR protection, anti-ransomware defenses, email phishing filters, and PCI-DSS compliance audits.',
    fullDesc: 'Small businesses are the primary target for automated ransomware bots and credential phishing. We deploy defense-in-depth security without slowing down your team.',
    iconName: 'ShieldCheck',
    features: [
      'Next-generation AI antivirus & behavioral threat containment',
      'Enterprise email filtering for Microsoft 365 & Google Workspace',
      'Mandatory Multi-Factor Authentication (MFA) implementation',
      'PCI-DSS compliance readiness for payment card processing terminals'
    ],
    idealFor: 'Businesses handling sensitive customer info, payment transactions, and intellectual property'
  },
  {
    id: 'cloud-workspace',
    title: 'Cloud Migration & Google / 365 Setup',
    category: 'cloud',
    shortDesc: 'Frictionless migration to Google Workspace or Microsoft 365 with unified identity and automated onboarding.',
    fullDesc: 'Get your startup or small business setup right the first time. We configure company email domains, shared drives, security policies, and user onboarding in 48 hours.',
    iconName: 'Cloud',
    features: [
      'Zero-downtime mailbox & calendar migration from old hosts',
      'Granular permission policies on Google Drive & SharePoint',
      'Single Sign-On (SSO) to protect company tools and apps',
      'Instant 1-click user offboarding to revoke company data access immediately'
    ],
    idealFor: 'Seed & Series-A startups, newly opening storefronts, and businesses upgrading from legacy POP/IMAP email'
  },
  {
    id: 'backup-disaster',
    title: 'Automated Cloud Backup & Disaster Recovery',
    category: 'it',
    shortDesc: 'Continuous encrypted cloud backups with 15-minute recovery point objectives to safeguard business continuity.',
    fullDesc: 'Hardware will eventually fail, and accidental file deletions happen. Our immutable cloud backups allow your operations to be restored quickly with zero data loss.',
    iconName: 'DatabaseBackup',
    features: [
      'Encrypted daily & hourly snapshots of workstations and servers',
      'Ransomware-proof immutable offsite cloud repositories',
      'Quarterly disaster recovery simulations to ensure clean restores',
      'Fast bare-metal restore to temporary loaner hardware'
    ],
    idealFor: 'Retailers, medical/legal offices, and digital startups holding critical business databases'
  },
  {
    id: 'startup-launchpad',
    title: 'Startup & New Location IT Launchpad',
    category: 'it',
    shortDesc: 'Turnkey Day-1 office or store opening package: internet, hardware, network, POS, and software configured in 5 days.',
    fullDesc: 'Opening a new shop, studio, or corporate office? Hand off the entire technical checklist to Plan A Solution. We arrive before your grand opening and test every single port, screen, and register.',
    iconName: 'Rocket',
    features: [
      'Complete pre-opening site survey & ISP coordination',
      'Equipment procurement at wholesale partner pricing',
      'Onsite installation of all switches, APs, POS terminals, and monitors',
      'Dedicated standby engineer present during your grand opening launch'
    ],
    idealFor: 'First-time founders and expanding franchise/branch locations'
  }
];

export const POS_SOLUTIONS = [
  {
    id: 'pos-retail',
    title: 'High-Velocity Retail POS',
    subtitle: 'Lightning checkout, barcode scanning, matrix inventory & multi-store sync.',
    description: 'Designed for fast transactions, instant receipt printing, customer loyalty lookups, and inventory management across sizes, colors, and SKUs.',
    features: [
      'Scan-and-go speed with omnidirectional 1D/2D barcode compatibility',
      'Real-time inventory matrix with automatic reorder triggers',
      'Seamless returns, gift card issuing, and customer loyalty points',
      'Works seamlessly with Shopify, WooCommerce, and QuickBooks'
    ],
    iconName: 'ShoppingBag'
  },
  {
    id: 'pos-restaurant',
    title: 'Restaurant, Cafe & Bar POS',
    subtitle: 'Table mapping, modifiers, kitchen display routing, and rapid tipping.',
    description: 'Built for high-volume food and beverage operations. Speed up orders from the front counter or tableside straight to the kitchen display system (KDS).',
    features: [
      'Custom floor plans, visual table management, and seat assignment',
      'Complex modifier menus with combo items and kitchen station routing',
      'Split checks by seat, item, or custom payment amounts in seconds',
      'Integrated online ordering & third-party delivery dispatch'
    ],
    iconName: 'Utensils'
  },
  {
    id: 'pos-mobile',
    title: 'Mobile & Handheld Checkout',
    subtitle: 'Bust long lines, take payments at the table, or sell on-the-go.',
    description: 'Compact wireless terminals with built-in thermal printers and chip/NFC readers so staff can close sales anywhere inside or outside your store.',
    features: [
      'Built-in 4G LTE cellular backup and Wi-Fi roaming',
      'Accept Apple Pay, Google Pay, tap-to-pay, and chip cards anywhere',
      'All-day 12-hour swappable battery life for festivals, patios, or pop-ups',
      'Instantly prints or texts receipts to customer phone numbers'
    ],
    iconName: 'Smartphone'
  },
  {
    id: 'pos-payments',
    title: 'Fair-Rate Payment Processing',
    subtitle: 'No hidden gateway markups, zero predatory contracts, next-day payout.',
    description: 'We don’t trap you in multi-year predatory processor contracts. Get transparent interchange-plus pricing or predictable flat-rate processing with next-day deposits.',
    features: [
      'Interchange-plus transparency with no hidden junk fees',
      'Offline store-and-forward mode: keep swiping cards even if internet drops',
      'End-to-end tokenization and EMV point-to-point encryption (P2PE)',
      'Next-day bank deposits directly into your commercial checking account'
    ],
    iconName: 'CreditCard'
  }
];

export const HARDWARE_CATALOG: HardwareItem[] = [
  {
    id: 'plana-apex-station',
    name: 'Plan A Apex Station 15.6',
    category: 'terminal',
    subtitle: 'Flagship Dual-Screen Smart POS Terminal',
    description: 'Ultra-responsive 15.6" Full HD capacitive touch screen with an adjustable 10.1" customer-facing display for customer signature, tips, and itemized bill transparency.',
    highlight: 'Dual HD screens + Aluminum die-cast body',
    image: '/src/assets/images/pos_terminal_setup_1790913002947.jpg',
    specs: [
      { label: 'Primary Screen', value: '15.6" IPS 1080p FHD (Bezel-less)' },
      { label: 'Customer Screen', value: '10.1" IPS Customer Display' },
      { label: 'Processor', value: 'Quad-Core 2.0 GHz Industrial SoC' },
      { label: 'Memory / Storage', value: '4GB LPDDR4 / 64GB High-Speed eMMC' },
      { label: 'OS', value: 'Plan A Hardened Retail OS (Android / Win IoT)' }
    ],
    ports: ['4x USB-A 3.0', '1x RJ45 Gigabit Ethernet', '1x RJ12 Cash Drawer', '1x 3.5mm Audio', 'Dual-Band Wi-Fi 6 & Bluetooth 5.2'],
    warranty: '3-Year Advance Hardware Replacement Warranty'
  },
  {
    id: 'plana-pocket-go',
    name: 'Plan A Pocket Go 5.5',
    category: 'mobile',
    subtitle: 'All-in-One Handheld POS & Thermal Printer',
    description: 'Lightweight handheld powerhouse equipped with an EMV chip reader, contactless NFC antenna, optical barcode scanner, and integrated 58mm thermal receipt printer.',
    highlight: 'Built-in printer + 4G LTE roaming',
    specs: [
      { label: 'Screen', value: '5.5" HD Sunlight-Readable Touchscreen' },
      { label: 'Payment Acceptance', value: 'EMV Chip, Contactless NFC, Magnetic Stripe' },
      { label: 'Printer', value: 'Integrated 58mm Thermal, 70mm/s' },
      { label: 'Battery', value: '5200mAh Lithium-Ion (14+ hrs active use)' },
      { label: 'Connectivity', value: '4G LTE SIM Slot + Dual-Band Wi-Fi' }
    ],
    ports: ['1x USB Type-C Fast Charge', 'Dual SIM / eSIM slot', 'NFC & Bluetooth 5.0'],
    warranty: '2-Year Advance Replacement Warranty'
  },
  {
    id: 'plana-thermal-printer',
    name: 'Plan A UltraPrint 80mm',
    category: 'printer',
    subtitle: 'Heavy-Duty High-Speed Thermal Receipt Printer',
    description: 'Prints crisp receipts, order tickets, and barcodes at 300mm/s. Designed with a jam-free auto-cutter tested for over 2 million cuts and splash-resistant casing.',
    highlight: '300mm/s speed + Triple interface',
    specs: [
      { label: 'Print Speed', value: '300 mm/sec ultra-fast output' },
      { label: 'Paper Width', value: '80mm standard receipt roll' },
      { label: 'Auto-Cutter Life', value: '2,000,000+ clean cuts' },
      { label: 'Wall Mountable', value: 'Yes, with integrated bracket slots' }
    ],
    ports: ['Ethernet LAN', 'USB 2.0', 'Serial RS232', 'RJ12 Cash Drawer Trigger'],
    warranty: '3-Year Standard Commercial Warranty'
  },
  {
    id: 'plana-scanner-pro',
    name: 'Plan A Horizon 2D Scanner',
    category: 'scanner',
    subtitle: 'Omnidirectional Hands-Free Barcode Scanner',
    description: 'Effortlessly reads damaged, wrinkled, or high-density 1D and 2D QR barcodes from paper tags as well as customer smartphone screens with instant beep confirmation.',
    highlight: 'Reads smartphone screens & scratched tags',
    specs: [
      { label: 'Optical Sensor', value: '1280 x 800 CMOS Image Sensor' },
      { label: 'Supported Codes', value: 'UPC/EAN, Code 128, QR Code, Data Matrix, PDF417' },
      { label: 'Scan Angle', value: 'Horizontal 60°, Vertical 45°' },
      { label: 'Drop Resistance', value: 'Designed to survive 1.5m drops to concrete' }
    ],
    ports: ['USB-A Plug & Play (Keyboard Wedge / HID / Virtual COM)'],
    warranty: '2-Year Replacement Warranty'
  },
  {
    id: 'plana-edge-guard',
    name: 'Plan A Secure Gateway V2',
    category: 'networking',
    subtitle: 'Dual-WAN Firewall Router with Auto LTE Failover',
    description: 'Engineered specifically for retail and hospitality locations. If your primary fiber or cable internet cuts out, traffic seamlessly switches to LTE in under 2 seconds without dropping payments.',
    highlight: 'Zero-drop payment failover guarantee',
    image: '/src/assets/images/it_solutions_workspace_1790913016128.jpg',
    specs: [
      { label: 'Failover Time', value: '<2.0 Seconds Auto-Switching' },
      { label: 'Throughput', value: '1.2 Gbps Hardware NAT Routing' },
      { label: 'VLANs', value: 'Up to 8 Isolated VLANs (POS, Staff, CCTV, Guests)' },
      { label: 'Cloud Management', value: '24/7 Remote Monitoring by Plan A Engineers' }
    ],
    ports: ['2x Gigabit WAN', '4x Gigabit PoE+ LAN', '1x USB LTE Backup Modems'],
    warranty: 'Lifetime Hardware Replacement with Active Managed IT Plan'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'coffee-roaster',
    clientName: 'Copper & Oak Artisan Bakery & Cafe',
    industry: 'Hospitality / Cafe',
    businessSize: '2 Locations, 24 Staff',
    challenge: 'Previous legacy POS froze during morning rush hour rushes, credit card processing dropped twice a month due to flaky cable internet, and staff struggled with complex tip distribution.',
    solution: 'Plan A Solution deployed dual-screen Apex stations with customer-facing tip screens, installed Plan A Secure Gateway with 4G LTE failover, and routed kitchen tickets to digital displays.',
    results: [
      '38% faster customer queue processing during morning peak',
      'Zero hours of payment downtime over the last 14 months',
      'Automatic daily tip reporting saved managers 6 hours/week'
    ],
    quote: 'Before Plan A Solution, our registers would crash during the 8:30 AM rush and we lost hundreds in sales. Plan A gave us reliable hardware, bulletproof internet backup, and peace of mind.',
    author: 'Elena Rostova',
    role: 'Co-Owner & Managing Director'
  },
  {
    id: 'tech-startup',
    clientName: 'Veloce Data Systems',
    industry: 'Fintech & Cloud Analytics',
    businessSize: 'Seed Stage Startup (32 Employees)',
    challenge: 'Rapidly hired engineers across remote and on-premise locations. Had zero formal IT onboarding, disorganized Google Workspace permissions, unmanaged laptops, and no security compliance.',
    solution: 'Plan A Solution stepped in as their Virtual CTO & Managed IT department, deploying automated device management (MDM), enforcing MFA, setting up isolated office Wi-Fi, and handling new hire laptop setups.',
    results: [
      'Day-1 new hire setup time reduced from 2 days to 30 minutes',
      'Achieved SOC 2 readiness compliance within 90 days',
      'Helpdesk ticket average resolution time under 11 minutes'
    ],
    quote: 'As founders, we had no time to troubleshoot Wi-Fi dropouts or configure employee laptops. Plan A Solution is like having our own senior in-house IT team at a fraction of the cost.',
    author: 'David Chen',
    role: 'Founder & CEO'
  },
  {
    id: 'retail-boutique',
    clientName: 'Moderne Goods Apparel',
    industry: 'Specialty Retail & E-Commerce',
    businessSize: 'Downtown Store + Online Shop',
    challenge: 'Stock numbers between their brick-and-mortar storefront and Shopify web shop were constantly out of sync, causing accidental overselling of high-end garments.',
    solution: 'Engineered an omnichannel Plan A Retail POS system with live cloud inventory synchronization, handheld barcode scanners for stocktaking, and contactless mobile checkout.',
    results: [
      'Inventory discrepancy errors dropped to 0%',
      'Store inventory audit time cut from 8 hours down to 90 minutes',
      'Enabled line-busting mobile checkout during holiday sales'
    ],
    quote: 'Plan A Solution took the time to understand how our boutique operates. When we expanded our floor space, they had our second station up and running in one afternoon.',
    author: 'Sarah Lin-Garrick',
    role: 'Retail Operations Director'
  }
];

export const COMPARISON_DATA = [
  {
    feature: 'Unified Support for Both IT & POS',
    plana: 'Yes — One direct phone call covers your registers, Wi-Fi, laptops, and printers',
    bigBox: 'No — Register vendor blames ISP, ISP blames router vendor, leaving you stuck',
    diy: 'No — You spend nights and weekends googling error codes yourself'
  },
  {
    feature: 'Response SLA Time',
    plana: '<15 min priority helpdesk response with direct local technician line',
    bigBox: 'Automated 1-800 telephone tree, 48-72 hour ticket turnarounds',
    diy: 'No SLA — When systems break, business stops completely'
  },
  {
    feature: 'Internet Failover for Payments',
    plana: 'Built-in LTE backup router ensures credit cards process even when cable cuts',
    bigBox: 'Expensive add-on, rarely configured properly by self-service packages',
    diy: 'Manual smartphone personal hotspot tethering while customers wait'
  },
  {
    feature: 'Hardware Contracts & Lock-in',
    plana: 'Flexible monthly agreements, zero predatory multi-year penalties',
    bigBox: 'Strict 36 to 48 month non-cancellable hardware lease contracts',
    diy: 'Upfront retail cost with standard consumer warranties (no replacements)'
  },
  {
    feature: 'Onsite Deployment & White-Glove Launch',
    plana: 'Certified engineer visits your site, cables everything, tests, and trains staff',
    bigBox: 'Cardboard box shipped to your door; self-install guide',
    diy: '100% self-installed after hours with trial-and-error wiring'
  }
];

export const FAQS: FaqItem[] = [
  {
    category: 'it',
    question: 'How quickly can Plan A Solution onboard our small business or startup?',
    answer: 'Standard remote onboarding for IT management, email migrations, and cloud security takes 24 to 48 hours. If you need physical network cabling, Wi-Fi access point mounting, and POS hardware deployment, our engineers typically schedule and complete physical installations within 3 to 5 business days.'
  },
  {
    category: 'pos',
    question: 'Can your POS system keep running if our internet provider has an outage?',
    answer: 'Yes! Plan A POS systems feature dual protection: our Plan A Secure Gateway hardware automatically routes transactions through redundant 4G/5G cellular channels within 2 seconds. Furthermore, our POS software includes an encrypted Offline Store-and-Forward mode that continues authorizing transactions safely even during total blackouts, syncing immediately once reconnected.'
  },
  {
    category: 'pos',
    question: 'Are there hidden card processing fees or cancellation penalties?',
    answer: 'None. We believe in fair, transparent interchange-plus processing. You receive clear statements showing the exact interchange cost from Visa/Mastercard plus a transparent minimal processing markup. We do not enforce 3-year predatory contracts or termination penalties.'
  },
  {
    category: 'it',
    question: 'What happens if a computer or POS terminal breaks down?',
    answer: 'Our Managed IT and POS plans include Advance Hardware Replacement. If a terminal or network gateway suffers a hardware failure, we dispatch a pre-configured replacement directly to your location with same-day or next-business-day priority so you never miss customer sales.'
  },
  {
    category: 'support',
    question: 'Who answers when we call for technical support?',
    answer: 'You speak directly with trained, certified technicians who understand your business configuration. We do not route your calls through overseas script-readers. For critical issues like payment terminal lockouts or network crashes, our emergency dispatch priority line is active 24/7/365.'
  },
  {
    category: 'pricing',
    question: 'Do you offer combined bundle discounts for both IT and POS?',
    answer: 'Yes! Businesses that bundle Plan A Managed IT with our POS hardware and merchant solutions receive up to 30% off monthly support costs, waived hardware provisioning fees, and free onsite network installation.'
  }
];
