// REFRESHED 2026-11-30 — content-optimization pass (not a new post). URL slug is unchanged
// (live at /post/are-you-a-high-functioning-alcoholic/); converted from the old migrated
// `bodyHtml` format to the hand-authored `sections` model per docs/blog-post-standard.md,
// which is what unlocks FAQ schema auto-derivation and per-section infographics.
// Source: HHS 2026Q4 Art. 21 content doc (Google Doc, ClickUp task 1dfm34y6zhf).
//
// Author/reviewer: content doc names Kristine A. Schlichting, PhD as suggested author
// (`kristine-a-schlichting-ph-d`); the prior live version credited Teesha Huertas, LCSW
// as author with no reviewer, so Teesha moves to reviewer (`teesha-huertas-lcsw`) rather
// than being dropped — both are real roster clinicians (docs/blog-post-standard.md §1).
//
// Hero image: kept the existing per-article photo (`are-you-a-high-functioning-alcoholic.webp`,
// already a topic-matched stock photo, not the shared category pool) — confirmed it still
// reads correctly for the topic, no replacement needed. Added heroAlt (none existed before).
//
// Infographics: three new section-adjacent SVGs, each its own visual language — a severity
// "staircase" (0-11 AUD symptoms by tier), a missed-workdays bar chart, and a levels-of-care
// pyramid. Rasterized each to PNG and visually checked before shipping (docs/blog-post-
// standard.md §2 / feedback_rasterize_svg_before_shipping).
//
// UPDATED 2026-12-07 — added one reciprocal cross-link to the new companion post
// gray-area-drinking-how-much-is-too-much (HHS Art. 22, ClickUp 1dfm34y6zhn), at the end of
// the "How Much Drinking Is Too Much?" section. Cannibalization check for that post's build
// found real topical overlap with this one but judged it a genuine angle-split (gray-area
// framing vs. functioning-alcoholic framing), not a merge case — see that post's own build
// comment for the full reasoning. No other content on this page changed.
//
// Internal links (first occurrence only, every target verified to exist under src/pages/):
//   /programs/substance-use-iop/ · /location/glastonbury-ct-2/ · /location/westbrook-ct/ ·
//   /what-we-treat/alcohol/ · /what-we-treat/co-occurring/ · /treatment-methods/dbt/ ·
//   /post/psychiatric-medications-for-addiction-how-they-support-recovery/ ·
//   /post/vivitrol-a-key-player-in-opioid-and-alcohol-dependence-treatment-at-hopewell-health-solutions/ ·
//   /post/what-is-a-safety-plan-and-how-can-you-make-one/ · /admissions/.
export default {
  slug: "are-you-a-high-functioning-alcoholic",
  title: "High Functioning Alcoholic: Signs You Drink Too Much but Still Go to Work",
  metaTitle: "High Functioning Alcoholic: Signs & Symptoms | Hopewell Health Solutions",
  metaDescription:
    "A high functioning alcoholic can hold a job while alcohol takes over. Learn the signs, how much drinking is too much, and how evening IOP can help.",
  category: "Addiction & Recovery",
  excerpt:
    "Holding a job doesn't rule out alcohol use disorder. Learn the signs of a high functioning alcoholic, how much drinking is too much, and how evening IOP fits around a workday.",
  heroImage: "/Assets/hhs-2026/iop-group-session.webp",
  heroAlt: "An adult outpatient therapy group talking together at Hopewell Health Solutions",
  authorSlug: "kristine-a-schlichting-ph-d",
  reviewerSlug: "teesha-huertas-lcsw",
  datePublished: "2025-07-28",
  dateModified: "2026-12-07",
  readingMinutes: 8,
  intro:
    "A high functioning alcoholic is someone who drinks in a way that harms their health or that they cannot control, while still going to work, paying bills, and meeting daily demands. Holding a job does not rule out a problem. Health care providers diagnose alcohol use disorder (AUD) by symptoms such as cravings, failed attempts to cut back, and withdrawal, not by job status. In a national study, 9.3% of adults with full-time jobs met the criteria for AUD in the past year. This article explains the signs of a high functioning alcoholic, how much drinking is too much, why quitting suddenly can be dangerous, and how evening intensive outpatient treatment fits around a workday.",
  sections: [
    {
      id: "what-is-a-high-functioning-alcoholic",
      h2: "What Is a High Functioning Alcoholic?",
      blocks: [
        {
          p: "“High functioning alcoholic” is an everyday phrase, not a diagnosis. The medical term is alcohol use disorder. AUD covers what people call alcohol abuse, alcohol dependence, and alcoholism. A provider rates it by counting how many of 11 symptoms a person has had in the past year. Two to three symptoms is mild AUD, four to five is moderate, and six or more is severe.",
        },
        {
          img: "/Assets/Blogs/alcoholic-symptom-severity-steps.svg",
          alt: "A four-step staircase diagram showing AUD severity by symptom count: 0-1 symptoms is not AUD, 2-3 is mild, 4-5 is moderate, and 6-11 is severe, with each step taller than the last.",
        },
        {
          p: "Researchers at the National Institute on Alcohol Abuse and Alcoholism (NIAAA) studied a national sample of adults with alcohol dependence. About 19% fit what the researchers called a functional subtype. People in this group were about 41 years old on average, 62% worked full time, and had the highest family incomes of any group in the study. They also drank approximately every other day and had five or more drinks on more than half of those days. From the outside, a functioning alcoholic can look like someone who simply likes a drink after work.",
        },
      ],
    },
    {
      id: "can-you-be-an-alcoholic-and-still-hold-a-job",
      h2: "Can You Be an Alcoholic and Still Hold a Job?",
      blocks: [
        {
          p: "Yes. A study of more than 110,000 full-time workers in the United States found that 9.3% met the criteria for AUD, which equals almost 11 million workers.",
        },
        {
          p: "Drinking affects work. In the same study, full-time workers without AUD missed about 13 days of work a year. Workers with mild AUD missed about 18 days, those with moderate AUD missed about 24, and those with severe AUD missed about 32. Workers with AUD made up 9.3% of the full-time workforce, but accounted for 14.1% of all missed workdays.",
        },
        {
          img: "/Assets/Blogs/alcoholic-missed-workdays-chart.svg",
          alt: "A bar chart showing average missed workdays per year rising with AUD severity: 13 days with no AUD, 18 with mild AUD, 24 with moderate AUD, and 32 with severe AUD.",
        },
        {
          p: "Missed days are only part of the picture. Researchers point out that people also come to work impaired by drinking or by withdrawal, which earlier research links to lower output and more mistakes on the job.",
        },
      ],
    },
    {
      id: "signs-of-a-high-functioning-alcoholic",
      h2: "Signs of a High Functioning Alcoholic",
      blocks: [
        {
          p: "The signs of a high functioning alcoholic are often hard to detect. The questions below are based on the symptoms providers use to assess AUD. In the past year, have you:",
        },
        {
          ul: [
            "Ended up drinking more, or for longer, than you planned, including on work nights?",
            "Tried to cut down or stop more than once but could not?",
            "Needed more drinks than before to feel the same effect?",
            "Wanted a drink so badly that it was hard to focus on anything else, including work?",
            "Spent a lot of time drinking, feeling sick from drinking, or recovering the next day?",
            "Fallen behind at work or at home because of drinking or being sick from it?",
            "Given up hobbies, exercise, or time with friends so you could drink?",
            "Kept drinking even though it made you feel depressed or anxious, or after a memory blackout?",
            "Had shakiness, sweating, nausea, a racing heart, restlessness, or trouble sleeping as alcohol wore off?",
          ],
        },
        {
          p: "Any of these symptoms may be cause for concern. Two or more in the past year meets the threshold for mild AUD. The more symptoms you have, the more urgent the need for change.",
        },
      ],
    },
    {
      id: "how-much-drinking-is-too-much",
      h2: "How Much Drinking Is Too Much?",
      blocks: [
        {
          p: "NIAAA defines heavy drinking as four or more drinks on any day, or eight or more per week for women, and five or more drinks on any day or 15 or more per week for men. Binge drinking means about four drinks for women or five for men within about two hours. Both patterns raise the risk of AUD over time.",
        },
        { h3: "What Counts as One Drink?" },
        {
          p: "In the United States, a standard drink contains 0.6 fluid ounces, or 14 grams, of pure alcohol. That equals about 12 ounces of regular beer, five ounces of table wine, or 1.5 ounces of 80-proof liquor. A 750 ml bottle of wine holds about five standard drinks.",
        },
        { h3: "Is Drinking Every Night After Work a Problem?" },
        {
          p: "It depends on how much you drink and what happens when you skip it. Three drinks every night adds up to 21 drinks a week, which is above the weekly limit of 15 for men. Two drinks every night adds up to 14, which is above the weekly limit of eight for women. If you feel restless or cannot sleep on nights you do not drink, those can be withdrawal symptoms.",
        },
        { h3: "Why Is Being Able to “Hold Your Liquor” a Warning Sign?" },
        {
          p: "Some people need several drinks before they feel any effect, and they may not look drunk. NIAAA notes that this lower response is a reason for caution, not protection. People who can drink a lot without seeming affected tend to drink more, build tolerance, and face a higher risk of AUD. Judgment and driving skills also decline well before a person looks intoxicated.",
        },
        {
          p: "Not sure where your own drinking falls, even without a full-time job keeping you from noticing? Read our guide to <a href=\"/post/gray-area-drinking-how-much-is-too-much/\">gray area drinking and how much is too much</a>.",
        },
      ],
    },
    {
      id: "why-do-functioning-alcoholics-wait-to-get-help",
      h2: "Why Do Functioning Alcoholics Wait to Get Help?",
      blocks: [
        {
          p: "A steady paycheck makes it easy to believe the drinking is under control. In the NIAAA study, only 17% of people in the functional subtype had ever sought help for their drinking.",
        },
        {
          p: "National data show the same pattern. In 2025, about 25.7 million people in the United States had AUD, and only 16% of people who needed substance use treatment received it. Among adults with a substance use disorder who felt they needed treatment but did not get it, 82.5% said they should be able to handle it on their own. Another 54.3% said they did not have enough time for treatment, and 34.9% worried that people finding out could cost them a job, a home, or their children.",
        },
        {
          p: "Drinking problems also tend to appear alongside mental health conditions. In 2025, 43.3% of adults with a substance use disorder also had a mental illness. In the NIAAA study, about one in four people in the functional subtype had experienced major depression. Depression, post-traumatic stress disorder, and attention deficit hyperactivity disorder are each linked with a higher risk of AUD, so a full assessment should look at mood, anxiety, and sleep, as well as drinking.",
        },
      ],
    },
    {
      id: "is-it-safe-to-stop-drinking-on-your-own",
      h2: "Is It Safe to Stop Drinking on Your Own?",
      blocks: [
        {
          p: "Not always. When someone who has been drinking heavily for a long time stops suddenly, the body can go into withdrawal. Symptoms can include nausea, a rapid heart rate, and seizures, and withdrawal can be life-threatening. Talk with a doctor before you stop. A doctor can plan a safer way to quit and can prescribe medication to manage withdrawal symptoms when needed.",
        },
        {
          p: "If you are thinking about suicide or feel unsafe, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a> right away. It can also help to put a plan in writing ahead of time &#8212; see our guide to <a href=\"/post/what-is-a-safety-plan-and-how-can-you-make-one/\">building a safety plan</a>.",
        },
      ],
    },
    {
      id: "how-is-alcohol-use-disorder-treated",
      h2: "How Is Alcohol Use Disorder Treated?",
      blocks: [
        {
          p: "Treatment for AUD can include talk therapy, medication, and mutual-support groups, alone or together. Therapy helps people build skills to stop or reduce drinking and to manage triggers such as stress.",
        },
        {
          p: "The U.S. Food and Drug Administration has approved three medications for AUD: <a href=\"/post/vivitrol-a-key-player-in-opioid-and-alcohol-dependence-treatment-at-hopewell-health-solutions/\">naltrexone</a>, and <a href=\"/post/psychiatric-medications-for-addiction-how-they-support-recovery/\">acamprosate and disulfiram</a>. A prescriber can explain whether one of them fits your health history.",
        },
        {
          p: "Care comes in different levels of intensity. NIAAA describes four:",
        },
        {
          img: "/Assets/Blogs/alcoholic-levels-of-care-pyramid.svg",
          alt: "A four-layer pyramid of levels of care for alcohol use disorder, from widest to narrowest: regular outpatient visits, intensive outpatient or partial hospitalization programs, residential programs, and medically directed inpatient care.",
        },
        {
          p: "An assessment helps decide which level fits.",
        },
        { h3: "What Is an Intensive Outpatient Program?" },
        {
          p: "An intensive outpatient program gives more structure than weekly therapy, but has fewer contact hours than inpatient care. You attend several sessions a week and go home afterward. For working adults, this means being able to get structured treatment without leaving a job.",
        },
      ],
    },
    {
      id: "evening-iop-for-working-adults-in-westbrook-and-downtown-glastonbury",
      h2: "Evening IOP for Working Adults in Westbrook and Downtown Glastonbury",
      blocks: [
        {
          p: "Hopewell Health Solutions offers the <a href=\"/programs/addiction-iop/\">Addiction and Substance Use IOP</a> at two Connecticut offices: <a href=\"/location/glastonbury-ct-2/\">Downtown Glastonbury at 300 Hebron Avenue, Suite 203</a>, and <a href=\"/location/westbrook-ct/\">Westbrook at 70 Essex Road</a>. Evening scheduling lets you attend treatment after your workday, so you can keep working and live at home while receiving care.",
        },
        {
          p: "Most people in the program attend three to five sessions a week, for a few hours per session, usually over six to eight weeks. Each week combines individual therapy, group therapy, <a href=\"/treatment-methods/cbt/\">cognitive behavioral therapy (CBT)</a> and <a href=\"/treatment-methods/dbt/\">dialectical behavior therapy (DBT)</a> skills, relapse-prevention planning, and life skills such as stress management and communication.",
        },
        {
          p: "As part of <a href=\"/what-we-treat/alcohol/\">alcohol addiction treatment</a>, our psychiatric team can review FDA-approved medications that reduce cravings, and our clinicians treat <a href=\"/what-we-treat/co-occurring/\">co-occurring</a> anxiety, depression, and trauma alongside drinking when they are present.",
        },
        { h3: "Who Is Evening IOP a Good Fit For?" },
        {
          p: "Evening IOP can suit adults who work during the day and need more support than weekly therapy. It can also suit people stepping down from inpatient rehab or detox, and people who have started drinking again after a period of sobriety. If an assessment shows you need medical detox or round-the-clock care, our team will recommend a higher level of care and help coordinate it.",
        },
        { h3: "What Happens at the First Appointment?" },
        {
          p: "Care starts with an assessment of your drinking pattern, withdrawal risk, mental health history, medical needs, and goals. From there, our team builds a treatment plan and matches you to the right level of care.",
        },
        {
          p: "To get started, <a href=\"/admissions/\">contact our admissions team</a> at (860) 735-1448, who will verify your insurance benefits at no cost before your first appointment.",
        },
      ],
    },
    {
      id: "when-should-you-reach-out-for-help",
      h2: "When Should You Reach Out for Help?",
      blocks: [
        {
          p: "You do not need to lose a job or reach a crisis point to ask for help. Talk with your primary care provider or a mental health professional if:",
        },
        {
          ul: [
            "You have two or more of the signs listed above.",
            "You drink above the heavy-drinking limits most weeks.",
            "You have tried to cut back but could not stay within the limits you set.",
            "Drinking is affecting your work, health, or relationships.",
            "You feel shaky, sweaty, or unable to sleep when you do not drink.",
          ],
        },
        {
          p: "If you are thinking about suicide, call or text 988 right away. If someone has a seizure during alcohol withdrawal, call 911.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "A high functioning alcoholic keeps up with work and daily life while drinking in a way that meets the criteria for alcohol use disorder.",
            "In a national study, 9.3% of full-time workers met the criteria for AUD in the past year.",
            "Common signs include drinking more than planned, failed attempts to cut back, rising tolerance, and withdrawal symptoms.",
            "Stopping suddenly after long-term heavy drinking can be dangerous, so talk with a doctor first.",
            "Evening IOP at Hopewell's Westbrook and Downtown Glastonbury offices offers structured treatment for adults who continue to work.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides addiction treatment at our Downtown Glastonbury office at 300 Hebron Avenue, and our Westbrook office at 70 Essex Road, including the Addiction and Substance Use IOP with evening options for working adults.",
        },
        {
          p: "More than 50 licensed clinicians, prescribers, psychologists, and therapists work with us, and we have been a Joint Commission accredited practice serving Connecticut clients since 2013.",
        },
        {
          p: "Whether you are asking for yourself or for someone you love, admissions will walk you through the next step. Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Understanding Alcohol Use Disorder. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-alcohol-use-disorder",
    },
    {
      text: "Moss, H.B., Chen, C.M., and Yi, H.Y. 2007. Subtypes of Alcohol Dependence in a Nationally Representative Sample. Drug and Alcohol Dependence, 91(2–3), 149–158.",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2094392/",
    },
    {
      text: "Parsley, I.C., Dale, A.M., Fisher, S.L., et al. 2022. Association Between Workplace Absenteeism and Alcohol Use Disorder From the National Survey on Drug Use and Health, 2015–2019. JAMA Network Open, 5(3), e222954.",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8931561/",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2024. Rethinking Drinking: Alcohol and Your Health. National Institute on Alcohol Abuse and Alcoholism, NIH Publication No. 23-AA-3770.",
      href: "https://www.niaaa.nih.gov/sites/default/files/publications/NIAAA_RethinkingDrinking.pdf",
    },
    {
      text: "Substance Abuse and Mental Health Services Administration. 2026, Jul. 27. Release of the 2025 National Survey on Drug Use and Health: Using Data to Drive the Great American Recovery. Substance Abuse and Mental Health Services Administration.",
      href: "https://www.samhsa.gov/blog/release-2025-nsduh-using-data-to-drive-great-american-recovery",
    },
  ],
};
