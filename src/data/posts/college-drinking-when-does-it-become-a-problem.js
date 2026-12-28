// Hand-authored post (structured `sections` model).
// Source: HHS 2026Q4 Art. 28 — College Drinking: When Does It Become a Problem?
// Google Doc 1k6uPyY72Hjn8YfNZbuS0CneoH9MxVoj26VRfMy0g0Mk. Ground-up build.
//
// All 6 source citations fetch-verified against the specific claim each supports
// (docs/blog-post-standard.md §1), matching the source doc's own hyperlink targets:
//   [1] NIAAA, Harmful and Underage College Drinking (niaaa.nih.gov/publications/
//       brochures-and-fact-sheets/college-drinking) — binge drinking definition (5+/4+
//       drinks in ~2 hrs), standard drink sizes, the unstructured-time/easy-access/first-
//       six-weeks risk factors, the 1,519 annual college-student alcohol-related death
//       estimate, and the overdose warning signs list. Confirmed verbatim.
//   [2] NIAAA, Alcohol and Young Adults Ages 18 to 25 (niaaa.nih.gov/alcohols-effects-
//       health/alcohol-topics-z/alcohol-facts-and-statistics/alcohol-and-young-adults-
//       ages-18-25) — 2024 NSDUH figures: 46.6% past-month drinking, 25% binge drinking,
//       5% heavy drinking, 4.7% with 10+ drinks in a row, 14.5% meeting AUD criteria, and
//       the 27.3% non-student comparison rate. Confirmed verbatim.
//   [3] NIAAA, Interrupted Memories: Alcohol-Induced Blackouts (niaaa.nih.gov/
//       publications/interrupted-memories-alcohol-induced-blackouts) — blackout mechanism
//       (blocked short-term-to-long-term memory transfer), fragmentary vs. en bloc
//       blackouts, faster-rising BAC from quick/empty-stomach drinking, women's higher
//       risk, and the link to missed school/injuries/ER visits/arrests. Confirmed verbatim.
//   [4] Fitzke, R.E., et al. 2024, Alcohol: Clinical and Experimental Research (pmc.ncbi.
//       nlm.nih.gov/articles/PMC10783532/) — 479 heavy-drinking university students,
//       pregaming latent-profile analysis linking higher social anxiety/depression and
//       pregaming motives to the most frequent pregaming and the most blackouts. Confirmed.
//   [5] NIAAA, Understanding Alcohol Use Disorder (niaaa.nih.gov/publications/brochures-
//       and-fact-sheets/understanding-alcohol-use-disorder) — AUD as mild/moderate/severe
//       by symptom count, the 11-criteria screening list, and the 2+-symptoms threshold.
//       Confirmed verbatim.
//   [6] NIAAA, Treatment for Alcohol Problems: Finding and Getting Help (niaaa.nih.gov/
//       publications/brochures-and-fact-sheets/treatment-alcohol-problems-finding-and-
//       getting-help) — brief intervention, CBT, motivational enhancement, and family
//       counseling as treatment options. Confirmed verbatim (same source already used for
//       this on the gray-area-drinking and cocaine-and-alcohol posts).
//
// Author: doc names Kristine A. Schlichting, PhD as suggested author
// (`kristine-a-schlichting-ph-d`, Director & Founder). Reviewer: not named in the doc, so
// followed this repo's own established pattern — every other post where Kristine is author
// uses Teesha Huertas, LCSW as reviewer (gray-area-drinking, cocaine-and-alcohol, co-
// occurring-disorders, are-you-a-high-functioning-alcoholic, and 7 more — zero exceptions),
// so used `teesha-huertas-lcsw` here too.
//
// Hero image: Cristofer supplied "College Drinking When Does It Become a Problem.webp"
// directly (same precedent as the gray-area-drinking, cocaine-and-alcohol, and co-occurring-
// disorders posts — a Cristofer-supplied file is treated the same as a Drive-sourced one once
// it's in hand, no Drive "HHS - Articles Graphic Files" lookup needed). Source file was
// already exactly 1200x620, this site's hero convention — re-encoded straight across as WebP
// (quality 82), no crop needed. Saved at
// public/Assets/Blogs/college-drinking-when-does-it-become-a-problem-hero.webp. Confirmed
// [slug].astro passes `post.heroImage` to `Base`'s `image` prop (og:image/twitter:image) and
// into the BlogPosting schema's `image` field, by reading the file directly rather than
// assuming the gray-area-drinking post's note still holds.
//
// Cannibalization check: grepped every post under src/data/posts/ for college/campus/
// freshman/underage and drink/alcohol/binge overlap. Two real candidates:
// gray-area-drinking-how-much-is-too-much.js and are-you-a-high-functioning-alcoholic.js
// (same author, same NIAAA source family, same binge/heavy-drinking thresholds and AUD
// criteria). Read both in full. Judged a genuine angle-split, not a merge case: (1) distinct
// target audience and search intent (college students and their parents, not working adults
// sizing up their own drinking); (2) distinct, college-specific NSDUH stats (46.6% past-month
// drinking, 25% binge drinking, 14.5% AUD among 18-25 college students) that neither sibling
// post uses; (3) a distinct crisis-care angle (alcohol overdose signs, blackouts, "what can
// parents do") not covered by either sibling post. This matches the established pattern on
// this repo (gray-area-drinking vs. high-functioning-alcoholic) of building the new, more
// narrowly-scoped post and adding reciprocal cross-links rather than merging. Also checked
// substance-abuse-and-young-adults-why-its-a-growing-concern.js (old bodyHtml, 2024) — a
// general young-adult narrative piece about Jake's post-college substance use, mentioning
// "college parties" and "binge drinking" only in passing as cultural context, with no NIAAA
// stats, no AUD-criteria checklist, and no campus-specific treatment angle; not a genuine
// overlap, left as a companion link target instead. Added reciprocal links: this post links
// to gray-area-drinking (per the source doc's own cross-reference) and to substance-abuse-
// and-young-adults; both of those posts' own files were updated with one new reciprocal
// sentence/link back to this post (see their own file-top comments for the exact edit).
//
// Infographics: three new section-adjacent SVGs, each its own visual language (none reuse the
// gauge/checklist/comparison-card shapes on gray-area-drinking, the staircase/bar-chart/
// pyramid shapes on are-you-a-high-functioning-alcoholic, or the cycle/grid/schedule shapes on
// co-occurring-disorders): (1) a 4-tile "by the numbers" stat grid for the 2024 NSDUH college
// figures; (2) a 6-icon alcohol-overdose warning-signs grid under a "CALL 911" banner, reusing
// this site's existing crisis/amber palette (#fff3e6/#e9b26b/#5c3a10, already used on the
// cocaine-and-alcohol post's medical-emergency grid) rather than inventing a new color so it
// reads as consistently urgent; (3) a two-column, 7-item AUD-signs card grid with a
// highlighted footer card ("2 or more in the past year can point to AUD"), distinct from
// gray-area-drinking's single-column checklist and co-occurring's plain 7-card grid by adding
// the footer threshold card. All three rasterized to PNG at 2x and visually checked before
// shipping (feedback_rasterize_svg_before_shipping): confirmed no icon paths used `scale()` on
// already-final coordinates, and that the overdose grid's icon shapes read clearly at preview
// size, not just in the SVG source.
//
// Internal links (first occurrence only, every target verified to exist under src/pages/ or
// src/data/locations.js on origin/main): /post/gray-area-drinking-how-much-is-too-much/
// (companion piece, per the doc's own cross-reference) ·
// /post/substance-abuse-and-young-adults-why-its-a-growing-concern/ · /what-we-treat/anxiety/
// · /programs/addiction-iop/ (note: the doc's own link said /programs/substance-use-iop/,
// which does not exist on this site — corrected to the real slug, same fix already made on
// the gray-area-drinking and cocaine-and-alcohol posts) · /location/glastonbury-ct-2/ ·
// /location/westbrook-ct/ · /what-we-treat/alcohol/ · /treatment-methods/dbt/ ·
// /treatment-methods/cbt/ · /programs/partial-hospitalization-program/ · /admissions/ — 10
// unique internal links (first-occurrence only, no duplicates), at the general 8-10 floor per
// feedback_blog_post_inlink_count.
//
// Compliance: no outcome/cure/success-rate claims, no admission/insurance guarantees ("our
// team will verify your insurance benefits at no cost" is an offer to check, not a coverage
// promise), no best/leading/#1 claims. Nothing in the approved doc copy needed a compliance
// edit.
export default {
  slug: "college-drinking-when-does-it-become-a-problem",
  title: "College Drinking: When Does It Become a Problem?",
  metaTitle: "College Drinking: When Does It Become a Problem? | Hopewell Health Solutions",
  metaDescription:
    "One in four full-time college students binge drank in the past month. Learn the signs that college drinking has become a problem and when to get help.",
  category: "Addiction & Recovery",
  excerpt:
    "Binge drinking, blackouts, and drinking to cope with stress are early signs college drinking has become a problem. Learn the risks, the signs of alcohol overdose, and how addiction IOP in Westbrook and Downtown Glastonbury can help.",
  heroImage: "/Assets/Blogs/college-drinking-when-does-it-become-a-problem-hero.webp",
  heroAlt:
    "A group of college-age friends walking and talking together outdoors on campus",
  authorSlug: "kristine-a-schlichting-ph-d",
  reviewerSlug: "teesha-huertas-lcsw",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  readingMinutes: 9,
  intro:
    "Drinking is common in college, and for some students it turns into a problem. Regular binge drinking, blackouts, and drinking to cope with stress or anxiety are the clearest warning signs. In 2024, one in four full-time college students binge drank in the past month, and about one in seven met the criteria for alcohol use disorder. This article covers the risks of binge drinking and blackouts, the signs of a problem, and how treatment in Westbrook and Downtown Glastonbury can help. If someone cannot be woken up or is breathing slowly after drinking, call 911.",
  sections: [
    {
      id: "how-common-is-drinking-in-college",
      h2: "How Common Is Drinking in College?",
      blocks: [
        {
          p: "According to the 2024 National Survey on Drug Use and Health, 46.6% of full-time college students ages 18 to 25 drank alcohol in the past month, and 25% binge drank. About 5% drank heavily, which means binge drinking on five or more days in the past month.",
        },
        {
          img: "/Assets/Blogs/college-drinking-by-the-numbers.svg",
          alt: "A four-tile stat grid of 2024 NSDUH college drinking figures: 46.6% of full-time college students drank alcohol in the past month, 25% binge drank, 4.7% had 10 or more drinks in a row at least once in the past two weeks, and 14.5% met the criteria for alcohol use disorder.",
        },
        {
          p: "A smaller group drinks far past the binge level. In 2024, 4.7% of full-time college students had 10 or more drinks in a row at least once in the previous two weeks. Young adults outside college binge drink at a similar rate: 27.3% of 18- to 25-year-olds who were not full-time students binge drank in the past month.",
        },
        { h3: "What Counts as Binge Drinking?" },
        {
          p: "The National Institute on Alcohol Abuse and Alcoholism (NIAAA) defines binge drinking as drinking enough to raise blood alcohol concentration to 0.08% or higher. For a typical adult, that means five or more drinks for men or four or more drinks for women in about two hours.",
        },
        {
          p: "A standard drink is 12 ounces of beer, 5 ounces of wine, or 1.5 ounces of liquor. A large cup of beer, a heavy pour of wine, or a single mixed drink can contain more alcohol than one standard drink.",
        },
        { h3: "Why Is College a High-Risk Time for Drinking?" },
        {
          p: "NIAAA points to parts of college life that raise the risk: unstructured time, easy access to alcohol, uneven enforcement of underage drinking laws, and less contact with parents and other adults.",
        },
        {
          p: "The first six weeks of freshman year carry extra risk because of social pressure at the start of the school year. Drinking is highest among students who live in fraternity and sorority houses and lowest among commuters who live with their families.",
        },
      ],
    },
    {
      id: "what-are-the-risks-of-binge-drinking-in-college",
      h2: "What Are the Risks of Binge Drinking in College?",
      blocks: [
        {
          p: "Binge drinking raises the risk of car crashes, sexual assault, violence, injuries, and death. NIAAA estimates that 1,519 college students ages 18 to 24 die each year from alcohol-related unintentional injuries, including motor vehicle crashes. Over time, frequent binge drinking can damage the liver and other organs and raises the risk of suicide, mental health conditions, and alcohol use disorder. Studies also link binge drinking to lower academic performance.",
        },
        { h3: "What Is a Blackout?" },
        {
          p: "A blackout is a gap in memory for events that happened while a person was drunk. Alcohol blocks the brain from moving short-term memories into long-term storage. Some blackouts leave spotty memories with missing pieces. Others erase hours completely.",
        },
        {
          p: "Blackouts are more likely when someone drinks quickly or on an empty stomach, because both make blood alcohol rise fast. Women tend to reach higher blood alcohol levels from each drink, which may explain their higher risk. A blackout is not the same as passing out. During a blackout, the person is still awake and the brain is not forming new memories.",
        },
        {
          p: "In research with college students and other young adults, more frequent blackouts predicted other problems, including missed school, lower grades, injuries, emergency room visits, and arrests. NIAAA says even one blackout is a reason to take a closer look at your drinking.",
        },
        { h3: "What Are the Signs of Alcohol Overdose?" },
        {
          p: "Thousands of college students go to the emergency room each year for alcohol overdose. It happens when there is so much alcohol in the blood that the parts of the brain that control breathing, heart rate, and body temperature start to shut down. Call 911 if someone shows any of these signs:",
        },
        {
          ul: [
            "Confusion or stupor",
            "Trouble staying conscious, or cannot be woken up",
            "Slow breathing, with fewer than eight breaths a minute",
            "Irregular breathing, with 10 seconds or more between breaths",
            "No gag reflex, which protects against choking",
            "Very low body temperature, bluish skin, or pale skin",
          ],
        },
        {
          img: "/Assets/Blogs/college-drinking-overdose-signs-grid.svg",
          alt: "A grid of six alcohol overdose warning signs under a call-911 banner: confusion or stupor, trouble staying conscious or being unable to wake up, slow breathing under eight breaths a minute, irregular breathing with long pauses, no gag reflex, and very low body temperature or bluish or pale skin.",
        },
        {
          p: "Do not wait for every sign to appear. A person who has passed out can die, so do not leave them to sleep it off. If you or your student is thinking about suicide or feels unsafe, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a>.",
        },
      ],
    },
    {
      id: "how-do-you-know-if-college-drinking-has-become-a-problem",
      h2: "How Do You Know If College Drinking Has Become a Problem?",
      blocks: [
        {
          p: "Drinking becomes a problem when it is hard to control and keeps causing harm. The medical term is alcohol use disorder (AUD), and it can be mild, moderate, or severe. In 2024, 14.5% of full-time college students ages 18 to 25 met the criteria for AUD in the past year. Signs from NIAAA's screening questions include:",
        },
        {
          ul: [
            "Drinking more, or for longer, than planned",
            "Wanting to cut back or stop, and not being able to",
            "Missing class or falling behind because of drinking or hangovers",
            "Ending up in risky situations while drinking, such as driving or unsafe sex",
            "Drinking even when it causes fights with friends, roommates, or family",
            "Drinking after a blackout, or when it makes anxiety or low mood worse",
            "Feeling shaky, restless, sick, or unable to sleep as the alcohol wears off",
          ],
        },
        {
          img: "/Assets/Blogs/college-drinking-aud-signs-grid.svg",
          alt: "A two-column grid of seven signs college drinking may have become a problem — drinking more or longer than planned, failed attempts to cut back, missing class, risky situations while drinking, fights with friends or family, drinking after a blackout or when it worsens mood, and withdrawal symptoms — with a footer card noting that two or more in the past year can point to alcohol use disorder.",
        },
        {
          p: "Meeting two or more of the 11 criteria in the past year can point to AUD. Only a licensed professional can make a diagnosis, and an assessment is the clearest way to find out where things stand. Our article on <a href=\"/post/gray-area-drinking-how-much-is-too-much/\">gray area drinking</a> explains the space between casual drinking and a drinking problem.",
        },
        { h3: "Is Drinking a Way to Cope With Anxiety or Depression?" },
        {
          p: "Students may drink to make social events feel easier or to cope with difficult feelings. A 2024 study from the University of Southern California looked at 479 heavy-drinking university students and their pregaming, which means drinking before going out. Students with higher social anxiety and depression symptoms and strong reasons for pregaming pregamed most often and had the most problems, including blackouts.",
        },
        {
          p: "<a href=\"/what-we-treat/anxiety/\">Depression, post-traumatic stress disorder (PTSD), and attention deficit hyperactivity disorder (ADHD)</a> often occur alongside AUD and raise the risk of developing it. When alcohol becomes the main way to manage anxiety or low mood, care needs to address both. Read more about <a href=\"/post/substance-abuse-and-young-adults-why-its-a-growing-concern/\">substance use in young adults</a>.",
        },
        { h3: "What Can Parents Do When a Student Comes Home?" },
        {
          p: "Time at home between semesters is often when families notice changes. Slipping grades, sleeping through the day, money that goes missing, irritability, or stories about nights out with gaps in them are all worth a conversation.",
        },
        {
          p: "Research shows that students who choose not to drink often do so because their parents talked with them about alcohol and its harms. Pick a calm moment, describe what you have noticed, and ask questions instead of making accusations. If your student is open to it, offer to set up an assessment together.",
        },
      ],
    },
    {
      id: "how-is-alcohol-use-in-college-students-treated",
      h2: "How Is Alcohol Use in College Students Treated?",
      blocks: [
        {
          p: "For some students, a few counseling sessions are enough. In a brief intervention, a counselor reviews the person's drinking pattern and risks, gives personalized feedback, and helps set goals.",
        },
        {
          p: "Other behavioral treatments include <a href=\"/treatment-methods/cbt/\">cognitive behavioral therapy (CBT)</a>, which helps people spot the feelings and situations that lead to heavy drinking, and motivational enhancement, which builds the motivation to change. Family counseling brings parents or other relatives into treatment.",
        },
        { h3: "Is It Safe to Stop Drinking Suddenly?" },
        {
          p: "Not always. When someone who has been drinking heavily for a long time stops suddenly, withdrawal can be life-threatening. Doctors can prescribe medication to make withdrawal safer and less distressing, so talk to a provider before stopping.",
        },
        { h3: "When Is IOP the Right Level of Care?" },
        {
          p: "An intensive outpatient program (IOP) can fit when weekly counseling is not enough and round-the-clock supervision is not needed. It is also a next step after inpatient rehab or detox, or after a return to drinking.",
        },
      ],
    },
    {
      id: "alcohol-treatment-for-young-adults-in-westbrook-and-downtown-glastonbury",
      h2: "Alcohol Treatment for Young Adults in Westbrook and Downtown Glastonbury",
      blocks: [
        {
          p: "Hopewell Health Solutions offers the <a href=\"/programs/addiction-iop/\">Addiction IOP</a> at two Connecticut offices: <a href=\"/location/glastonbury-ct-2/\">Downtown Glastonbury at 300 Hebron Avenue</a> and <a href=\"/location/westbrook-ct/\">Westbrook at 70 Essex Road</a>. The program treats alcohol and drug use in adults, including young adults, while they live at home and keep up with school, work, and family.",
        },
        {
          p: "The IOP meets Monday through Thursday for three hours a day, with morning or evening groups in Glastonbury and evening groups in Westbrook. Most people attend for 8 to 12 weeks. Groups cover relapse prevention, CBT and <a href=\"/treatment-methods/dbt/\">dialectical behavior therapy (DBT)</a> skills for cravings and stress, life skills, and peer support.",
        },
        {
          p: "Our clinicians treat anxiety, depression, and trauma alongside drinking. As part of <a href=\"/what-we-treat/alcohol/\">alcohol addiction treatment</a>, our prescribers can review FDA-approved medications when they fit your plan. If more structure is needed first, our <a href=\"/programs/partial-hospitalization-program/\">partial hospitalization program</a> at 300 Hebron Avenue offers six hours of care a day.",
        },
        { h3: "What Happens at the First Appointment?" },
        {
          p: "Care starts with an assessment of drinking and other substance use, withdrawal risk, mental health history, safety concerns, and goals. Our team then recommends a level of care and builds a plan with you. To get started, <a href=\"/admissions/\">contact our admissions team</a> at (860) 735-1448, and our team will verify your insurance benefits at no cost before your first appointment.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "In 2024, one in four full-time college students binge drank in the past month, and about one in seven met the criteria for alcohol use disorder.",
            "Binge drinking means about five or more drinks for men or four or more for women in about two hours.",
            "Blackouts, missed classes, and drinking to cope with anxiety or depression are warning signs to take seriously.",
            "Slow or irregular breathing, or being unable to wake up after drinking, is an emergency. Call 911.",
            "Hopewell's Addiction IOP in Westbrook and Downtown Glastonbury treats alcohol use and co-occurring mental health conditions while young adults live at home.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides addiction treatment at our Downtown Glastonbury office at 300 Hebron Avenue and our Westbrook office at 70 Essex Road. We are a Joint Commission accredited practice serving Connecticut adults and families.",
        },
        {
          p: "If drinking at school has started to cost grades, health, or relationships, an assessment can show where things stand and what kind of care fits.",
        },
        {
          p: "Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Harmful and Underage College Drinking. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/college-drinking",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2026. Alcohol and Young Adults Ages 18 to 25. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/alcohols-effects-health/alcohol-topics-z/alcohol-facts-and-statistics/alcohol-and-young-adults-ages-18-25",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Interrupted Memories: Alcohol-Induced Blackouts. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/interrupted-memories-alcohol-induced-blackouts",
    },
    {
      text: "Fitzke, R.E., et al. 2024. A Latent Profile Analysis of Social Anxiety, Depression, and Pregaming Motives Among Heavy-Drinking College Students. Alcohol: Clinical and Experimental Research, 48(1), 142–152.",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10783532/",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Understanding Alcohol Use Disorder. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-alcohol-use-disorder",
    },
    {
      text: "National Institute on Alcohol Abuse and Alcoholism. 2025. Treatment for Alcohol Problems: Finding and Getting Help. National Institute on Alcohol Abuse and Alcoholism. National Institutes of Health.",
      href: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/treatment-alcohol-problems-finding-and-getting-help",
    },
  ],
};
