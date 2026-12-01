const items = [
  {
    q: 'Can you help move data from my current system?',
    a: 'Yes. We review your customers, services and key records, then plan migration with your team during onboarding.',
  },
  {
    q: 'Is GlamDoor only for salons?',
    a: 'No. It serves salons, spas, barbers, aesthetic clinics and home-care beauty professionals across the UAE.',
  },
  {
    q: 'Do you support WhatsApp and Arabic?',
    a: 'Yes. WhatsApp booking and campaigns are core, with Arabic + English journeys for customers and teams.',
  },
  {
    q: 'How do I see the product before deciding?',
    a: 'Book a free demo. We’ll walk through bookings, Pro dashboard and growth tools using your real workflow.',
  },
];

export default function Faq() {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
