// Hopewell Health Solutions — 6 distinct Connecticut offices. Slugs + addresses match the live
// /location/<slug> pages exactly (verified against the live site). `phone` is each office's
// Google Business Profile number (schema only). Visible NAP stays (860) 735-1448.
// photoDir/photos set only for offices with real photography; others fall back to the map only.
export const locations = [
  {
    slug: "glastonbury-ct",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["therapy", "meds"],
    name: "Glastonbury (Pratt St)",
    city: "Glastonbury",
    street: "33 Pratt St",
    zip: "06033",
    // GBP phone (Kristine Schlichting listing at this address), not the sitewide NAP.
    phone: "+1-860-946-0447",
    lat: 41.7195199, lng: -72.6158734,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.0462929427076!2d-72.6158734!3d41.7195199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e65229f7540001%3A0x207d1c58279c2917!2sKristine%20Schlichting!5e0!3m2!1sen!2sus!4v1781754351066!5m2!1sen!2sus",
    blurb: "Our Pratt Street office is the home base of Hopewell Health Solutions in Glastonbury, a warm, house-style setting for <a class='inl' href='/programs/counseling/'>individual, couples, and family therapy</a> and ongoing <a class='inl' href='/programs/medication-management/'>psychiatric care</a>, minutes from Glastonbury center with on-site parking.",
    areas: ["Glastonbury", "South Glastonbury", "East Hartford", "Manchester", "Wethersfield", "Rocky Hill", "Marlborough", "Hebron"],
    // Hours match the Google Business Profiles (all offices), confirmed 2026-09-28.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    // front.webp (the 1420 Main St building) and entrance.webp (the 300 Hebron hall) removed 2026-11-16: not Pratt St.
    photoDir: "/Assets/locations/glastonbury",
    photos: [
      ["exterior.webp", "Front exterior of the Glastonbury office"],
      ["therapy-space.webp", "Living-room-style therapy space in Glastonbury"],
      ["couch.webp", "Comfortable seating in the Glastonbury office"],
      ["sitting-area.webp", "Sitting area with lamp in the Glastonbury office"],
    ],
  },
  {
    slug: "glastonbury-ct-2",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["php", "iop", "womens", "therapy", "meds", "addiction"],
    name: "Downtown Glastonbury",
    city: "Glastonbury",
    street: "300 Hebron Ave, Suite 203",
    // Addiction services (addiction IOP/PHP, SUD care) are only offered here and in Westbrook.
    addiction: true,
    zip: "06033",
    // GBP: Hopewell Health Solutions - Downtown Glastonbury.
    phone: "+1-860-962-4486",
    lat: 41.7129207, lng: -72.6014876,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2978.352088935695!2d-72.6014876!3d41.7129207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e65229f086f393%3A0xca25306a43f52c40!2sHopewell%20Health%20Solutions-%20Glastonbury!5e0!3m2!1sen!2sus!4v1781754310129!5m2!1sen!2sus",
    blurb: "Our Downtown Glastonbury office on Hebron Avenue offers outpatient therapy, <a class='inl' href='/programs/medication-management/'>medication management</a>, and <a class='inl' href='/programs/intensive-outpatient-program/'>intensive programs</a> in a convenient suite, an easy drive from across Hartford County, with parking on site.",
    areas: ["Glastonbury", "South Glastonbury", "East Hartford", "Manchester", "Wethersfield", "Rocky Hill", "Marlborough", "Hebron"],
    // Hours match the Google Business Profiles (all offices), confirmed 2026-09-28.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    photoDir: "/Assets/locations/downtown-glastonbury",
    photos: [
      ["exterior.webp", "Exterior of the 300 Medical Arts Center in Glastonbury"],
      ["exterior-2.webp", "The Medical Arts Center building at 300 Hebron Avenue"],
      ["building.webp", "The Medical Arts Center building exterior"],
      ["sign.webp", "Glastonbury Medical Arts Center sign at 300 Hebron Avenue"],
      ["campus.webp", "The Medical Arts Center campus and grounds"],
      ["entrance.webp", "Welcoming entrance at the Downtown Glastonbury office"],
    ],
  },
  {
    slug: "glastonbury-ct-3",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["teen-tween", "therapy", "meds"],
    name: "South Glastonbury",
    city: "South Glastonbury",
    street: "1420 Main St, Suite 124",
    zip: "06073",
    // GBP "Hopewell health solutions" at 1420 Main St has no published phone
    // (Maps offers "Add place's phone number"). Schema omits telephone.
    phone: null,
    lat: 41.68429942, lng: -72.60043998,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11918.711576046591!2d-72.60043998441421!3d41.68429942600149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e651e2650fffff%3A0x2f4e4d624c5aadc9!2s1420%20Main%20St%20Suit%20124%2C%20Glastonbury%2C%20CT%2006033!5e0!3m2!1sen!2sus!4v1781754695365!5m2!1sen!2sus",
    blurb: "Our South Glastonbury office on Main Street brings convenient, compassionate care to the southern end of town, a quiet, accessible suite for <a class='inl' href='/programs/counseling/'>therapy</a>, <a class='inl' href='/programs/medication-management/'>medication management</a>, and follow-up appointments.",
    areas: ["South Glastonbury", "Glastonbury", "Cromwell", "Rocky Hill", "Portland", "Middletown", "Marlborough", "East Hampton"],
    // Hours match the Google Business Profiles (all offices), confirmed 2026-09-28.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    // Photos supplied by TJ (client), 2026-10-02.
    photoDir: "/Assets/locations/1420-main",
    photos: [
      ["exterior-autumn.webp", "The South Glastonbury office building at 1420 Main Street"],
      ["sg-front-desk.webp", "Front desk and waiting area at the South Glastonbury office"],
      ["sg-reception.webp", "Welcome window and reception at the South Glastonbury office"],
      ["sg-waiting-room.webp", "Waiting room at the South Glastonbury office"],
      ["sg-tween-group-room.webp", "Tween and teen IOP group room at the South Glastonbury office"],
      ["sg-therapy-office.webp", "Individual therapy office at the South Glastonbury office"],
      ["sg-green-room.webp", "Therapy room with a green wall at the South Glastonbury office"],
      ["sg-family-room.webp", "Family therapy room at the South Glastonbury office"],
      ["1420-2.webp", "Reception and front desk at the South Glastonbury office"],
      ["1420-1.webp", "Hopewell Health Solutions sign at 1420 Main Street in South Glastonbury"],
      ["1420-3.webp", "Welcome window at the South Glastonbury office"],
      ["1420-4.webp", "Waiting room at the South Glastonbury office"],
      ["1420-5.webp", "Group therapy room at the South Glastonbury office"],
      ["1420-6.webp", "Individual therapy office in South Glastonbury"],
      ["1420-7.webp", "Clinician office at the South Glastonbury location"],
      ["1420-8.webp", "Comfortable therapy room at the South Glastonbury office"],
      ["1420-9.webp", "Family therapy room at the South Glastonbury office"],
    ],
  },
  {
    slug: "west-hartford-ct",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["therapy", "meds"],
    name: "West Hartford",
    city: "West Hartford",
    street: "1216 Farmington Ave, Suite 301",
    zip: "06107",
    // GBP: Hopewell Health Solutions - West Hartford.
    phone: "+1-860-672-1457",
    lat: 41.7556912, lng: -72.7643461,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5952.7389464474345!2d-72.7643461!3d41.7556912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e7ac50c26c2c71%3A0x794a9d4447f2f815!2s1216%20Farmington%20Ave%20%23301%2C%20West%20Hartford%2C%20CT%2006107!5e0!3m2!1sen!2sus!4v1781754415819!5m2!1sen!2sus",
    blurb: "Our West Hartford office on Farmington Avenue serves the greater Hartford area with <a class='inl' href='/programs/counseling/'>outpatient therapy</a> and <a class='inl' href='/programs/medication-management/'>psychiatric care and medication management</a>. Centrally located and easy to reach, it’s a welcoming home base for care close to the city.",
    areas: ["West Hartford", "Hartford", "Newington", "Farmington", "Bloomfield", "Elmwood", "Wethersfield", "Avon"],
    // Hours match the Google Business Profiles (all offices), confirmed 2026-09-28.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    photoDir: "/Assets/locations/west-hartford",
    photos: [
      ["exterior.webp", "Exterior of the West Hartford office"],
      ["street.webp", "West Hartford office on Farmington Avenue"],
      ["entrance.webp", "Entrance to the West Hartford office"],
      ["office.webp", "Office space at the West Hartford location"],
      ["therapy-office.webp", "Therapy office in West Hartford"],
      ["couch.webp", "Comfortable seating in the West Hartford office"],
    ],
  },
  {
    slug: "east-hampton-ct",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["therapy", "meds"],
    name: "East Hampton",
    city: "East Hampton",
    street: "151 E. High St",
    zip: "06424",
    // GBP: Hopewell Health Solutions - East Hampton.
    phone: "+1-860-390-4330",
    lat: 41.5955894, lng: -72.49079189,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2983.7824223633115!2d-72.49079189999999!3d41.595589499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e64575a93599c7%3A0x4db6adc86935149a!2sHopewell%20Health%20Solutions%20-%20East%20Hampton!5e0!3m2!1sen!2sus!4v1781754448028!5m2!1sen!2sus",
    blurb: "Our East Hampton office brings Hopewell’s compassionate, evidence-based care to the eastern shoreline communities, a calm, accessible setting for <a class='inl' href='/programs/counseling/'>therapy</a> and <a class='inl' href='/programs/medication-management/'>psychiatric care</a>, serving families across Middlesex County.",
    areas: ["East Hampton", "Colchester", "Marlborough", "Portland", "Middletown", "Cobalt", "Haddam", "Hebron"],
    // Hours match the Google Business Profiles (all offices), confirmed 2026-09-28.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    // sitting-area.webp removed 2026-11-16: same photo as west-hartford/therapy-office.webp.
    photoDir: "/Assets/locations/east-hampton",
    photos: [
      ["exterior.webp", "Exterior of the East Hampton office"],
      ["front.webp", "Front of the East Hampton office house"],
      ["entry-porch.webp", "Entry porch of the East Hampton office"],
      ["lobby.webp", "Lobby of the East Hampton office"],
      ["sign.webp", "Hopewell Health Solutions sign outside the East Hampton office"],
    ],
  },
  {
    slug: "westbrook-ct",
    // Services at this office, confirmed by the client ("Hopewell Website Updates" doc, 2026-11-16). Keys: see OFFERS.
    offers: ["iop", "womens", "therapy", "meds", "addiction"],
    name: "Westbrook",
    city: "Westbrook",
    street: "70 Essex Road",
    addiction: true,
    zip: "06498",
    // GBP: Hopewell Health Solutions - Westbrook.
    phone: "+1-860-846-7761",
    lat: 41.2874111, lng: -72.4473502,
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5995.9718215263765!2d-72.4473502!3d41.2874111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e62415b9edbbf3%3A0x388064d34123e66b!2s70%20Essex%20Rd%2C%20Westbrook%2C%20CT%2006498!5e0!3m2!1sen!2sus!4v1781754474034!5m2!1sen!2sus",
    blurb: "Our Westbrook office on Essex Road serves the Connecticut shoreline with <a class='inl' href='/programs/counseling/'>outpatient therapy</a> and <a class='inl' href='/programs/medication-management/'>psychiatric care</a>, a convenient, welcoming location for individuals and families across the Old Saybrook and Clinton area.",
    areas: ["Westbrook", "Old Saybrook", "Clinton", "Essex", "Madison", "Deep River", "Old Lyme", "Killingworth"],
    // Hours sent by the client 2026-09-18 (TJ Aitken), confirmed by Dora Torres 2026-09-22.
    hours: "Mon–Thu 9:00 AM–8:00 PM · Fri 9:00 AM–5:00 PM",
    // Photos sent by TJ, Sept 2026. Duplicates and one dated shot of the same room left out.
    photoDir: "/Assets/locations/westbrook",
    photos: [
      ["aerial.webp", "Aerial view of the Hopewell Westbrook campus at 70 Essex Road"],
      ["exterior.webp", "Hopewell Health Solutions sign and building at 70 Essex Road, Westbrook"],
      ["sign.webp", "Hopewell Health Solutions sign on Essex Road in Westbrook"],
      ["sign-entrance.webp", "Front entrance and sign at the Westbrook office"],
      ["waiting-room.webp", "Waiting room and front desk at the Westbrook office"],
      ["therapy-room-shore.webp", "Therapy room with shoreline artwork in Westbrook"],
      ["therapy-room.webp", "Therapy room with sofa and armchair in Westbrook"],
      ["therapy-room-garden.webp", "Bright therapy room with plants in Westbrook"],
      ["therapy-room-sage.webp", "Therapy room with a green sofa in Westbrook"],
      ["office.webp", "Clinician office and seating area in Westbrook"],
      ["beach-walk.webp", "A walk on the beach near our Westbrook office"],
      ["beach-group.webp", "The shoreline near our Westbrook office"],
      ["beach-pier.webp", "A walk out on the pier along the Westbrook shore"],
      ["sitting-room.webp", "Sitting room with a window view in Westbrook"],
      ["group-room.webp", "The IOP group room at the Westbrook office, with circle seating and a screen"],
      ["group-room-lights.webp", "The Westbrook group room with string lights, plants and a sitting area"],
    ],
    // Open house, transcribed from the client's flyer ("Open House Invite - version 1").
    // Shown on the page and in WestbrookLauncher until the end of event day, Connecticut time.
    event: {
      id: "open-house",
      eyebrow: "Open House & Networking Event",
      title: "Open House at Hopewell Westbrook",
      intro: "Come tour our Westbrook location, meet our team, and connect with local providers. We look forward to an afternoon of community, collaboration, and conversation.",
      when: "Friday, October 23 · 3:00–5:00 PM",
      start: "2026-10-23T15:00:00-04:00",
      end: "2026-10-23T17:00:00-04:00",
      where: "70 Essex Road, Westbrook, CT 06498 · Building B",
      extras: ["Food and drinks will be provided. Come as you please!", "Ample parking available at our location."],
      // The flyer says "Adult IOP, Coming November 2025", a typo for a date the client has not confirmed.
      services: [
        { label: "Women’s Wellness IOP", note: "A trauma-informed, skills-based program for adult women", href: "/programs/womens-wellness-iop/" },
        { label: "Adult Mental Health IOP", note: "Coming soon", href: "/programs/adult-mental-health-iop/" },
        { label: "Psychiatric Medication Management", note: "Including MAT", href: "/programs/medication-management/" },
        { label: "Individual Counseling", note: "Support for your unique journey", href: "/programs/counseling/" },
      ],
    },
  },
];

// Service keys used by `offers` above → label + program page. Addiction treatment only at 300 Hebron + Westbrook.
export const OFFERS = {
  php: { t: "Partial Hospitalization (PHP)", href: "/programs/partial-hospitalization-program/", icon: "sun" },
  iop: { t: "Adult Mental Health IOP", href: "/programs/adult-mental-health-iop/", icon: "calendar" },
  womens: { t: "Women’s Wellness IOP", href: "/programs/womens-wellness-iop/", icon: "heart" },
  "teen-tween": { t: "Tween & Teen IOP", href: "/programs/teen-tween-iop/", icon: "sparkles" },
  therapy: { t: "1:1 Therapy", href: "/programs/counseling/", icon: "chat" },
  meds: { t: "Medication Management", href: "/programs/medication-management/", icon: "pill" },
  addiction: { t: "Addiction Treatment", href: "/programs/substance-use-iop/", icon: "link" },
};
export const OFFER_ORDER = ["php", "iop", "womens", "teen-tween", "therapy", "meds", "addiction"];
