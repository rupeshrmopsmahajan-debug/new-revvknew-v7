import { isValidPhoneNumber } from 'libphonenumber-js';

export const SERVICES = [
  'Account Intelligence',
  'Account List Building',
  'Analytics & Reporting Tools',
  'Appointment Setting',
  'BANT Leads',
  'Campaign Management',
  'Content Syndication',
  'Database Management',
  'Database Marketing',
  'Demand Generation',
  'Email Marketing',
  'Engagement Strategies',
  'Intent Data',
  'Lead Generation',
  'Lead Qualification',
  'Market Research',
  'Multichannel Marketing',
  'Performance Tracking',
  'Research Reports',
  'Survey Leads',
  'Telemarketing',
  'Whitepaper Marketing',
  'YouTube Engagement',
  'Other',
];

export const MAX = { name: 80, email: 254, work: 120, message: 2000 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export function parseContact(input) {
  const data = {
    firstName: clean(input?.firstName),
    lastName: clean(input?.lastName),
    email: clean(input?.email).toLowerCase(),
    companyName: clean(input?.companyName) || null,
    jobTitle: clean(input?.jobTitle) || null,
    phoneNumber: clean(input?.phoneNumber),
    services: Array.isArray(input?.services)
      ? [...new Set(input.services)].filter((s) => SERVICES.includes(s))
      : [],
    message: clean(input?.message) || null,
  };

  if (!data.firstName || !data.lastName) return { error: 'Enter your first and last name' };
  if (data.firstName.length > MAX.name || data.lastName.length > MAX.name) {
    return { error: 'Name is too long' };
  }
  if (!EMAIL.test(data.email) || data.email.length > MAX.email) {
    return { error: 'Enter a valid email address' };
  }
  if (!isValidPhoneNumber(data.phoneNumber)) return { error: 'Enter a valid phone number' };
  if ((data.companyName?.length ?? 0) > MAX.work || (data.jobTitle?.length ?? 0) > MAX.work) {
    return { error: 'Company name or job title is too long' };
  }
  if ((data.message?.length ?? 0) > MAX.message) return { error: 'Message is too long' };

  return { data };
}
