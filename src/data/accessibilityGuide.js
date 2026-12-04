const baseUrl = import.meta.env?.BASE_URL ?? '/';

export const ACCESSIBILITY_GUIDE = {
  id: 'aoda-accessibility-guide',
  title: 'AODA Accessibility Guide',
  system: 'OPS Relay guide',
  systemColor: 'bg-teal-700',
  category: 'Accessibility',
  teamIds: null,
  ownerBranch: 'OPS Relay',
  sensitivityLabel: 'Public',
  url: `${baseUrl}guides/accessibility/aoda-guide.html`,
  description: 'Review web pages, Word documents, and PDFs for keyboard access, contrast, alt text, and accessible formats. Includes links to Ontario’s AODA regulation and WCAG.'
};

export const ACCESSIBILITY_FAQS = [
  {
    q: 'Where can I find the AODA accessibility guide?',
    a: 'Open the AODA Accessibility Guide for quick checks on web pages and documents. Its Ontario references link to the Integrated Accessibility Standards regulation, Ontario’s how-to guidance, and WCAG 2.0.'
  },
  {
    q: 'What accessibility checks should I run before publishing a web page?',
    a: 'Test the page with a keyboard, check that focus is visible, and make sure headings, links, forms, and error messages identify what they do. Check contrast, meaningful image alt text, media alternatives, and reflow when zoomed. Use automated checks alongside manual testing, including a screen-reader check.'
  },
  {
    q: 'How do I make a Word document or PDF accessible?',
    a: 'Use built-in headings, lists, and table headers. Add alt text to meaningful images and use descriptive link text. Run the source application’s accessibility checker. When exporting to PDF, keep the accessibility tags and verify reading order, headings, and links in the exported file.'
  },
  {
    q: 'Which web accessibility standard does Ontario’s AODA regulation reference?',
    a: 'Section 14 of Ontario Regulation 191/11 refers to WCAG 2.0 Level AA for covered websites and web content, with defined exceptions. Use the Ontario references in the guide to check what applies to your organization.'
  }
];
