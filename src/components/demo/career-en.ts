import type { CareerStation } from '@/data/career';

type CareerCopy = Pick<CareerStation, 'role' | 'period' | 'highlights'> &
  Partial<Pick<CareerStation, 'location' | 'company' | 'companyFull' | 'workMode' | 'employment' | 'note'>>;

export const careerEnglish: Record<string, CareerCopy> = {
  amber: {
    role: 'Head of IT', period: 'Aug 2026 – present', employment: 'Full-time',
    highlights: [
      'Lead internal IT and set its strategic direction',
      'Build secure, scalable and efficient IT infrastructure for a growing AI startup',
      'Administer core SaaS systems, including Microsoft 365, Atlassian, and identity and collaboration tools',
      'Set security standards for MFA, patching, endpoint security and backups',
      'Manage the device fleet, mobile devices, and policies for devices and access',
      'Lead system migrations, automation projects and tool consolidation',
    ],
  },
  schumacher: {
    role: 'Head of IT', period: 'Jul 2025 – Jul 2026', workMode: 'On-site', employment: 'Full-time',
    highlights: [
      'Led internal IT across the group and set the strategic direction for its systems',
      'Administered Microsoft 365, Entra ID and Active Directory, including group policies, roles and permissions',
      'Ran Hyper-V virtualization for Windows and Linux servers, a Docker platform and backups',
      'Introduced security standards, including MFA, patching, endpoint hardening and Active Directory hardening informed by a PingCastle audit',
      'Set up endpoint management for Windows and macOS and mobile device management using NinjaOne RMM',
      'Automated recurring tasks with Python, PowerShell and Microsoft Graph API, and built a central IT knowledge base',
      'Managed external providers, software licensing, contracts and IT costs',
    ],
  },
  'roos-it': {
    role: 'SAP Developer', period: 'Mar 2025 – Jun 2025', location: 'Aachen region', employment: 'Full-time',
    highlights: [
      'Implemented a custom SAP SuccessFactors extension for digital accident reporting',
      'Developed SAP Fiori applications',
    ],
    note: 'Position eliminated',
  },
  johanniter: {
    role: 'System Administrator', period: 'Aug 2023 – Feb 2025', location: 'Aachen region', workMode: 'On-site', employment: 'Full-time',
    highlights: [
      'Developed web applications in Python with Django',
      'Provided second- and third-line support, including root-cause analysis and resolution',
      'Installed, configured and maintained IT systems and employee workstations',
      'Enrolled and managed mobile endpoints through mobile device management',
      'Configured and administered network infrastructure, including switches',
    ],
  },
  fom: {
    role: 'Business Information Systems', period: 'Started in 2023 · Bachelor’s thesis submitted',
    location: 'Cologne', employment: 'Part-time',
    highlights: [
      'Used BPMN to model how access rights change when people join, move roles or leave in Active Directory and Entra ID.',
      'Evaluated practical ITIL 4 practices for the internal IT service team of a logistics group.',
      'Explored open-source virtualization alternatives for enterprise use following Broadcom’s acquisition of VMware.',
      'My bachelor’s thesis looked at how companies can govern the use of unapproved AI tools.',
    ],
  },
  selbststaendig: {
    role: 'Software Engineer & Content Creator', company: 'Self-employed',
    companyFull: 'Achim Sommer | Software Development',
    period: 'Aug 2018 – present', location: 'Aachen region', employment: 'Self-employed',
    highlights: [
      'Build modern web applications with Next.js, React and TypeScript',
      'Write scripts and mods for FiveM servers (CFX) in Lua, JavaScript, HTML and CSS',
      'Develop full-stack applications, with a focus on front-end and back-end architecture that serves users',
      'Edit and produce multimedia content in Adobe Premiere Pro',
    ],
  },
};
