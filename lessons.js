// Cekiso Financial Academy — RE5 syllabus reference
// Compiled from the Learner Study Guide and Facilitator Guide (© Sonwabile Cekiso)
// Used to ground the AI tutor's answers in the real course content.

const LESSONS = [
  {
    id: 1,
    title: "Scope of the FAIS Act",
    bigIdea:
      "FAIS only applies when THREE elements are present together: a Financial Service (advice or intermediary service), a Financial Product, and a Client (specific, known person — not the general public).",
    analogy:
      "The Triangle Analogy: three corners — Service, Product, Client. Remove any one corner and FAIS does not apply.",
    keyFacts: [
      "Advice = any recommendation/guidance toward a financial decision, regardless of whether the client acts on it.",
      "Describing facts about a product (no recommendation) is NOT advice.",
      "Loans are NOT financial products under FAIS.",
      "Medium (phone, email, WhatsApp, in person) never matters — only whether advice was given.",
      "FAIS Act enacted November 2002, became effective 30 September 2004.",
    ],
  },
  {
    id: 2,
    title: "FAIS Act Role Players",
    bigIdea:
      "Two groups: REGULATORS (FSCA, FAIS Ombud, Professional Bodies) and REGULATED parties (FSP, Key Individual, Representative, Compliance Officer).",
    analogy:
      "Football Analogy: FSCA = referee, FSP = team owner, Key Individual = captain, Representative = player on the field, Compliance Officer = analyst, Ombud = independent complaints panel.",
    keyFacts: [
      "FSB renamed FSCA on 1 April 2018.",
      "A Representative acts on behalf of the FSP — if the rep causes client loss through bad advice, the FSP is held liable, not the rep personally.",
      "A Key Individual (KI) MUST be a natural person — never a company.",
      "Compliance Officer required if the FSP has more than 1 KI OR more than 1 Representative.",
      "Professional body membership is voluntary — no statutory enforcement power.",
      "FAIS Ombud only steps in once the FSP's own complaints process has failed.",
    ],
  },
  {
    id: 3,
    title: "Categories of Financial Services",
    bigIdea:
      "Authorisation has 4 layers: Type of Service, Main Category (I, II, IIA, III, IV), Product Category (of 26), and Class of Business (9 sectors).",
    analogy:
      "Restaurant Analogy: Category I = waiter recommends, client decides. Category II = chef decides for the client (discretionary).",
    keyFacts: [
      "Category I can offer all 26 product categories; Category II only 20 (6 excluded).",
      "Excluded from Cat II: LT-A, STI Personal Lines, STI-A1, STI Commercial Lines, Health Benefits, Friendly Society.",
      "Tier 2 products (e.g. funeral policies) are EXEMPT from RE5 and Class of Business training.",
      "Scripted Execution of Sales is call-centre only, with a competent KI present on the floor.",
      "Automated advice may only be offered by the FSP, never by an individual representative.",
    ],
  },
  {
    id: 4,
    title: "Duties and Powers of the FAIS Ombud",
    bigIdea:
      "A FAIS complaint is about BAD ADVICE or service. A complaint about product PERFORMANCE is a sectorial complaint and goes to a different Ombud entirely.",
    analogy:
      "VAR Referee Analogy: the FAIS Ombud reviews the player's (rep's) decisions, not whether the ball (product) itself was defective.",
    keyFacts: [
      "FSP must try to resolve a complaint within 6 weeks, and acknowledge within 3 weeks if not resolved immediately.",
      "Client has 6 months after the FSP's final response to escalate to the Ombud.",
      "Complaints older than 3 years are generally not investigated.",
      "Maximum Ombud award: R3.5 million, unless the FSP consents in writing to more.",
      "Case fee up to R1,000, non-refundable, paid by the FSP.",
      "Appeal of an Ombud decision: in writing, within 1 month.",
    ],
  },
  {
    id: 5,
    title: "Regulatory Compliance for the FSP",
    bigIdea:
      "Licensing is just the start — the FSP has ongoing duties: display the certified licence, keep records, submit financials, and maintain a compliance function.",
    analogy:
      "Restaurant Health Certificate Analogy: just as a restaurant displays its certificate, an FSP must display a CERTIFIED COPY (never the original) of its licence in a frame at every premises.",
    keyFacts: [
      "Records: minimum 5 years after the product/service ends, retrievable within 7 days.",
      "Financial statements submitted within 4 months of the FSP's OWN year-end (not FSCA's).",
      "Voice logs for telephone advice kept 45 days if no financial service was rendered.",
      "Only FINAL liquidation lapses the licence — provisional liquidation does NOT.",
      "FSPs dealing in Health Service Benefits also need CMS accreditation; CMS suspension mirrors FSP suspension.",
    ],
  },
  {
    id: 6,
    title: "Regulatory Tools",
    bigIdea:
      "The FSCA has real enforcement power: suspension (temporary), withdrawal (permanent), directives, undesirable practice declarations, and criminal penalties.",
    analogy:
      "Traffic Authority Analogy: suspension = licence confiscated while you fix the problem; withdrawal = banned permanently; a directive = 'fix this within 30 days.'",
    keyFacts: [
      "Criminal penalty: up to R10 million OR 10 years imprisonment OR both.",
      "Appeal of FSCA decision: within 30 days of becoming aware.",
      "An appeal does NOT automatically suspend the FSCA's decision — the Tribunal must order that.",
      "Urgent suspension without notice is allowed if there's risk of substantial prejudice to clients/public.",
    ],
  },
  {
    id: 7,
    title: "Regulatory Compliance for Representatives",
    bigIdea:
      "Your compliance clock starts on your DOFA (Date of First Appointment). Every deadline — COB, RE5, Qualification, CPD — counts from that date.",
    analogy:
      "Learner Driver Analogy: DOFA = day you got your learner's licence. Theory test (RE5), lessons (qualification), and practical (CPD) all have deadlines from there.",
    keyFacts: [
      "Class of Business training: within 12 months of DOFA.",
      "RE5 exam: within 2 years of DOFA.",
      "Recognised Qualification: within 6 years of DOFA.",
      "CPD cycle runs 1 June to 31 May every year, and only starts once COB+RE5+Qualification are done (or after 6 years, whichever first).",
      "Rep submits CPD evidence within 15 days after cycle ends; FSP records it in the competency register within 20 days.",
      "Late register update fine: R1,000 per day per change, plus interest.",
    ],
  },
  {
    id: 8,
    title: "Supervision Arrangements",
    bigIdea:
      "A rep who hasn't yet met all competency requirements can still work — but only under a written supervision agreement that must be in place BEFORE they start.",
    analogy:
      "Learner Driver in Traffic Analogy: you can drive, but only with a licensed driver (supervisor) in the car, and the car owner (FSP) is still responsible.",
    keyFacts: [
      "Entry requirement Cat I & IV: Grade 12 (Matric). Cat II/IIA/III: must already hold a Recognised Qualification.",
      "LT-A and Friendly Society Benefits: NO entry requirements at all.",
      "Supervised rep MUST disclose their supervision status to every client.",
      "Supervisor must report any client unfair treatment IMMEDIATELY to the FSP, not at a later meeting.",
      "FSP must update registers within 15 days of a rep exiting supervision.",
    ],
  },
  {
    id: 9,
    title: "The Debarment Process",
    bigIdea:
      "Debarment is a serious, permanent or time-limited ban from the industry. It follows exactly 3 steps: Notice, Consider Representations, Decision.",
    analogy:
      "Red Card Process Analogy: the referee (FSP) must show grounds, let the player (rep) explain, then make the call — and the record goes to the FSCA database.",
    keyFacts: [
      "Oral hearing is NOT required — only written representations.",
      "FSP notifies FSCA within 5 days (Part I) and full details within 15 days (Part II).",
      "If grounds arose while still employed, FSP has 6 months after the rep leaves to START debarment.",
      "FSCA only RECORDS debarments — it does not review or approve the FSP's decision.",
      "Debarment cannot be used to settle a contractual or salary dispute.",
    ],
  },
  {
    id: 10,
    title: "General Code of Conduct: Representative Duties",
    bigIdea:
      "Every client interaction must follow: Know Your Client, give Suitable Advice, give Full Disclosure, and keep Accurate Records — always in the client's best interest.",
    analogy:
      "Doctor Analogy: you don't prescribe before examining the patient. Understand the client's full situation before recommending anything, and keep records like a doctor keeps patient files.",
    keyFacts: [
      "Proof of authorisation must be shown at the FIRST interaction, proactively — not only when asked.",
      "Advice must fit THAT specific client's circumstances.",
      "Records of advice kept for at least 5 years.",
      "If a client declines advice, this must be documented.",
      "Client interests always come before commission or the FSP's commercial interest.",
    ],
  },
  {
    id: 11,
    title: "General Code of Conduct: Disclosure Duties",
    bigIdea:
      "Clients have a right to know who you are, what you're selling, and whether you have any bias toward a product.",
    analogy:
      "Estate Agent Analogy: imagine an agent secretly owning the house they're selling you — you'd want to know. Same logic applies to any financial interest a rep has in a recommendation.",
    keyFacts: [
      "Immaterial financial interest threshold: R1,000 or less per calendar year from one third party — no disclosure needed above that.",
      "Conflicts of interest must be disclosed IN WRITING before or at the point of advice.",
      "Sign-on bonuses are PROHIBITED except for brand-new entrants who've never been a rep before.",
      "Clients must never sign a blank or incomplete form.",
      "Any client waiver of General Code rights is completely VOID.",
    ],
  },
  {
    id: 12,
    title: "General Code of Conduct: FSP Duties",
    bigIdea:
      "The FSP must safeguard client money and documents, and carry enough insurance to protect clients from loss.",
    analogy:
      "Bank Vault Analogy: client money must be kept separate from the FSP's own money, like a bank vault, not a personal pocket.",
    keyFacts: [
      "Client funds: separate bank account, deposited within 1 business day.",
      "Statement of account: provided annually OR on request.",
      "Must carry BOTH professional indemnity insurance (negligent advice) AND fidelity insurance (employee theft/fraud).",
      "Documents of title (e.g. share certificates) acknowledged and safeguarded separately from FSP assets.",
      "All records kept minimum 5 years after termination of product/service.",
    ],
  },
  {
    id: 13,
    title: "General Code of Conduct: Advertising Duty",
    bigIdea:
      "Every ad — any medium — must be Factually Correct, Balanced (benefits and risks), and Not Misleading.",
    analogy:
      "Food Label Analogy: packaging must honestly show ingredients, not just highlight the good stuff. Ads must show risks and costs too, not just benefits.",
    keyFacts: [
      "Puffery (exaggerated opinion, e.g. 'best advice in SA') is allowed if clearly opinion, not fact.",
      "Negative option marketing (auto-enrolling unless client opts out) is completely PROHIBITED.",
      "Ad records kept 5 years after publication.",
      "Past performance disclaimer required: 'past performance is not indicative of future performance.'",
      "White labelling: the real product supplier must still be clearly named.",
    ],
  },
  {
    id: 14,
    title: "General Code of Conduct: Complaints Duty",
    bigIdea:
      "A query is a request for information. A complaint alleges harm or unfair treatment. They're handled very differently.",
    analogy:
      "Retailer Returns Desk Analogy: 'Where's the fitting room?' is a query. 'This tore and your staff was rude' is a complaint, with an escalation path to the Ombud if unresolved.",
    keyFacts: [
      "Reportable complaint = not resolved immediately or within 5 business days.",
      "Complaint processes must be FREE for clients, in plain language.",
      "9 complaint categories: design, information, advice, performance, service, accessibility, complaints handling, insurance claims, other.",
      "Goodwill payment = no admission of liability. Compensation payment = liability accepted.",
    ],
  },
  {
    id: 15,
    title: "Financial Intelligence Centre Act (FICA)",
    bigIdea:
      "Money laundering has 3 stages: Placement, Layering, Integration. FICA makes every accountable institution a watchdog against it.",
    analogy:
      "Car Wash Analogy: Placement = parking the stolen car. Layering = repainting it with forged papers. Integration = selling it legally and spending the money.",
    keyFacts: [
      "Cash transactions over R49,999.99 must be reported to the FIC.",
      "Suspicious transactions reported to FIC within 3 working days.",
      "FIC can halt a transaction for a maximum of 10 working days.",
      "Records kept 5 years after the relationship/transaction ends.",
      "No tipping-off rule: you can NEVER tell a client a report has been filed about them — it's a criminal offence.",
      "Serious FICA criminal penalty: up to R100 million or 15 years imprisonment.",
    ],
  },
];

module.exports = { LESSONS };
