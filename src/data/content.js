import logoImg from '../assets/images/mbsm-logo.png';
import heroBg from '../assets/images/mbsm-bg.jpeg';
import coverageBg from '../assets/images/mbsm-coverrage-cheack-1-1024x674.jpg';
import pricingCard1 from '../assets/images/mbsm-pricing-card.png';
import pricingCard2 from '../assets/images/mbsm-pricing-card-2.png';
import pricingCard3 from '../assets/images/mbsm-pricing-card-3.png';
import pricingCard6 from '../assets/images/mbsm-pricing-card-6.png';
import providerLogo from '../assets/images/mbsm-provicer-7.png';

export const logo = logoImg;
export const images = { heroBg, coverageBg };
export const brandName = 'MBSM';

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Packages', to: '/packages' },
  { label: 'Coverage', to: '/coverage' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerLinks = {
  services: [
    { label: 'Internet Packages', to: '/packages' },
    { label: 'FTP Services', to: '/ftp' },
    { label: 'Emergency Software', to: '/emergency-software' },
    { label: 'Live Sports', to: '/live-sports' },
  ],
  company: [
    { label: 'Self Care', to: '/self-care' },
    { label: 'Contact', to: '/contact' },
    { label: 'Pay Bill', to: '/pay-bill' },
    { label: 'Check Coverage', to: '/coverage' },
  ],
  legal: [
    { label: 'Terms of use', to: '/terms' },
    { label: 'Privacy policy', to: '/privacy' },
  ],
};

export const stats = [
  { value: '99.9%', label: 'Network Uptime' },
  { value: '24/7', label: 'Customer Support' },
  { value: '150+', label: 'Mbps Peak Plans' },
  { value: '10K+', label: 'Happy Customers' },
];

export const services = [
  {
    icon: 'wifi',
    title: 'Home Broadband Internet',
    description:
      'Fiber-powered home internet built for 4K streaming, gaming, and remote work—with stable speeds you can count on every day.',
  },
  {
    icon: 'shield',
    title: 'Home & Network Security',
    description:
      'Protect your home and office with secure network design, monitoring options, and professional CCTV integration.',
  },
  {
    icon: 'building',
    title: 'Corporate / SME Internet',
    description:
      'Dedicated business connectivity with scalable bandwidth, priority support, and uptime-focused infrastructure.',
  },
  {
    icon: 'server',
    title: 'Dedicated & Shared Hosting',
    description:
      'Reliable hosting for websites and apps—choose shared plans for startups or dedicated resources for high traffic.',
  },
  {
    icon: 'network',
    title: 'Network Solutions',
    description:
      'End-to-end LAN/WAN planning, installation, and maintenance for offices, campuses, and retail locations.',
  },
  {
    icon: 'camera',
    title: 'CCTV & Surveillance',
    description:
      'High-resolution cameras, remote viewing, and smart alerts to keep your property secure around the clock.',
  },
];

const defaultFeatures = [
  '100 Mbps BDIX and international speed',
  '4K YouTube & Facebook streaming',
  'Optical fiber connection',
  'Gaming cache optimized',
  '24/7 phone & online support',
  '1:8 contention ratio',
];

export const packages = [
  {
    image: pricingCard1,
    features: [...defaultFeatures, 'Entertainment up to 100 Mbps'],
    cta: 'Choose Plan',
    popular: false,
  },
  {
    image: pricingCard2,
    features: [...defaultFeatures, 'Entertainment up to 120 Mbps'],
    cta: 'Choose Plan',
    popular: true,
  },
  {
    image: pricingCard3,
    features: [...defaultFeatures, 'Entertainment up to 150 Mbps'],
    cta: 'Choose Plan',
    popular: false,
  },
  {
    image: pricingCard1,
    features: defaultFeatures,
    cta: 'Contact for details',
    popular: false,
  },
  {
    image: pricingCard2,
    features: defaultFeatures,
    cta: 'Contact for details',
    popular: false,
  },
  {
    image: pricingCard6,
    features: [
      'Service setup support',
      'Real IP available',
      'Optical fiber connection',
      'Dedicated bandwidth options',
      '24/7 phone & online support',
      'Custom SLA for business',
    ],
    cta: 'Contact for details',
    popular: false,
  },
];

export const whyChooseItems = [
  {
    icon: 'bolt',
    title: 'Multiple Upstream',
    description:
      'Redundant upstream links reduce downtime and keep your connection stable during peak hours.',
  },
  {
    icon: 'headset',
    title: 'Fast Support',
    description:
      'Local support teams respond quickly via phone, chat, and on-site visits when you need help.',
  },
  {
    icon: 'tower',
    title: 'Fiber Network',
    description:
      'Modern fiber infrastructure delivers lower latency for gaming, video calls, and cloud work.',
  },
  {
    icon: 'sliders',
    title: 'Flexible Plans',
    description:
      'Pick a package that fits your household or business—and upgrade anytime as you grow.',
  },
  {
    icon: 'map',
    title: 'Khulna Coverage',
    description:
      'Expanding coverage across Khulna city with clear availability checks before installation.',
  },
  {
    icon: 'lock',
    title: 'Secure Connection',
    description:
      'Network policies and monitoring help protect your data while you browse and work online.',
  },
];

export const testimonials = [
  {
    quote:
      'MBSM gave us stable fiber at home. Streaming and online classes run smoothly even in the evening.',
    name: 'Rahim Uddin',
    role: 'Home customer, Khulna',
  },
  {
    quote:
      'Our shop needed reliable internet for POS and CCTV. Installation was quick and support is responsive.',
    name: 'Sadia Akter',
    role: 'Small business owner',
  },
];

export const faqs = [
  {
    q: 'How do I check if MBSM is available in my area?',
    a: 'Use the Coverage page or contact our team with your address for a same-day availability check.',
  },
  {
    q: 'How long does installation take?',
    a: 'Most home installations are completed within 24–48 hours after confirmation, weather permitting.',
  },
  {
    q: 'Can I upgrade my package later?',
    a: 'Yes. Log in to Self Care or call support to change speed tiers without changing your line.',
  },
];

export const providerLogos = Array(8).fill(providerLogo);
