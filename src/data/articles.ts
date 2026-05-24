// Long-form content for patient education articles.
// Slugs here match those in patientEducation in doctor.ts.

export interface ArticleSection {
  heading?: string;
  paragraphs?: string[];
  list?: { type: 'bullet' | 'numbered'; items: string[] };
  callout?: { title: string; body: string };
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  publishedNote: string;
  sections: ArticleSection[];
  keyTakeaways: string[];
  references?: string[];
}

export const articles: Article[] = [
  {
    slug: 'what-is-interventional-radiology',
    title: 'What is Interventional Radiology?',
    category: 'Foundations',
    readTime: '4 min read',
    excerpt:
      'A plain-language introduction to the specialty that treats disease through tiny incisions, using imaging to guide every move.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'Interventional Radiology — often shortened to IR — is a medical specialty in which doctors use imaging (ultrasound, CT scan, X-ray fluoroscopy or MRI) to guide tiny instruments through the skin into the body, in order to diagnose and treat a wide range of conditions. Most of these procedures are performed through a puncture only a few millimetres wide, and most patients go home the same day or the next morning.',
          'If a surgeon’s instrument is the scalpel, the interventional radiologist’s instrument is the needle and the catheter, guided not by direct vision but by live imaging.',
        ],
      },
      {
        heading: 'How is it different from regular radiology?',
        paragraphs: [
          'A diagnostic radiologist reads scans and helps make a diagnosis. An interventional radiologist does the same — and then, when appropriate, performs treatment using those same images as a guide. The training overlaps significantly; interventional radiologists complete the full diagnostic radiology residency and then add a fellowship in interventional procedures.',
        ],
      },
      {
        heading: 'What kinds of conditions does IR treat?',
        paragraphs: [
          'The scope of interventional radiology is broad and growing. A small selection of what is routinely treated by IR includes:',
        ],
        list: {
          type: 'bullet',
          items: [
            'Cancers of the liver, kidney, lung and bone — using ablation, embolization or radioembolization',
            'Bleeding — including from trauma, GI sources, post-partum, or after surgery',
            'Uterine fibroids and benign prostatic hyperplasia (BPH) — using artery embolization',
            'Blocked blood vessels — using angioplasty and stenting',
            'Blocked bile ducts or urinary systems — using drainage catheters and stents',
            'Abscess drainage and image-guided biopsies',
            'Long-term venous access for chemotherapy — using ports and tunneled lines',
          ],
        },
      },
      {
        heading: 'Why minimally invasive matters',
        paragraphs: [
          'Because IR procedures avoid large incisions, patients typically experience less pain, shorter hospital stays, faster return to normal activity, lower risk of infection, and often lower overall cost compared with equivalent open surgical alternatives. For frail patients, the elderly, or those with multiple medical conditions, IR can offer a treatment option where open surgery may be considered too risky.',
        ],
      },
      {
        callout: {
          title: 'A note on suitability',
          body:
            'Not every condition is best treated with IR. The choice between a surgical, medical, radiation or IR approach is best made after a multidisciplinary discussion involving the patient, family, and the specialists involved in your care.',
        },
      },
    ],
    keyTakeaways: [
      'Interventional radiology uses imaging to guide treatment through tiny skin punctures.',
      'It overlaps with diagnostic radiology, surgery and oncology — but is its own specialty.',
      'It treats cancer, bleeding, blocked vessels and ducts, fibroids, abscesses and more.',
      'It is generally less invasive than open surgery — but is not always the right choice.',
    ],
  },

  {
    slug: 'microwave-ablation-explained',
    title: 'Microwave Ablation — Treating Tumors Without Surgery',
    category: 'Cancer Treatment',
    readTime: '6 min read',
    excerpt:
      'How a thin needle, guided by ultrasound or CT, can destroy certain tumors using controlled heat — often as a same-day procedure.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'Microwave Ablation (MWA) is an image-guided cancer treatment in which a thin needle-shaped antenna is placed through the skin directly into a tumor. Microwaves emitted from the tip of this antenna generate heat — high enough to destroy the tumor cells within minutes — while sparing the surrounding healthy tissue as much as possible.',
          'It is performed by an interventional radiologist, using ultrasound or CT imaging for guidance, typically under sedation or general anaesthesia.',
        ],
      },
      {
        heading: 'Which tumors can be treated?',
        paragraphs: [
          'Microwave ablation is most commonly used for selected tumors of the liver, kidney, lung, and bone. Whether it is suitable depends on the size, number and location of the tumors, and on the patient’s overall condition.',
        ],
        list: {
          type: 'bullet',
          items: [
            'Hepatocellular carcinoma (primary liver cancer)',
            'Liver metastases from colon, breast or other cancers',
            'Small renal (kidney) tumors',
            'Selected lung tumors',
            'Painful bone metastases',
          ],
        },
      },
      {
        heading: 'What happens during the procedure?',
        paragraphs: [
          'On the day of the procedure, you will be admitted, fasted, and prepared as for any minor surgery. You may receive sedation or a general anaesthetic, depending on the case. The interventional radiologist will clean the skin, use imaging to identify the tumor, and place the microwave antenna through a small needle puncture.',
          'Once correctly positioned, the antenna delivers microwave energy for several minutes — typically between 5 and 15 minutes per ablation cycle, repeated if necessary to cover the entire tumor with a margin of safety. The needle is then removed, and a small dressing is applied.',
        ],
      },
      {
        heading: 'Recovery',
        paragraphs: [
          'Most patients are observed for a few hours to overnight and discharged the next morning. There may be mild pain at the puncture site or some low-grade fever for a day or two — both usually settle with simple analgesics. A follow-up scan is typically scheduled at 4 to 6 weeks to assess treatment response.',
        ],
      },
      {
        heading: 'How does it compare with surgery?',
        paragraphs: [
          'Compared with open surgical resection, microwave ablation involves no large incision, no removal of healthy organ tissue, shorter hospital stay, and lower procedural risk. For carefully selected small tumors, the cancer-control outcomes can be very comparable to surgery. For larger or more complex tumors, surgery may still be preferred — the choice should always be discussed in a multidisciplinary setting.',
        ],
      },
      {
        callout: {
          title: 'A word on expectations',
          body:
            'Ablation is a powerful tool for the right tumor. Its success depends on careful patient selection, technical precision, and structured follow-up imaging. The interventional radiologist will discuss whether it is the right option for your situation.',
        },
      },
    ],
    keyTakeaways: [
      'Microwave ablation destroys tumors with controlled heat, via a needle.',
      'It is suitable for selected liver, kidney, lung and bone tumors.',
      'Most patients go home within 24 hours of the procedure.',
      'It is one option among several — the right choice depends on your case.',
    ],
  },

  {
    slug: 'understanding-tace',
    title: 'TACE — Targeted Chemotherapy for Liver Tumors',
    category: 'Cancer Treatment',
    readTime: '5 min read',
    excerpt:
      'Transarterial chemoembolization explained: how chemotherapy can be delivered directly to a liver tumor while sparing the rest of the body.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'Transarterial Chemoembolization — usually called TACE — is an image-guided treatment for liver tumors. The interventional radiologist threads a very thin catheter through the femoral or radial artery, navigates it up to the liver, and delivers a concentrated dose of chemotherapy directly into the artery feeding the tumor. The same artery is then blocked (embolized), trapping the chemotherapy inside the tumor and cutting off its blood supply at the same time.',
          'Because the chemotherapy is delivered locally — instead of into a vein, where it would circulate throughout the body — the dose reaching the tumor can be much higher, while side effects on the rest of the body are much lower.',
        ],
      },
      {
        heading: 'Why the liver?',
        paragraphs: [
          'The liver has a unique blood supply: it receives blood from two sources, while most liver tumors are fed almost exclusively by branches of the hepatic artery. This makes the liver particularly well-suited to artery-directed therapies — the tumor can be selectively targeted while the healthy liver tissue continues to receive its own blood supply from elsewhere.',
        ],
      },
      {
        heading: 'When is TACE used?',
        paragraphs: [
          'TACE is most often used for:',
        ],
        list: {
          type: 'bullet',
          items: [
            'Intermediate-stage hepatocellular carcinoma (HCC) that cannot be resected or ablated',
            'Multifocal liver tumors',
            'Liver metastases in selected situations',
            'As a bridging therapy before liver transplantation, to control tumor growth',
          ],
        },
      },
      {
        heading: 'What to expect on the day',
        paragraphs: [
          'You will be admitted to hospital, usually fasted for 6 hours, and reviewed by the IR team. Light sedation is used; you remain awake but comfortable. A local anaesthetic is given at the groin or wrist, and the catheter is inserted through a small puncture in the artery.',
          'The procedure typically takes between one and two hours. Afterwards, you will rest for several hours with pressure on the puncture site and stay in hospital for one to two nights for observation.',
        ],
      },
      {
        heading: 'Post-embolization syndrome',
        paragraphs: [
          'A common temporary reaction after TACE is called post-embolization syndrome — a combination of fever, mild abdominal discomfort, nausea, and tiredness lasting 2 to 5 days. This is treated with rest, fluids and simple medications, and usually settles uneventfully. A follow-up MRI or CT is scheduled 4 to 6 weeks after the procedure to assess response.',
        ],
      },
      {
        callout: {
          title: 'TACE is one part of a broader plan',
          body:
            'TACE is rarely a one-off treatment in isolation. It is usually delivered as part of a multidisciplinary plan that may include surveillance imaging, repeat sessions, systemic therapy, or eventual transplantation. The interventional radiologist works closely with hepatologists, oncologists and surgeons in this care.',
        },
      },
    ],
    keyTakeaways: [
      'TACE delivers chemotherapy directly into a liver tumor via its artery.',
      'It is used mainly for HCC and selected liver metastases.',
      'Side effects on the rest of the body are much lower than with IV chemo.',
      'A 2 to 5 day post-embolization reaction is common and usually self-limiting.',
    ],
  },

  {
    slug: 'preparing-for-image-guided-biopsy',
    title: 'Preparing for an Image-Guided Biopsy',
    category: 'Procedure Guide',
    readTime: '4 min read',
    excerpt:
      'What to expect before, during and after a CT- or ultrasound-guided biopsy — a routine but important diagnostic step.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'An image-guided biopsy is a procedure in which a thin needle is used to take a small tissue sample from an organ or lesion — guided in real time by ultrasound or CT. The sample is sent to a pathologist, whose report will help your doctor make a confident diagnosis and plan further treatment.',
          'It is one of the most common procedures performed by interventional radiologists, and is generally safe, quick, and well-tolerated.',
        ],
      },
      {
        heading: 'Before the procedure',
        list: {
          type: 'bullet',
          items: [
            'You will usually be asked to fast for 4 to 6 hours.',
            'Blood tests (especially clotting tests) will be checked.',
            'Tell your doctor about all medications — particularly blood thinners such as aspirin, clopidogrel, warfarin or DOACs — which may need to be paused.',
            'Tell your doctor about any allergies, including to iodinated contrast.',
            'Arrange for someone to accompany you home, as you may receive sedation.',
          ],
        },
      },
      {
        heading: 'During the procedure',
        paragraphs: [
          'You will be positioned on the scanner couch in the way that best exposes the target area. The skin is cleaned, draped, and numbed with local anaesthetic. Light sedation may be given if needed.',
          'Using ultrasound or CT, the radiologist guides the needle in small steps, takes the sample, and then withdraws the needle. The procedure itself typically takes 15 to 30 minutes, although preparation and observation add to the total time.',
        ],
      },
      {
        heading: 'After the procedure',
        paragraphs: [
          'You will be observed for a few hours, with periodic checks of pulse, blood pressure and the puncture site. Most patients can go home the same day. Mild soreness at the biopsy site for a day or two is normal.',
        ],
      },
      {
        heading: 'When to seek help',
        list: {
          type: 'bullet',
          items: [
            'Heavy bleeding from the puncture site',
            'Increasing pain not relieved by simple analgesics',
            'Fever above 38°C',
            'Shortness of breath (especially after a lung or chest biopsy)',
            'Blood in the urine or stool (after kidney or abdominal biopsy)',
          ],
        },
      },
      {
        callout: {
          title: 'Results',
          body:
            'Final histopathology results typically take a few working days. Your referring clinician will discuss the report with you and plan the next step in your care.',
        },
      },
    ],
    keyTakeaways: [
      'Image-guided biopsy is safe, quick and usually done as a day case.',
      'Tell your doctor about all medications, especially blood thinners.',
      'Mild soreness is normal; significant pain, bleeding or fever warrants review.',
      'Final histology results typically take a few working days.',
    ],
  },

  {
    slug: 'questions-to-ask-your-ir-doctor',
    title: '10 Questions to Ask Your Interventional Radiologist',
    category: 'Patient Empowerment',
    readTime: '3 min read',
    excerpt:
      'A practical list to help patients and families have a productive first consultation about an image-guided procedure.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'A good consultation is a two-way conversation. Bringing a written list of questions — and a family member if possible — helps make the most of the time and reduces the chance of leaving the room with important things unsaid.',
          'Here are ten questions worth considering before your first appointment with an interventional radiologist:',
        ],
        list: {
          type: 'numbered',
          items: [
            'What exactly is the procedure you are recommending, and what problem will it solve?',
            'What are the alternatives — surgical, medical, radiation — and how do their outcomes compare?',
            'What is the expected benefit in my specific situation — control, cure, palliation, or bridging?',
            'What are the main risks, and how often do they occur in your hands?',
            'How should I prepare? (Fasting, medications to stop, blood tests, escorts.)',
            'What anaesthesia or sedation will be used? How long is the procedure?',
            'How long will I stay in hospital, and what is realistic recovery time at home?',
            'What follow-up scans or visits will I need, and on what timeline?',
            'How will we know whether the treatment has worked? What are the next steps if it has not?',
            'Who is the best person to contact if I have a concern after I go home?',
          ],
        },
      },
      {
        callout: {
          title: 'A small tip',
          body:
            'Bring any prior scans on a CD or USB drive — even older ones. They are often more useful to a specialist than the report alone, and can change the management plan.',
        },
      },
    ],
    keyTakeaways: [
      'A prepared question list makes consultations more productive.',
      'Ask about alternatives, expected benefit, risks, and follow-up.',
      'Bring prior imaging on a CD or USB drive — not just reports.',
    ],
  },

  {
    slug: 'second-opinion-cancer-imaging',
    title: 'When to Seek a Second Opinion on Cancer Imaging',
    category: 'Patient Empowerment',
    readTime: '5 min read',
    excerpt:
      'Cancer imaging is nuanced. Here is when — and how — to seek a thoughtful second read on your scans and reports.',
    publishedNote: 'Reviewed by Dr. Amrit Koirala · Patient Education Series',
    sections: [
      {
        paragraphs: [
          'Cancer imaging — particularly liver MRI, prostate MRI, and complex staging CT scans — is a nuanced field. Two experienced radiologists can sometimes interpret the same scan slightly differently, and those differences can occasionally change a treatment decision. Seeking a second opinion is not a sign of distrust; it is a reasonable part of considered medical decision-making.',
        ],
      },
      {
        heading: 'When a second opinion is worth considering',
        list: {
          type: 'bullet',
          items: [
            'Before a major decision such as surgery, transplantation, or starting a long course of treatment',
            'When the imaging finding does not match the clinical picture',
            'When a finding is described as "indeterminate" or "cannot exclude"',
            'When a planned treatment depends on a precise size, stage, or response measurement',
            'After a significant or unexpected change in symptoms',
          ],
        },
      },
      {
        heading: 'How to seek a meaningful second opinion',
        paragraphs: [
          'A second opinion is only useful if the second reader has access to the original images — not just the report. Reports are interpretations; the underlying scan is the evidence.',
        ],
        list: {
          type: 'bullet',
          items: [
            'Request a CD, DVD or secure digital transfer of your scans from the imaging department.',
            'Bring the original reports, your clinical history and any previous scans for comparison.',
            'Be clear about the specific clinical question — "is this lesion treatable with ablation?" is more useful than "please re-read my scan".',
          ],
        },
      },
      {
        heading: 'A note on cost and timing',
        paragraphs: [
          'A second-opinion read is usually a small fraction of the cost — and time — of the original scan, especially if no new imaging is required. The added clarity can be worth far more than its cost when a major treatment decision hinges on the interpretation.',
        ],
      },
      {
        callout: {
          title: 'Bottom line',
          body:
            'A second opinion is a tool — one to be used thoughtfully, not anxiously. Used well, it builds confidence in the path forward and ensures decisions are made on the best available evidence.',
        },
      },
    ],
    keyTakeaways: [
      'Second opinions are most valuable before major or irreversible decisions.',
      'Bring the original images — not just the report — to any second-opinion read.',
      'Frame a specific clinical question; it makes the read far more useful.',
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticleSlugs() {
  return articles.map((a) => a.slug);
}
