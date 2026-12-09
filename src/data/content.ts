/**
 * All institutional content on this site is taken from the official
 * LBS CII presentation deck. Do not add startups, metrics, partners or
 * testimonials here unless they are verified by the Center.
 */
import type { LucideIcon } from 'lucide-react'
import {
  Armchair,
  Award,
  BadgeCheck,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Cpu,
  FileSignature,
  FileText,
  Gavel,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Mic,
  Network,
  Rocket,
  Scale,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  UsersRound,
} from 'lucide-react'
import { asset } from '../lib/asset'

export const ORG = {
  name: 'L.B.S. Center for Innovation & Incubation',
  short: 'LBS CII',
  addressLines: ['Lakshbar Bajha, Pratapganj', 'Main Ayodhya Highway', 'Lucknow – Barabanki Corridor, Uttar Pradesh'],
  addressInline: 'Lakshbar Bajha, Pratapganj, Main Ayodhya Highway, Lucknow',
  /** Area-level search used when VITE_MAP_QUERY is not set (see src/lib/contact.ts). */
  mapQuery: 'Lakshbar Bajha, Pratapganj, Ayodhya Road, Uttar Pradesh',
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About & Governance' },
  { to: '/program', label: 'Programs & Policy' },
  { to: '/infrastructure', label: 'Infrastructure' },
  { to: '/apply', label: 'Apply for Incubation' },
] as const

export interface Feature {
  icon: LucideIcon
  title: string
  body: string
}

/* ---------- Key identified areas ---------- */
export const PILLARS: Feature[] = [
  {
    icon: Armchair,
    title: 'Co-Working Space',
    body: 'A collaborative, flexible workspace with high-speed internet and office resources for entrepreneurs to build and innovate.',
  },
  {
    icon: Handshake,
    title: 'Industry & Investor Connect',
    body: 'Facilitating networking and partnerships with industry leaders, angel investors and VCs to secure funding and market access.',
  },
  {
    icon: UsersRound,
    title: 'Community of Innovative Individuals',
    body: 'A dynamic peer ecosystem that encourages collaboration, knowledge-sharing and collective growth.',
  },
  {
    icon: GraduationCap,
    title: 'Master Classes & Knowledge Sessions',
    body: 'Specialised workshops led by domain experts on business development, fundraising, marketing, legal compliance and financial management.',
  },
]

/* ---------- Vision / mission / values ---------- */
export const VISION =
  'To be the preferred choice of ecosystem for innovators and entrepreneurs in offering a cohesive environment to innovate, nurture, and achieve growth for products and services-based businesses with social impact.'

export const MISSION = [
  'Identify potential scientific, business, and social impact problem areas and address them through innovative products and services with sound business models.',
  'Discover potential innovators and budding entrepreneurs and groom them to establish successful enterprises.',
  'Promote scientific and social innovations through partnerships with the ecosystem, government, and other enabling agencies.',
]

export const VALUES: Feature[] = [
  { icon: Lightbulb, title: 'Innovation', body: 'We encourage creativity and out-of-the-box thinking.' },
  { icon: HeartHandshake, title: 'Collaboration', body: 'We believe in the power of working together.' },
  { icon: ShieldCheck, title: 'Integrity', body: 'We uphold the highest ethical standards in all our endeavours.' },
  { icon: Award, title: 'Excellence', body: 'We strive for the highest quality in everything we do.' },
]

/* ---------- Incubation support & services ---------- */
export const SERVICES: Feature[] = [
  {
    icon: BriefcaseBusiness,
    title: 'Business Mentorship',
    body: 'Access to experienced entrepreneurs, industry experts and professionals for guidance on strategy, marketing and operations.',
  },
  {
    icon: Building2,
    title: 'Infrastructure & Office Space',
    body: 'Affordable office space, co-working spaces, high-speed internet and other office resources.',
  },
  {
    icon: Cpu,
    title: 'Technical Support',
    body: 'Research and development resources and technical expertise from LBS CII and partner institutions.',
  },
  {
    icon: BookOpen,
    title: 'Workshops & Training',
    body: 'Regular workshops on business development, fundraising, marketing, legal compliance, financial management and more.',
  },
  {
    icon: Network,
    title: 'Networking Opportunities',
    body: 'Regular events to connect with investors, potential clients and other startups.',
  },
  {
    icon: Banknote,
    title: 'Funding & Investment',
    body: 'Facilitated access to venture capital, angel investors and other funding sources, plus pitch preparation support.',
  },
  {
    icon: Scale,
    title: 'Legal & Regulatory Support',
    body: 'Access to legal services for business formation, intellectual property, contracts and other legal needs.',
  },
]

/* ---------- People ---------- */
export interface Person {
  name: string
  role: string
  photo?: string
}

export const BOARD: Person[] = [
  { name: 'Mr. Amrit Srivastava', role: 'Chairperson / Managing Director', photo: asset('/images/team/amrit-srivastava.jpg') },
  { name: 'Dr. Mamta Srivastava', role: 'Chairperson / Managing Director', photo: asset('/images/team/mamta-srivastava.jpg') },
  { name: 'Dr. Aishwarya Singh', role: 'Legal Advisor / College President', photo: asset('/images/team/aishwarya-singh.jpg') },
  { name: 'Mr. Anany Chandra', role: 'Incubation Manager', photo: asset('/images/team/anany-chandra.jpg') },
]

export const MENTORS: Person[] = [
  { name: 'Dr. Desh Deepak Pandey', role: 'Mentor Advisor', photo: asset('/images/team/desh-deepak-pandey.jpg') },
  { name: 'Dr. Shiv Sharan Patel', role: 'Mentor Advisor', photo: asset('/images/team/shiv-sharan-patel.jpg') },
  { name: 'Mr. Mrityunjay Nath Garg', role: 'Mentor Advisor', photo: asset('/images/team/mrityunjay-nath-garg.jpg') },
  { name: 'Mr. Avdhesh Verma', role: 'Mentor Advisor' },
  { name: 'Mrs. Bhagya B.K.', role: 'Mentor Advisor', photo: asset('/images/team/bhagya-bk.jpg') },
]

export const TEAM: Person[] = [
  { name: 'Mohd. Safeel', role: 'Incubator Assistant Manager', photo: asset('/images/team/mohd-safeel.jpg') },
  { name: 'Huzaifa Afzal', role: 'Incubator Assistant', photo: asset('/images/team/huzaifa-afzal.jpg') },
  { name: 'Ankur Prasad', role: 'Technical Staff', photo: asset('/images/team/ankur-prasad.jpg') },
]

/* ---------- Governing council ---------- */
export const COUNCIL_FORMATION =
  "In line with the establishment of the LBS Center for Innovation and Incubation, the formation of a Governing Council is approved. The Council's primary role is to oversee, guide, and ensure the effective operation and growth of the Center, contributing to the development of startups and fostering innovation and entrepreneurship."

export const COUNCIL_OBJECTIVES = [
  'Overseeing the strategic direction and operational management of the Center.',
  'Supporting the development and execution of initiatives that promote the growth of startups and innovation.',
  'Facilitating connections with industry leaders, investors and mentors to help startups scale.',
  'Approving and reviewing key decisions on funding, partnerships, and services such as co-working spaces, mentoring programmes and educational sessions.',
  'Ensuring compliance with relevant regulations, policies and standards in the operations of the Center.',
]

export const COUNCIL_MEMBER_ROLE = [
  'Provide expertise and guidance in startup development, funding, industry trends and education.',
  'Actively engage with the community of startups and entrepreneurs.',
  'Help build strategic partnerships with industries, investors and mentors.',
  'Contribute to programmes such as master classes, mentoring and knowledge sessions.',
]

/* ---------- Policy ---------- */
export const POLICY_INTRO =
  'The LBS CII Incubation Program is designed to be a dynamic and supportive environment for innovative startups. Through access to resources, mentorship, funding, and a strong entrepreneurial network, we aim to foster the growth of businesses that will drive innovation and contribute positively to society and the economy.'

export const OBJECTIVES: Feature[] = [
  { icon: Rocket, title: 'Nurture Startups', body: 'Provide critical resources and guidance to startups at various stages of development.' },
  { icon: Sparkles, title: 'Promote Innovation', body: 'Foster an innovative environment where new ideas can flourish.' },
  { icon: Target, title: 'Create Impact', body: 'Encourage ventures that positively impact the community, economy and society.' },
  { icon: GraduationCap, title: 'Enhance Skills & Capacity', body: 'Equip entrepreneurs with the skills and tools to navigate the startup ecosystem successfully.' },
  { icon: Users, title: 'Foster Collaboration', body: 'Build a network of mentors, investors and partners that supports the growth of startups.' },
]

export const CRITERIA = [
  {
    title: 'Need for Incubation Services',
    body: 'Startups must demonstrate a clear requirement for the incubation support offered by the Centre, such as mentorship, resources and networking opportunities.',
  },
  {
    title: 'Business Viability',
    body: 'Applicants should exhibit potential for sustainable growth and scalability in their business models, with clear profitability goals.',
  },
]

export interface Step {
  icon: LucideIcon
  title: string
  short: string
  body: string
  points?: string[]
}

export const SELECTION_STEPS: Step[] = [
  {
    icon: FileSignature,
    title: 'Non-Disclosure Agreement',
    short: 'Mutual NDA',
    body: 'A mutual NDA is signed between the entrepreneur and LBS CII to safeguard confidential information, ideas and intellectual property.',
  },
  {
    icon: FileText,
    title: 'Submission of Application Package',
    short: 'Application package',
    body: 'Entrepreneurs provide a comprehensive application, which includes:',
    points: [
      'A detailed business plan',
      "Tax returns for the previous three years (if applicable)",
      'Corporate structure, bylaws and ownership details',
    ],
  },
  {
    icon: SearchCheck,
    title: 'Expert Committee Evaluation',
    short: 'Committee review',
    body: 'A panel of experts evaluates the application on the following criteria:',
    points: [
      'Merit of the business proposal',
      "Entrepreneur's background, experience and commitment",
      'Financial viability and market research',
      'Growth potential and SWOT analysis',
      'Extent of innovation or use of technology',
      'Understanding of market conditions and strategies for success',
    ],
  },
  {
    icon: Mic,
    title: 'Business Plan Presentation',
    short: 'Live pitch',
    body: 'Entrepreneurs present their business plans to the expert committee and address its questions or concerns.',
  },
  {
    icon: Gavel,
    title: 'Due Diligence',
    short: 'Due diligence',
    body: 'The committee performs a thorough evaluation, including background checks and financial reviews, to ensure credibility.',
  },
  {
    icon: BadgeCheck,
    title: 'Final Decision',
    short: 'Final decision',
    body: 'The expert committee makes a final decision based on the comprehensive evaluation.',
  },
]

export const GRADUATION: Feature[] = [
  { icon: TrendingUp, title: 'Self-Sustenance', body: 'The startup generates sufficient revenue to operate independently.' },
  { icon: Banknote, title: 'Investor Funding', body: 'The startup secures investment to scale its operations and no longer requires incubation support.' },
  { icon: Handshake, title: 'Business Exit', body: 'The entrepreneur successfully sells or merges the venture.' },
]

export const ROADMAP = [
  {
    phase: 'Phase 1',
    months: 'Months 1–3',
    title: 'Assessment & Foundation',
    items: ['Financial audit & current state analysis', 'Define financial sustainability goals', 'Cost control measures', 'Fundraising strategy'],
  },
  {
    phase: 'Phase 2',
    months: 'Months 4–9',
    title: 'Revenue Generation & Diversification',
    items: ['Identifying revenue streams', 'Alumni & community engagement', 'Revenue forecasting and financial modelling'],
  },
  {
    phase: 'Phase 3',
    months: 'Months 10–15',
    title: 'Operational Efficiency & Ecosystem Strengthening',
    items: ['Expand collaborative partnerships', 'Investment & venture capital engagement', 'Optimising marketing & visibility'],
  },
  {
    phase: 'Phase 4',
    months: 'Months 16–24',
    title: 'Monitoring, Scaling & Long-Term Sustainability',
    items: ['Monitoring and reporting', 'Scaling revenue streams', 'Building an endowment fund', 'Financial risk management'],
  },
]

export const ONGOING_ACTIONS = ['Regular fundraising & grant writing', 'Financial education and training', 'Stakeholder engagement']

/* ---------- Infrastructure ---------- */
export type FacilityCategory = 'Campus & Reception' | 'Co-Working & Offices' | 'Labs & Conference' | 'Auditorium'

export const FACILITY_CATEGORIES: ('All' | FacilityCategory)[] = [
  'All',
  'Campus & Reception',
  'Co-Working & Offices',
  'Labs & Conference',
  'Auditorium',
]

export const FACILITIES = [
  {
    title: 'LBS CII Main Building',
    body: 'Dedicated innovation & incubation block on the Main Ayodhya Highway, Lakshbar Bajha, Pratapganj.',
    image: asset('/images/facilities/building-entrance.jpg'),
  },
  {
    title: 'Co-Working Space',
    body: 'Modern glass-enclosed collaborative workspace and reception lounge.',
    image: asset('/images/facilities/coworking-glass.jpg'),
  },
  {
    title: 'Incubation Team Office',
    body: 'Dedicated administrative and founder support office.',
    image: asset('/images/facilities/team-office.jpg'),
  },
  {
    title: 'Conference Room',
    body: 'Structured meeting and boardroom facility for mentor sessions and pitch reviews.',
    image: asset('/images/facilities/conference-room.jpg'),
  },
  {
    title: 'Computer Lab',
    body: 'Fully equipped desktop computing lab for technical prototyping, R&D and training sessions.',
    image: asset('/images/facilities/computer-lab-2.jpg'),
  },
  {
    title: 'Seminar & Event Auditorium',
    body: 'Large-capacity hall for master classes, investor demo days and entrepreneurship summits.',
    image: asset('/images/facilities/auditorium.jpg'),
  },
]

export interface GalleryItem {
  src: string
  title: string
  caption: string
  category: FacilityCategory
  w: number
  h: number
}

export const GALLERY: GalleryItem[] = [
  { src: asset('/images/facilities/building-entrance.jpg'), title: 'LBS CII Main Building', caption: 'Main entrance of the innovation & incubation block, Main Ayodhya Highway.', category: 'Campus & Reception', w: 1805, h: 1161 },
  { src: asset('/images/facilities/building-banner.jpg'), title: 'Building Façade', caption: 'The L.B.S. Center for Innovation & Incubation building.', category: 'Campus & Reception', w: 1466, h: 505 },
  { src: asset('/images/facilities/reception-lounge.jpg'), title: 'Reception Lounge', caption: 'Reception and waiting lounge adjoining the co-working area.', category: 'Campus & Reception', w: 1280, h: 630 },
  { src: asset('/images/facilities/coworking-glass.jpg'), title: 'Co-Working Space', caption: 'Glass-enclosed collaborative workspace.', category: 'Co-Working & Offices', w: 1280, h: 633 },
  { src: asset('/images/facilities/team-office.jpg'), title: 'Incubation Team Office', caption: 'Administrative and founder support office.', category: 'Co-Working & Offices', w: 1280, h: 576 },
  { src: asset('/images/facilities/meeting-room-2.jpg'), title: 'Meeting Room', caption: 'Meeting space for mentor sessions and team discussions.', category: 'Co-Working & Offices', w: 640, h: 576 },
  { src: asset('/images/facilities/conference-room.jpg'), title: 'Conference Room', caption: 'Boardroom-style facility for mentor sessions and pitch reviews.', category: 'Labs & Conference', w: 1280, h: 576 },
  { src: asset('/images/facilities/conference-entrance.jpg'), title: 'Conference Room Entrance', caption: 'Entrance to the conference room.', category: 'Labs & Conference', w: 640, h: 576 },
  { src: asset('/images/facilities/meeting-room-1.jpg'), title: 'Discussion Room', caption: 'Room for structured reviews and one-on-one sessions.', category: 'Labs & Conference', w: 640, h: 576 },
  { src: asset('/images/facilities/seminar-room.jpg'), title: 'Session Room', caption: 'Long-table room for workshops and committee sessions.', category: 'Labs & Conference', w: 640, h: 576 },
  { src: asset('/images/facilities/computer-lab-2.jpg'), title: 'Computer Lab', caption: 'Desktop computing lab for prototyping, R&D and training.', category: 'Labs & Conference', w: 1280, h: 576 },
  { src: asset('/images/facilities/computer-lab-1.jpg'), title: 'Computer Lab — Workstations', caption: 'Rows of workstations in the computer lab.', category: 'Labs & Conference', w: 640, h: 576 },
  { src: asset('/images/facilities/auditorium.jpg'), title: 'Seminar & Event Auditorium', caption: 'Large-capacity hall for master classes, demo days and summits.', category: 'Auditorium', w: 1280, h: 633 },
]

/* ---------- Application form options ---------- */
export const STAGES = ['Ideation', 'Prototype / MVP', 'Early Revenue', 'Scaling'] as const
export const ENTITIES = ['Not Yet Incorporated', 'Proprietorship / Partnership', 'LLP', 'Private Limited'] as const
export const SECTORS = ['Scientific / DeepTech', 'Social Impact', 'Services / B2B', 'Product / Manufacturing', 'Other'] as const
export const SUPPORT_NEEDS = ['Mentorship', 'Co-working', 'Technical R&D', 'Funding Access'] as const
export const DOC_READINESS = [
  'Business Plan Ready',
  'Corporate Bylaws / Ownership Details',
  'Past 3 Years Tax Returns (if applicable)',
  'Willing to Sign Mutual NDA',
] as const
