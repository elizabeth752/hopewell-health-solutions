// REFRESHED 2026-11-30 — content-optimization pass (not a new post). URL slug is unchanged
// (live at /post/what-is-seasonal-affective-disorder-sad/); converted from the old migrated
// `bodyHtml` format to the hand-authored `sections` model per docs/blog-post-standard.md,
// which is what unlocks FAQ schema auto-derivation and per-section infographics.
// Source: HHS 2026Q4 Art. 20 content doc (Google Doc, ClickUp task 86e3gxfay).
//
// Author/reviewer: content doc names Teesha Huertas, LCSW as suggested author
// (`teesha-huertas-lcsw`); the prior live version credited Kristine Schlichting, PhD as
// author with Teesha as reviewer, so the two swap roles rather than dropping either —
// both are real roster clinicians (docs/blog-post-standard.md §1).
//
// Hero image: kept the existing per-article photo (`what-is-seasonal-affective-disorder-
// sad.webp`, already a topic-matched stock photo of someone looking out at a snowy scene,
// not the shared category pool) — confirmed it still reads correctly for the topic, no
// replacement needed. Added heroAlt (none existed before).
//
// Infographics: three new section-adjacent SVGs, each its own visual language — a two-card
// winter-blues-vs-SAD comparison, a six-spoke symptom hub, and a four-card treatment grid.
// Rasterized each to PNG and visually checked before shipping (docs/blog-post-standard.md
// §2 / feedback_rasterize_svg_before_shipping).
//
// Internal links (first occurrence only, every target verified to exist under src/pages/):
//   /what-we-treat/depression/ · /what-we-treat/bipolar/ · /programs/medication-management/ ·
//   /programs/adult-mental-health-iop/ · /treatment-methods/dbt/ ·
//   /post/ssris-how-do-they-work-why-are-they-important/ ·
//   /post/mood-swings-vs-a-mood-disorder-and-what-iop-does-about-it/ ·
//   /post/what-is-a-safety-plan-and-how-can-you-make-one/ · /locations/ · /admissions/.
export default {
  slug: "what-is-seasonal-affective-disorder-sad",
  title: "Winter Blues or Seasonal Depression? How to Tell the Difference",
  metaTitle: "Winter Blues or Seasonal Depression? | Hopewell Health Solutions",
  metaDescription:
    "Feeling low each winter is common, but seasonal affective disorder is more than that. Learn the symptoms of SAD and how light therapy, CBT, and medication help.",
  category: "Mental Health",
  excerpt:
    "The winter blues pass. Seasonal affective disorder is depression that returns each winter and gets in the way of daily life. Here is how to tell the difference, and what treatment looks like.",
  heroImage: "/Assets/Blogs/what-is-seasonal-affective-disorder-sad.webp",
  heroAlt: "A woman sitting by a window looking out at a snowy winter scene, reflecting the low mood of seasonal affective disorder",
  authorSlug: "teesha-huertas-lcsw",
  reviewerSlug: "kristine-a-schlichting-ph-d",
  datePublished: "2024-12-04",
  dateModified: "2026-11-30",
  readingMinutes: 7,
  intro:
    "The winter blues are a mild dip in mood and energy that passes. Seasonal affective disorder (SAD) is depression that returns each winter. Signs it is more than a low mood include sadness most days for two weeks or more, lost interest, oversleeping, and falling behind at work or home. About 5% of U.S. adults have SAD. This article explains seasonal depression symptoms, how light therapy works, and when medication or an intensive outpatient program (IOP) can help.",
  sections: [
    {
      id: "what-are-the-winter-blues",
      h2: "What Are the Winter Blues?",
      blocks: [
        {
          p: "“Winter blues” is a common phrase, not a diagnosis. It describes feeling down or less like yourself when daylight hours shrink in fall and winter, then feeling better when longer days return in spring.",
        },
        {
          p: "These changes are widespread. In a 2024 American Psychiatric Association (APA) poll of more than 2,200 U.S. adults, 41% said their mood gets worse in winter. Many said they sleep more (41%), feel tired (28%), or feel depressed (27%) during the colder months, and 61% said they feel better once spring arrives.",
        },
        { h3: "Are the Holiday Blues the Same as Seasonal Depression?" },
        {
          p: "No. The National Institute of Mental Health (NIMH) describes the “holiday blues” as sadness or anxiety brought on by seasonal stress, such as family visits or travel. SAD is tied to changes in daylight, not to the calendar.",
        },
      ],
    },
    {
      id: "what-is-seasonal-affective-disorder",
      h2: "What Is Seasonal Affective Disorder?",
      blocks: [
        {
          p: "SAD is a form of depression. The APA also calls it seasonal depression or winter depression, and clinicians diagnose it as a major depressive disorder with a seasonal pattern. Symptoms usually start in late fall or early winter, last about 4 to 5 months, and ease in spring. A diagnosis requires depressive episodes in the same season for at least 2 years in a row.",
        },
        {
          p: "SAD occurs much more often in women than in men and usually begins in young adulthood. It is also more common farther north, where winter days are shorter. NIMH notes that people in New England, which includes Connecticut, are more likely to develop SAD than people in Texas or Florida.",
        },
      ],
    },
    {
      id: "what-are-seasonal-depression-symptoms",
      h2: "What Are Seasonal Depression Symptoms?",
      blocks: [
        {
          p: "Not everyone with SAD has every symptom. SAD symptoms include the signs of depression, such as:",
        },
        {
          ul: [
            "Sad, anxious, or “empty” mood most of the day, nearly every day, for at least 2 weeks.",
            "Loss of interest or pleasure in hobbies and activities.",
            "Feeling hopeless, guilty, or worthless.",
            "Low energy, fatigue, or feeling slowed down.",
            "Trouble concentrating, remembering, or making decisions.",
            "Thoughts of death or suicide.",
          ],
        },
        {
          img: "/Assets/Blogs/sad-symptom-hub.svg",
          alt: "A six-spoke hub diagram of seasonal depression symptoms around a central SAD symptoms node: low mood for 2 or more weeks, loss of interest, oversleeping, carbohydrate cravings and weight gain, trouble concentrating, and pulling away from people.",
        },
        {
          p: "Winter-pattern SAD often adds oversleeping, overeating with carbohydrate cravings and weight gain, and pulling away from people, which NIMH compares to “hibernating.” Many people with SAD feel tired even after sleeping more than usual.",
        },
        { h3: "How Are SAD Symptoms Different From the Winter Blues?" },
        {
          p: "The difference comes down to how strong the symptoms are, how long they last, and how much they affect your life. The APA describes SAD symptoms as distressing and overwhelming enough to interfere with daily functioning.",
        },
        {
          img: "/Assets/Blogs/sad-winter-blues-comparison.svg",
          alt: "A two-card comparison: the winter blues still allow someone to meet deadlines, enjoy friends, and feel better by spring, while seasonal affective disorder means missing work, sleeping far more while still exhausted, losing interest in things that matter, and returning in the same season every year.",
        },
        {
          p: "A person with the winter blues might skip a few workouts and go to bed earlier while still meeting deadlines and enjoying time with friends. A person with SAD might stop answering messages, miss work, sleep much longer than usual and still wake up exhausted, and lose interest in things that normally matter to them.",
        },
      ],
    },
    {
      id: "is-it-just-the-winter-blues-or-should-i-talk-to-someone",
      h2: "Is It Just the Winter Blues, or Should I Talk to Someone?",
      blocks: [
        {
          p: "You do not need to wait for a second winter or be sure it is SAD before you reach out. Talk with your primary care provider or a mental health professional if:",
        },
        {
          ul: [
            "Low mood or loss of interest lasts most days for 2 weeks or longer.",
            "You are falling behind at work, at school, or at home.",
            "You pull away from friends and family for weeks at a time.",
            "Changes in sleep, appetite, or weight do not improve.",
            "You noticed the same pattern last winter.",
            "You drink more or use drugs to get through the season. Alcohol and drugs can make <a href=\"/what-we-treat/depression/\">depression</a> worse.",
          ],
        },
        {
          p: "There is no lab test for SAD. A provider makes the diagnosis by asking about your symptoms and how they line up with the seasons. A physical exam and blood tests can rule out conditions that can be mistaken for SAD, such as low thyroid function or a viral infection.",
        },
        {
          p: "If you are thinking about suicide, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a> to reach the 988 Suicide and Crisis Lifeline right away. In a life-threatening emergency, call 911. It can also help to put a plan in writing ahead of time &#8212; see our guide to <a href=\"/post/what-is-a-safety-plan-and-how-can-you-make-one/\">building a safety plan</a>.",
        },
        { h3: "Does It Matter If I Have Bipolar Disorder?" },
        {
          p: "Yes. SAD can occur with major depression or with <a href=\"/what-we-treat/bipolar/\">bipolar disorder</a>, and it is more common in people with bipolar II disorder. Light therapy can, in rare cases, trigger mania, so tell your provider about any past periods of unusually high energy or very little need for sleep.",
        },
      ],
    },
    {
      id: "how-is-seasonal-affective-disorder-treated",
      h2: "How Is Seasonal Affective Disorder Treated?",
      blocks: [
        {
          p: "NIMH groups SAD treatment into four types that can be used alone or together: light therapy, talk therapy, antidepressant medication, and vitamin D. Studies of vitamin D for SAD have mixed results, and it can interact with some medications, so ask your provider before you take it.",
        },
        {
          img: "/Assets/Blogs/sad-treatment-grid.svg",
          alt: "A four-card grid of SAD treatments: light therapy with a daily light box, talk therapy such as CBT-SAD, medication including SSRIs or bupropion, and an Adult IOP for more structured support.",
        },
        { h3: "How Does Light Therapy Work?" },
        {
          p: "Light therapy is a main treatment for winter-pattern SAD. It uses a light box, far brighter than ordinary indoor lighting, to make up for the daylight lost in darker months. The box filters out ultraviolet (UV) light. Treatment usually happens daily, soon after waking, from fall through winter.",
        },
        {
          p: "Light therapy is considered low risk. Side effects can include eye strain, headache, and, rarely, mania. People with certain eye diseases, or who take medicines that make them more sensitive to light, may need a different treatment or medical supervision. Talk with a provider before you buy a light box. They can tell you whether it is safe for you and how to use it. Time outside and a desk near a window can also add daylight to your day.",
        },
        { h3: "Does Talk Therapy Help With SAD?" },
        {
          p: "<a href=\"/treatment-methods/cbt/\">Cognitive behavioral therapy (CBT)</a> helps people notice and change unhelpful thoughts and behaviors. A version adapted for SAD, called CBT-SAD, replaces negative thoughts about winter with more positive ones. It also uses behavioral activation, which means planning enjoyable activities to counter the loss of interest that winter brings.",
        },
        {
          p: "In research that compared CBT-SAD with light therapy, both improved symptoms about equally. A study that followed people for two winters found that the benefits of CBT seemed to last longer.",
        },
        { h3: "When Does Medication Help?" },
        {
          p: "Antidepressants can treat SAD on their own or alongside talk therapy. <a href=\"/post/ssris-how-do-they-work-why-are-they-important/\">Selective serotonin reuptake inhibitors (SSRIs)</a> are the antidepressants used most often. The U.S. Food and Drug Administration (FDA) has also approved an extended-release form of bupropion (Wellbutrin). For many people, it can prevent seasonal depression from returning when taken daily from fall through early spring. It is the only medication labeled to prevent SAD.",
        },
        {
          p: "Medication may be worth discussing when symptoms are moderate to severe, return every year, or do not improve enough with light therapy or talk therapy. Antidepressants usually take 4 to 8 weeks to work, and sleep, appetite, and concentration often improve before mood does.",
        },
        {
          p: "Your prescriber decides whether medication is right for you, which one to use, and how to adjust it over time. Talk with your prescriber before you start or stop any medication. At Hopewell Health Solutions, <a href=\"/programs/medication-management/\">psychiatric medication management</a> includes an evaluation, a medication plan, and regular follow-up visits.",
        },
        { h3: "When Is an Intensive Outpatient Program the Right Step?" },
        {
          p: "An IOP is structured treatment for adults who need more support than weekly therapy gives. It meets several days a week for a few hours at a time, and you live at home. An IOP may be the right step when seasonal depression makes it hard to work or care for your family, when symptoms keep getting worse despite weekly therapy or medication, or when depression comes with anxiety or substance use &#8212; the same mood shifts worth ruling out in our guide to <a href=\"/post/mood-swings-vs-a-mood-disorder-and-what-iop-does-about-it/\">mood swings vs. a mood disorder</a>.",
        },
        {
          p: "At Hopewell, our <a href=\"/programs/adult-mental-health-iop/\">Adult Intensive Outpatient Program</a> meets at our Glastonbury office four days a week, three hours a day. Each week includes group therapy grounded in CBT and <a href=\"/treatment-methods/dbt/\">dialectical behavior therapy (DBT)</a>, individual therapy, and optional medication management.",
        },
        { h3: "Can You Prevent SAD Next Winter?" },
        {
          p: "SAD tends to start around the same time each year, so people with a history of it may benefit from starting treatment before fall. Few studies have tested this, so the plan and timing should come from your provider. A regular sleep schedule, time outside, aerobic exercise, and less screen time before bed can support any treatment plan.",
        },
      ],
    },
    {
      id: "what-does-treatment-include-at-hopewell",
      h2: "What Does Treatment Include at Hopewell?",
      blocks: [
        {
          p: "Care starts with an assessment. A clinician will ask when your symptoms start and end each year, and about your sleep, appetite, energy, past episodes, alcohol or drug use, and any history of bipolar disorder. Your plan may include CBT, medication management, or our Adult IOP, and your clinician can talk with you about whether light therapy fits.",
        },
        {
          p: "To get started, <a href=\"/admissions/\">contact our admissions team</a> at (860) 735-1448.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "The winter blues pass. SAD is depression that returns each winter and gets in the way of daily life.",
            "Seasonal depression symptoms include low mood most days for 2 weeks or more, loss of interest, oversleeping, carbohydrate cravings, and pulling away from people.",
            "Light therapy, talk therapy, and antidepressants all treat SAD, alone or together. Check with a provider before you start light therapy or any medication.",
            "An IOP adds structured support when weekly care is not enough.",
            "If you are thinking about suicide, call or text 988. In a life-threatening emergency, call 911.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides outpatient mental health and psychiatric care from our <a href=\"/locations/\">offices in Glastonbury and across Connecticut</a>, plus telehealth statewide.",
        },
        {
          p: "We are a Joint Commission accredited practice, and our clinicians treat seasonal depression with therapy, medication management, and intensive outpatient care.",
        },
        {
          p: "Whether you are asking for yourself or for someone you love, admissions will walk you through the next step. Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute of Mental Health. 2023. Seasonal Affective Disorder. National Institute of Mental Health, NIH Publication No. 23-MH-8138.",
      href: "https://www.nimh.nih.gov/health/publications/seasonal-affective-disorder",
    },
    {
      text: "American Psychiatric Association. 2024. Seasonal Affective Disorder (SAD). American Psychiatric Association.",
      href: "https://www.psychiatry.org/patients-families/seasonal-affective-disorder",
    },
    {
      text: "American Psychiatric Association. 2024, Oct. 30. Two in Five Americans Say Their Mood Worsens in Winter; 29% Say “Falling Back” Hurts Their Mental Health. American Psychiatric Association.",
      href: "https://www.psychiatry.org/News-room/News-Releases/APA-Poll-Mood-Changes-in-Winter",
    },
    {
      text: "Galima, S.V., Vogel, S.R., and Kowalski, A.W. 2020. Seasonal Affective Disorder: Common Questions and Answers. American Family Physician, 102(11), 668–672.",
      href: "https://www.aafp.org/pubs/afp/issues/2020/1201/p668.html",
    },
    {
      text: "National Library of Medicine. 2026. Seasonal Affective Disorder. MedlinePlus Medical Encyclopedia. National Institutes of Health.",
      href: "https://medlineplus.gov/ency/article/001532.htm",
    },
  ],
};
