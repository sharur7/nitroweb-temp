const hackathonEventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'NitroStack MCP Hackathon — 48-Hour Build Sprint',
  description:
    'A 48-hour hackathon for developers to build, deploy, and ship production-ready MCP servers using the NitroStack SDK, CLI, and NitroCloud. $5,000 grand prize plus category awards.',
  startDate: '2026-04-17',
  endDate: '2026-04-19',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: {
    '@type': 'VirtualLocation',
    url: 'https://nitrostack.ai/hackathon',
  },
  organizer: {
    '@type': 'Organization',
    name: 'NitroStack',
    url: 'https://nitrostack.ai',
  },
  offers: [
    {
      '@type': 'Offer',
      name: 'Grand Prize',
      price: '5000',
      priceCurrency: 'USD',
    },
    {
      '@type': 'Offer',
      name: 'Category Prize',
      price: '1000',
      priceCurrency: 'USD',
    },
  ],
  url: 'https://nitrostack.ai/hackathon',
  image: 'https://nitrostack.ai/og-image.png',
};

// Keep legacy event details on their own landing page, not on child events.
export default function LegacyHackathonSchema() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hackathonEventSchema) }} />;
}
