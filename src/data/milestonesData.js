/**
 * Easy-to-edit list of certificates and workshop photos shown when the
 * "Unbox my Journey" 3D cube is clicked.
 *
 * Place your image files inside `public/milestones/` and add entries below.
 */
export const MILESTONE_CARDS = [
  {
    id: 'certificate-1',
    type: 'Certificate',
    title: 'EY-Microsoft AI Skills Passport',
    subtitle: 'Certificate of Completion covering Technology, Sustainability & Business',
    issuer: 'EY & Microsoft',
    image: '/milestones/certificate_1.png',
    accent: '#22d3ee',
  },
  {
    id: 'certificate-2',
    type: 'Certificate',
    title: 'FKCCI Inno Manthan 2026',
    subtitle: 'Knowledge Workshops 1 & 2 — 18th Edition Business Plan Presentation',
    issuer: 'FKCCI & Govt. of Karnataka',
    year: '2026',
    image: '/milestones/certificate_2.jpg',
    accent: '#38bdf8',
  },
  {
    id: 'certificate-3',
    type: 'Certificate',
    title: 'Ethical Hacking & Cybersecurity',
    subtitle: 'Hands-on workshop on reconnaissance, network scanning & web vulnerabilities',
    issuer: 'VaultofCodes',
    year: '2026',
    image: '/milestones/certificate_3.jpg',
    accent: '#818cf8',
  },

  // Example: add workshop photos here later after placing files in `public/milestones/`:
  // {
  //   id: 'workshop-1',
  //   type: 'Workshop',
  //   title: 'AI Lab Workshop',
  //   subtitle: 'Hands-on session in Bengaluru',
  //   issuer: 'Bengaluru Tech Hub',
  //   year: '2026',
  //   image: '/milestones/workshop_1.jpg',
  //   accent: '#8b5cf6',
  // },
];
