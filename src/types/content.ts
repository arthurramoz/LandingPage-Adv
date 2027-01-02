export interface NavItem {
  label: string;
  href: string;
}

export interface Site {
  name: string;
  brand: string;
  lawyer: string;
  oab: string;
  city: string;
  phone: string;
  phoneRaw: string;
  email: string;
  address: string;
  hours: string;
  navigation: NavItem[];
}

export interface Step {
  title: string;
  description: string;
}

export interface PracticeArea {
  slug: string;
  title: string;
  fullTitle: string;
  description: string;
  situations: string[];
  documents: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
