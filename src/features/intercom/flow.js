import { findAnswer } from './faq';

export const TALK = 'Talk to a person';

const REGIONS = ['AMER', 'APAC', 'EMEA', 'Global'];
const GOALS = ['More qualified leads', 'Better campaign ROI', 'New markets', 'ABM strategy'];
const SERVICES = ['Lead generation', 'ABM', 'Intent data', 'Email marketing', 'Not sure yet'];
const ISSUES = ['Campaign update', 'Technical issue', 'Billing question', 'Other'];

const to = (labels, next) => Object.fromEntries(labels.map((label) => [label, next]));
const firstName = (data) => (data.name ? ` ${data.name.split(' ')[0]}` : '');

const askName = (next) => ({
  text: 'What is your name?',
  input: 'text',
  field: 'name',
  next,
  once: true,
});
const askEmail = (next) => ({
  text: 'What is your work email?',
  input: 'email',
  field: 'email',
  next,
  once: true,
});

export const STEPS = {
  start: {
    text: (d) => `Hi${firstName(d) || ' there'} 👋 What can we help you with?`,
    options: {
      'Book a meeting': 'bookRegion',
      'Talk to an expert': 'expertService',
      'Explore services': 'exploreService',
      'Customer support': 'supportType',
    },
  },

  bookRegion: {
    text: 'Which region are you targeting?',
    field: 'region',
    options: to(REGIONS, 'bookGoal'),
  },
  bookGoal: {
    text: 'What is your main goal right now?',
    field: 'goal',
    options: to(GOALS, 'bookName'),
  },
  bookName: askName('bookEmail'),
  bookEmail: askEmail('calendar'),
  calendar: { text: 'Pick a date and time that works for you 📅', calendly: true },
  booked: {
    text: '🎉 Your meeting is confirmed. You will receive a calendar invite by email.',
    options: { 'Ask something else': 'start' },
  },

  expertService: {
    text: 'What are you most interested in?',
    field: 'service',
    options: to(SERVICES, 'expertRegion'),
  },
  expertRegion: {
    text: 'Which region are you targeting?',
    field: 'region',
    options: to(REGIONS, 'name'),
  },

  exploreService: {
    text: 'Which service would you like to explore?',
    field: 'service',
    options: to(SERVICES, 'exploreOffer'),
  },
  exploreOffer: {
    text: 'Would you like a recommendation from our team?',
    options: { 'Yes, please': 'name', 'Not now': 'bye' },
  },

  supportType: {
    text: 'What do you need help with?',
    field: 'issue',
    options: to(ISSUES, 'supportMessage'),
  },
  supportMessage: {
    text: 'Please describe the issue briefly.',
    input: 'text',
    field: 'message',
    next: 'name',
  },

  name: askName('email'),
  email: askEmail('done'),
  changeEmail: { text: 'What is the correct email?', input: 'email', field: 'email', next: 'done' },
  done: {
    text: (d) => `Thank you${firstName(d)}! Our team will contact you at ${d.email}.`,
    options: { 'Change my email': 'changeEmail', 'Ask something else': 'start' },
  },
  bye: {
    text: 'No problem. We are here whenever you need us.',
    options: { 'Back to start': 'start' },
    links: [
      { label: 'Our verticals', href: '/en/verticals' },
      { label: 'ABM solutions', href: '/en/expertise/abm' },
    ],
  },
};

export const textOf = (key, data) => {
  const { text } = STEPS[key];
  return typeof text === 'function' ? text(data) : text;
};

// what the chat UI may show under the last message
export function promptOf(key) {
  const step = STEPS[key] ?? STEPS.start;
  return {
    options: Object.keys(step.options ?? {}),
    input: step.input ?? 'text',
    links: step.links ?? [],
    calendly: Boolean(step.calendly),
  };
}

function goTo(key, data) {
  let next = key;
  while (STEPS[next].once && data[STEPS[next].field]) next = STEPS[next].next;
  return { step: next, data, reply: textOf(next, data) };
}

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const wantsHuman = (value) =>
  value === TALK || /\b(human|real person|talk to (someone|a person)|call me)\b/i.test(value);

// one visitor message in, the next step and bot reply out
export function advance(key, data, value) {
  const step = STEPS[key] ?? STEPS.start;

  if (wantsHuman(value)) return goTo('name', data);

  if (step.input) {
    if (step.input === 'email' && !isEmail(value)) {
      return { step: key, data, reply: 'That email does not look right. Please try again.' };
    }
    return goTo(step.next, { ...data, [step.field]: value });
  }

  if (step.options && Object.hasOwn(step.options, value)) {
    const nextData = step.field ? { ...data, [step.field]: value } : data;
    return goTo(step.options[value], nextData);
  }

  // a typed question: answer it and stay on the same step
  const answer = findAnswer(value);
  return {
    step: key,
    data,
    reply: answer ?? `I don't have an answer for that yet. Choose an option or tap "${TALK}".`,
  };
}

// Calendly told the browser that a meeting was scheduled
export const confirmBooking = (key, data) => (key === 'calendar' ? goTo('booked', data) : null);
