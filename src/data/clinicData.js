export const CLINIC_INFO = {
  name: 'RD Dental Clinic',
  tagline: 'Your Smile. Our Passion.',
  category: 'Dental Clinic · Women-Owned Practice',
  leadDoctor: 'Dr. Vaishnavi',
  phoneDisplay: '079041 12117',
  phoneIntl: '+91 79041 12117',
  phoneHref: 'tel:+917904112117',
  whatsappNumber: '917904112117',
  googleShareUrl: 'https://share.google/BQsB7hMMo5YkeZhSx',
  addressShort: 'Plot No. 33, Opp. Murugan Temple, Mannivakkam, Chennai 600048',
  addressFull:
    'Plot No. 33, Opposite Murugan Temple, Rasathi Kalaignar Nagar, Mannivakkam Extension, Mannivakkam, Chennai, Tamil Nadu 600048',
  landmark: 'Opposite Murugan Temple, Rasathi Kalaignar Nagar',
  plusCode: 'V3M9+XX Chennai, Tamil Nadu',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=RD+Dental+Clinic+Plot+No+33+Mannivakkam+Chennai+600048&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=RD+Dental+Clinic+Plot+No.33+Mannivakkam+Chennai+600048',
  rating: '5.0',
  reviewCount: 59,
  fiveStarCount: 58,
  fourStarCount: 1,
  aboutText:
    'Our Dental Practice provides high quality oral health services to people of all ages. We are dedicated to providing personalized treatment plans ensuring good standard of care in a comfortable and welcoming environment.',
  hours: [
    { day: 'Monday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Tuesday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Wednesday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Thursday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Friday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Saturday', morning: '10:00 AM – 12:30 PM', evening: '5:00 PM – 8:30 PM', open: true },
    { day: 'Sunday', morning: 'Closed', evening: 'Closed', open: false },
  ],
};

export const CARE_PILLARS = [
  {
    id: 'calm-explanation',
    title: 'Calm Procedure Explanations',
    description:
      'Every diagnosis and step is walked through patiently before treatment begins so you always know what to expect.',
    tag: 'Procedure Explanation',
  },
  {
    id: 'gentle-touch',
    title: 'Gentle, Pain-Minimized Care',
    description:
      'Unhurried chairside manner designed to keep anxious patients, children, and seniors relaxed throughout.',
    tag: 'Gentle Touch',
  },
  {
    id: 'transparent-cost',
    title: 'Honest, Minimal-Cost Plans',
    description:
      'Personalized treatment options discussed transparently upfront—prioritizing conservative care without surprises.',
    tag: 'Minimal Cost',
  },
  {
    id: 'direct-followup',
    title: 'Direct Access & Follow-Up',
    description:
      'Attentive post-procedure guidance and direct doctor accessibility whenever you have recovery questions.',
    tag: 'Follow-Up Care',
  },
];

export const TREATMENTS = [
  {
    id: 'implants',
    title: 'Dental Implants',
    subtitle: 'Stronger Roots. Natural Smiles.',
    badge: 'Signature Care',
    duration: 'Multi-visit precision protocol',
    summary:
      'Permanent, natural-looking tooth replacement engineered for comfortable chewing, jawbone support, and seamless aesthetics.',
    highlights: [
      'Carefully planned single or multiple implant placement',
      'Custom shade-matched ceramic crowns for natural appearance',
      'Clear step-by-step surgical briefing & smooth recovery check-ins',
    ],
    idealFor: 'Missing teeth, loose dentures, or long-term bite restoration',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    subtitle: 'Save Your Natural Tooth Painlessly',
    badge: 'Most Requested',
    duration: '1–2 comfortable visits',
    summary:
      'Gentle endodontic therapy that relieves acute toothache, clears deep infection, and preserves your natural tooth structure.',
    highlights: [
      'Thorough local numbing and calm chairside pace',
      'Step-by-step visual explanation of X-rays and progress',
      'Protective crown options to restore full chewing strength',
    ],
    idealFor: 'Deep decay, lingering sensitivity, or sudden tooth pain',
  },
  {
    id: 'extraction-gum',
    title: 'Tooth Extraction & Gum Care',
    subtitle: 'Careful Minor Oral Surgery',
    badge: 'Gentle Precision',
    duration: '30–45 mins per visit',
    summary:
      'Respectful, well-planned extractions and minor gum procedures performed with minimal trauma and structured post-care.',
    highlights: [
      'Careful pre-procedure assessment addressing every concern',
      'Atraumatic extraction techniques for faster healing',
      'Clear recovery instructions and responsive follow-up support',
    ],
    idealFor: 'Severely damaged teeth, wisdom teeth, or localized gum concerns',
  },
  {
    id: 'preventive',
    title: 'Check-Ups, Scaling & Fillings',
    subtitle: 'Preventive Care for All Ages',
    badge: 'Family Care',
    duration: '30–40 mins',
    summary:
      'Routine oral exams, gentle ultrasonic tartar removal, and tooth-colored composite restorations to keep smiles healthy.',
    highlights: [
      'Ultrasonic scaling & polishing for fresh, healthy gums',
      'Natural-shade tooth fillings without metallic visibility',
      'Preventive oral hygiene coaching tailored for kids and adults',
    ],
    idealFor: 'Routine 6-month check-ups, plaque buildup, or early cavities',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    subtitle: 'Seamless Functional Restoration',
    badge: 'Restorative',
    duration: '2 short visits',
    summary:
      'Precision-crafted zirconia and porcelain-fused crowns and bridges designed to match your bite and natural tooth shade.',
    highlights: [
      'Accurate bite alignment for natural comfort',
      'Strong, stain-resistant ceramic finishes',
      'Protects root-canal treated or fractured teeth',
    ],
    idealFor: 'Cracked teeth, post-root canal protection, or small tooth gaps',
  },
  {
    id: 'pediatric-senior',
    title: 'Kids & Senior Dental Care',
    subtitle: 'Warm, Welcoming Environment',
    badge: 'All Ages',
    duration: 'Unhurried appointments',
    summary:
      'Patient, friendly dental visits adapted for first-time young visitors and older adults requiring gentle pacing.',
    highlights: [
      'Friendly reassurance so children feel safe and curious',
      'Comfortable seating and simplified care plans for seniors',
      'Flexible morning and evening neighborhood clinic hours',
    ],
    idealFor: 'Children’s dental check-ups, milk tooth care, and senior oral health',
  },
];

export const IMPLANT_STEPS = [
  {
    step: '01',
    title: 'Clinical Exam & Digital Assessment',
    detail: 'Dr. Vaishnavi evaluates gum health, jawbone support, and reviews your medical history calmly.',
  },
  {
    step: '02',
    title: 'Personalized Treatment Plan',
    detail: 'Receive a clear roadmap, timeline, and transparent cost estimate with all questions answered.',
  },
  {
    step: '03',
    title: 'Gentle Site Preparation',
    detail: 'If a damaged tooth needs removal or bone support is needed, it is handled with minimal discomfort.',
  },
  {
    step: '04',
    title: 'Precision Implant Placement',
    detail: 'A biocompatible titanium root post is placed comfortably under effective local anesthesia.',
  },
  {
    step: '05',
    title: 'Natural Healing & Integration',
    detail: 'The implant bonds naturally with your jawbone over the healing phase with routine check-ins.',
  },
  {
    step: '06',
    title: 'Abutment & Custom Impression',
    detail: 'A small connector post is fitted and exact measurements are taken for a natural bite fit.',
  },
  {
    step: '07',
    title: 'Custom Crown Design',
    detail: 'Your ceramic tooth crown is shade-matched to blend seamlessly with surrounding teeth.',
  },
  {
    step: '08',
    title: 'Final Smile Placement & Follow-Up',
    detail: 'Your new tooth is secured, bite comfort is refined, and long-term care guidance is shared.',
  },
];

export const REVIEW_TAGS = [
  'All',
  'Root Canal Treatment',
  'Procedure Explanation',
  'Dental Implants',
  'Gentle Touch',
  'Minimal Cost',
];

export const REVIEWS = [
  {
    id: 1,
    author: 'sekhar c',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Dental Implants',
    quote:
      'I had two dental implants placed at RD Dental Clinic. The doctor was extremely respectful, carefully planned the surgery while addressing all my concerns, and recovery was smooth and painless.',
  },
  {
    id: 2,
    author: 'Saravanan K',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Root Canal Treatment',
    quote:
      'She gave a proper and perfect treatment by explaining the entire procedure calmly before starting. Very reassuring experience from start to finish.',
  },
  {
    id: 3,
    author: 'Vijaya Lakshmi',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Dental Implants',
    quote:
      'Got my dental implant done here and the result looks completely natural and feels comfortable. Truly grateful for the attentive care.',
  },
  {
    id: 4,
    author: 'Niraikula Krishnan A',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Gentle Touch',
    quote:
      'Very approachable clinic atmosphere—we can directly contact the doctor about our post-treatment issues or concerns anytime. Genuine follow-up care.',
  },
  {
    id: 5,
    author: 'surya seenivasan',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Procedure Explanation',
    quote:
      'Dr. Vaishnavi handled the process patiently with a clear and accurate diagnosis. Such a friendly doctor who makes you feel completely at ease.',
  },
  {
    id: 6,
    author: 'shalini nicholas',
    rating: 5,
    timeframe: 'Google Review',
    topic: 'Minimal Cost',
    quote:
      'Dr. Vaishnavi’s treatment as well as her patient handling were excellent. Seamless dental care at reasonable, transparent cost right in Mannivakkam.',
  },
];
