const answers = [
  ['What is Tarvico Inc.?', 'Tarvico Inc. is a privately held U.S. technology company incorporated in Delaware. It develops intelligent, accessible technology, with a current focus on SireIQ.'],
  ['Who founded Tarvico?', 'Jeff Honforloco founded Tarvico Inc. in 2026 and serves as Founder and Chief Executive Officer.'],
  ['What is SireIQ?', 'SireIQ is Tarvico’s flagship AI platform and sole publicly featured product. Its public website is sireiq.com. Capabilities are developed and released progressively; current access is shown in the product.'],
  ['Are Chat, IQ, IQ Live and Ọgbọ́n separate companies?', 'No. They are integrated capabilities within the SireIQ platform. Their availability varies as development and releases progress.'],
  ['How can I contact investor relations?', 'Tarvico is privately held. Investor inquiries can be directed to info@tarvico.com or through the Investor Relations page. This website is not an offer to sell securities.'],
  ['Where is Tarvico incorporated?', 'Tarvico Inc. is incorporated in Delaware, United States. Its registered office is 8 The Green, #5275, Dover, DE 19901. The company can be reached at +1 (302) 439-6442.'],
]
export const companyFaq = {
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: answers.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
}
