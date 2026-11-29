export const defaultConfig = {
  year: '2027',
  recipientName: 'Cutiepie :)',

  // Scene 1: Hold Heart
  holdTitle: 'A little surprise for you',
  holdSubtitle: 'Before this year begins',
  holdPrompt: 'Tap and hold',

  // Scene 2: Distraction Cards
  distractionsTitle: 'Something is waiting for you',
  distractionsSubtitle: 'Move the little distractions aside',
  distractions: [
    {
      id: 'work',
      label: 'Work',
      bg: '#FBE5CF',
      border: '#F3CFA9',
      textColor: '#5C3D22',
      iconColor: '#C47D44',
      initialRotate: -8,
      initialX: -36,
      initialY: 16,
      zIndex: 4,
    },
    {
      id: 'stress',
      label: 'Stress',
      bg: '#FCF4AE',
      border: '#EFE27E',
      textColor: '#5C5016',
      iconColor: '#B3981D',
      initialRotate: 7,
      initialX: 28,
      initialY: -22,
      zIndex: 3,
    },
    {
      id: 'distance',
      label: 'Distance',
      bg: '#C8E1FB',
      border: '#9BC4F2',
      textColor: '#1E436D',
      iconColor: '#3B78B8',
      initialRotate: -11,
      initialX: -34,
      initialY: -20,
      zIndex: 2,
    },
    {
      id: 'baddays',
      label: 'Bad Days',
      bg: '#F8D4E6',
      border: '#EEB0CE',
      textColor: '#692748',
      iconColor: '#B85082',
      initialRotate: 6,
      initialX: 30,
      initialY: 18,
      zIndex: 5,
    },
  ],

  // Scene 3: Golden Ticket
  ticketTitle: 'GOLDEN TICKET',
  ticketSubtitle: 'VALID FOR EVERY DAY AHEAD',
  ticketQuote: '"Unlimited Love & Smiles"',
  ticketExpiry: 'No expiration date',
  ticketCta: 'CLAIM TICKET',

  // Scene 4: Polaroid Moments
  momentsTitle: 'Some moments from this year',
  momentsPrompt: 'Tap the photo to continue',
  moments: [
    {
      id: 1,
      image: './images/moment1.jpg',
      caption: 'Every gentle step together',
      rotate: -3.5,
    },
    {
      id: 2,
      image: './images/moment2.jpg',
      caption: 'All the smiles & little laughs',
      rotate: 3,
    },
    {
      id: 3,
      image: './images/moment3.jpg',
      caption: 'Quiet nights under the same moon',
      rotate: -2,
    },
    {
      id: 4,
      image: './images/moment4.jpg',
      caption: 'Sparkling nights & bright wishes',
      rotate: 2.5,
    },
    {
      id: 5,
      image: './images/moment5.jpg',
      caption: 'Warm coffee & cozy evenings',
      rotate: -3,
    },
    {
      id: 6,
      image: './images/moment6.jpg',
      caption: 'Chasing golden sunsets ahead',
      rotate: 2,
    },
  ],

  // Scene 5: Greeting Card
  cardHeadingPrefix: 'For my',
  cardSubtitle: 'Tap the card to read',
  cardCoverLine1: 'HAPPY',
  cardCoverLine2: 'NEW YEAR',
  letterParagraphs: [
    'I hope this year brings you calm mornings, peaceful nights, and little moments that make you smile without any reason.',
    'No matter what this year holds for you, I hope you always feel supported, valued, and understood.',
    'May every challenge turn into strength, and every quiet day remind you of how special you truly are.',
    'You deserve a year filled with happiness, with moments that feel light, warm, and genuinely yours.',
  ],
  letterClosing: 'Wishing you the brightest 2027 ✨',
};
