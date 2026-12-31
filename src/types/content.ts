export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  icon: string;
  href: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
}

export interface Differential {
  title: string;
  description: string;
}

export interface Testimonial {
  text: string;
  name: string;
  role: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  label: string;
  value: string;
  href?: string;
}
