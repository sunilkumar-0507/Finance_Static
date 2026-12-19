import type { Faq } from "@/components/FaqList";

export const generalFaqs: Faq[] = [
  {
    q: "What types of finance does ASR Finance offer?",
    a: "We offer gold finance, car finance, bike (two-wheeler) finance, personal finance and business finance. If your requirement does not fit one of these, contact us and we will tell you whether we can help.",
  },
  {
    q: "How do I start an application?",
    a: "Send us an enquiry through the website, call us, or visit us in person. We will discuss your requirement, explain the documents needed and take you through the next steps.",
  },
  {
    q: "What documents will I need?",
    a: "Most applications need proof of identity, proof of address and a recent photograph. Depending on the service, we may also ask for proof of income, bank statements, or vehicle or business documents. Each service page lists the usual documents, and we confirm the exact list when we speak to you.",
  },
  {
    q: "How much finance can I get, and at what rate?",
    a: "The amount, rate and tenure depend on the type of finance, your eligibility and our assessment at the time of application. We share these details with you in writing before you sign anything.",
  },
  {
    q: "Is approval guaranteed once I apply?",
    a: "No. Every application is subject to verification of documents and our eligibility and credit assessment. We will tell you clearly if we are unable to proceed.",
  },
  {
    q: "Are there any charges apart from interest?",
    a: "Some services carry processing or other applicable charges. All charges that apply to your finance are listed in the sanction terms and agreement shared with you before you accept.",
  },
];

export const faqGroups: { title: string; id: string; faqs: Faq[] }[] = [
  { title: "Getting started", id: "getting-started", faqs: generalFaqs.slice(0, 3) },
  { title: "Amounts, rates and approval", id: "amounts-rates", faqs: generalFaqs.slice(3) },
  {
    title: "Gold finance",
    id: "gold",
    faqs: [
      {
        q: "How is the value of my gold assessed?",
        a: "Your ornaments are examined at the branch, in your presence, for purity and net weight. The finance available is based on this assessment and the norms applicable at the time.",
      },
      {
        q: "Is my gold kept safely?",
        a: "Pledged ornaments are sealed, recorded against your account and held in secure storage until the finance is closed. You will receive a receipt describing the items pledged.",
      },
      {
        q: "How do I get my ornaments back?",
        a: "Once the outstanding amount, including interest and any applicable charges, is repaid, your ornaments are returned to you against the original receipt.",
      },
    ],
  },
  {
    title: "Vehicle finance",
    id: "vehicle",
    faqs: [
      {
        q: "Can I get finance for a used car?",
        a: "Speak to us about the vehicle you are considering. Finance for pre-owned cars depends on the vehicle's age, condition and valuation, along with your eligibility.",
      },
      {
        q: "Do I need to choose the vehicle before applying?",
        a: "It helps to have a vehicle and a quotation in mind, but you can talk to us earlier to understand the documents and the likely process.",
      },
      {
        q: "Who owns the vehicle while the finance is running?",
        a: "The vehicle is registered in your name, with the finance noted on the registration certificate as required. This endorsement is removed once the finance is fully repaid.",
      },
    ],
  },
  {
    title: "Personal and business finance",
    id: "personal-business",
    faqs: [
      {
        q: "Can self-employed people apply for personal finance?",
        a: "Yes, both salaried and self-employed applicants can enquire. The income documents we ask for differ for each, and we will explain what applies to you.",
      },
      {
        q: "What information do you need for business finance?",
        a: "We usually ask for business registration or proof of business, bank statements and financial records such as income tax returns. Tell us about your business and we will confirm the list.",
      },
    ],
  },
];
