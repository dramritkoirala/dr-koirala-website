// Central content registry. Edit here to update across the entire site.

export const doctor = {
  name: 'Dr. Amrit Koirala',
  shortName: 'Dr. Koirala',
  qualifications: 'MBBS, MD, FBIR',
  nmcRegistration: '7738',
  title: 'Consultant Diagnostic and Interventional Radiologist',
  specialInterest: 'Interventional Oncology',
  tagline:
    'Advancing the fourth pillar of cancer care in Nepal — image-guided, minimally invasive, profoundly precise.',
  shortBio:
    'Dr. Amrit Koirala is a consultant diagnostic and interventional radiologist with a special interest in interventional oncology. He is credited with introducing Microwave Ablation to Nepal and establishing the country’s first dedicated Interventional Oncology outpatient clinic.',
  email: 'contact@dramritkoirala.com',
  phone: '+977 — clinic hours',
  location: 'Nepal Cancer Hospital and Research Center, Lalitpur, Nepal',
  social: {
    linkedin: '#',
    researchgate: '#',
    twitter: '#',
  },
};

export const roles = [
  {
    title: 'Program Director — Interventional Oncology Unit',
    organisation: 'Nepal Cancer Hospital and Research Center',
    period: 'Present',
  },
  {
    title: 'General Secretary',
    organisation: 'Nepalese Society of Vascular and Interventional Radiology',
    period: 'Present',
  },
  {
    title: 'Lecturer & Interventional Radiologist',
    organisation: 'Patan Academy of Health Sciences',
    period: 'Previous',
  },
];

export const education = [
  {
    degree: 'Fellowship in Body and Interventional Radiology (FBIR)',
    institution: 'Siriraj Hospital, Mahidol University',
    location: 'Bangkok, Thailand',
    note: 'Subspecialty training in oncologic imaging and image-guided intervention.',
  },
  {
    degree: 'MD, Diagnostic Radiology (Residency)',
    institution: 'University of Santo Tomas Hospital',
    location: 'Manila, Philippines',
    note: 'Comprehensive residency training across diagnostic modalities.',
  },
  {
    degree: 'MBBS — Gold Medalist',
    institution: 'Kathmandu Medical College',
    location: 'Kathmandu, Nepal',
    note: 'First position in the final MBBS examination.',
  },
];

export const visitingScholarships = [
  {
    institution: 'Asan Medical Center',
    location: 'Seoul, Korea',
    focus: 'Advanced interventional oncology techniques',
  },
  {
    institution: 'Sun-Yat Sen Cancer Institute',
    location: 'Guangzhou, China',
    focus: 'Hepatobiliary oncologic intervention',
  },
  {
    institution: 'Yunnan Cancer Center',
    location: 'Kunming, China',
    focus: 'Tumor ablation and embolization programs',
  },
];

export const expertise = [
  {
    id: 'microwave-ablation',
    title: 'Microwave Ablation (MWA)',
    summary:
      'Image-guided destruction of tumors using focused thermal energy — a minimally invasive alternative to surgery for selected liver, kidney, lung and bone lesions.',
    indications: ['Hepatocellular carcinoma', 'Liver metastases', 'Renal masses', 'Lung tumors', 'Painful bony metastases'],
    serial: '01',
  },
  {
    id: 'tace',
    title: 'Transarterial Chemoembolization (TACE)',
    summary:
      'Delivery of chemotherapy directly into a tumor’s blood supply, followed by selective embolization — a cornerstone of liver-directed cancer therapy.',
    indications: ['Intermediate-stage HCC', 'Liver metastases', 'Bridging therapy before transplant'],
    serial: '02',
  },
  {
    id: 'tare',
    title: 'Transarterial Radioembolization (TARE / Y-90)',
    summary:
      'Targeted internal radiation therapy delivering yttrium-90 microspheres into liver tumors via their arterial supply.',
    indications: ['Unresectable HCC', 'Liver-dominant metastatic disease'],
    serial: '03',
  },
  {
    id: 'biopsy-drainage',
    title: 'Image-Guided Biopsy & Drainage',
    summary:
      'Ultrasound and CT-guided tissue sampling, abscess drainage, biliary drainage and PCN — high-precision diagnostic and therapeutic procedures performed daily.',
    indications: ['Tissue diagnosis for any solid organ', 'Abscess drainage', 'PTBD / PCN', 'Pleural and ascitic drainage'],
    serial: '04',
  },
  {
    id: 'vascular',
    title: 'Vascular Interventions',
    summary:
      'Diagnostic and therapeutic vascular procedures — embolization for bleeding, varicocele, fibroids and prostate; venous access; and selective angiography.',
    indications: ['Bleeding control embolization', 'Uterine fibroid embolization', 'Prostate artery embolization', 'Tunneled lines & ports'],
    serial: '05',
  },
  {
    id: 'oncologic-imaging',
    title: 'Oncologic Imaging',
    summary:
      'Multi-parametric MRI, multi-phase CT, and ultrasound interpretation focused on cancer staging, response assessment and surveillance.',
    indications: ['Liver MRI with hepatobiliary contrast', 'Prostate mpMRI', 'Whole-body staging CT', 'Treatment response assessment'],
    serial: '06',
  },
];

export const achievements = [
  {
    year: '',
    title: 'Chairman Dr. Pushkar N. Pant Gold Medal',
    description: 'For securing first position in the final MBBS examination.',
    category: 'Academic',
  },
  {
    year: '',
    title: 'Prof. Loke Bikram Thapa Gold Medal',
    description: 'For excellence in the subject of Surgery.',
    category: 'Academic',
  },
  {
    year: '',
    title: 'Prof. Dr. Damber B. Karki Gold Medal',
    description: 'For excellence in the subject of Medicine.',
    category: 'Academic',
  },
  {
    year: '',
    title: 'Prof. Dr. June Thapa Gold Medal',
    description: 'For excellence in Obstetrics and Gynecology.',
    category: 'Academic',
  },
  {
    year: '',
    title: 'Establishment of Interventional Oncology in Nepal',
    description: 'Credited with introducing Microwave Ablation to the country and establishing the first dedicated Interventional Oncology OPD.',
    category: 'Clinical Leadership',
  },
  {
    year: '',
    title: 'International Visiting Scholarships',
    description: 'Selected as a Visiting Scholar at Asan Medical Center (Seoul), Sun-Yat Sen Cancer Institute, and Yunnan Cancer Center.',
    category: 'Clinical Leadership',
  },
];

export const memberships = [
  'Nepal Medical Association (NMA)',
  'Nepal Radiologists Association (NRA)',
  'Nepalese Society of Vascular and Interventional Radiology',
  'Asia-Pacific Society of Interventional Radiology',
  'Asia-Oceania Society of Radiology',
];

// Representative publication entries — replace with real journal data when available.
export const publications = [
  {
    title: 'Microwave Ablation of Hepatocellular Carcinoma — Early Outcomes from a Nepali Cohort',
    venue: 'Indexed peer-reviewed journal',
    year: '',
    type: 'Original article',
  },
  {
    title: 'Transarterial Chemoembolization in Intermediate-Stage HCC — A Single-Center Experience',
    venue: 'Indexed peer-reviewed journal',
    year: '',
    type: 'Original article',
  },
  {
    title: 'Image-Guided Biopsy of Deep-Seated Hepatic Lesions — Yield and Safety',
    venue: 'Indexed peer-reviewed journal',
    year: '',
    type: 'Original article',
  },
  {
    title: 'Building Interventional Oncology Services in Resource-Limited Settings',
    venue: 'Conference proceedings',
    year: '',
    type: 'Review / commentary',
  },
];

export const media = [
  {
    title: 'Establishing Interventional Oncology as the Fourth Pillar of Cancer Care',
    outlet: 'National medical press',
    type: 'Feature interview',
  },
  {
    title: 'Microwave Ablation Comes to Nepal',
    outlet: 'Health & lifestyle media',
    type: 'News feature',
  },
  {
    title: 'Patient-Centered Cancer Care — A Radiologist’s Perspective',
    outlet: 'Public health podcast',
    type: 'Podcast appearance',
  },
  {
    title: 'Invited Faculty — National and International IR Conferences',
    outlet: 'Professional societies',
    type: 'Speaking engagement',
  },
];

export const patientEducation = [
  {
    slug: 'what-is-interventional-radiology',
    title: 'What is Interventional Radiology?',
    excerpt:
      'A plain-language introduction to the specialty that treats disease through tiny incisions, using imaging to guide every move.',
    readTime: '4 min read',
    category: 'Foundations',
  },
  {
    slug: 'microwave-ablation-explained',
    title: 'Microwave Ablation — Treating Tumors Without Surgery',
    excerpt:
      'How a thin needle, guided by ultrasound or CT, can destroy certain tumors using controlled heat — often as a same-day procedure.',
    readTime: '6 min read',
    category: 'Cancer Treatment',
  },
  {
    slug: 'understanding-tace',
    title: 'TACE — Targeted Chemotherapy for Liver Tumors',
    excerpt:
      'Transarterial chemoembolization explained: how chemotherapy can be delivered directly to a liver tumor while sparing the rest of the body.',
    readTime: '5 min read',
    category: 'Cancer Treatment',
  },
  {
    slug: 'preparing-for-image-guided-biopsy',
    title: 'Preparing for an Image-Guided Biopsy',
    excerpt:
      'What to expect before, during and after a CT- or ultrasound-guided biopsy — a routine but important diagnostic step.',
    readTime: '4 min read',
    category: 'Procedure Guide',
  },
  {
    slug: 'questions-to-ask-your-ir-doctor',
    title: '10 Questions to Ask Your Interventional Radiologist',
    excerpt:
      'A practical list to help patients and families have a productive first consultation about an image-guided procedure.',
    readTime: '3 min read',
    category: 'Patient Empowerment',
  },
  {
    slug: 'second-opinion-cancer-imaging',
    title: 'When to Seek a Second Opinion on Cancer Imaging',
    excerpt:
      'Cancer imaging is nuanced. Here is when — and how — to seek a thoughtful second read on your scans and reports.',
    readTime: '5 min read',
    category: 'Patient Empowerment',
  },
];

export const stats = [
  { value: '4th', label: 'Pillar of cancer care, established in Nepal' },
  { value: '1st', label: 'Dedicated IO outpatient clinic in the country' },
  { value: '5+',  label: 'Years in oncologic imaging & intervention' },
  { value: '4',   label: 'Gold medals across MBBS subjects' },
];
