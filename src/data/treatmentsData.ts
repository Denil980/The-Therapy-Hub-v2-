export interface SubTreatment {
  id: string;
  name: string;
  shortDesc: string;
  detailedDesc: string;
  image: string;
  imageAlt: string;
  categoryTitle: string;
}

export interface TreatmentSectionData {
  id: string;
  navLabel: string;
  floatingLabel: string;
  title: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  knowMoreLabel: string;
  subTreatments: SubTreatment[];
}

export const TREATMENT_SECTIONS: TreatmentSectionData[] = [
  {
    id: 'cupping-hijamah',
    navLabel: 'Cupping Therapy (Hijamah)',
    floatingLabel: 'Cupping Therapy | Hijamah',
    title: 'Cupping Therapy (Hijamah)',
    description:
      'Cupping Therapy (Hijamah) is a traditional holistic technique that uses gentle suction cups placed on the skin to decompress soft tissues, encourage local circulation, and support muscular relaxation. Every session is tailored following a personal assessment.',
    mainImage: '/images/hero-cupping.png',
    mainImageAlt: 'Glass cupping therapy session on a patient back at The Therapy Hub',
    knowMoreLabel: 'Know More About Cupping Therapy',
    subTreatments: [
      {
        id: 'face-cupping',
        name: 'Face Cupping / Massage',
        shortDesc:
          'Gentle, light-suction facial cupping and therapeutic massage to ease facial tension and support local circulation.',
        detailedDesc:
          'Face Cupping / Massage uses small, gentle suction cups and soothing manual techniques across the jaw, cheeks, and forehead. It is performed carefully to help release muscular tightness around the temporomandibular area and promote natural relaxation.',
        image: '/images/face-cupping.jpg',
        imageAlt: 'Gentle facial cupping and facial massage treatment',
        categoryTitle: 'Cupping Therapy (Hijamah)',
      },
      {
        id: 'body-cupping',
        name: 'Body Cupping / Massage',
        shortDesc:
          'Targeted cupping and soft tissue massage along the back, shoulders, and limbs to ease muscular stiffness.',
        detailedDesc:
          'Body Cupping / Massage combines therapeutic suction cups with calming manual massage over areas of muscular tightness such as the upper back, neck, shoulders, and legs, supporting comfortable movement as part of your care plan.',
        image: '/images/hero-cupping.png',
        imageAlt: 'Body cupping therapy along the back',
        categoryTitle: 'Cupping Therapy (Hijamah)',
      },
      {
        id: 'sunnah-hijamah',
        name: 'Sunnah Hijamah',
        shortDesc:
          'Traditional Sunnah Hijamah performed in a clean, hygienic clinical environment following individual screening.',
        detailedDesc:
          'Sunnah Hijamah is carried out with strict hygiene protocols and sterile, single-use equipment following a thorough health consultation. Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T) ensures every session is conducted calmly and safely.',
        image: '/images/clinic-back-therapy.jpg',
        imageAlt: 'Hygienic clinical back care for Sunnah Hijamah',
        categoryTitle: 'Cupping Therapy (Hijamah)',
      },
    ],
  },
  {
    id: 'orthopaedic-rehab',
    navLabel: 'Orthopaedic Rehabilitation',
    floatingLabel: 'Orthopaedic Rehabilitation',
    title: 'Pre & Post Operative Orthopaedic Rehabilitation',
    description:
      'Structured orthopaedic rehabilitation supports your recovery both before and after musculoskeletal surgery or injury. Programmes are paced to help restore joint mobility, build safe strength, and support everyday movement.',
    mainImage: '/images/knee-physio.jpg',
    mainImageAlt: 'Orthopaedic knee physiotherapy and rehabilitation session',
    knowMoreLabel: 'Know More About Orthopaedic Rehabilitation',
    subTreatments: [
      {
        id: 'fractures',
        name: 'Fractures',
        shortDesc:
          'Guided post-immobilisation mobility and progressive strengthening following bone fractures.',
        detailedDesc:
          'After cast or brace removal, joints and surrounding muscles often feel stiff and weak. Fracture rehabilitation focuses on safely restoring range of motion, rebuilding muscle support, and guiding a steady return to daily activities.',
        image: '/images/fracture-rehab.jpg',
        imageAlt: 'Therapist guiding gentle forearm and wrist fracture rehabilitation',
        categoryTitle: 'Pre & Post Operative Orthopaedic Rehabilitation',
      },
      {
        id: 'sprain',
        name: 'Sprain',
        shortDesc:
          'Targeted joint stability, swelling management, and balance training for ligament sprains.',
        detailedDesc:
          'Ligament sprains in the ankle, knee, or wrist require careful progression from protected movement to joint stability and proprioception exercises, helping reduce stiffness and support confident weight-bearing.',
        image: '/images/ankle-sprain-rehab.jpg',
        imageAlt: 'Physical therapist supporting ankle joint sprain rehabilitation',
        categoryTitle: 'Pre & Post Operative Orthopaedic Rehabilitation',
      },
      {
        id: 'vertebral-conditions',
        name: 'Vertebral Conditions',
        shortDesc:
          'Postural guidance, core stability, and gentle spinal mobility for neck and back conditions.',
        detailedDesc:
          'Rehabilitation for vertebral conditions addresses spinal posture, ergonomic habits, and controlled trunk strengthening so you can manage daily tasks with greater comfort and confidence.',
        image: '/images/ortho-spine.png',
        imageAlt: 'Vertebral and spinal rehabilitation anatomical visual',
        categoryTitle: 'Pre & Post Operative Orthopaedic Rehabilitation',
      },
      {
        id: 'bone-deformity',
        name: 'Bone Deformity Correction',
        shortDesc:
          'Pre- and post-corrective rehabilitation focused on alignment, gait, and functional independence.',
        detailedDesc:
          'Supporting individuals undergoing or recovering from bone deformity correction through tailored stretching, strengthening, gait training, and functional adaptation.',
        image: '/images/electro-physio.jpg',
        imageAlt: 'Clinical orthopaedic rehabilitation and recovery session',
        categoryTitle: 'Pre & Post Operative Orthopaedic Rehabilitation',
      },
    ],
  },
  {
    id: 'neurological-rehab',
    navLabel: 'Neurological Rehabilitation',
    floatingLabel: 'Neurological Rehabilitation',
    title: 'Neurological Rehabilitation',
    description:
      'Compassionate, step-by-step rehabilitation support for individuals living with neurological conditions. Sessions focus on encouraging motor relearning, coordination, balance, and practical independence in daily life.',
    mainImage: '/images/neuro-stroke-rehab.jpg',
    mainImageAlt: 'Therapist guiding upper-limb neurological rehabilitation',
    knowMoreLabel: 'Know More About Neurological Rehabilitation',
    subTreatments: [
      {
        id: 'stroke',
        name: 'Stroke',
        shortDesc:
          'Task-oriented motor retraining, balance, and daily living skill support after stroke.',
        detailedDesc:
          'Post-stroke rehabilitation focuses on repetitive, meaningful movement practice to support upper-limb function, transfers, balance, and independence in everyday self-care tasks.',
        image: '/images/neuro-stroke-rehab.jpg',
        imageAlt: 'Occupational therapist assisting a patient with post-stroke hand movement',
        categoryTitle: 'Neurological Rehabilitation',
      },
      {
        id: 'hemiplegia-paresis',
        name: 'Hemiplegia / Paresis',
        shortDesc:
          'Guided strengthening, muscle tone management, and assisted mobility for one-sided weakness.',
        detailedDesc:
          'For individuals experiencing hemiplegia or paresis, therapy focuses on maintaining joint flexibility, encouraging active movement on the affected side, and improving functional coordination.',
        image: '/images/neuro-brain.png',
        imageAlt: 'Neurological pathways and motor recovery visual',
        categoryTitle: 'Neurological Rehabilitation',
      },
      {
        id: 'cp-autism',
        name: 'Cerebral Palsy / Autism',
        shortDesc:
          'Supportive developmental, sensory-motor, and fine-motor occupational therapy.',
        detailedDesc:
          'Individualised, encouraging sessions designed to support postural control, hand dexterity, sensory-motor integration, and age-appropriate daily activities alongside caregiver guidance.',
        image: '/images/clinic-environment.png',
        imageAlt: 'Calm, welcoming therapy space for developmental rehabilitation',
        categoryTitle: 'Neurological Rehabilitation',
      },
      {
        id: 'other-neuro',
        name: 'Other Neurological Conditions',
        shortDesc:
          'Tailored functional rehabilitation for nerve injuries, balance disorders, and neuromuscular needs.',
        detailedDesc:
          'Comprehensive assessment and personalised functional therapy plans adapted to your specific neurological symptoms, energy levels, and daily living goals.',
        image: '/images/clinic-back-therapy.jpg',
        imageAlt: 'Guided clinical assessment and neurological support',
        categoryTitle: 'Neurological Rehabilitation',
      },
    ],
  },
  {
    id: 'iastm-myofascial',
    navLabel: 'IASTM & Myofascial Release',
    floatingLabel: 'Soft Tissue Mobilization',
    title: 'IASTM & Myofascial Release',
    description:
      'IASTM uses specialised smooth instruments as part of soft tissue treatment, while Myofascial Release uses targeted manual techniques to address tension and restricted movement in soft tissues. Both are applied thoughtfully following clinical evaluation.',
    mainImage: '/images/iastm-tool.jpg',
    mainImageAlt: 'Therapist performing Instrument-Assisted Soft Tissue Mobilization',
    knowMoreLabel: 'Know More About IASTM & Myofascial Release',
    subTreatments: [
      {
        id: 'iastm-detail',
        name: 'IASTM — Instrument-Assisted Soft Tissue Mobilization',
        shortDesc:
          'Specialised smooth instruments used gently to locate and mobilize tight or adhered soft tissues.',
        detailedDesc:
          'Instrument-Assisted Soft Tissue Mobilization (IASTM) employs ergonomically shaped stainless-steel tools to glide gently over muscles, tendons, and fascia, helping therapists identify areas of restriction and support tissue mobility alongside stretching and exercise.',
        image: '/images/iastm-tool.jpg',
        imageAlt: 'IASTM stainless-steel instrument soft tissue treatment',
        categoryTitle: 'IASTM & Myofascial Release',
      },
      {
        id: 'myofascial-detail',
        name: 'Myofascial Release',
        shortDesc:
          'Hands-on manual therapy applying sustained, gentle pressure to ease fascial tightness.',
        detailedDesc:
          'Myofascial Release is a hands-on soft tissue approach that applies slow, sustained pressure to areas of fascial stiffness, aiming to improve tissue pliability and support comfortable joint movement.',
        image: '/images/myofascial-back.jpg',
        imageAlt: 'Manual myofascial release therapy on the back',
        categoryTitle: 'IASTM & Myofascial Release',
      },
    ],
  },
  {
    id: 'kinesiology-taping',
    navLabel: 'Kinesiology Taping',
    floatingLabel: 'Dynamic Movement Support',
    title: 'Kinesiology Taping',
    description:
      'Kinesiology Taping uses specialised elastic therapeutic tape applied carefully over muscles and joints to support healthy movement patterns and complement active rehabilitation programmes.',
    mainImage: '/images/kinesiology-taping.png',
    mainImageAlt: 'Therapist applying blue kinesiology tape to a patient knee',
    knowMoreLabel: 'Know More About Kinesiology Taping',
    subTreatments: [
      {
        id: 'kinesiology-taping-card',
        name: 'Kinesiology Taping',
        shortDesc:
          'Elastic therapeutic taping applied to support joints, guide posture, and complement orthopaedic or neurological rehabilitation.',
        detailedDesc:
          'Applied after assessing your movement and joint mechanics, elastic kinesiology tape moves naturally with your skin without locking the joint. It is commonly used alongside physiotherapy and occupational therapy exercises to provide gentle sensory feedback and support during daily activity.',
        image: '/images/kinesiology-taping.png',
        imageAlt: 'Blue elastic kinesiology tape applied on knee in clinic',
        categoryTitle: 'Kinesiology Taping',
      },
    ],
  },
];
