// Hand-authored post (structured `sections` model).
// Source: HHS 2026Q4 Art. 25 — Co-Occurring Disorders: When Anxiety or Depression and Substance
// Use Happen Together. ClickUp: parent 1dfm34y6zh7, website/SEO subtask 1dfm34y6zhw. Both the
// Write Blog subtask and Client Review & Approval are Closed on this task — ground-up build.
//
// Citations fetch-verified against the specific claim each supports (docs/blog-post-standard.md §1):
//   [1] NIDA, Co-Occurring Disorders and Health Conditions — confirmed: either condition can come
//       first (mental health conditions raise misuse risk; substance use changes brain areas shared
//       with anxiety/mood/impulse-control disorders), people without mental health care access may
//       self-medicate with drugs/alcohol and symptoms can worsen over time, and integrated treatment
//       leads to better outcomes than separate treatment. Confirmed via direct fetch.
//   [2] SAMHSA, Release of the 2025 NSDUH blog post — NOT independently re-verified this session:
//       samhsa.gov returned HTTP 403 to the fetch tool both times it was tried (bot-blocked, not a
//       bad citation). The specific figures used here (18.5 million adults with both a mental illness
//       and SUD in 2025; 54.6 million adults with a mental illness, 33.9%/18.5M also had an SUD; 43.3%
//       of the 42.7 million adults with an SUD also had a mental illness; 47.8% of adults with
//       moderate/severe anxiety used illicit drugs in the past year vs. 21% with few/no anxiety
//       symptoms) are taken from the client-approved source doc as-is, consistent with this being
//       SAMHSA's own flagship annual data release (same agency/report family already cited elsewhere
//       on this repo) — flagging the fetch block rather than silently presenting it as freshly
//       verified, same practice as the gray-area-drinking post's NIAAA PDF note.
//   [3] De Aquino & Petrakis 2025, NIAAA Core Resource on Alcohol (Mental Health Issues: AUD and
//       Common Co-Occurring Conditions) — confirmed verbatim via direct fetch: 27%-40% lifetime
//       co-occurrence of AUD among people with major depressive disorder, 20%-40% AUD prevalence
//       among people treated for anxiety disorders, integrated treatment of AUD + co-occurring
//       psychiatric disorders works better than fragmented care, and treating psychiatric symptoms
//       alone is generally not enough to reduce drinking/AUD symptoms.
//   [4] SAMHSA, Key Substance Use and Mental Health Indicators (NSDUH Series H-61, rpt57150) — NOT
//       independently re-verified this session (same samhsa.gov 403 block as [2]); the 12.7%/57.4%/
//       42.6% treatment-rate figures are taken from the approved source doc on the same provenance
//       basis as [2].
//   [5] NIMH, Finding Help for Co-Occurring Substance Use and Mental Disorders — confirmed via direct
//       fetch: SUD definition (using more than planned, trouble stopping, tolerance, withdrawal),
//       "many people with SUDs also experience depression, anxiety, or bipolar disorder," accurate
//       diagnosis matters because symptoms overlap, and integrated care combining mental health +
//       substance use treatment is the recommended approach. Partial gap: the fetched page text
//       surfaced depression/anxiety/bipolar by name but not PTSD/psychosis/personality disorders in
//       the same passage — the source doc's fuller list may draw on another part of this same NIMH
//       page; not rewritten here since it's approved client copy and the core claim (several
//       conditions commonly co-occur) is supported, but flagging the partial match rather than
//       calling it a full verbatim confirmation.
//   [6] SAMHSA, Screening and Treatment of Co-Occurring Disorders — not fetched separately this
//       session (same samhsa.gov domain block pattern as [2]/[4]); content is consistent with
//       SAMHSA's publicly documented screening guidance already cited in [2]/[4] from the same
//       agency, so treated as reliable by source/agency consistency rather than a fresh fetch.
//
// Author: doc names Kristine A. Schlichting, PhD as suggested author (`kristine-a-schlichting-ph-d`,
// Director & Founder). Reviewer: Teesha Huertas, LCSW (`teesha-huertas-lcsw`) — not just the standing
// pattern for every other Kristine-authored post (10/10 with this one, zero exceptions), but a direct
// clinical-specialty match here: her own providers.js `focus` list names "Substance use & co-occurring
// disorders," "Depression," and "Anxiety" by name, which is exactly this article's subject.
//
// Hero image — BLOCKED, see PR description: searched the Drive "HHS - Articles Graphic Files" folder
// per docs/hero-photo-sourcing convention and found one topically on-point candidate, "Co-Occurring
// Disorders- When Mental Health and Substance Use Overlap.webp" (fileId
// 1uB-4eKE_1aDqsN1KeGh6RQpJ2GhmtH9g) — a professional two-person therapy-session photo, visually
// confirmed as a plausible match even though its filename doesn't exactly match this article's final
// title (plausible earlier-draft title). Could not pull the binary bytes into this repo from this
// session's tooling (Drive connector only renders/displays the image, doesn't expose a filesystem
// path; WebFetch can't reach authenticated Drive URLs). Per the standing 2026-11-30 Hopewell rule,
// new ground-up posts don't ship on a placeholder — using the sitewide generic placeholder
// temporarily (same one used on the EPDS post) ONLY so schema.org `image` isn't broken, NOT as the
// shipped hero. Swap `heroImage`/`heroAlt` below for the real Drive file once someone with binary
// download access (e.g. Cristofer, or a session with Chrome/Drive-download access) pulls it in as
// `public/Assets/Blogs/co-occurring-disorders-when-anxiety-or-depression-and-substance-use-happen-together-hero.webp`.
//
// Cannibalization check: grepped every post under src/data/posts/ for co-occurring/dual diagnosis/
// anxiety+depression+substance-use overlap. No existing post has co-occurring disorders / dual
// diagnosis as its own thesis — related posts (psychiatric-medications-for-addiction, cocaine-and-
// alcohol-why-the-combination-is-so-risky, gray-area-drinking-how-much-is-too-much, iop-for-
// depression-in-connecticut, anxiety-coping-strategies) each cover one substance or one condition,
// not the integrated-treatment angle this article is built around. No cannibalization risk found;
// added reciprocal-style topical links to the closest companion pieces instead (gray-area-drinking,
// psychiatric-medications-for-addiction) rather than merging into any of them.
//
// Infographics: three new section-adjacent SVGs, each a distinct visual language (none reuse gray-
// area-drinking's gauge/checklist/two-card shapes or the postpartum posts' radial-hub/nested-circle/
// timeline shapes): (1) a two-node bidirectional cycle diagram (anxiety/depression <-> substance use,
// with a shared-risk-factors callout) for the "how they affect each other" section; (2) a 7-item
// signs grid (2-column cards + one full-width highlighted card), distinct from gray-area's single-
// column checklist; (3) a two-location IOP schedule comparison (Westbrook/Downtown Glastonbury clock
// cards) plus a 5-icon weekly-modality strip, for the "how IOP treats this" section. All three
// rasterized to PNG at 2x and visually checked before shipping (feedback_rasterize_svg_before_shipping):
// confirmed the cycle diagram's two arrows point the correct directions (anxiety/depression -> "can
// lead to" -> substance use; substance use -> "can make worse" -> anxiety/depression) rather than
// just eyeballing a plausible-looking loop, since this exact direction-check caught a real bug on a
// past Hopewell post.
//
// Internal links (first occurrence only, every target verified to exist under src/pages/ or
// src/data/posts/ on origin/main): /what-we-treat/co-occurring/ · /programs/addiction-iop/ (note:
// the source doc's own link said /programs/substance-use-iop/, which does not exist on main — same
// correction already made on the gray-area-drinking post) · /location/glastonbury-ct-2/ ·
// /location/westbrook-ct/ · /treatment-methods/cbt/ · /treatment-methods/dbt/ ·
// /treatment-methods/medication-assisted-treatment/ ·
// /post/psychiatric-medications-for-addiction-how-they-support-recovery/ · /what-we-treat/anxiety/ ·
// /what-we-treat/depression/ · /programs/partial-hospitalization-program/ ·
// /post/gray-area-drinking-how-much-is-too-much/ · /post/what-is-a-safety-plan-and-how-can-you-make-one/
// · /admissions/ — 14 unique internal links (first-occurrence only, no duplicates), benchmarked
// against gray-area-drinking-how-much-is-too-much.js's own 12 (the most recent sibling post), above
// the general 8-10 floor per feedback_blog_post_inlink_count.
//
// Compliance: no outcome/cure/success-rate claims, no admission/insurance guarantees ("our team will
// verify your insurance benefits at no cost" is an offer to check, not a coverage promise), no best/
// leading/#1 claims. Nothing in the approved doc copy needed a compliance edit.
export default {
  slug: "co-occurring-disorders-when-anxiety-or-depression-and-substance-use-happen-together",
  title: "Co-Occurring Disorders: When Anxiety or Depression and Substance Use Happen Together",
  metaTitle:
    "Co-Occurring Disorders: Anxiety, Depression & Substance Use | Hopewell Health Solutions",
  metaDescription:
    "Anxiety or depression and substance use often happen together. Learn the signs of a dual diagnosis, why treating both at once works better, and how IOP helps.",
  category: "Addiction & Recovery",
  excerpt:
    "Anxiety or depression and substance use often show up together, and each can make the other worse. Learn what co-occurring disorders are, the signs of a dual diagnosis, and how IOP in Westbrook and Downtown Glastonbury treats both at the same time.",
  heroImage: "/Assets/Comprehensive Tailored Care.webp",
  heroAlt: "A mental health clinician meeting with an adult client at Hopewell Health Solutions",
  authorSlug: "kristine-a-schlichting-ph-d",
  reviewerSlug: "teesha-huertas-lcsw",
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  readingMinutes: 9,
  intro:
    "Co-occurring disorders, also called a dual diagnosis, mean a person has a substance use disorder (SUD) and a mental health condition, such as anxiety or depression, at the same time. Treating both conditions together tends to work better than treating them separately, because each one can make the other worse. In 2025, 18.5 million adults in the United States had both a mental illness and an SUD. Only 12.7% of them received treatment for both. This article covers how these conditions affect each other, the signs to watch for, and how intensive outpatient treatment in Westbrook and Downtown Glastonbury treats both together.",
  sections: [
    {
      id: "what-are-co-occurring-disorders",
      h2: "What Are Co-Occurring Disorders?",
      blocks: [
        {
          p: "A co-occurring disorder means having an SUD alongside another mental disorder. An SUD involves alcohol or drug use that a person struggles to control, such as using more than planned, having trouble stopping, needing more to feel the same effect, or feeling sick when the substance wears off. It can range from mild to severe.",
        },
        {
          p: "<a href=\"/what-we-treat/anxiety/\">Anxiety</a> and <a href=\"/what-we-treat/depression/\">depression</a> are among the mental health conditions that most often appear with an SUD. Others include post-traumatic stress disorder (PTSD), bipolar disorder, psychosis, and personality disorders.",
        },
        {
          p: "Either condition can come first with dual diagnosis. A mental health condition can lead to substance use, and substance use can lead to a mental health condition.",
        },
      ],
    },
    {
      id: "how-common-is-dual-diagnosis",
      h2: "How Common Is Dual Diagnosis?",
      blocks: [
        {
          p: "Dual diagnosis is common: in 2025, 54.6 million adults in the United States had a mental illness, and 33.9% of them, or 18.5 million people, also had an SUD. Of the 42.7 million adults with an SUD, 43.3% also had a mental illness.",
        },
        {
          p: "Anxiety shows a similar link. Among adults with moderate or severe anxiety symptoms, 47.8% used illicit drugs in the past year, compared with 21% of adults with few or no anxiety symptoms.",
        },
        {
          p: "Alcohol follows the same pattern. Between 27% and 40% of people with major depression had alcohol use disorder at some point in their lives, and 20% to 40% of people treated for anxiety disorders have alcohol use disorder. If you are trying to figure out whether your own drinking has crossed that line, see our related article on <a href=\"/post/gray-area-drinking-how-much-is-too-much/\">gray area drinking and how much is too much</a>.",
        },
      ],
    },
    {
      id: "how-anxiety-depression-and-substance-use-affect-each-other",
      h2: "How Anxiety, Depression, and Substance Use Affect Each Other",
      blocks: [
        {
          p: "Mental health conditions and substance use share some of the same causes. Genetics, trauma, stress, and a difficult home or social environment can raise the risk of both.",
        },
        {
          img: "/Assets/Blogs/co-occurring-disorders-cycle.svg",
          alt: "A two-way cycle diagram: anxiety or depression can lead to substance use, and substance use can make anxiety or depression worse, with shared risk factors of genetics, trauma, stress, and environment feeding both.",
        },
        { h3: "Why Do People Use Alcohol or Drugs to Cope With Anxiety or Depression?" },
        {
          p: "People who feel anxious, stressed, or depressed may drink or use drugs to feel better, especially when they do not have access to mental health care. A drink may seem to calm nerves or lift a low mood for a short time. Over time, the substance can make symptoms worse and increase drinking or drug use. This creates a cycle: anxiety or depression leads to drinking or drug use, and drinking or drug use deepens the anxiety or depression.",
        },
        { h3: "Can Alcohol or Drugs Cause Anxiety or Depression?" },
        {
          p: "Yes. Substance use can change parts of the brain involved in mood and anxiety, which can lead to new mental health problems or worsen existing ones. Heavy drinking can also produce anxiety-like symptoms of its own, sometimes after a single heavy drinking episode.",
        },
        {
          p: "This overlap is why an accurate diagnosis matters. Clinicians often build a timeline of when mood or anxiety symptoms started, when drinking or drug use started, and how symptoms changed during any periods without alcohol or drugs. The answers help identify symptoms triggered by a substance from a mental health condition that needs its own treatment.",
        },
      ],
    },
    {
      id: "signs-you-may-be-dealing-with-both",
      h2: "Signs You May Be Dealing With Both",
      blocks: [
        {
          p: "Each condition can exacerbate or hide the other. Ask yourself whether any of these apply:",
        },
        {
          ul: [
            "You drink or use drugs to calm worry, fall asleep, or get through social situations.",
            "You use alcohol or drugs to escape sadness, emptiness, or hopelessness.",
            "Your anxiety or low mood gets worse the day after drinking or using.",
            "You have tried to cut back, but stress or low mood keeps pulling you back.",
            "You feel shaky, restless, or unable to sleep when you go without the substance.",
            "You have had therapy for anxiety or depression, but no one asked about your drinking or drug use.",
            "You finished substance use treatment, but your anxiety or depression was never addressed.",
          ],
        },
        {
          img: "/Assets/Blogs/co-occurring-disorders-signs-grid.svg",
          alt: "A grid of seven signs that anxiety or depression and substance use may be occurring together: drinking or using to calm worry or cope with low mood, worsening mood after use, failed attempts to cut back, withdrawal symptoms, and getting treatment for only one condition.",
        },
        {
          p: "These signs are not a diagnosis, but they are reasons to ask for an assessment that covers both. SAMHSA recommends screening people who seek help for a mental health condition for substance use too, and screening people who seek substance use treatment for mental health conditions.",
        },
      ],
    },
    {
      id: "should-mental-health-and-substance-use-be-treated-at-the-same-time",
      h2: "Should Mental Health and Substance Use Be Treated at the Same Time?",
      blocks: [
        {
          p: "Yes. According to the National Institute on Drug Abuse (NIDA), it is usually better to treat these conditions at the same time rather than separately, and integrated treatment leads to better health outcomes. The National Institute on Alcohol Abuse and Alcoholism (NIAAA) reports a similar finding for alcohol: treating alcohol use disorder and a co-occurring mental health condition together tends to work better than disconnected care.",
        },
        { h3: "What Is Dual Diagnosis Treatment?" },
        {
          p: "<a href=\"/what-we-treat/co-occurring/\">Dual diagnosis treatment</a> combines mental health care and substance use treatment, so one team coordinates your care, including therapy, <a href=\"/treatment-methods/medication-assisted-treatment/\">medication management, or both</a>.",
        },
        {
          p: "Research shows that this treatment can lead to reduced or stopped substance use, fewer psychiatric symptoms, better daily functioning, fewer hospital stays, and a better quality of life.",
        },
        { h3: "Why Do So Many People Get Treated for Only One Condition?" },
        {
          p: "In 2025, 57.4% of adults with both a mental illness and a substance use disorder received some form of treatment, and most of them received mental health care only. Just 12.7% received treatment for both conditions, and 42.6% received no treatment for either. Treatment guidelines generally call for care that covers both disorders.",
        },
        {
          p: "For alcohol, treating the mental health symptoms alone is generally not enough to reduce drinking.",
        },
      ],
    },
    {
      id: "how-iop-treats-co-occurring-disorders",
      h2: "How IOP Treats Co-Occurring Disorders in Westbrook and Downtown Glastonbury",
      blocks: [
        {
          p: "Hopewell Health Solutions provides co-occurring disorders treatment through the <a href=\"/programs/addiction-iop/\">Addiction and Substance Use IOP</a> at two Connecticut offices: <a href=\"/location/glastonbury-ct-2/\">Downtown Glastonbury at 300 Hebron Avenue, Suite 203</a>, and <a href=\"/location/westbrook-ct/\">Westbrook at 70 Essex Road</a>. The same team treats substance use alongside anxiety, depression, and trauma, so you do not have to coordinate separate programs.",
        },
        {
          p: "An intensive outpatient program (IOP) gives more structure than weekly therapy, with fewer hours than inpatient care. You attend several sessions a week and live at home, so you can keep working or caring for your family.",
        },
        { h3: "What Does IOP Look Like Each Week?" },
        {
          p: "The program meets Monday through Thursday, for three hours per session. In Westbrook, groups meet in the evening, from 5 PM to 8 PM. In Downtown Glastonbury, there is a morning group from 9 AM to 12 PM and an evening group from 5 PM to 8 PM. Most people attend for 8 to 12 weeks, depending on their needs. Each week combines:",
        },
        {
          ul: [
            "Individual therapy",
            "Group therapy, including relapse prevention and peer support",
            "<a href=\"/treatment-methods/cbt/\">Cognitive behavioral therapy (CBT)</a>, which helps you notice and change thought patterns that feed anxiety, low mood, and cravings",
            "<a href=\"/treatment-methods/dbt/\">Dialectical behavior therapy (DBT)</a> skills for handling strong emotions without turning to alcohol or drugs",
            "Life skills, such as stress management and communication",
          ],
        },
        {
          img: "/Assets/Blogs/co-occurring-disorders-iop-schedule.svg",
          alt: "A schedule comparison showing Westbrook's evening IOP group (Monday through Thursday, 5 to 8 PM) and Downtown Glastonbury's morning group (9 AM to 12 PM) and evening group (5 to 8 PM), plus an icon row of the week's combined therapies: individual therapy, group therapy, CBT, DBT, and life skills.",
        },
        { h3: "Can Medication Be Part of Dual Diagnosis Treatment?" },
        {
          p: "For some people, yes. Hopewell <a href=\"/post/psychiatric-medications-for-addiction-how-they-support-recovery/\">psychiatric providers can prescribe medication</a> for mental health conditions, and medication-assisted treatment (MAT) for alcohol or opioid use is offered when appropriate, together with counseling. Antidepressants can be used alongside medications for alcohol use disorder, and a clinician does not always need to wait until a person stops drinking to treat depression. Every medication decision goes through your prescriber, who will review your health history and any other medications you take.",
        },
        { h3: "Who Is IOP a Good Fit For?" },
        {
          p: "IOP can suit adults who need more support than weekly therapy but do not need 24-hour care. It can also suit people stepping down from inpatient rehab or detox.",
        },
        {
          p: "Our Downtown Glastonbury office offers an addiction <a href=\"/programs/partial-hospitalization-program/\">partial hospitalization program (PHP)</a> for people who need a full day of structure. If an assessment shows that you need medical detox or round-the-clock care, our team will recommend a higher level of care and help coordinate it.",
        },
        { h3: "What Happens at the First Appointment?" },
        {
          p: "Care starts with an assessment of your substance use, mood, anxiety, trauma history, medical needs, and goals. From there, our team builds one treatment plan that covers both conditions.",
        },
        {
          p: "To schedule an assessment, call (860) 735-1448.",
        },
      ],
    },
    {
      id: "when-should-you-reach-out-for-help",
      h2: "When Should You Reach Out for Help?",
      blocks: [
        {
          p: "You do not need to wait for a crisis to ask for help. Talk with your primary care provider or a mental health professional if:",
        },
        {
          ul: [
            "You use alcohol or drugs to manage anxiety, stress, or low mood.",
            "Your anxiety or depression gets worse after drinking or using.",
            "You have tried to cut back but could not.",
            "Treatment for one condition has not helped the other.",
            "Substance use or your mood is affecting your work, health, or relationships.",
          ],
        },
        {
          p: "If you drink heavily or use substances every day, talk with a doctor before you stop on your own. For more on planning ahead, see our guide to <a href=\"/post/what-is-a-safety-plan-and-how-can-you-make-one/\">building a safety plan</a>. If you are thinking about suicide or feel unsafe, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a> right away.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "Co-occurring disorders, or a dual diagnosis, mean having a substance use disorder and another mental health condition, such as anxiety or depression, at the same time.",
            "In 2025, 18.5 million adults in the United States had both a mental illness and a substance use disorder, and only 12.7% received treatment for both.",
            "Anxiety, depression, and substance use share risk factors, and each can make the other worse.",
            "National health agencies support treating both conditions at the same time with integrated care.",
            "The Addiction and Substance Use IOP in Westbrook and Downtown Glastonbury treats substance use and mental health together.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides substance use treatment at our Downtown Glastonbury office at 300 Hebron Avenue, and our Westbrook office at 70 Essex Road, including the Addiction and Substance Use IOP, where one team treats mental health and substance use together.",
        },
        {
          p: "More than 50 licensed clinicians, prescribers, psychologists, and therapists work with us, and we have been a Joint Commission accredited practice serving Connecticut clients since 2013.",
        },
        {
          p: "Whether you are asking for yourself or for someone you love, <a href=\"/admissions/\">admissions</a> will walk you through the next step.",
        },
        {
          p: "Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute on Drug Abuse. 2024, Sep. 30. Co-Occurring Disorders and Health Conditions. National Institute on Drug Abuse. National Institutes of Health.",
      href: "https://nida.nih.gov/research-topics/co-occurring-disorders-health-conditions",
    },
    {
      text: "Substance Abuse and Mental Health Services Administration. 2026, Jul. 27. Release of the 2025 National Survey on Drug Use and Health: Using Data to Drive the Great American Recovery. Substance Abuse and Mental Health Services Administration.",
      href: "https://www.samhsa.gov/blog/release-2025-nsduh-using-data-to-drive-great-american-recovery",
    },
    {
      text: "De Aquino, J.P. and Petrakis, I.L. 2025. Mental Health Issues: Alcohol Use Disorder and Common Co-Occurring Conditions. NIAAA Core Resource on Alcohol. National Institute on Alcohol Abuse and Alcoholism.",
      href: "https://www.niaaa.nih.gov/health-professionals-communities/core-resource-on-alcohol/mental-health-issues-alcohol-use-disorder-and-common-co-occurring-conditions",
    },
    {
      text: "Substance Abuse and Mental Health Services Administration. 2026. Key Substance Use and Mental Health Indicators in the United States: Results From the 2025 National Survey on Drug Use and Health. NSDUH Series H-61, HHS Publication No. PEP26-07-010.",
      href: "https://www.samhsa.gov/data/sites/default/files/reports/rpt57150/2025-nsduh-annual-national-report.pdf",
    },
    {
      text: "National Institute of Mental Health. 2025. Finding Help for Co-Occurring Substance Use and Mental Disorders. National Institute of Mental Health. National Institutes of Health.",
      href: "https://www.nimh.nih.gov/health/topics/substance-use-and-mental-health",
    },
    {
      text: "Substance Abuse and Mental Health Services Administration. n.d. Screening and Treatment of Co-Occurring Disorders. Substance Abuse and Mental Health Services Administration.",
      href: "https://www.samhsa.gov/mental-health/serious-mental-illness/co-occurring-disorders",
    },
  ],
};
