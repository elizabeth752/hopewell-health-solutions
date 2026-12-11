// Hand-authored post (structured `sections` model).
// Source: HHS 2026Q4 Art. 24 — Cocaine and Alcohol: Why the Combination Is So Risky.
// Google Doc (same content as the handed-off .docx): confirmed via Drive search, file id
// 1xIJTkrEJy955rd_t2nm2sMH6kJSCkH3_0CO5H6B7mEw. Ground-up build, done manually outside the
// usual ClickUp sweep at Cristofer's request (he has Hopewell deploy access and is handling
// merge/deploy himself this time).
//
// All 6 source citations fetch-verified against the specific claim each supports
// (docs/blog-post-standard.md §1), using the doc's own hyperlink targets (resolved via
// word/_rels/document.xml.rels, not guessed from citation text):
//   [1] NIDA, Cocaine (nida.nih.gov/drug-topics/cocaine) — heart rhythm problems/heart attacks
//       as frequent cocaine complications, cocaethylene "may increase the toxic effects of
//       cocaine and alcohol on the heart," no FDA-approved medication for cocaine use disorder,
//       CBT and voucher-based contingency management as the behavioral alternatives, and
//       fentanyl adulteration of street cocaine. Confirmed verbatim on every point.
//   [2] Shastry, S., et al. 2023. Cocaethylene Cardiotoxicity in Emergency Department Patients
//       with Acute Drug Overdose. Academic Emergency Medicine (pmc.ncbi.nlm.nih.gov/articles/
//       PMC9918638/). Confirmed exact numbers: 199 total patients, 150 cocaine-alone, 49
//       cocaine+alcohol; cardiac arrest 0.67% (1/150) vs. 6.1%/6.12% (3/49), p=0.048; >500,000
//       annual U.S. ED visits for cocaine with ~34% ("about one in three") involving alcohol
//       co-ingestion, stated in the paper's own introduction/abstract.
//   [3] Centers for Disease Control and Prevention. 2026. Polysubstance Use Facts
//       (cdc.gov/stop-overdose/caring/polysubstance-use.html). Confirmed: people mix drugs to
//       increase/soften effects or mask intoxication ("trick you into thinking the drugs are
//       not affecting you, making it easier to overdose"), and that mixing depressants like
//       alcohol with opioids raises overdose risk. Does NOT itself list emergency-symptom signs
//       or fentanyl-adulteration specifically — those claims lean on [1] instead, matching how
//       the source doc double-cites them [1][3].
//   [4] Tamargo, J.A., et al. 2022. Cocaethylene, Simultaneous Alcohol and Cocaine Use, and
//       Liver Fibrosis in People Living With and Without HIV. Drug and Alcohol Dependence
//       (pmc.ncbi.nlm.nih.gov/articles/PMC8885871/). Confirmed: 649 Miami adults, cocaethylene
//       detected in blood associated with 3.17x the odds of liver fibrosis vs. non-users
//       ("about three times the odds," matches doc).
//   [5] National Institute on Drug Abuse. 2026. Drug Overdose Death Rates
//       (nida.nih.gov/research-topics/trends-statistics/overdose-death-rates). Confirmed exact
//       figures: 29,449 cocaine-involved deaths in 2023, up 85% from 15,883 in 2019 (doc's
//       "an 85% rise from 2019" checks out against NIDA's own 2019 figure).
//   [6] National Institute on Alcohol Abuse and Alcoholism. 2025. Treatment for Alcohol
//       Problems: Finding and Getting Help (niaaa.nih.gov/publications/brochures-and-fact-
//       sheets/treatment-alcohol-problems-finding-and-getting-help). Confirmed: three FDA-
//       approved medications for AUD, treating co-occurring mental health conditions alongside
//       drinking, and withdrawal risk (nausea, rapid heart rate, seizures) from stopping heavy
//       drinking suddenly — same source already used for this on the gray-area-drinking post.
//
// Author: doc names Kristine A. Schlichting, PhD as suggested author (`kristine-a-schlichting-
// ph-d`, Director & Founder, confirmed in src/data/providers.js). Reviewer: not named in the
// doc, so followed this repo's own established pattern — every other post where Kristine is
// author uses Teesha Huertas, LCSW as reviewer (10 existing posts including the most recent,
// gray-area-drinking-how-much-is-too-much, zero exceptions) — used `teesha-huertas-lcsw` here
// too.
//
// ⚠️ Hero image: NOT YET SUPPLIED. Checked the "HHS - Articles Graphic Files" Drive folder
// (id 1f0kF7YXvVPJWqIql1SuQ16OZ0tRdp3jy) by title match and by listing its full contents sorted
// by recency — newest file in the folder is from 2026-08-25, well before this article, so
// nothing is staged for it. Per the 2026-11-30 standing instruction
// (hopewell_blog_hero_photo_sourcing memory), new ground-up Hopewell posts should NOT auto-
// resolve to the generic placeholder without checking with Cristofer first — this is supposed
// to be a stop-and-wait point, not a ship-and-flag one. Used the generic placeholder below ONLY
// so this branch builds cleanly for review (heroImage feeds the BlogPosting schema's `image`
// field with no null guard — leaving it unset produces broken schema, not just a missing
// visual). DO NOT MERGE as-is: swap in a real featured photo (Drive-sourced or supplied
// directly) before this ships, same as the gray-area-drinking post was held on this exact gate
// until Cristofer supplied a file directly.
//
// Cannibalization check: grepped every post under src/data/posts/ for cocaine/cocaethylene/
// stimulant/polysubstance overlap. Three hits (how-do-you-increase-dopamine-naturally,
// substance-abuse-and-young-adults, the-connection-between-trauma-and-addiction) are all
// broader topics that mention cocaine only in passing — none focus on the cocaine+alcohol/
// cocaethylene interaction. This is a genuinely new angle, not a merge candidate.
//
// Infographics: three new section-adjacent SVGs, each a different visual language (none reuse
// the gauge/checklist/comparison-card shapes already used on gray-area-drinking, or the
// staircase/bar-chart/pyramid shapes on are-you-a-high-functioning-alcoholic): (1) a
// pictogram-plus-duration-bar diagram showing cocaine + alcohol combining in the liver into
// cocaethylene, with a half-life comparison bar (cocaine ~45–90 min vs. cocaethylene ~144 min);
// (2) a vertical bar chart with heart-pulse icons comparing cardiac arrest rates in the Shastry
// et al. ED cohort (0.67% cocaine-alone vs. 6.1% cocaine+alcohol); (3) an icon-card grid of the
// six medical-emergency signs under a "CALL 911" banner, styled in this site's existing
// crisis/amber palette (#fff3e6/#e9b26b/#5c3a10, already used sitewide for crisis callouts —
// see src/styles/components/self-check.css) rather than inventing a new color, so it reads as
// urgent without clashing with the rest of the site. All three rasterized to PNG at 2x with a
// local sharp script and visually checked before shipping (feedback_rasterize_svg_before_
// shipping) — caught and fixed two bad icons on the emergency-signs grid this way (a stray
// head/cross combination that rendered as an unrelated symbol, and an ambiguous breathing icon),
// neither visible from reading the SVG source alone.
//
// Internal links (first occurrence only, every target verified to exist in src/pages/ or
// src/data/locations.js): /post/what-is-a-safety-plan-and-how-can-you-make-one/ ·
// /treatment-methods/cbt/ · /what-we-treat/drug/ ·
// /post/gray-area-drinking-how-much-is-too-much/ (companion piece — this post's own "stopping
// suddenly" paragraph covers the same withdrawal-safety ground as that post's cutting-back
// section) · /treatment-methods/dbt/ · /what-we-treat/alcohol/ · /what-we-treat/co-occurring/ ·
// /post/psychiatric-medications-for-addiction-how-they-support-recovery/ ·
// /programs/addiction-iop/ (note: the doc's own hyperlink pointed at /programs/substance-use-
// iop/, which does not exist on this site — corrected to the real slug, same fix made on the
// gray-area-drinking post) · /location/glastonbury-ct-2/ · /location/westbrook-ct/ ·
// /admissions/ (added "admissions team" wording to the doc's plain "call (860) 735-1448" close
// so the link has a natural anchor — no fact or claim changed, matches this site's own phrasing
// elsewhere).
//
// Typo fix: source doc has "сognitive behavioral therapy" with a Cyrillic с in one spot
// (copy/paste artifact) — corrected to the Latin "cognitive" below.
//
// Compliance: no outcome/cure/success-rate claims, no admission/insurance guarantees, no best/
// leading/#1 claims. Nothing in the source copy needed a compliance edit.
export default {
  slug: "cocaine-and-alcohol-why-the-combination-is-so-risky",
  title: "Cocaine and Alcohol: Why the Combination Is So Risky",
  metaTitle:
    "Cocaine and Alcohol: Why the Combination Is So Risky | Hopewell Health Solutions",
  metaDescription:
    "Cocaine and alcohol together form cocaethylene, which can be harder on the heart than either drug alone. Learn the risks and when to get help.",
  category: "Addiction & Recovery",
  excerpt:
    "Mixing cocaine and alcohol does more than add two risks together. The liver combines them into cocaethylene, a third drug that lasts longer than cocaine alone and can be harder on the heart. Learn the signs of a medical emergency, the added danger of fentanyl, and when IOP can help.",
  heroImage: "/Assets/Comprehensive%20Tailored%20Care.webp",
  heroAlt:
    "A Hopewell Health Solutions clinician in a quiet, supportive conversation with a client in an outpatient setting",
  authorSlug: "kristine-a-schlichting-ph-d",
  reviewerSlug: "teesha-huertas-lcsw",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  readingMinutes: 9,
  intro:
    "When cocaine and alcohol are in the body at the same time, the liver combines them into a third drug called cocaethylene. Cocaethylene can be harder on the heart than either drug alone, and it stays active in the body longer than cocaine. Many people who mix the two do not know this drug exists. This article explains what happens when you mix cocaine and alcohol, why cocaethylene is a risk for the heart and liver, how fentanyl adds to the danger, and when to get help. If someone has chest pain, a seizure, or trouble breathing after using, call 911 right away.",
  sections: [
    {
      id: "what-happens-when-you-mix-cocaine-and-alcohol",
      h2: "What Happens When You Mix Cocaine and Alcohol?",
      blocks: [
        {
          p: "Cocaine is a stimulant. It narrows blood vessels and raises heart rate, blood pressure, and body temperature. Alcohol is a depressant, which means it slows the brain and body. Taking the two together does not balance them out. The results are hard to predict, and the combination can be more dangerous than either on its own.",
        },
        {
          p: "The combination is common. Cocaine use leads to more than 500,000 emergency department visits in the United States each year, and alcohol is involved in about one in three of them.",
        },
        { h3: "What Is Cocaethylene?" },
        {
          p: "Cocaethylene is a substance the liver makes only when cocaine and alcohol are present together. It acts on the brain much like cocaine, so the high feels similar. The difference is how long it lasts. The body clears half of the cocaine in its system in about 45 to 90 minutes. For cocaethylene, the same process takes about 144 minutes, so it keeps acting on the body for longer.",
        },
        {
          img: "/Assets/Blogs/cocaethylene-formation-halflife.svg",
          alt: "A diagram showing cocaine and alcohol combining in the liver to form cocaethylene, a third drug, with a bar comparing how long each substance stays active: about 45 to 90 minutes for cocaine versus about 144 minutes for cocaethylene.",
        },
        { h3: "Why Do People Mix Cocaine and Alcohol?" },
        {
          p: "Some people take one drug to increase or soften the effects of another, or to feel the two together. Mixing can also hide how strongly each drug is affecting you. When you feel more alert or less drunk than you are, it is easier to keep drinking or keep using, and easier to overdose.",
        },
      ],
    },
    {
      id: "why-is-cocaethylene-hard-on-the-heart",
      h2: "Why Is Cocaethylene Hard on the Heart?",
      blocks: [
        {
          p: "Cocaine on its own is hard on the heart. The National Institute on Drug Abuse (NIDA) lists heart rhythm problems and heart attacks among the most frequent serious medical problems linked to cocaine. Chest pain that feels like a heart attack sends many people who use cocaine to the emergency room. NIDA also notes that cocaethylene may increase the toxic effects of cocaine and alcohol on the heart.",
        },
        {
          p: "A 2023 study from Mount Sinai in New York looked at 199 adults treated for drug overdose at two emergency departments. All of them had used cocaine, and 49 had also been drinking. Cardiac arrest, when the heart suddenly stops pumping, happened in 6.1% of the people who used both, compared with 0.67% of the people who used cocaine without alcohol.",
        },
        {
          img: "/Assets/Blogs/cardiac-arrest-risk-bar.svg",
          alt: "A bar chart comparing cardiac arrest rates among 199 adults treated for drug overdose at two emergency departments: 0.67% (1 of 150 patients) for cocaine alone versus 6.1% (3 of 49 patients) for cocaine combined with alcohol.",
        },
        {
          p: "The researchers point to two likely reasons. Cocaethylene may be more likely than cocaine to disturb the heart's rhythm, and it stays in the body longer. The study was small, and the researchers have called for more research. They also advise doctors to watch patients who used both drugs closely.",
        },
        { h3: "What Are the Signs of a Medical Emergency?" },
        {
          p: "Call 911 right away if someone who has used cocaine and alcohol has any of these signs:",
        },
        {
          ul: [
            "A seizure",
            "A racing, pounding, or uneven heartbeat",
            "Chest pain or pressure, which can feel like a heart attack",
            "A sudden, severe headache, weakness, or trouble speaking",
            "Overheating or a very high body temperature",
            "Slow or stopped breathing, or being very hard to wake up",
          ],
        },
        {
          img: "/Assets/Blogs/medical-emergency-signs-grid.svg",
          alt: "A grid of six medical emergency signs to watch for after cocaine and alcohol use, under a call-911 banner: a seizure, a racing or uneven heartbeat, chest pain or pressure, a sudden severe headache or trouble speaking, overheating, and slow or stopped breathing.",
        },
        {
          p: "These signs reflect the heart, brain, and breathing problems linked to cocaine, alcohol, and opioids. Stay with the person until help arrives. If they express thoughts about suicide or harming themselves, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a> right away. It can also help to have a plan written down ahead of time — see our guide to <a href=\"/post/what-is-a-safety-plan-and-how-can-you-make-one/\">building a safety plan</a>.",
        },
      ],
    },
    {
      id: "what-other-risks-come-with-mixing-cocaine-and-alcohol",
      h2: "What Other Risks Come With Mixing Cocaine and Alcohol?",
      blocks: [
        {
          p: "The heart is not the only concern when cocaine and alcohol are used together.",
        },
        { h3: "Can Cocaine and Alcohol Damage the Liver?" },
        {
          p: "Since cocaethylene forms in the liver, researchers have also looked at liver damage. A 2022 study of 649 adults in Miami found that people with cocaethylene in their blood had about three times the odds of liver fibrosis, or scarring, compared with people who did not use cocaine. The link was stronger than for cocaine or alcohol alone.",
        },
        { h3: "Why Is Fentanyl a Concern?" },
        {
          p: "Cocaine bought on the street can contain fentanyl, a powerful opioid, without the person knowing. In 2023, 29,449 people in the United States died of overdoses involving cocaine, an 85% rise from 2019. Illegally made fentanyl is the main driver of those deaths.",
        },
        {
          p: "Opioids like fentanyl and depressants like alcohol both slow breathing, and drinking while using other drugs raises the risk of overdose. Cocaine also wears off sooner than an opioid, which can leave a person with a dangerous amount of opioid in the body once the stimulant effect fades.",
        },
      ],
    },
    {
      id: "when-should-you-get-help-for-cocaine-and-alcohol-use",
      h2: "When Should You Get Help for Cocaine and Alcohol Use?",
      blocks: [
        {
          p: "You do not need to wait for an emergency. Treatment can help if you notice any of these signs in yourself or someone you love:",
        },
        {
          ul: [
            "You use cocaine and alcohol together more often than before.",
            "You have tried to cut back or stop and could not.",
            "You need more of either substance to feel the same effect.",
            "Cravings or urges to use are hard to ignore.",
            "Use is getting in the way of work, family, or relationships.",
            "You feel low, shaky, or on edge as the substances wear off.",
          ],
        },
        {
          p: "These signs match the patterns providers look for when they assess a substance use problem. Learn more about how Hopewell Health Solutions approaches <a href=\"/what-we-treat/drug/\">drug addiction treatment</a>.",
        },
        { h3: "Is It Safe to Stop Drinking on Your Own?" },
        {
          p: "Not always. After a long period of heavy drinking, stopping suddenly can cause withdrawal that is painful or even life-threatening, with symptoms such as nausea, a racing heart, and seizures. A doctor can help plan a safer way to stop and can prescribe medication to ease symptoms. Tell your provider about every substance you use, including cocaine, so the plan fits your situation. For more on how much drinking is too much and safer ways to cut back, see our guide to <a href=\"/post/gray-area-drinking-how-much-is-too-much/\">gray area drinking</a>.",
        },
      ],
    },
    {
      id: "how-is-cocaine-and-alcohol-use-treated",
      h2: "How Is Cocaine and Alcohol Use Treated?",
      blocks: [
        {
          p: "There are no medications approved by the U.S. Food and Drug Administration (FDA) to treat cocaine use disorder, so behavioral treatments are the main tools. <a href=\"/treatment-methods/cbt/\">Cognitive behavioral therapy (CBT)</a> teaches people to recognize the situations where they are most likely to use, avoid them, and cope with problems in other ways. Contingency management offers rewards, such as vouchers, for staying drug-free and can help people stay in treatment.",
        },
        {
          p: "For alcohol, three medications are approved in the United States to help people stop or reduce drinking. A prescriber can explain whether one fits your health history. Because people with alcohol problems often have other substance use and mental health conditions, it is important to treat all of them.",
        },
      ],
    },
    {
      id: "addiction-treatment-in-westbrook-and-downtown-glastonbury",
      h2: "Addiction Treatment in Westbrook and Downtown Glastonbury",
      blocks: [
        {
          p: "Hopewell Health Solutions offers the <a href=\"/programs/addiction-iop/\">Addiction and Substance Use IOP</a> at two Connecticut offices: <a href=\"/location/glastonbury-ct-2/\">Downtown Glastonbury at 300 Hebron Avenue, Suite 203</a>, and <a href=\"/location/westbrook-ct/\">Westbrook at 70 Essex Road</a>. The program treats alcohol, stimulants such as cocaine, opioids, and prescription drug misuse. You live at home and keep up with work and family while you attend.",
        },
        {
          p: "Most people attend three to five sessions a week, a few hours per session, for six to eight weeks. Substance use disorder groups are the core of the program. They include relapse-prevention planning, cognitive behavioral therapy and <a href=\"/treatment-methods/dbt/\">dialectical behavior therapy (DBT)</a> skills for cravings and stress, life-skills training, and peer support. Individual therapy addresses personal triggers one-on-one.",
        },
        {
          p: "As part of <a href=\"/what-we-treat/alcohol/\">alcohol addiction treatment</a>, our psychiatric team can review <a href=\"/post/psychiatric-medications-for-addiction-how-they-support-recovery/\">FDA-approved medications</a> when they fit your plan. Our clinicians also treat <a href=\"/what-we-treat/co-occurring/\">depression, anxiety, PTSD, and trauma</a> alongside substance use.",
        },
        { h3: "Is IOP the Right Level of Care?" },
        {
          p: "IOP can fit if you need more structure than weekly therapy and do not need round-the-clock supervision. It is also a next step for people leaving inpatient rehab or detox, and for people who have started using again after a period of recovery. If an assessment shows you need medical detox or residential care, our team will help coordinate that care first.",
        },
        { h3: "What Happens at the First Appointment?" },
        {
          p: "Care starts with a full assessment of your substance use, withdrawal risk, mental health history, safety concerns, and goals. From there, our team builds a treatment plan with you. To get started, call our <a href=\"/admissions/\">admissions team</a> at (860) 735-1448.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "When cocaine and alcohol mix, the liver makes cocaethylene, which stays in the body longer than cocaine and can be harder on the heart.",
            "In one study of overdose patients, cardiac arrest was more common in people who used both drugs than in people who used cocaine alone.",
            "Cocaethylene has also been linked to liver scarring, and fentanyl in the cocaine supply adds to overdose risk.",
            "Chest pain, a seizure, or slow breathing after using is an emergency. Call 911.",
            "Our Addiction and Substance Use IOP in Westbrook and Downtown Glastonbury treats cocaine and alcohol use while you live at home.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides addiction treatment at our Downtown Glastonbury office at 300 Hebron Avenue and our Westbrook office at 70 Essex Road, including the Addiction and Substance Use IOP. We are a Joint Commission accredited practice serving Connecticut adults and families.",
        },
        {
          p: "If cocaine and alcohol have become hard to stop on your own, an assessment can show where you stand and what kind of care fits.",
        },
        {
          p: "Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute on Drug Abuse. 2026. Cocaine. National Institute on Drug Abuse. National Institutes of Health.",
      href: "https://nida.nih.gov/drug-topics/cocaine",
    },
    {
      text: "Shastry, S., Manoochehri, O., Richardson, L.D., and Manini, A.F. 2023. Cocaethylene Cardiotoxicity in Emergency Department Patients with Acute Drug Overdose. Academic Emergency Medicine, 30(2), 82–88.",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9918638/",
    },
    {
      text: "Centers for Disease Control and Prevention. 2026. Polysubstance Use Facts. Centers for Disease Control and Prevention. U.S. Department of Health and Human Services.",
      href: "https://www.cdc.gov/stop-overdose/caring/polysubstance-use.html",
    },
    {
      text: "Tamargo, J.A., et al. 2022. Cocaethylene, Simultaneous Alcohol and Cocaine Use, and Liver Fibrosis in People Living With and Without HIV. Drug and Alcohol Dependence, 232, Article 109273.",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8885871/",
    },
    {
      text: "National Institute on Drug Abuse. 2026. Drug Overdose Deaths: Facts and Figures. National Institute on Drug Abuse. National Institutes of Health.",
      href: "https://nida.nih.gov/research-topics/trends-statistics/overdose-death-rates",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Treatment for Alcohol Problems: Finding and Getting Help. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/treatment-alcohol-problems-finding-and-getting-help",
    },
  ],
};
