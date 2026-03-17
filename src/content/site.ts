import type { LucideIcon } from 'lucide-react'
import {
  Dribbble,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from 'lucide-react'

export type NavItem = {
  id:
    | 'home'
    | 'services'
    | 'portfolio'
    | 'resume'
    | 'testimonials'
    | 'clients'
    | 'blog'
    | 'contact'
  label: string
}

export type SocialLink = {
  label: string
  href: string
  icon: LucideIcon
}

export type Service = {
  title: string
  description: string
  icon: LucideIcon
}

export type PortfolioItem = {
  title: string
  subtitle: string
  image: string
  tags: string[]
}

export type TimelineItem = {
  title: string
  org: string
  meta: string
  description: string
}

export type Testimonial = {
  name: string
  role: string
  quote: string
}

export type BlogPost = {
  title: string
  excerpt: string
  date: string
}

export const SITE = {
  name: 'Amit',
  accentName: 'Amit',
  role: 'Full-Stack Developer',
  location: 'Remote • India',
  headlinePrefix: "Hi, I’m",
  headlineSuffix: 'a Developer',
  bio: 'I build modern, high-performance web apps with a clean UX, great animations, and a strong focus on maintainability. I love shipping polished products with React, TypeScript, and server-first tooling.',
  contact: {
    email: 'hello@example.com',
    phone: '+91 00000 00000',
    location: 'Bengaluru, IN',
  },
}

export const NAV: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'What I Do' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'resume', label: 'Resume' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'clients', label: 'Clients' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
]

export const SOCIAL: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: Linkedin },
  { label: 'Twitter/X', href: 'https://x.com/', icon: Twitter },
  { label: 'Dribbble', href: 'https://dribbble.com/', icon: Dribbble },
  { label: 'Email', href: 'mailto:hello@example.com', icon: Mail },
]

import {
  Code2,
  Cpu,
  LayoutTemplate,
  Paintbrush2,
  Rocket,
  Shield,
} from 'lucide-react'

export const SERVICES: Service[] = [
  {
    title: 'App Development',
    description:
      'React + TypeScript apps with crisp UX, accessible UI, and scalable architecture.',
    icon: LayoutTemplate,
  },
  {
    title: 'API & Backend',
    description:
      'Typed APIs, auth, caching, and data modeling—optimized for reliability and speed.',
    icon: Cpu,
  },
  {
    title: 'Design Systems',
    description:
      'Token-driven UI foundations that stay consistent across features and teams.',
    icon: Paintbrush2,
  },
  {
    title: 'Performance',
    description:
      'Measure-first optimizations: bundles, rendering, caching, and responsive images.',
    icon: Rocket,
  },
  {
    title: 'Security',
    description:
      'Pragmatic security: safe defaults, dependency hygiene, and secure integrations.',
    icon: Shield,
  },
  {
    title: 'Developer Experience',
    description:
      'Tooling that scales: linting, CI, component patterns, and maintainable conventions.',
    icon: Code2,
  },
]

export const PORTFOLIO: PortfolioItem[] = [
  {
    title: 'Minimal SaaS Dashboard',
    subtitle: 'Design + Engineering',
    image: '/profile-placeholder.svg',
    tags: ['React', 'TypeScript', 'Tailwind'],
  },
  {
    title: 'E-commerce UI Kit',
    subtitle: 'Component System',
    image: '/profile-placeholder.svg',
    tags: ['UI', 'Design Tokens', 'Accessibility'],
  },
  {
    title: 'Realtime Collaboration App',
    subtitle: 'Full-stack',
    image: '/profile-placeholder.svg',
    tags: ['WebSockets', 'TanStack', 'Postgres'],
  },
  {
    title: 'Landing Page Collection',
    subtitle: 'Conversion-focused',
    image: '/profile-placeholder.svg',
    tags: ['Motion', 'SEO', 'Performance'],
  },
]

export const EDUCATION: TimelineItem[] = [
  {
    title: 'B.Tech in Computer Science',
    org: 'University Name',
    meta: '2017 — 2021',
    description:
      'Focused on software engineering, distributed systems, and human-computer interaction.',
  },
  {
    title: 'Advanced Frontend Specialization',
    org: 'Online Program',
    meta: '2022',
    description:
      'Deep dive into React performance, architecture patterns, and UI engineering.',
  },
]

export const EXPERIENCE: TimelineItem[] = [
  {
    title: 'Senior Frontend Engineer',
    org: 'Product Company',
    meta: '2024 — Present',
    description:
      'Led UI architecture, shipped new core flows, improved performance and component reuse.',
  },
  {
    title: 'Full-Stack Developer',
    org: 'Agency / Studio',
    meta: '2021 — 2024',
    description:
      'Built and delivered client projects end-to-end with modern React stacks and APIs.',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Client Name',
    role: 'Founder, Startup',
    quote:
      'Polished execution, great communication, and a premium UI. The final product felt faster and more cohesive than we expected.',
  },
  {
    name: 'Teammate Name',
    role: 'Engineering Manager',
    quote:
      'Consistently high-quality work and thoughtful architecture choices. A reliable owner for complex UI projects.',
  },
]

export const CLIENTS: { name: string }[] = [
  { name: 'Acme' },
  { name: 'Nova' },
  { name: 'Hyper' },
  { name: 'Orbit' },
  { name: 'Vertex' },
  { name: 'Pulse' },
]

export const BLOG: BlogPost[] = [
  {
    title: 'Designing Token-Driven Dark UIs',
    excerpt:
      'A practical way to keep dark themes consistent while still feeling vibrant and premium.',
    date: '2026-02-10',
  },
  {
    title: 'Motion That Feels Expensive',
    excerpt:
      'Small interaction patterns that dramatically increase perceived quality in UI.',
    date: '2026-01-05',
  },
]

export const CONTACT_DETAILS = [
  { label: 'Location', value: SITE.contact.location, icon: MapPin },
  { label: 'Phone', value: SITE.contact.phone, icon: Phone },
  { label: 'Email', value: SITE.contact.email, icon: Mail },
]
