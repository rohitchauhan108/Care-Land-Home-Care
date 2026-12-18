// Single source of truth for site content (migrated from carelandhc.com)

export const site = {
  name: "Careland Home Care",
  legalName: "Careland Home Care",
  url: "https://carelandhc.com",
  tagline: "Where Comfort Meets Compassionate Care",
  phone: "734-325-9023",
  phoneHref: "tel:7343259023",
  email: "info@carelandhc.com",
  region: "Southeast Michigan",
  serviceArea: "Serving Southeast Michigan / Metro Detroit",
  hours: [
    { days: "Monday – Friday", time: "9 AM – 5 PM" },
    { days: "After hours", time: "Messages monitored" },
  ],
  hoursShort: "Mon – Fri: 9 AM – 5 PM",
  mapsUrl: "https://maps.google.com/maps?cid=13754442631852824080",
  mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3333.2523203365745!2d-83.43186932365667!3d42.40978283195845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xad42438d74deabd1%3A0xbee198b313139610!2sCareland%20Home%20Care!5e1!3m2!1sen!2sin!4v1797585864115!5m2!1sen!2sin",
  blurb:
    "Providing compassionate, non-medical home care services throughout Southeast Michigan — helping individuals live with dignity and independence at home.",
  social: {
    facebook: "https://www.facebook.com/1247718841751120",
    instagram: "https://www.instagram.com/carelandhomecare",
    linkedin: "https://www.linkedin.com/company/careland-home-care",
  },
  img: {
    logo: "/images/careland-logo.png",
    emblem: "/images/careland-emblem.png",
    family: "/images/careland-family.jpg",
    visit: "/images/care-visit.jpg",
    hands: "/images/care-hands.jpg",
    tea: "/images/care-tea.jpg",
    window: "/images/care-window.jpg",
    dinner: "/images/care-family-dinner.jpg",
    couple: "/images/care-couple.jpg",
    reading: "/images/care-reading.jpg",
    companion: "/images/care-companionship.jpg",
    privatePay: "/images/care-private-pay.jpg",
    video: "/videos/hero-home-care.mp4",
  },
};

/** Opens the visitor's email app with a pre-filled message to the care team. */
export const mailLink = (subject: string, body: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export type IconName =
  | "care" | "home" | "chat" | "moon" | "senior" | "eye"
  | "shield" | "check" | "heart" | "calendar" | "user" | "award" | "doc" | "map" | "hand" | "book" | "pill" | "walk";

/* ---------------- Services ---------------- */

export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  img?: string;
  tagline: string;
  short: string;
  bullets: string[];
  heroText: string;
  whatIsTitle: string;
  whatIs: string;
  whoBenefits?: string[];
  provides?: string[];
  providesTitle?: string;
  why?: string[];
  helpCards?: { title: string; text: string }[];
  partner?: { title: string; text: string };
  closing: { title: string; text: string };
};

const whyBase = [
  "Approved Michigan Medicaid Home Help provider",
  "MI Choice Waiver accepted",
];

export const services: Service[] = [
  {
    slug: "personal-care", title: "Personal Care", icon: "care", img: "https://images.pexels.com/photos/29372727/pexels-photo-29372727.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Dignity-first daily assistance",
    short: "Bathing, grooming, dressing, and hygiene assistance delivered with dignity and respect.",
    bullets: ["Bathing & showering", "Dressing & grooming", "Toileting & incontinence", "Mobility & transfers"],
    heroText: "Our trained caregivers provide respectful, hands-on assistance with bathing, dressing, grooming, and daily hygiene — helping your loved one maintain independence and dignity at home.",
    whatIsTitle: "What Is *Personal Care Assistance?*",
    whatIs: "Personal care assistance refers to hands-on help with the activities of daily living (ADLs) — the basic tasks that become difficult or unsafe due to aging, illness, or disability. A Careland caregiver comes to your loved one's home on a scheduled basis to provide this support with sensitivity and respect. Our goal is always to preserve dignity, promote independence, and keep your family member safe and comfortable in their own space. Personal care is non-medical — our caregivers do not provide nursing care, administer medications, or perform medical procedures.",
    whoBenefits: [
      "Seniors who need help with bathing, dressing, or grooming",
      "Adults recovering from surgery or illness",
      "Individuals with mobility limitations or balance issues",
      "People living with Alzheimer's, dementia, or Parkinson's disease",
      "Anyone who needs daily support to remain safely at home",
    ],
    provides: [
      "Bathing and showering assistance", "Dressing and undressing", "Grooming — hair, shaving, nail care",
      "Oral hygiene assistance", "Toileting and incontinence care", "Mobility and transfer support",
      "Skin care and pressure sore prevention", "Medication reminders (not administration)",
    ],
    why: [
      ...whyBase,
      "Caregivers are background-checked and trained in personal care",
      "Careful caregiver matching based on your loved one's needs and preferences",
      "Flexible scheduling — mornings, evenings, weekends",
      "Consistent caregivers so your loved one builds trust and routine",
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us or submit a care request — a Careland coordinator will reach out the same day to discuss your needs." },
  },
  {
    slug: "homemaking", title: "Homemaking", icon: "home", img: "https://images.pexels.com/photos/5591852/pexels-photo-5591852.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "A clean, safe, comfortable home",
    short: "Light housekeeping, laundry, meal preparation, and errands to keep your home running smoothly.",
    bullets: ["Light housekeeping", "Laundry & linens", "Meal preparation", "Grocery shopping & errands"],
    heroText: "A tidy, organized home supports health, safety, and happiness. Our caregivers handle the household tasks that have become difficult — so your loved one can focus on living, not chores.",
    whatIsTitle: "What Are *Homemaking Services?*",
    whatIs: "Homemaking services are non-medical household tasks that help maintain a clean, safe, and comfortable living environment. As people age or manage health conditions, keeping up with housework can become physically challenging or exhausting. A Careland caregiver steps in to handle these tasks on a regular schedule — reducing fall hazards, ensuring proper nutrition, and creating an environment where your loved one can thrive. Homemaking is often combined with personal care or companionship for a more complete care plan.",
    whoBenefits: [
      "Seniors who struggle to keep up with household tasks",
      "Adults recovering from surgery or hospitalization",
      "Individuals with limited mobility or chronic conditions",
      "Family caregivers who need help maintaining the home",
      "Anyone who wants to remain safely at home but needs household support",
    ],
    provides: [
      "Light housekeeping — vacuuming, dusting, mopping", "Kitchen cleaning and dishwashing", "Laundry, folding, and linen changes",
      "Meal planning and preparation", "Grocery shopping and errands", "Trash removal", "Organizing and decluttering",
    ],
    why: [
      ...whyBase,
      "Caregivers are trained, background-checked, and reliable",
      "Consistent scheduling so your loved one knows what to expect",
      "Can be combined with personal care or companionship",
      "Flexible hours — we work around your schedule",
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us or submit a care request — a Careland coordinator will reach out the same day to discuss your needs." },
  },
  {
    slug: "companionship", title: "Companionship", icon: "chat", img: "https://images.pexels.com/photos/5257475/pexels-photo-5257475.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Connection that matters",
    short: "Meaningful social interaction, conversation, and activities to reduce isolation and improve wellbeing.",
    bullets: ["Conversation & activities", "Outings & appointments", "Reading & games", "Emotional support"],
    heroText: "Loneliness and social isolation are serious health risks for older adults. Our caregivers provide genuine friendship, conversation, and activities — keeping spirits high and minds engaged.",
    whatIsTitle: "What Is *Companionship Care?*",
    whatIs: "Companionship care focuses on the social and emotional well-being of your loved one. Research consistently shows that social isolation increases the risk of depression, cognitive decline, and physical health problems in older adults. A Careland companion visits regularly to provide conversation, engage in activities, accompany your loved one on outings, and simply be present — offering the human connection that makes a real difference in quality of life. Companionship is non-medical and can be combined with personal care or homemaking.",
    whoBenefits: [
      "Seniors who live alone or feel isolated",
      "Older adults whose family members live far away",
      "Individuals with early-stage dementia who benefit from social engagement",
      "People who have recently lost a spouse or close friend",
      "Anyone who would benefit from regular social interaction and emotional support",
    ],
    providesTitle: "What Our Companions Provide",
    provides: [
      "Conversation and active listening", "Reading aloud, games, and puzzles", "Walks and light outdoor activities",
      "Accompaniment to appointments and errands", "Engagement in hobbies and interests", "Emotional support and encouragement",
      "Monitoring well-being and reporting changes to family", "Holiday and special occasion visits",
    ],
    why: [
      ...whyBase,
      "Careful companion matching based on personality and interests",
      "Consistent caregivers who build genuine relationships",
      "Flexible scheduling — a few hours a week or daily visits",
      "Family updates and communication included",
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us or submit a care request — a Careland coordinator will reach out the same day to discuss your needs." },
  },
  {
    slug: "respite-care", title: "Respite Care", icon: "moon", img: "https://images.pexels.com/photos/7545207/pexels-photo-7545207.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Relief for family caregivers",
    short: "Temporary relief for family caregivers so they can rest, recharge, and take care of themselves.",
    bullets: ["Scheduled relief coverage", "Overnight stays", "Weekend care", "Emergency coverage"],
    heroText: "Family caregivers give everything — but burnout is real. Respite care gives you the time you need to rest, recharge, and take care of yourself, while your loved one receives trusted, compassionate care.",
    whatIsTitle: "What Is *Respite Care?*",
    whatIs: "Respite care is temporary, short-term relief for family caregivers. A trained Careland caregiver steps in to care for your loved one while you take time to rest, handle personal obligations, attend appointments, or simply recharge. Respite care can be scheduled for a few hours a week, a full day, or an extended period — whatever your family needs. The care follows your established routines, ensuring continuity and comfort for your loved one. Taking a break isn't selfish — it's how you sustain the care your loved one depends on.",
    whoBenefits: [
      "Family members who are the primary caregiver for a loved one",
      "Caregivers who need time for their own medical appointments or self-care",
      "Families who need coverage during vacations or travel",
      "Caregivers experiencing burnout or exhaustion",
      "Families who need emergency or unplanned coverage",
    ],
    provides: [
      "Personal care assistance (bathing, dressing, grooming)", "Meal preparation and feeding assistance", "Medication reminders",
      "Mobility and transfer support", "Companionship and social engagement", "Light housekeeping",
      "Emergency and planned respite coverage", "Weekend and holiday availability",
    ],
    why: [
      "Approved Michigan Medicaid Home Help provider",
      "MI Choice Waiver accepted — respite care may be covered",
      "Flexible scheduling — a few hours or several days",
      "Consistent caregivers who follow your established routines",
      "Background-checked and trained caregivers",
      "Emergency respite available",
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us or submit a care request — a Careland coordinator will reach out the same day to discuss your needs." },
  },
  {
    slug: "senior-home-care", title: "Senior Home Care", icon: "senior", img: "https://images.pexels.com/photos/8088920/pexels-photo-8088920.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Aging in place, your way",
    short: "Comprehensive in-home support tailored to the unique needs of older adults aging in place.",
    bullets: ["Daily living assistance", "Medication reminders", "Fall prevention", "Chronic condition support"],
    heroText: "Most older adults want to stay in the home they love. Careland's senior home care services make that possible — providing the daily support needed to live safely, comfortably, and independently in Southeast Michigan.",
    whatIsTitle: "What Is *Senior Home Care?*",
    whatIs: "Senior home care is comprehensive, non-medical in-home support designed for older adults who want to remain in their own homes as they age. It combines personal care, homemaking, companionship, and other supportive services into a coordinated care plan tailored to each individual. Unlike skilled nursing or home health care (which require a physician's order and are medically focused), senior home care focuses on daily living support — the kind of help that makes it possible to stay home safely and comfortably. Careland is an approved Michigan Medicaid Home Help provider and accepts MI Choice Waiver.",
    whoBenefits: [
      "Older adults who want to remain at home rather than move to a facility",
      "Seniors with multiple care needs that span personal care, homemaking, and companionship",
      "Individuals with Alzheimer's, dementia, or other cognitive conditions",
      "Seniors recently discharged from a hospital or rehabilitation facility",
      "Older adults whose family caregivers need additional support",
    ],
    provides: [
      "Personal care — bathing, dressing, grooming", "Mobility assistance and fall prevention", "Meal preparation and nutrition support",
      "Light housekeeping and laundry", "Medication reminders", "Companionship and social engagement",
      "Errands and appointment accompaniment", "Family communication and care updates",
    ],
    why: [
      ...whyBase,
      "Personalized care plans built around each individual",
      "Consistent caregivers who build trust and routine",
      "Background-checked and trained in senior care",
      "Flexible scheduling — a few hours a week to daily care",
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us or submit a care request — a Careland coordinator will reach out the same day to discuss your needs." },
  },
  {
    slug: "vision-loss", title: "Vision Loss Support", icon: "eye", img: "https://images.pexels.com/photos/5231265/pexels-photo-5231265.jpeg?auto=compress&cs=tinysrgb&w=1600",
    tagline: "Care that goes beyond sight",
    short: "In-home care for visually impaired, blind, and low-vision seniors — reading mail, medication management, safe escort, and daily living support across Southeast Michigan.",
    bullets: ["Reading mail & documents", "Medication organization", "Escort to appointments", "Home safety orientation"],
    heroText: "Our trained caregivers provide compassionate, practical support for individuals living with blindness, low vision, age-related macular degeneration, or diabetic retinopathy — helping visually impaired seniors stay safe, independent, and connected at home.",
    whatIsTitle: "Living Well *With Vision Loss*",
    whatIs: "Losing vision — whether gradually or suddenly — changes how a person navigates every part of daily life. Careland caregivers are trained to provide hands-on assistance for visually impaired and blind clients that respects your independence while filling in the gaps that vision loss creates. We work alongside you, not in place of you.",
    helpCards: [
      { title: "Reading & Document Assistance", text: "We read mail, bills, medication labels, and important documents aloud — keeping visually impaired clients informed and in control of their own affairs." },
      { title: "Medication Organization", text: "Caregivers organize pill boxes, read prescription labels, and provide reminders — reducing medication errors that are especially common for clients with low vision or blindness." },
      { title: "Safe Escort & Mobility Support", text: "We provide safe escort to medical appointments, errands, and community activities — giving blind and visually impaired seniors the freedom to stay active and engaged." },
      { title: "Homemaking & Safety", text: "From meal preparation to light housekeeping, we help maintain a safe, organized home environment adapted to the needs of individuals with vision impairment." },
      { title: "Companionship & Social Connection", text: "Vision loss can lead to isolation. Our caregivers provide meaningful companionship — conversation, games, walks, and help staying connected with family and friends." },
      { title: "Assistive Technology Support", text: "We help clients use screen readers, magnification apps, and other assistive technology tools that support independence for people with low vision or blindness." },
    ],
    partner: {
      title: "Proud *GDABVI* Care Partner",
      text: "Careland Home Care proudly serves clients referred through the Greater Detroit Agency for the Blind and Visually Impaired (GDABVI) and other vision-loss organizations across Southeast Michigan. We understand the specific needs of this community — from age-related macular degeneration and diabetic retinopathy to congenital blindness — and are honored to be a trusted care partner for visually impaired individuals and their families.",
    },
    closing: { title: "Ready To Support *Your Loved One?*", text: "If someone you love is living with vision loss, blindness, or low vision and needs in-home care in Southeast Michigan, Careland is here to help. Call us or request care online today." },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/* ---------------- Payment programs ---------------- */

export type Program = {
  slug: string;
  title: string;
  short: string;
  icon: IconName;
  kicker: string;
  img: string;
  summary: string;
  intro: string;
  whatIsTitle: string;
  whatIs: string[];
  listA: { title: string; items: string[] };
  listB: { title: string; items: string[] };
  steps: { title: string; text: string }[];
  closing: { title: string; text: string };
};

export const programs: Program[] = [
  {
    slug: "medicaid-home-help", title: "Michigan Medicaid Home Help", short: "Medicaid Home Help", icon: "shield", img: "https://images.pexels.com/photos/29372536/pexels-photo-29372536.jpeg?auto=compress&cs=tinysrgb&w=1600",
    kicker: "State-funded home care for eligible Michigan residents",
    summary: "Careland is an approved Michigan Medicaid Home Help provider. If your loved one receives Medicaid, they may qualify for personal care and homemaking services at little or no cost.",
    intro: "Careland Home Care is an approved Michigan Medicaid Home Help agency provider. If your loved one receives Medicaid, they may qualify for personal care and homemaking services at little or no cost.",
    whatIsTitle: "What Is The *Michigan Medicaid Home Help Program?*",
    whatIs: [
      "The Michigan Medicaid Home Help Program is a state-funded program that covers personal care and homemaking services for eligible Michigan residents who need help with activities of daily living and want to remain in their own home.",
      "The program is administered by the Michigan Department of Health and Human Services (MDHHS). A care manager from MDHHS assesses your loved one's needs and authorizes the number of hours covered. Careland, as an approved provider, then delivers those services.",
    ],
    listA: { title: "Who May Qualify?", items: [
      "Michigan residents who receive Medicaid",
      "Individuals who need help with activities of daily living (ADLs)",
      "People who want to remain in their own home",
      "Eligibility is based on income, assets, and functional need",
      "Both seniors and adults with disabilities may qualify",
    ] },
    listB: { title: "What Does It Cover?", items: [
      "Personal care — bathing, dressing, grooming", "Mobility and transfer assistance", "Toileting assistance",
      "Meal preparation", "Light housekeeping", "Laundry", "Medication reminders (not administration)",
    ] },
    steps: [
      { title: "Confirm Medicaid eligibility", text: "Your loved one must be enrolled in Michigan Medicaid. If you're not sure, contact MDHHS or call us — we can help you understand the process." },
      { title: "Request a needs assessment", text: "An MDHHS care manager will assess your loved one's functional needs and authorize the number of Home Help hours covered." },
      { title: "Choose Careland as your provider", text: "Once authorized, you can select Careland Home Care as your approved Home Help provider. We'll coordinate directly with MDHHS." },
      { title: "Care begins", text: "We match your loved one with a trained caregiver and services start on your timeline." },
    ],
    closing: { title: "Questions About *Medicaid Home Help?*", text: "Call us — we'll walk you through the process and help you understand your options at no cost." },
  },
  {
    slug: "mi-choice-waiver", title: "MI Choice Waiver", short: "MI Choice Waiver", icon: "home", img: "https://images.pexels.com/photos/8871484/pexels-photo-8871484.jpeg?auto=compress&cs=tinysrgb&w=1600",
    kicker: "Home and community-based care to avoid nursing home placement",
    summary: "The MI Choice Medicaid Waiver funds home care services for eligible seniors and adults with disabilities who want to remain in their homes instead of moving to a nursing facility.",
    intro: "The MI Choice Medicaid Waiver helps eligible seniors and adults with disabilities receive home and community-based care — so they can stay home instead of moving to a nursing facility. Careland accepts MI Choice.",
    whatIsTitle: "What Is The *MI Choice Waiver?*",
    whatIs: [
      "The MI Choice Medicaid Waiver (also called the Home and Community Based Services Waiver) is a Michigan program designed to help seniors and adults with disabilities avoid nursing home placement by funding home and community-based services — including personal care, homemaking, respite care, and more.",
      "MI Choice is administered through local Waiver Agents, often Area Agencies on Aging. Careland Home Care works with MI Choice clients across Southeast Michigan. The program is specifically designed to support family caregivers and keep people in their homes and communities.",
    ],
    listA: { title: "Who May Qualify?", items: [
      "Michigan residents enrolled in Medicaid",
      "Seniors (age 65+) or adults with disabilities (age 18+)",
      "Individuals who need nursing-facility level of care",
      "People who want to remain at home or in the community",
      "Eligibility determined by a Waiver Agent assessment",
    ] },
    listB: { title: "What Can It Cover?", items: [
      "Personal care assistance", "Homemaking services", "Respite care for family caregivers", "Adult day health services",
      "Home modifications for safety", "Assistive devices and supplies", "Care coordination",
    ] },
    steps: [
      { title: "Contact your local Waiver Agent", text: "In Southeast Michigan, contact your local Area Agency on Aging or MDHHS to begin the MI Choice enrollment process and request an assessment." },
      { title: "Complete a needs assessment", text: "A Waiver Agent will assess your loved one's functional needs and determine eligibility for the MI Choice program." },
      { title: "Choose Careland as your provider", text: "Once enrolled, you can select Careland Home Care as your MI Choice home care provider. We'll coordinate with your Waiver Agent." },
      { title: "Care begins", text: "We build a personalized care plan and match your loved one with a trained caregiver. Services start on your timeline." },
    ],
    closing: { title: "Questions About *MI Choice?*", text: "Call us — we work with MI Choice clients regularly and can help you understand the process." },
  },
  {
    slug: "private-pay", title: "Private Pay", short: "Private Pay", icon: "calendar", img: "https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=1600",
    kicker: "Flexible care on your schedule, your terms",
    summary: "Private pay gives families the most flexibility in scheduling, services, and hours — with no authorization process or waiting period.",
    intro: "Flexible Care, Your Way. Private pay gives families the most flexibility — no authorization process, no waiting period, and no limits on scheduling. Start care on your schedule, on your terms.",
    whatIsTitle: "What Is *Private Pay Home Care?*",
    whatIs: [
      "Private pay means you pay for home care services directly — out of pocket, through long-term care insurance, or through other personal funds — rather than through a government program like Medicaid.",
      "Private pay is the most flexible option. There's no eligibility assessment, no authorization process, and no waiting period. You choose the services you want, the schedule that works for your family, and the hours that fit your needs.",
    ],
    listA: { title: "Benefits Of Private Pay", items: [
      "No eligibility requirements or income limits",
      "No authorization process or waiting period",
      "Get care started without waiting for insurance authorization",
      "Full flexibility in scheduling and hours",
      "Choose any services you need",
      "Adjust or pause care at any time",
      "No government paperwork or approvals",
    ] },
    listB: { title: "Who Uses Private Pay?", items: [
      "Families who don't qualify for Medicaid",
      "Individuals who want more hours than Medicaid authorizes",
      "People who need care to start quickly",
      "Those with long-term care insurance (often covers home care)",
      "Families who want full control over scheduling and services",
      "Veterans using VA benefits for home care",
    ] },
    steps: [
      { title: "Call us to discuss your needs", text: "A care coordinator will learn about your loved one's situation and help you understand your options." },
      { title: "We build a care plan", text: "Together we create a personalized plan that fits your schedule, services, and budget." },
      { title: "We match you with a caregiver", text: "We pair your loved one with a trained caregiver based on personality, needs, and availability." },
      { title: "Care begins on your timeline", text: "Services start when you're ready — no authorization wait, no government approval required." },
    ],
    closing: { title: "Ready To *Get Started?*", text: "Call us today to discuss your care needs. Private pay gives you the flexibility to start care on your schedule." },
  },
];

export const programBySlug = (slug: string) => programs.find((p) => p.slug === slug);

/* ---------------- Home / about content ---------------- */

export const whyChoose: { title: string; text: string; icon: IconName; href: string }[] = [
  { title: "Approved Michigan Medicaid Home Help provider", text: "Eligible families may receive personal care and homemaking at little or no cost.", icon: "shield", href: "/programs/medicaid-home-help" },
  { title: "MI Choice Waiver accepted", text: "Home and community-based care to avoid nursing home placement.", icon: "home", href: "/programs/mi-choice-waiver" },
  { title: "Thoroughly screened and trained caregivers", text: "Carefully selected and matched to each client based on personality and care needs.", icon: "user", href: "/about" },
  { title: "Personalized care plans for every client", text: "We match the right caregiver to your needs, schedule, and personality.", icon: "doc", href: "/services" },
  { title: "Flexible scheduling — days, evenings, weekends", text: "From a few hours a week to daily care — whatever your family needs.", icon: "calendar", href: "/request-care" },
  { title: "Licensed, bonded, and insured", text: "Compassionate professionals who treat every client like family.", icon: "award", href: "/about" },
];

export const coreValues = [
  { title: "Compassion", text: "We treat every client with the warmth, patience, and respect they deserve.", icon: "heart" as IconName },
  { title: "Integrity", text: "We are honest, transparent, and accountable in everything we do.", icon: "shield" as IconName },
  { title: "Excellence", text: "We hold ourselves to the highest standards of care and professionalism.", icon: "award" as IconName },
  { title: "Community", text: "We are deeply rooted in the communities we serve across Southeast Michigan.", icon: "map" as IconName },
];

/** "Which Describes You?" — the two paths from the home page. */
export const paths = {
  need: {
    label: "My Loved One Needs Care",
    center: "Need Care",
    title: "My Loved One Needs Home Care",
    text: "Careland provides dependable in-home support including personal care, homemaking, companionship, and respite care throughout Southeast Michigan. Medicaid Home Help and MI Choice Waiver accepted.",
    cta: { label: "Request Care", href: "/request-care" },
    items: [
      { title: "We Review Your Request", text: "A care coordinator reviews your submission and prepares to reach out.", icon: "doc" as IconName },
      { title: "We Call You", text: "Expect a call within one business day to discuss your needs in detail.", icon: "chat" as IconName },
      { title: "We Build Your Care Plan", text: "Together we create a personalized plan that fits your schedule and budget.", icon: "calendar" as IconName },
      { title: "Care Begins", text: "We match you with a trained caregiver and services start on your timeline.", icon: "heart" as IconName },
    ],
  },
  caring: {
    label: "I'm Already Caring",
    center: "Giving Care",
    title: "I'm Already Caring For A Loved One",
    text: "You may be able to get paid for providing care through Michigan's Home Help Program. Eligibility depends on program requirements — Careland can help you understand your options.",
    cta: { label: "See If You May Qualify", href: "/get-paid-to-care" },
    items: [
      { title: "Understand The Process", text: "We explain how Michigan Home Help works in plain language.", icon: "book" as IconName },
      { title: "Navigate Next Steps", text: "We help families determine what to do and in what order.", icon: "map" as IconName },
      { title: "Coordinate Approved Care", text: "Once approved, we coordinate the delivery of authorized services.", icon: "check" as IconName },
      { title: "At No Cost To You", text: "We walk you through the process, answer your questions, and help your family navigate the steps involved.", icon: "hand" as IconName },
    ],
  },
};

export const nextSteps = paths.need.items;

/** "Who benefits" cards, drawn from the service pages. */
export const whoWeHelp: { title: string; text: string; icon: IconName; tag?: string; href: string }[] = [
  { title: "Seniors Aging In Place", text: "Older adults who want to remain at home rather than move to a facility", icon: "senior", tag: "Senior Home Care", href: "/services/senior-home-care" },
  { title: "Living Alone", text: "Seniors who live alone, feel isolated, or whose family lives far away", icon: "chat", href: "/services/companionship" },
  { title: "Memory Care Needs", text: "People living with Alzheimer's, dementia, or Parkinson's disease", icon: "heart", href: "/services/personal-care" },
  { title: "After Surgery Or Illness", text: "Adults recovering from surgery, illness, or a hospital stay", icon: "care", href: "/services/personal-care" },
  { title: "Limited Mobility", text: "Individuals with mobility limitations or balance issues", icon: "walk", href: "/services/personal-care" },
  { title: "Vision Loss", text: "Blind, low-vision, and visually impaired seniors", icon: "eye", tag: "GDABVI Partner", href: "/services/vision-loss" },
  { title: "Family Caregivers", text: "Caregivers who need rest, coverage, or time for themselves", icon: "moon", href: "/services/respite-care" },
  { title: "Busy Households", text: "Anyone who wants to stay safely at home but needs household support", icon: "home", href: "/services/homemaking" },
];

export const testimonials = [
  { name: "Brandon Green", when: "2 months ago", stars: 5, quote: "The nurses were nice and answered all my questions." },
  { name: "Aaron Butler", when: "2 months ago", stars: 5, quote: "Careland came through for me and my family at a difficult time in our life. The nurse was compassionate, caring and knowledgeable." },
  { name: "Tamika Winston", when: "2 months ago", stars: 5, quote: "Careland provides exceptional care to my loved one. The nurses are consistently compassionate and professional. I will highly recommend them for your family care." },
  { name: "Mechy Czin", when: "4 months ago", stars: 5, quote: "Compassionate caregivers, reliable service, highly recommended." },
];

/* ---------------- Get paid to care ---------------- */

export const paidSteps = [
  { title: "Your loved one meets Medicaid and Home Help eligibility requirements", text: "The person receiving care must be enrolled in Michigan Medicaid and meet the Home Help program's functional eligibility criteria, as determined by MDHHS." },
  { title: "Their care needs are assessed", text: "A care manager from the Michigan Department of Health and Human Services (MDHHS) evaluates your loved one's needs and determines which Home Help services are appropriate." },
  { title: "Approved Home Help services are authorized", text: "MDHHS authorizes a specific set of services and hours. Only approved services may be provided and reimbursed under the program." },
  { title: "The caregiver meets applicable program requirements", text: "Caregivers must meet Michigan Home Help program requirements. Careland can walk you through what's involved and help you understand the process." },
  { title: "Once approved, eligible caregivers may be paid for approved services", text: "When all requirements are met and approvals are in place, eligible caregivers can receive payment for the approved care they provide through the Home Help program." },
];

/* ---------------- Areas ---------------- */

export const featuredAreas = [
  { city: "Detroit", note: "Personal care, homemaking, companionship & respite care." },
  { city: "Livonia", note: "Medicaid Home Help & MI Choice Waiver accepted." },
  { city: "Dearborn", note: "Arabic-speaking caregivers available." },
  { city: "Westland", note: "Flexible, personalized home care." },
  { city: "Farmington Hills", note: "Senior home care & personal care assistance." },
];

export const counties: { name: string; cities: string[] }[] = [
  { name: "Wayne County", cities: ["Detroit", "Livonia", "Dearborn", "Westland", "Dearborn Heights", "Taylor", "Inkster", "Romulus", "Garden City", "Wayne", "Wyandotte", "Allen Park", "Lincoln Park", "Southgate", "Trenton", "Riverview", "Ecorse", "River Rouge", "Hamtramck", "Highland Park", "Grosse Pointe", "Redford Township", "Canton Township", "Plymouth", "Northville", "Belleville", "Van Buren Township"] },
  { name: "Oakland County", cities: ["Farmington Hills", "Troy", "Pontiac", "Southfield", "Royal Oak", "Waterford Township", "Auburn Hills", "Berkley", "Bloomfield Hills", "Clarkston", "Clawson", "Commerce Township", "Ferndale", "Hazel Park", "Lake Orion", "Madison Heights", "Milford", "Novi", "Oak Park", "Orion Township", "Oxford", "Rochester", "Rochester Hills", "Sylvan Lake", "Walled Lake", "West Bloomfield", "Wixom"] },
  { name: "Macomb County", cities: ["Centerline", "Chesterfield Township", "Clinton Township", "Eastpointe", "Fraser", "Harrison Township", "Macomb Township", "Mount Clemens", "New Baltimore", "Richmond", "Romeo", "Roseville", "Shelby Township", "St. Clair Shores", "Sterling Heights", "Utica", "Warren", "Washington Township"] },
  { name: "Washtenaw County", cities: ["Ann Arbor", "Bridgewater Township", "Chelsea", "Dexter", "Lodi Township", "Manchester", "Milan", "Pittsfield Township", "Saline", "Superior Township", "Ypsilanti", "Ypsilanti Township"] },
  { name: "Monroe County", cities: ["Bedford Township", "Dundee", "Frenchtown Township", "Ida", "LaSalle Township", "Luna Pier", "Milan", "Monroe", "Raisinville Township", "Summerfield Township", "Tecumseh", "Temperance"] },
  { name: "Livingston County", cities: ["Brighton", "Cohoctah Township", "Fowlerville", "Genoa Township", "Green Oak Township", "Hamburg Township", "Hartland Township", "Howell", "Marion Township", "Oceola Township", "Pinckney"] },
  { name: "St. Clair County", cities: ["Algonac", "China Township", "Clay Township", "Cottrellville Township", "East China Township", "Emmett Township", "Fort Gratiot", "Ira Township", "Kimball Township", "Marine City", "Marysville", "Memphis", "Port Huron", "Richmond", "St. Clair"] },
  { name: "Saginaw County", cities: ["Bay City", "Birch Run", "Bridgeport", "Buena Vista Township", "Carrollton Township", "Chesaning", "Frankenmuth", "Freeland", "Kochville Township", "Midland", "Saginaw", "Saginaw Township", "Shields Township", "St. Charles", "Thomas Township"] },
  { name: "Genesee County", cities: ["Beecher", "Burton", "Clio", "Davison", "Flint", "Flint Township", "Flushing", "Gaines Township", "Genesee Township", "Grand Blanc", "Lennon", "Linden", "Montrose", "Mt. Morris", "Mundy Township", "Otisville", "Swartz Creek"] },
];

/* ---------------- FAQ ---------------- */

export type Faq = { q: string; a: string; icon: IconName; href?: string };

export const faqs: Record<string, Faq[]> = {
  "Home Care Services": [
    { icon: "home", q: "What is non-medical home care?", a: "Non-medical home care is hands-on help with everyday living, given in the client's own home by a trained caregiver rather than a nurse. It covers things like bathing, dressing, grooming, toileting, moving around the house, light housekeeping, laundry, meal preparation and medication reminders. It does not include clinical tasks such as wound care or injections. Careland Home Care provides non-medical home care across Southeast Michigan and Metro Detroit." },
    { icon: "care", q: "What is personal care?", a: "Personal care is help with the basic self-care tasks a person can no longer do safely on their own. These are often called activities of daily living (ADLs): bathing, dressing, grooming, eating, toileting, transferring (for example, from bed to chair) and moving around the home. A Careland caregiver gives this help with respect for the client's privacy, routine and independence." },
    { icon: "home", q: "What are homemaker services?", a: "Homemaker services cover the household tasks that keep a home safe and running when someone can no longer manage them alone. Typical tasks include light housekeeping, laundry, meal preparation and clean-up, grocery shopping and errands. Homemaker services are often combined with personal care in a single visit. Heavy cleaning, home repairs and yard work are not included." },
    { icon: "moon", q: "What is respite care?", a: "Respite care is short-term care that gives a family caregiver a break. A professional caregiver steps in for a few hours, a full day or several days, so the family caregiver can rest, work, run errands or travel, knowing their loved one is safe. Careland offers flexible respite care, including days, evenings and weekends." },
    { icon: "check", q: "How do I choose a home care agency?", a: "When comparing home care agencies, ask: Is the agency an approved Medicaid Home Help provider? Are caregivers background-checked, trained and supervised? Is the agency licensed, bonded and insured? Can it provide backup care if your regular caregiver is unavailable? Will it write a care plan for your loved one and adjust it over time? Does it serve your area and offer the schedule you need? Careland Home Care offers a free consultation to answer these questions." },
  ],
  "Paying For Care": [
    { icon: "doc", q: "How do I pay for home care?", a: "Most families in Michigan pay for home care in one of these ways: Medicaid through the Michigan Home Help Program; a MI Coordinated Health plan, for people who have both Medicare and Medicaid and live in a covered county; private pay (out of pocket); long-term care insurance; or veterans' benefits. Many families combine more than one option. Careland can talk you through which options fit your situation during a free consultation." },
    { icon: "calendar", q: "What is private pay home care?", a: "Private pay home care means you pay the agency directly, out of pocket, instead of going through Medicaid or another program. It has no eligibility rules and no waiting for program approval, so care can start quickly. You also choose the schedule and services yourself. Families often use private pay for respite care, companionship, or extra hours beyond what a program approves." },
    { icon: "shield", q: "Does insurance cover home care?", a: "It depends on the type of insurance. Original Medicare generally does not pay for long-term non-medical home care such as help with bathing, dressing or housekeeping. Michigan Medicaid can cover it through the Home Help Program. Many long-term care insurance policies cover in-home care, and some Medicare Advantage plans offer limited in-home support. Veterans may qualify for VA home care benefits. Check your own policy's terms, or ask Careland to help you review your options." },
    { icon: "shield", q: "Does Medicaid pay for home care?", a: "Yes. In Michigan, Medicaid pays for non-medical home care through the Home Help Program, which the Michigan Department of Health and Human Services (MDHHS) runs. To qualify, a person must have Medicaid, have a medical need certified by a medical professional, and need hands-on help with at least one daily living activity. People who have both Medicare and Medicaid and are enrolled in MI Coordinated Health receive personal care through their health plan instead." },
    { icon: "check", q: "Does Careland Home Care accept Medicaid?", a: "Yes. Careland Home Care is an approved Michigan Medicaid Home Help agency provider. Once MDHHS approves your Home Help hours, you can choose Careland as your provider, and we will match you with a trained, screened caregiver. We also accept private pay. Call 734-325-9023 to check your options." },
  ],
  "Michigan Home Help": [
    { icon: "book", q: "What is the Michigan Home Help Program?", a: "The Michigan Home Help Program is a Medicaid program, run by MDHHS, that pays for personal care so people can keep living in their own homes instead of moving to a nursing home or adult foster care. It covers hands-on help with activities such as bathing, dressing, eating, toileting and mobility, along with tasks such as meal preparation, laundry, housework and shopping. The client chooses their own caregiver: a family member, a friend, or an agency such as Careland." },
    { icon: "user", q: "Who qualifies for Home Help in Michigan?", a: "To qualify for Home Help in Michigan, a person must: (1) be eligible for Michigan Medicaid; (2) have a medical need for personal care, certified on a form signed by a Medicaid-enrolled medical professional; and (3) need hands-on help with at least one activity of daily living, such as bathing, dressing, eating, toileting, grooming, transferring or mobility, at level 3 or higher on the MDHHS assessment scale. An MDHHS Adult Services Worker confirms this during a home visit." },
    { icon: "doc", q: "How do I apply for Home Help in Michigan?", a: "Follow these steps: (1) If you are not on Medicaid yet, apply at Michigan.gov/MiBridges or at your local MDHHS office. (2) Contact your county MDHHS office to request Home Help. (3) Complete and sign the DHS-390 Adult Services Application. (4) Have your doctor or another Medicaid-enrolled medical professional complete the medical needs certification form. (5) An Adult Services Worker visits your home to assess your needs. (6) Choose your caregiver, either an individual or an agency such as Careland." },
    { icon: "calendar", q: "How long does it take to get approved for Home Help in Michigan?", a: "MDHHS aims to decide on a Home Help application within 45 days and sends a written approval or denial notice. You usually have 21 days to return the application and medical needs form, so sending them back quickly helps avoid delays. If you are not yet on Medicaid, the Medicaid application has to be processed first. If you disagree with the decision, you can request a hearing." },
    { icon: "calendar", q: "How many hours will Home Help pay for?", a: "Michigan Home Help has no fixed maximum number of hours. The Adult Services Worker sets the approved hours for each person based on the in-home assessment. That assessment looks at which tasks the person needs help with, how much help each task takes, and whether anyone else in the home can provide some of that help. If the person's needs change, they can ask for a reassessment." },
    { icon: "award", q: "How much does Michigan Home Help pay?", a: "As of January 1, 2026, Michigan Home Help pays individual caregivers $17.13 per hour. That is the state minimum wage of $13.73 plus a $3.40 pass-through. Caregivers are paid only for the hours and tasks MDHHS has approved, and must record their visits through Electronic Visit Verification (EVV). Rates are set by MDHHS and can change, so check the current rate at Michigan.gov/HomeHelp." },
    { icon: "user", q: "Who can be a paid caregiver under Michigan Home Help?", a: "Under Michigan Home Help, a paid caregiver can be a relative, friend, neighbor or agency caregiver, as long as they are at least 18 years old. A spouse cannot be the paid caregiver, a parent cannot be paid to care for their own minor child, and a caregiver cannot be receiving Home Help services themselves. Every caregiver must enroll in Michigan's CHAMPS provider system and pass a criminal background check before they can be paid." },
    { icon: "hand", q: "What's the difference between an individual Home Help caregiver and an agency caregiver in Michigan?", a: "An individual caregiver is hired directly by the client. The client acts as the employer and manages scheduling and backup care, and the caregiver handles their own CHAMPS enrollment and visit records. An agency caregiver is employed by a Home Help agency such as Careland. The agency screens and trains the caregiver, handles scheduling and paperwork, supervises care, and arranges a replacement if the regular caregiver is sick or on vacation. Clients can choose either option and can switch later." },
  ],
  "MI Coordinated Health": [
    { icon: "shield", q: "What is MI Coordinated Health?", a: "MI Coordinated Health (MICH) is a Michigan health program for people who have both Medicare and Medicaid, often called dual eligibles. It replaced the MI Health Link program and combines Medicare benefits, Medicaid benefits and long-term services and supports in one health plan. This kind of plan is a Highly Integrated Dual Eligible Special Needs Plan (HIDE SNP). MICH launched on January 1, 2026, in selected counties and is planned to expand statewide in 2027." },
    { icon: "user", q: "Who is eligible for MI Coordinated Health?", a: "You are eligible for MI Coordinated Health if you: are 21 or older; are enrolled in both Medicare and full Medicaid; and live in a county the program covers. In 2026 that means Barry, Berrien, Branch, Calhoun, Cass, Kalamazoo, Macomb, St. Joseph, Van Buren or Wayne County, or any county in the Upper Peninsula. Some groups are excluded, such as people with only partial Medicaid coverage." },
    { icon: "map", q: "Is MI Coordinated Health available in Wayne County?", a: "Yes. Wayne County is one of the first areas where MI Coordinated Health became available, on January 1, 2026. That includes Detroit, Livonia, Dearborn and Westland. Wayne County residents who are 21 or older and have both Medicare and full Medicaid can enroll in a MICH plan. Macomb County is also covered. Other Southeast Michigan counties, including Oakland, are planned to join in 2027." },
    { icon: "home", q: "Does MI Coordinated Health cover home care?", a: "Yes. MI Coordinated Health plans include long-term services and supports, which cover in-home personal care. For people enrolled in a MICH plan, personal care is provided and paid for by the health plan rather than the Medicaid Home Help Program. Each member has a care coordinator who completes a personal care assessment and arranges the services the member needs." },
    { icon: "doc", q: "Medicaid Home Help vs. MI Coordinated Health: what's the difference?", a: "Medicaid Home Help is an MDHHS program for anyone with Michigan Medicaid who needs help with daily living. An MDHHS Adult Services Worker assesses the person and approves their hours. MI Coordinated Health is a health plan only for people who have both Medicare and Medicaid, are 21 or older and live in a covered county. A plan care coordinator manages their personal care. A person cannot use both: once someone enrolls in a MICH plan, their personal care comes through the plan instead of Home Help." },
  ],
  "Paid Family Caregivers": [
    { icon: "hand", q: "How do I get paid to take care of a family member in Michigan?", a: "Usually through the Michigan Home Help Program. The process is: (1) your family member must have Medicaid and qualify for Home Help after an MDHHS assessment; (2) they choose you as their caregiver; (3) you enroll in Michigan's CHAMPS provider system and pass a background check; (4) you provide the approved care, record visits with Electronic Visit Verification (EVV), and are paid for the approved hours. Spouses, and parents of minor children, cannot be paid this way." },
    { icon: "heart", q: "Can I get paid to take care of my mom or dad in Michigan?", a: "Yes. Adult children can be paid to care for a parent through the Michigan Home Help Program, as long as the parent has Medicaid and qualifies for Home Help after an MDHHS assessment. You must be at least 18, enroll in CHAMPS, and pass a background check. You will be paid the state Home Help rate for the hours MDHHS approves. Careland can explain the steps at no cost." },
    { icon: "user", q: "Can I get paid to take care of my spouse in Michigan?", a: "Generally, no. Michigan Home Help treats a spouse as a \"responsible relative,\" so a spouse cannot be the paid caregiver. However, if your spouse qualifies for Home Help and you are unavailable (for example, because of work or school) or medically unable to give care, Home Help may pay another caregiver for those times. That caregiver could be another relative, a friend, or an agency such as Careland." },
    { icon: "book", q: "Do I need training to be a paid family caregiver in Michigan?", a: "Michigan Home Help does not require a formal certification for individual family caregivers. You must be 18 or older, enroll in CHAMPS, pass a criminal background check, learn to use Electronic Visit Verification (EVV), and be willing to take part in training if it is needed. Caregivers who work through an agency such as Careland receive training and ongoing support from the agency." },
    { icon: "check", q: "Does Careland Home Care help family caregivers get paid?", a: "Yes. Careland Home Care is an approved Michigan Medicaid Home Help provider and offers free guidance to families who want to be paid for the care they already give. We explain how Home Help works, help you decide on next steps, complete agency onboarding where it applies, and coordinate the authorized services. MDHHS makes the final decision on eligibility and approved hours. Call 734-325-9023 to get started." },
    { icon: "map", q: "How do I get paid to take care of a family member in Detroit?", a: "Detroit is in Wayne County, so you start by contacting a Wayne County MDHHS office to request Home Help for your family member. If they have Medicaid and qualify, you can be chosen as their paid caregiver after you enroll in CHAMPS and pass a background check. If your family member has both Medicare and Medicaid and is enrolled in MI Coordinated Health, their personal care is arranged through their plan's care coordinator instead. Careland serves families across Detroit." },
    { icon: "map", q: "How do I get paid to take care of a family member in Livonia?", a: "Livonia is in Wayne County. Families there apply for Home Help through a Wayne County MDHHS office, and the family member who needs care must have Medicaid and pass the in-home assessment. The family caregiver then enrolls in CHAMPS and passes a background check before payments start. Careland Home Care serves Livonia and can walk your family through each step at no cost." },
  ],
};

/* ---------------- Navigation ---------------- */

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const navLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services", href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      ...services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
    ],
  },
  {
    label: "Programs", href: "/programs",
    children: [
      { label: "All Programs", href: "/programs" },
      ...programs.map((p) => ({ label: p.short, href: `/programs/${p.slug}` })),
      { label: "Get Paid To Care", href: "/get-paid-to-care" },
    ],
  },
  { label: "Areas We Serve", href: "/areas-we-serve" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

/* ---------------- Mega menus (desktop header) ---------------- */

export type MegaMenu = {
  feature: { eyebrow: string; title: string; text: string; img: string; cta: { label: string; href: string } };
  heading: string;
  cols: 2 | 3;
  items: { label: string; href: string; icon: string; text: string; tag?: string }[];
};

export const megaMenus: Record<string, MegaMenu> = {
  "/services": {
    feature: {
      eyebrow: "Non-Medical Home Care",
      title: "Care That Fits *Your Life*",
      text: "Every plan is built around your loved one — and matched to a caregiver who truly fits.",
      img: "/images/care-visit.jpg",
      cta: { label: "View All Services", href: "/services" },
    },
    heading: "Our Services",
    cols: 3,
    items: [
      { label: "Personal Care", href: "/services/personal-care", icon: "care", text: "Bathing, dressing and grooming — always with dignity." },
      { label: "Homemaking", href: "/services/homemaking", icon: "home", text: "Housekeeping, laundry, meals and errands, handled." },
      { label: "Companionship", href: "/services/companionship", icon: "chat", text: "Conversation, outings and real human connection." },
      { label: "Respite Care", href: "/services/respite-care", icon: "moon", text: "Time to rest and recharge for family caregivers." },
      { label: "Senior Home Care", href: "/services/senior-home-care", icon: "senior", text: "Everyday support so seniors can age in place." },
      { label: "Vision Loss Support", href: "/services/vision-loss", icon: "eye", text: "Daily living help for blind and low-vision seniors.", tag: "GDABVI Partner" },
    ],
  },
  "/programs": {
    feature: {
      eyebrow: "Paying For Care",
      title: "Medicaid *Accepted*",
      text: "Not sure what's covered? We'll walk you through your options — at no cost to ask.",
      img: "/images/care-medicaid.jpg",
      cta: { label: "Compare Programs", href: "/programs" },
    },
    heading: "Ways To Pay For Care",
    cols: 2,
    items: [
      { label: "Medicaid Home Help", href: "/programs/medicaid-home-help", icon: "shield", text: "Personal care and homemaking for eligible Michigan residents.", tag: "Little or no cost" },
      { label: "MI Choice Waiver", href: "/programs/mi-choice-waiver", icon: "home", text: "Home-based care that helps avoid nursing home placement.", tag: "Nursing home alternative" },
      { label: "Private Pay", href: "/programs/private-pay", icon: "calendar", text: "Start right away, on your schedule — no approvals needed.", tag: "Start anytime" },
      { label: "Get Paid To Care", href: "/get-paid-to-care", icon: "hand", text: "Already caring for family? You may be paid through Home Help.", tag: "For family caregivers" },
    ],
  },
};

/* ---------------- Careers ---------------- */

export const careersApplyUrl = "https://app.fingercheck.com/FingerCheck/Jobs/Careers.aspx?CompanyRef=C16073";

export const careerBenefits = [
  { title: "Competitive Pay", text: "Above-market wages with regular performance reviews.", icon: "dollar" },
  { title: "Flexible Scheduling", text: "Full-time, part-time and weekend shifts to fit your life.", icon: "calendar" },
  { title: "Paid Training", text: "Every new caregiver receives paid training before their first assignment.", icon: "book" },
  { title: "Supportive Team", text: "Care coordinators are there to support you at every step.", icon: "users" },
  { title: "Career Growth", text: "We promote from within — grow into senior caregiver and coordinator roles.", icon: "trend" },
  { title: "Meaningful Work", text: "Build real relationships and make a lasting difference in your clients' lives.", icon: "heart" },
];

export const openPositions = [
  {
    title: "Home Care Aide",
    type: "Full-time / Part-time",
    location: "Multiple locations",
    icon: "care",
    text: "Provide personal care, companionship and homemaking support to clients in their homes. No prior experience required — full training provided.",
    href: `${careersApplyUrl}&JobID=14a08f1e-7d57-48b7-9f32-148c1c0729d2`,
    tag: "No experience needed",
  },
  {
    title: "Certified Nursing Assistant (CNA)",
    type: "Full-time",
    location: "Multiple locations",
    icon: "shield",
    text: "Deliver personal care, help with daily activities and support clients who have more complex care needs.",
    href: `${careersApplyUrl}&JobID=64176333-263c-490f-8072-cff7abe266bd`,
    tag: "Certification required",
  },
  {
    title: "Companion Caregiver",
    type: "Part-time",
    location: "Multiple locations",
    icon: "chat",
    text: "Offer social engagement, conversation and light assistance to clients who benefit from regular companionship.",
    href: careersApplyUrl,
    tag: "Great first role",
  },
];

export const hiringSteps = [
  { title: "Apply", text: "Send your application online or with the form on this page." },
  { title: "We Reach Out", text: "A team member replies within one business day." },
  { title: "Meet The Team", text: "We get to know you and find the right role and schedule." },
  { title: "Paid Training", text: "You're trained and paid before your first assignment." },
];
