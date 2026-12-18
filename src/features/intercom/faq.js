export const FAQ = [
  {
    match: /\b(price|pricing|cost|budget|quote)\b/i,
    answer:
      'Pricing depends on your audience and goals. Book a meeting and we will prepare a quote.',
  },
  {
    match: /\b(service|services|offer|what do you do)\b/i,
    answer:
      'We help B2B teams with demand generation, lead generation, content syndication, email marketing, intent data and market research.',
  },
  {
    match: /\b(meeting|demo|call|book|schedule)\b/i,
    answer: 'You can book a meeting here. Choose "Book a meeting" from the options.',
  },
  {
    match: /\b(privacy|gdpr|delete my data|cookie)\b/i,
    answer: 'Read our Privacy Policy at /privacy, or email privacy@revvknew.com about your data.',
  },
];

export const findAnswer = (text) => FAQ.find((item) => item.match.test(text))?.answer;
