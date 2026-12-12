export const CLINIC_INFO = {
  name: 'The Therapy Hub',
  tagline: 'HEALING | HOLISTIC | HEALTH',
  therapistName: 'Dr. Mubasshara Shaikh',
  qualifications: 'B.O.Th, D.Cup.T',
  phone: '+91 70453 27759',
  phoneHref: 'tel:+917045327759',
  email: 'drmubassharashaikh@gmail.com',
  emailHref: 'mailto:drmubassharashaikh@gmail.com',
  locationNote: 'Clinic location to be confirmed',
  homeVisitNote: 'Home-visit availability subject to confirmation',
  instagramUrl: 'https://www.instagram.com/',
};

export interface TreatmentItem {
  id: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  details: string;
  subServices: string[];
  image: string;
  imageAlt: string;
  category: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'cupping-hijamah',
    title: 'Cupping Therapy (Hijamah)',
    subtitle: 'Face cupping, body cupping & Sunnah Hijamah',
    shortDesc:
      'Traditional and therapeutic cupping techniques designed to support circulation, relieve muscular tension, and promote natural recovery.',
    details:
      'Cupping therapy uses gentle negative pressure to decompress soft tissues, encourage local blood flow, and ease musculoskeletal stiffness. Every session is tailored following an individual assessment.',
    subServices: [
      'Face cupping / massage',
      'Body cupping / massage',
      'Sunnah Hijamah',
    ],
    image: '/images/hero-cupping.png',
    imageAlt: 'Glass cupping therapy cups placed gently along the back',
    category: 'Cupping Therapy',
  },
  {
    id: 'iastm-myofascial',
    title: 'IASTM & Myofascial Release',
    subtitle: 'Instrument-Assisted Soft Tissue Mobilization',
    shortDesc:
      'Targeted soft tissue mobilization and myofascial release to address fascial restrictions, stiffness, and movement limitations.',
    details:
      'Instrument-Assisted Soft Tissue Mobilization (IASTM) and manual Myofascial Release work together to locate and gently release tight or adhered soft tissue, helping restore comfortable joint range and tissue mobility.',
    subServices: [
      'Instrument-Assisted Soft Tissue Mobilization (IASTM)',
      'Myofascial Release',
    ],
    image: '/images/myofascial-back.jpg',
    imageAlt: 'Therapist performing myofascial release and soft tissue mobilization',
    category: 'IASTM',
  },
  {
    id: 'kinesiology-taping',
    title: 'Kinesiology Taping',
    subtitle: 'Dynamic neuromuscular & joint support',
    shortDesc:
      'Elastic therapeutic taping applied to support joints, guide healthy movement patterns, and complement active rehabilitation.',
    details:
      'Kinesiology taping provides gentle proprioceptive feedback and mechanical support without restricting natural movement. It is frequently integrated alongside orthopaedic and neurological rehabilitation programmes.',
    subServices: [
      'Joint & ligament support taping',
      'Postural & muscular facilitation',
      'Rehabilitation-integrated taping',
    ],
    image: '/images/kinesiology-taping.png',
    imageAlt: 'Therapist applying blue kinesiology tape to a patient knee',
    category: 'Kinesiology Taping',
  },
];

export interface RehabSpecialty {
  id: string;
  title: string;
  tagline: string;
  shortDesc: string;
  description: string;
  conditions: string[];
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export const REHAB_SPECIALTIES: RehabSpecialty[] = [
  {
    id: 'orthopaedic',
    title: 'Orthopaedic Rehabilitation',
    tagline: 'Recover. Move. Live Better.',
    shortDesc:
      'Fractures, sprains, vertebral conditions, post-operative recovery & bone deformity correction.',
    description:
      'Structured, patient-paced orthopaedic rehabilitation focused on restoring joint mobility, muscular strength, posture, and everyday functional independence after musculoskeletal injuries or surgery.',
    conditions: [
      'Fractures',
      'Sprains',
      'Vertebral conditions',
      'Bone deformity correction',
      'Pre and post-operative rehabilitation',
    ],
    focusAreas: [
      'Restoring safe range of motion and joint stability',
      'Progressive strengthening and functional movement training',
      'Pain management through manual therapy, taping, and guided exercise',
      'Supportive pre-surgical conditioning and post-operative recovery',
    ],
    image: '/images/knee-physio.jpg',
    imageAlt: 'Orthopaedic knee physiotherapy rehabilitation session',
  },
  {
    id: 'neurological',
    title: 'Neurological Rehabilitation',
    tagline: 'Regain Independence, Restore Function.',
    shortDesc:
      'Stroke, hemiplegia / paresis, cerebral palsy / autism & other neurological conditions.',
    description:
      'Individualised neurological and occupational therapy programmes designed to encourage motor relearning, coordination, balance, and daily living skills with compassionate, step-by-step support.',
    conditions: [
      'Stroke',
      'Hemiplegia / Paresis',
      'Cerebral Palsy / Autism',
      'Other neurological conditions',
    ],
    focusAreas: [
      'Functional motor control, coordination, and balance training',
      'Upper-limb, hand dexterity, and daily activity rehabilitation',
      'Sensory-motor integration and developmental support',
      'Family and caregiver education for continued home support',
    ],
    image: '/images/neuro-brain.png',
    imageAlt: 'Neurological rehabilitation neural pathways medical visualization',
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category:
    | 'Cupping Therapy'
    | 'Rehabilitation'
    | 'Kinesiology Taping'
    | 'IASTM'
    | 'Clinic Environment';
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-cupping',
    src: '/images/hero-cupping.png',
    title: 'Cupping Therapy (Hijamah)',
    category: 'Cupping Therapy',
    caption: 'Therapeutic glass cupping session in a calm, hygienic setting (representative stock/illustrative image).',
  },
  {
    id: 'g-taping',
    src: '/images/kinesiology-taping.png',
    title: 'Kinesiology Taping',
    category: 'Kinesiology Taping',
    caption: 'Targeted elastic taping for knee and joint support (representative illustrative image).',
  },
  {
    id: 'g-clinic',
    src: '/images/clinic-environment.png',
    title: 'Holistic Treatment Space',
    category: 'Clinic Environment',
    caption: 'Clean, botanical-inspired treatment environment designed for comfort and recovery (illustrative image).',
  },
  {
    id: 'g-ortho',
    src: '/images/knee-physio.jpg',
    title: 'Orthopaedic Knee Rehabilitation',
    category: 'Rehabilitation',
    caption: 'Guided lower-limb mobility and recovery session (royalty-free stock photograph).',
  },
  {
    id: 'g-iastm',
    src: '/images/myofascial-back.jpg',
    title: 'Myofascial Release & Soft Tissue Care',
    category: 'IASTM',
    caption: 'Hands-on soft tissue mobilization for muscular tension relief (royalty-free stock photograph).',
  },
  {
    id: 'g-rehab-back',
    src: '/images/clinic-back-therapy.jpg',
    title: 'Vertebral & Back Rehabilitation',
    category: 'Rehabilitation',
    caption: 'Clinical back assessment and rehabilitation care (royalty-free stock photograph).',
  },
  {
    id: 'g-electro',
    src: '/images/electro-physio.jpg',
    title: 'Targeted Joint Recovery',
    category: 'Rehabilitation',
    caption: 'Supportive modality-assisted rehabilitation (royalty-free stock photograph).',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is Cupping Therapy (Hijamah)?',
    answer:
      'Cupping Therapy (Hijamah) is a traditional holistic modality in which specialised cups are placed on the skin to create gentle suction. At The Therapy Hub, we offer face cupping/massage, body cupping/massage, and Sunnah Hijamah, tailored to your comfort and clinical assessment.',
  },
  {
    question: 'What happens during a consultation?',
    answer:
      'Your first visit begins with a thorough one-on-one consultation and movement or symptom assessment with Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T). Based on your health history and goals, a personalised treatment and rehabilitation plan is discussed with you before starting therapy.',
  },
  {
    question: 'Do you provide rehabilitation services?',
    answer:
      'Yes. We provide dedicated Orthopaedic Rehabilitation (including fractures, sprains, vertebral conditions, bone deformity correction, and pre/post-operative rehabilitation) as well as Neurological Rehabilitation (including stroke, hemiplegia/paresis, cerebral palsy/autism, and other neurological conditions).',
  },
  {
    question: 'Do you offer home visits?',
    answer:
      'Home-visit consultations and therapy sessions are available subject to prior confirmation and scheduling. Please contact us by phone at +91 70453 27759 or via our Contact page to check availability for your area.',
  },
  {
    question: 'How can I book an appointment?',
    answer:
      'You can request an appointment directly through our online Contact & Appointment form, call us at +91 70453 27759, or email drmubassharashaikh@gmail.com. We will confirm your preferred date, time, and consultation details.',
  },
  {
    question: 'What should I bring to my appointment?',
    answer:
      'Please bring any relevant medical reports, imaging (such as X-rays or MRI summaries), surgical discharge notes, or current prescriptions related to your condition, along with comfortable clothing that allows easy movement or access to the area being treated.',
  },
];
