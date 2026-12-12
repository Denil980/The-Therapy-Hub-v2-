export interface BlogPost {
  slug: string;
  title: string;
  category:
    | 'Cupping & Hijamah'
    | 'Orthopaedic Rehab'
    | 'Neurological Rehab'
    | 'Manual Therapy & Taping'
    | 'Holistic Wellness';
  readTime: string;
  date: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  paragraphs: string[];
  takeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'understanding-cupping-therapy-hijamah',
    title: 'Understanding Cupping Therapy (Hijamah): What to Expect',
    category: 'Cupping & Hijamah',
    readTime: '4 min read',
    date: 'December 2026',
    image: '/images/hero-cupping.png',
    imageAlt: 'Glass cupping therapy session on a patient back',
    excerpt:
      'A gentle introduction to how therapeutic cupping works, how sessions are tailored, and what happens during your first visit.',
    paragraphs: [
      'Cupping Therapy (Hijamah) is a traditional holistic modality that uses gentle suction cups placed on specific areas of the skin to decompress underlying soft tissues and encourage local circulation.',
      'At The Therapy Hub, every cupping session begins with a one-on-one consultation with Dr. Mubasshara Shaikh (B.O.Th, D.Cup.T) to review your health history, comfort level, and areas of muscular tension.',
      'Sessions are conducted in a calm, hygienic environment using sterile protocols. Temporary circular marks may appear where suction was applied and typically fade naturally over several days.',
    ],
    takeaways: [
      'Individual health screening is completed before every cupping session.',
      'Includes options such as Face Cupping, Body Cupping, and Sunnah Hijamah.',
      'Wear comfortable clothing and stay well-hydrated before and after your visit.',
    ],
  },
  {
    slug: 'post-fracture-rehabilitation-guide',
    title: 'Moving Safely After a Fracture: Early Rehabilitation Steps',
    category: 'Orthopaedic Rehab',
    readTime: '5 min read',
    date: 'December 2026',
    image: '/images/fracture-rehab.jpg',
    imageAlt: 'Therapist guiding forearm and wrist fracture rehabilitation',
    excerpt:
      'Why guided range-of-motion exercises and progressive strengthening matter once your cast or brace comes off.',
    paragraphs: [
      'When a bone fracture heals enough for a cast or splint to be removed, nearby joints and muscles often feel stiff, weak, or hesitant to bear weight.',
      'Structured orthopaedic rehabilitation focuses on gradually restoring joint mobility, rebuilding surrounding muscle support, and re-educating natural movement patterns without overloading healing tissues.',
      'Your therapist paces each stage according to your medical clearance, swelling levels, and daily functional goals—helping you return to everyday tasks with greater confidence.',
    ],
    takeaways: [
      'Bring recent X-rays or orthopaedic discharge notes to your first assessment.',
      'Gentle, consistent mobility work helps address post-immobilisation stiffness.',
      'Exercises are progressed gradually based on your comfort and stability.',
    ],
  },
  {
    slug: 'kinesiology-taping-in-daily-recovery',
    title: 'How Kinesiology Taping Supports Joints Without Restricting Motion',
    category: 'Manual Therapy & Taping',
    readTime: '4 min read',
    date: 'December 2026',
    image: '/images/kinesiology-taping.png',
    imageAlt: 'Therapist applying blue kinesiology tape to a patient knee',
    excerpt:
      'Learn how elastic therapeutic tape complements active physiotherapy and occupational therapy programmes.',
    paragraphs: [
      'Unlike rigid athletic strapping designed to immobilise a joint, kinesiology tape is elastic and moves naturally with your skin and muscles.',
      'When applied following a movement assessment, it provides gentle proprioceptive feedback—reminding your body of healthy alignment and supporting joints during daily activities or guided exercises.',
      'At The Therapy Hub, kinesiology taping is frequently integrated alongside orthopaedic or neurological rehabilitation rather than used as a standalone fix.',
    ],
    takeaways: [
      'Allows natural joint range of motion while offering light sensory support.',
      'Skin should be clean and dry prior to tape application.',
      'Works best when paired with targeted rehabilitation exercises.',
    ],
  },
  {
    slug: 'neurological-rehabilitation-after-stroke',
    title: 'Step-by-Step Motor Recovery in Post-Stroke Rehabilitation',
    category: 'Neurological Rehab',
    readTime: '5 min read',
    date: 'December 2026',
    image: '/images/neuro-stroke-rehab.jpg',
    imageAlt: 'Occupational therapist guiding upper-limb post-stroke rehabilitation',
    excerpt:
      'How task-oriented occupational therapy supports hand dexterity, balance, and everyday independence after a stroke.',
    paragraphs: [
      'Recovery after a stroke is a gradual, deeply personal process. Task-oriented neurological rehabilitation focuses on meaningful, repeatable movements that relate directly to daily living.',
      'Whether practising grip control, seated balance, transfers, or upper-limb coordination, consistent guided practice helps encourage motor relearning.',
      'Involving family members and caregivers in simple, safe home routines also helps maintain continuity between clinic or home-visit sessions.',
    ],
    takeaways: [
      'Focuses on practical daily skills such as reaching, grasping, and balance.',
      'Paced carefully around fatigue levels and individual neurological needs.',
      'Caregiver guidance helps reinforce safe movement at home.',
    ],
  },
  {
    slug: 'what-is-iastm-soft-tissue-mobilization',
    title: 'What Is IASTM? Instrument-Assisted Soft Tissue Mobilization Explained',
    category: 'Manual Therapy & Taping',
    readTime: '4 min read',
    date: 'November 2026',
    image: '/images/iastm-tool.jpg',
    imageAlt: 'Therapist performing IASTM with a stainless-steel instrument',
    excerpt:
      'Discover how smooth stainless-steel instruments help therapists assess and mobilize tight muscles and fascia.',
    paragraphs: [
      'Instrument-Assisted Soft Tissue Mobilization (IASTM) uses ergonomically shaped, smooth-edged stainless-steel tools to glide gently across muscles, tendons, and fascia.',
      'The instrument gives the therapist precise tactile feedback to locate areas of soft-tissue restriction or tightness that may limit comfortable movement.',
      'IASTM is typically combined with gentle stretching and active movement exercises to support tissue mobility and flexibility.',
    ],
    takeaways: [
      'Uses smooth, medical-grade instruments rather than forceful pressure.',
      'Helps identify and address localised soft-tissue tightness.',
      'Paired with mobility exercises for lasting movement comfort.',
    ],
  },
  {
    slug: 'sunnah-hijamah-hygiene-and-preparation',
    title: 'Preparing for Sunnah Hijamah: Hygiene, Timing, and Aftercare',
    category: 'Cupping & Hijamah',
    readTime: '4 min read',
    date: 'November 2026',
    image: '/images/clinic-back-therapy.jpg',
    imageAlt: 'Clinical back preparation and assessment for Hijamah',
    excerpt:
      'Practical tips on how to prepare for a Sunnah Hijamah appointment and what gentle aftercare looks like.',
    paragraphs: [
      'Sunnah Hijamah is approached at The Therapy Hub with both respect for tradition and strict modern clinical hygiene.',
      'Before any session, we review your medical history, medications, and general wellbeing to confirm suitability. Single-use sterile supplies are standard for every visit.',
      'After your session, resting, staying hydrated, and avoiding strenuous exercise for the remainder of the day help your body settle comfortably.',
    ],
    takeaways: [
      'Strict sterile, single-use clinical hygiene protocols.',
      'Avoid heavy meals immediately before your appointment.',
      'Prioritise rest and hydration following your session.',
    ],
  },
  {
    slug: 'managing-ankle-and-joint-sprains',
    title: 'Recovering From Ankle & Joint Sprains Without Stiffness',
    category: 'Orthopaedic Rehab',
    readTime: '4 min read',
    date: 'November 2026',
    image: '/images/ankle-sprain-rehab.jpg',
    imageAlt: 'Physical therapist supporting ankle joint sprain rehabilitation',
    excerpt:
      'Why structured balance and proprioception training matters just as much as initial rest after a sprain.',
    paragraphs: [
      'A ligament sprain—especially in the ankle or knee—does more than cause temporary soreness; it can also disrupt the joint’s sense of balance and stability.',
      'After initial swelling settles, guided rehabilitation introduces gentle range-of-motion work, calf and peroneal strengthening, and controlled balance exercises.',
      'Addressing stability early helps reduce the likelihood of recurring twists and supports confident walking on uneven ground.',
    ],
    takeaways: [
      'Rest alone rarely restores full joint stability after a sprain.',
      'Proprioception and balance drills help protect healing ligaments.',
      'Progressive loading is tailored to your comfort level.',
    ],
  },
  {
    slug: 'face-cupping-and-jaw-tension',
    title: 'Gentle Face Cupping & Massage for Facial and Jaw Tension',
    category: 'Cupping & Hijamah',
    readTime: '3 min read',
    date: 'November 2026',
    image: '/images/face-cupping.jpg',
    imageAlt: 'Gentle facial cupping therapy in a calm holistic clinic',
    excerpt:
      'How light-suction facial cupping and soothing manual massage ease tightness around the jaw, temples, and neck.',
    paragraphs: [
      'Everyday stress and jaw clenching often create lingering tightness across the cheeks, temples, and upper neck.',
      'Face Cupping / Massage uses small, gentle cups with light, gliding suction alongside calming manual techniques—never leaving harsh marks—to encourage relaxation and local circulation.',
      'Sessions are quiet, unhurried, and adapted to sensitive facial tissues.',
    ],
    takeaways: [
      'Uses very light, gliding suction tailored for delicate facial areas.',
      'Supports relaxation around the jaw and upper neck muscles.',
      'Comfortable, soothing experience with minimal downtime.',
    ],
  },
  {
    slug: 'vertebral-care-and-daily-posture',
    title: 'Protecting Your Spine: Practical Habits for Vertebral Conditions',
    category: 'Orthopaedic Rehab',
    readTime: '5 min read',
    date: 'October 2026',
    image: '/images/ortho-spine.png',
    imageAlt: 'Vertebral and spinal alignment rehabilitation visual',
    excerpt:
      'Simple posture adjustments, core stability principles, and guided spinal mobility for neck and back comfort.',
    paragraphs: [
      'Prolonged desk work, repetitive lifting, and sedentary routines place steady strain on the cervical and lumbar spine.',
      'Rehabilitation for vertebral conditions focuses on gentle spinal mobility, deep core endurance, and practical ergonomic adjustments suited to your daily routine.',
      'Small, consistent changes—like micro-breaks every 45 minutes and balanced workstation setup—complement hands-on clinic care.',
    ],
    takeaways: [
      'Movement variety throughout the day eases sustained spinal load.',
      'Core endurance supports healthy posture without rigid bracing.',
      'Individual assessment identifies which movements help your spine most.',
    ],
  },
  {
    slug: 'myofascial-release-for-restricted-movement',
    title: 'Myofascial Release: Addressing Tightness and Restricted Motion',
    category: 'Manual Therapy & Taping',
    readTime: '4 min read',
    date: 'October 2026',
    image: '/images/myofascial-back.jpg',
    imageAlt: 'Therapist performing manual myofascial release on the back',
    excerpt:
      'Understanding how slow, sustained manual pressure helps ease fascial restrictions and support comfortable movement.',
    paragraphs: [
      'Fascia is the connective tissue web that surrounds and supports muscles throughout your body. When areas become tight or restricted, everyday stretching can feel limited.',
      'Myofascial Release applies slow, sustained, hands-on pressure to targeted regions, allowing tight tissues time to soften and lengthen comfortably.',
      'Combined with guided breathing and gentle active motion, it helps prepare the body for fuller, easier rehabilitation exercises.',
    ],
    takeaways: [
      'Slow, sustained manual technique—never rushed or abrupt.',
      'Targets connective tissue restrictions around stiff joints and muscles.',
      'Pairs naturally with active mobility and posture training.',
    ],
  },
  {
    slug: 'supporting-children-with-cp-and-autism',
    title: 'Encouraging Motor & Sensory Skills in Cerebral Palsy and Autism',
    category: 'Neurological Rehab',
    readTime: '5 min read',
    date: 'October 2026',
    image: '/images/clinic-environment.png',
    imageAlt: 'Calm, welcoming holistic therapy room',
    excerpt:
      'How patient, play-informed occupational therapy supports postural control, fine motor skills, and sensory comfort.',
    paragraphs: [
      'Every child develops at their own pace. In neurological and developmental occupational therapy, sessions are built around patience, encouragement, and clear, achievable milestones.',
      'Depending on each child’s needs, therapy may focus on postural stability, hand-eye coordination, sensory-motor integration, or everyday self-care skills.',
      'Working closely with parents and caregivers ensures helpful strategies carry over smoothly into home and school routines.',
    ],
    takeaways: [
      'Calm, structured environment tailored to sensory comfort.',
      'Supports fine-motor coordination, posture, and daily independence.',
      'Collaborative guidance for parents and caregivers.',
    ],
  },
  {
    slug: 'home-visit-rehabilitation-and-holistic-care',
    title: 'When Home-Visit Rehabilitation Makes Recovery Easier',
    category: 'Holistic Wellness',
    readTime: '4 min read',
    date: 'October 2026',
    image: '/images/electro-physio.jpg',
    imageAlt: 'Targeted rehabilitation care session',
    excerpt:
      'How home-visit consultations—subject to confirmation—help post-operative and mobility-limited patients stay consistent.',
    paragraphs: [
      'Travelling to a clinic immediately after surgery, a fracture, or a neurological event can be tiring for both patients and families.',
      'At The Therapy Hub, home-visit consultations and therapy sessions are available subject to prior confirmation and scheduling, allowing care to begin safely in your own home environment.',
      'Practising transfers, walking, and daily activities in the exact spaces you use every day also makes rehabilitation practical and immediately relevant.',
    ],
    takeaways: [
      'Home visits are available subject to confirmation and area scheduling.',
      'Ideal for post-operative recovery or limited travel mobility.',
      'Helps adapt exercises directly to your home layout.',
    ],
  },
];
