import { site } from "./site";

export type Faq = { question: string; answer: string };

export const homeFaqs: Faq[] = [
  {
    question: "What services does Auto Care provide?",
    answer:
      "Auto Care provides vehicle sales, servicing, MOT, bodywork and repairs.",
  },
  {
    question: "Where is Auto Care located?",
    answer: `Auto Care is located at ${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}, ${site.address.countryName}.`,
  },
  {
    question: "How can I contact Auto Care?",
    answer: `You can call Auto Care on ${site.phone.display} or message the team on WhatsApp using the same number.`,
  },
  {
    question: "Can I contact Auto Care through WhatsApp?",
    answer:
      "Yes. WhatsApp is one of the quickest ways to reach us — send a message with your vehicle details and what it needs, and the team will come back to you.",
  },
  {
    question: "What area does Auto Care serve?",
    answer:
      "Auto Care serves drivers across Hackney, Clapton and the surrounding East London areas, including Homerton, Stamford Hill, Stoke Newington, Dalston, Tottenham, Leyton and Walthamstow.",
  },
  {
    question: "Do you provide MOT services?",
    answer:
      "Yes. MOT is one of our core services, helping keep vehicles in Hackney and East London road-ready and legally compliant.",
  },
  {
    question: "Do you provide bodywork?",
    answer:
      "Yes. Bodywork is a core part of what we do, covering accident damage, dents, scratches, bumper repairs and paintwork.",
  },
  {
    question: "Do you provide vehicle repairs?",
    answer:
      "Yes. Repairs are a core service, from brakes, clutches, suspension and exhausts through to diagnostics and general mechanical work.",
  },
  {
    question: "Do you sell vehicles?",
    answer:
      "Yes. Sales is one of our core business categories. Tell us the make, model, budget and specification you're after and we'll let you know what's available.",
  },
];

export const motFaqs: Faq[] = [
  {
    question: "What is an MOT?",
    answer:
      "An MOT is the annual roadworthiness test most vehicles in the UK are required to pass once they reach three years old. It checks that key safety and environmental systems meet the minimum legal standard.",
  },
  {
    question: "When does my vehicle need an MOT?",
    answer:
      "Most vehicles need their first MOT when they are three years old, and then every twelve months after that. You can be fined for driving without a valid MOT certificate.",
  },
  {
    question: "What happens if my vehicle fails its MOT?",
    answer:
      "If a vehicle fails, you'll be told which items are the problem. Dangerous and major faults need to be repaired before the vehicle can be driven legally, and a retest confirms the work has been done.",
  },
  {
    question: "How do I book an MOT with Auto Care?",
    answer:
      "Message Auto Care on WhatsApp or call the team on " +
      site.phone.display +
      ". Tell us your vehicle registration and when your MOT is due and we'll take it from there.",
  },
];

export const bodyworkFaqs: Faq[] = [
  {
    question: "What bodywork services does Auto Care offer?",
    answer:
      "Auto Care handles accident damage, dent repair, scratch repair, bumper repair, paintwork and general cosmetic repairs.",
  },
  {
    question: "How do I get a bodywork quote?",
    answer:
      "The quickest way is WhatsApp. Send a few photos of the damage along with your vehicle make, model and registration and Auto Care will come back to you.",
  },
  {
    question: "Can you repair a scratched bumper?",
    answer:
      "Yes. Bumper scuffs and scratches are one of the most common bodywork jobs we see. Send us a photo and we'll advise on the best repair approach.",
  },
];

export const salesFaqs: Faq[] = [
  {
    question: "Do you sell vehicles?",
    answer:
      "Yes. Sales is one of our core business categories. Tell us what you're looking for and we'll let you know what we can source.",
  },
  {
    question: "What information should I send for a sales enquiry?",
    answer:
      "The most useful details are the makes and models you're considering, your budget, mileage preference, fuel type and whether you need an automatic or manual.",
  },
  {
    question: "Can I part-exchange my current car?",
    answer:
      "Get in touch via WhatsApp with your vehicle make, model, year, mileage and condition and Auto Care will discuss the options with you.",
  },
];

export const repairFaqs: Faq[] = [
  {
    question: "What repairs does Auto Care carry out?",
    answer:
      "We cover brake repairs, engine work, clutches, suspension, exhausts, electrical faults, diagnostics and general mechanical repairs.",
  },
  {
    question: "My warning light is on — should I keep driving?",
    answer:
      "It depends on the warning. A red warning light means stop and get the vehicle checked before driving on. Amber lights should be checked as soon as you reasonably can. Message Auto Care with the symbol you're seeing and we'll advise.",
  },
  {
    question: "How do I get a repair quote?",
    answer:
      "Send Auto Care a WhatsApp message with your registration, a description of the problem and, if you can, a short video of the noise or issue. That gives the team the best starting point.",
  },
];
