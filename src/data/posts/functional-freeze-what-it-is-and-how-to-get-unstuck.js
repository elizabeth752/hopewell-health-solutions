// Hand-authored post (structured `sections` model).
// Source: HHS 2026Q4 Art. 29 — Functional Freeze: What It Is and How to Get Unstuck.
// Google Doc 1zfLs2KHmIKdx94NWZIsQaBu-irvWjNX-4mQjRpqDXow. Ground-up build.
//
// All 6 source citations fetch-verified against the specific claim each supports
// (docs/blog-post-standard.md §1), matching the source doc's own hyperlink targets:
//   [1] NIMH, Post-Traumatic Stress Disorder (nimh.nih.gov/health/publications/post-
//       traumatic-stress-disorder-ptsd) — fight-or-flight framing, feeling detached/"watching
//       from the outside," avoidance/numbness/detachment as PTSD symptoms, and the 3-month
//       onset / 1-month-plus-functional-impairment PTSD criteria. Confirmed verbatim.
//   [2] Rubin, D.C. and Bell, C.F. 2023, Memory (pubmed.ncbi.nlm.nih.gov/36933228/) — 371
//       sexually/physically assaulted adults, Duke University tonic-immobility study: becoming
//       unable to move while fully conscious, and more freezing during the assault linked to
//       more self-blame, anxiety, and depression afterward. Confirmed via abstract.
//   [3] National Center for PTSD, Common Reactions After Trauma (ptsd.va.gov/understand/
//       isitptsd/common_reactions.asp) — feeling numb, not able to feel love/joy, feeling
//       distant from others, and numbing with alcohol/drugs as common post-trauma reactions.
//       Confirmed verbatim.
//   [4] American Psychological Association. 2023 Work in America Survey (apa.org/pubs/
//       reports/work-in-america/2023-workplace-health-well-being) — 77% of U.S. workers
//       reporting work-related stress in the past month, and the 31%/26%/25% emotional-
//       exhaustion/low-motivation/withdrawal figures. Confirmed verbatim.
//   [5] Heath, N., Midkiff, M.F., Gerhart, J., et al. 2021, Psychotherapy Research (pubmed.
//       ncbi.nlm.nih.gov/33539233/) — 136 Rush University Medical Center outpatients, DBT
//       skills group study, each of the four skill modules (mindfulness, distress tolerance,
//       emotion regulation, interpersonal effectiveness) linked to independent improvements
//       in emotion regulation. Confirmed via abstract.
//   [6] National Center for PTSD, PTSD Treatment Basics (ptsd.va.gov/understand_tx/
//       tx_basics.asp) — CPT, EMDR, and PE as the three talk therapies with the most research
//       support for PTSD, and the trauma-informed, client-paced framing. Confirmed verbatim.
//
// Author: doc names Kristine A. Schlichting, PhD as suggested author
// (`kristine-a-schlichting-ph-d`, Director & Founder). Reviewer: not named in the doc, so
// followed this repo's own established pattern — every other post where Kristine is author
// uses Teesha Huertas, LCSW as reviewer (gray-area-drinking, cocaine-and-alcohol, co-
// occurring-disorders, college-drinking, and more — zero exceptions), so used
// `teesha-huertas-lcsw` here too.
//
// Hero image: Cristofer supplied "Functional Freeze What It Is and How to Get Unstuck.webp"
// directly (same precedent as the gray-area-drinking, cocaine-and-alcohol, co-occurring-
// disorders, and college-drinking posts — a Cristofer-supplied file is treated the same as a
// Drive-sourced one once it's in hand, no Drive "HHS - Articles Graphic Files" lookup needed).
// Source file was already exactly 1200x620, this site's hero convention — re-encoded straight
// across as WebP (quality 82), no crop needed. Saved at
// public/Assets/Blogs/functional-freeze-what-it-is-and-how-to-get-unstuck-hero.webp. Confirmed
// [slug].astro passes `post.heroImage` to `Base`'s `image` prop (og:image/twitter:image) and
// into the BlogPosting schema's `image` field, by reading the file directly.
//
// Cannibalization check: grepped every post under src/data/posts/ for freeze/numb/dissociat/
// "shut down"/"tonic immobility"/burnout overlap. Two real candidates, both read in full:
// trauma-is-a-trigger-word-how-to-calm-the-trauma-storms.js (old bodyHtml, 2024 — general
// grounding/breathing/self-compassion techniques for trauma triggers broadly, mentions
// "fight, flight, or freeze" once in passing, no functional-freeze thesis, no tonic-immobility
// research, no DBT-skills-by-module breakdown) and do-i-need-to-take-a-break-from-my-job-
// signs-of-job-burnout.js (old bodyHtml, 2025 — general job-burnout signs/causes/recovery
// piece, mentions "complete emotional shutdown" once as one burnout impact among several, no
// freeze-response science, no trauma-therapy angle). Neither treats "functional freeze" — the
// specific gap between capable-at-work and numb-at-home, its link to the body's freeze
// response, or CPT/EMDR/PE as the trauma-therapy answer — as its own thesis. Judged a genuine
// angle-split, not a merge case, matching the established pattern on this repo (gray-area-
// drinking vs. high-functioning-alcoholic): built the new, more narrowly-scoped post and added
// reciprocal cross-links instead of merging. Both older posts' own files were updated with one
// new reciprocal sentence/link back to this post (see their own file-top comments for the
// exact edit).
//
// Infographics: three new section-adjacent SVGs, each its own visual language (none reuse the
// gauge/checklist/comparison-card, staircase/bar-chart/pyramid, or cycle/grid/schedule shapes
// already used on the site's alcohol/co-occurring posts): (1) a 7-item two-column signs grid
// (numb/flat, work-then-shutdown, trouble starting simple tasks, losing interest, scrolling
// without feeling rested, watching your life instead of living it, brain fog/low motivation);
// (2) a three-branch "stress response" diagram (fight / flight / freeze branching from
// perceived danger, with the freeze branch continuing into a "functional freeze" callout box
// for when it runs long after the danger passes); (3) a five-step horizontal strip for getting
// unstuck (start with your body, shrink the first step, name what you feel, reach out to one
// person, notice numbing habits). All three rasterized to PNG at 2x and visually checked
// before shipping (feedback_rasterize_svg_before_shipping): confirmed the stress-response
// diagram's three branch lines connect to the correct icon/label pairs (no crossed leader
// lines) and that no path used `scale()` on already-final coordinates.
//
// Internal links (first occurrence only, every target verified to exist under src/pages/ on
// origin/main): /what-we-treat/trauma-ptsd/ · /post/trauma-is-a-trigger-word-how-to-calm-the-
// trauma-storms/ (companion piece) · /post/do-i-need-to-take-a-break-from-my-job-signs-of-job-
// burnout/ (companion piece) · /treatment-methods/dbt/ · /treatment-methods/emdr/ ·
// /programs/adult-mental-health-iop/ · /programs/womens-trauma-iop/ · /location/glastonbury-
// ct-2/ · /location/westbrook-ct/ · /admissions/ — 10 unique internal links (first-occurrence
// only, no duplicates), at the general 8-10 floor per feedback_blog_post_inlink_count.
//
// Compliance: no outcome/cure/success-rate claims, no admission/insurance guarantees, no
// best/leading/#1 claims. Nothing in the approved doc copy needed a compliance edit.
export default {
  slug: "functional-freeze-what-it-is-and-how-to-get-unstuck",
  title: "Functional Freeze: What It Is and How to Get Unstuck",
  metaTitle: "Functional Freeze: What It Is and How to Get Unstuck | Hopewell Health Solutions",
  metaDescription:
    "Getting through work but numb and stuck at home? Learn what functional freeze is, how it links to trauma and stress, and how to get unstuck.",
  category: "Trauma & PTSD",
  excerpt:
    "Functional freeze is a long-running version of the body's freeze response: you keep working and handling daily tasks while feeling numb or stuck inside. Learn how it ties to trauma and burnout, and practical ways to get unstuck.",
  heroImage: "/Assets/Blogs/functional-freeze-what-it-is-and-how-to-get-unstuck-hero.webp",
  heroAlt: "Two friends sitting together on porch steps, talking quietly over coffee",
  authorSlug: "kristine-a-schlichting-ph-d",
  reviewerSlug: "teesha-huertas-lcsw",
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  readingMinutes: 9,
  intro:
    "Functional freeze is a state where you keep working and handling daily tasks while feeling numb, flat, or stuck on the inside. You meet deadlines, answer messages, and show up for other people. At home, you may stare at your phone for hours, unable to start dinner, call a friend, or feel much of anything. Functional freeze is not a medical diagnosis. It is a plain-language term for a long-running version of the body's freeze response, and it is often tied to trauma and chronic stress. This article explains the freeze response, how it connects to trauma and burnout, and how to get out of functional freeze.",
  sections: [
    {
      id: "what-is-functional-freeze",
      h2: "What Is Functional Freeze?",
      blocks: [
        {
          p: "Functional freeze describes a gap between how you look from the outside and how you feel on the inside. Coworkers may see someone capable and calm. Inside, you feel shut down, foggy, or far away from your own life.",
        },
        {
          p: "Many people describe it as running on autopilot. You handle what is required and little else, and rest does not leave you feeling rested.",
        },
        { h3: "What Are the Signs of Functional Freeze?" },
        {
          p: "Signs vary from person to person. Common ones include:",
        },
        {
          ul: [
            "Feeling numb, flat, or disconnected from your emotions",
            "Doing what you must at work, then shutting down once you get home",
            "Trouble starting simple tasks, such as laundry, a shower, or a phone call",
            "Losing interest in hobbies, friends, or plans you used to enjoy",
            "Scrolling, watching TV, or lying in bed for long stretches without feeling rested",
            "Feeling like you are watching your life instead of living it",
            "Brain fog, low motivation, or a heavy, tired body",
          ],
        },
        {
          img: "/Assets/Blogs/functional-freeze-signs-grid.svg",
          alt: "A two-column grid of seven signs of functional freeze: feeling numb or flat, handling work then shutting down at home, trouble starting simple tasks, losing interest in hobbies or plans, scrolling or watching TV without feeling rested, feeling like you are watching your life, and brain fog or low motivation.",
        },
      ],
    },
    {
      id: "why-can-i-get-through-work-but-feel-numb-and-stuck-at-home",
      h2: "Why Can I Get Through Work but Feel Numb and Stuck at Home?",
      blocks: [
        {
          p: "Work gives you structure. There are deadlines, people waiting on you, and clear next steps. Those outside demands can carry you through the day even when your body feels shut down. At home, the structure falls away, and so does that push. The numbness that was there all day becomes easier to notice.",
        },
        {
          p: "Keeping up a capable front also takes energy. By the time you walk in the door, you may have little left for anything that is not required. Unanswered texts, a skipped workout, and dishes in the sink are common signs of a nervous system stuck in a protective state.",
        },
      ],
    },
    {
      id: "what-is-the-freeze-response",
      h2: "What Is the Freeze Response?",
      blocks: [
        {
          p: "When your brain senses danger, it sets off an automatic stress response. Most people know it as fight-or-flight, which helps the body avoid or respond to danger. Freeze is part of the same survival system. When fighting or running does not seem possible, the body may go still.",
        },
        {
          img: "/Assets/Blogs/functional-freeze-stress-response-branches.svg",
          alt: "A diagram showing the body's automatic stress response branching into three paths from perceived danger: fight, flight, and freeze, with the freeze branch continuing into a callout box describing functional freeze as what happens when the freeze response runs long after the danger has passed.",
        },
        {
          p: "Researchers call the most intense form of freezing tonic immobility. A Duke University study of 371 people who had been sexually or physically assaulted described it as becoming unable to move while staying fully conscious. People who froze more during the assault reported more self-blame, anxiety, and depression afterward.",
        },
        {
          p: "Freezing happens automatically, without a conscious decision. Knowing this can ease the self-blame many people carry about how they reacted.",
        },
        { h3: "What Is a Freeze Trauma Response?" },
        {
          p: "A freeze trauma response happens when the body stays in a shut-down, protective mode long after the danger has passed. The National Institute of Mental Health (NIMH) notes that some people feel detached after a dangerous event, as if they are watching from the outside. Symptoms of <a href=\"/what-we-treat/trauma-ptsd/\">post-traumatic stress disorder (PTSD)</a> can include avoiding thoughts and feelings tied to the trauma, feeling emotionally numb, and feeling detached from friends or family.",
        },
        {
          p: "The U.S. Department of Veterans Affairs (VA) National Center for PTSD lists feeling numb, not being able to feel love or joy, and feeling distant from others among common reactions after trauma. These reactions closely match how people describe functional freeze.",
        },
        {
          p: "Trauma reactions do not always appear right away. PTSD symptoms usually begin within 3 months of a traumatic event, and sometimes they emerge later. To count as PTSD, symptoms must last longer than a month and get in the way of daily life, such as relationships or work.",
        },
      ],
    },
    {
      id: "how-do-chronic-stress-and-burnout-lead-to-functional-freeze",
      h2: "How Do Chronic Stress and Burnout Lead to Functional Freeze?",
      blocks: [
        {
          p: "Functional freeze does not always start with one traumatic event. Months or years of stress without real recovery can wear the body down too. Long hours, caregiving, money worries, and a demanding job can all keep your stress response switched on.",
        },
        {
          p: "Work stress is common. In the American Psychological Association (APA) 2023 Work in America survey, 77% of U.S. workers reported work-related stress in the past month. Many reported effects linked to <a href=\"/post/do-i-need-to-take-a-break-from-my-job-signs-of-job-burnout/\">burnout</a>, including emotional exhaustion (31%), low motivation to do their best (26%), and wanting to keep to themselves (25%). These overlap closely with functional freeze.",
        },
        { h3: "Is It Functional Freeze, Burnout, or Depression?" },
        {
          p: "Burnout usually centers on work stress. Depression and PTSD are health conditions that a licensed clinician can diagnose. Functional freeze can show up alongside any of them. A clinician can look at what you feel, how long it has lasted, and what came before it, then help you find the right care.",
        },
      ],
    },
    {
      id: "how-to-get-out-of-functional-freeze",
      h2: "How to Get Out of Functional Freeze",
      blocks: [
        {
          p: "Getting unstuck usually starts small. The goal is to send your body signals of safety, then rebuild energy and connection one step at a time.",
        },
        { h3: "Start With Your Body" },
        {
          p: "Freeze is a body state, so steps that involve your body are a practical place to start. Stand up and stretch, take a short walk, or breathe slowly with an exhale that is longer than your inhale. Grounding also helps. Name five things you can see, four you can hear, and three you can touch to bring your attention back to the room.",
        },
        { h3: "Make the First Step Very Small" },
        {
          p: "When a whole task feels impossible, shrink it. Instead of cleaning the kitchen, wash one plate. Instead of answering every message, reply to one person. Each small action shows your brain that you can move, and momentum can build from there.",
        },
        { h3: "Name What You Feel" },
        {
          p: "Numbness can make emotions hard to find. Check in a few times a day and ask, “What am I feeling right now, even a little?” Words like tired, tense, sad, or empty all count. Noticing and naming emotions is part of the skills taught in <a href=\"/treatment-methods/dbt/\">dialectical behavior therapy (DBT)</a>.",
        },
        { h3: "Reach Out to One Person" },
        {
          p: "Freeze tends to pull people inward. A short text, a walk with a friend, or quiet time with someone you trust can help your nervous system feel safer. Time with a calm, caring person is a good start.",
        },
        { h3: "Notice Numbing Habits" },
        {
          p: "When feelings are hard to face, it is easy to numb them further. The VA notes that drinking or using drugs to numb difficult thoughts, feelings, and memories after trauma is common, and that it can lead to more problems. Hours of scrolling or TV can serve a similar purpose. If you notice these patterns growing, share that with a clinician.",
        },
        {
          img: "/Assets/Blogs/functional-freeze-unstuck-steps.svg",
          alt: "A five-step horizontal strip for getting out of functional freeze: start with your body, make the first step very small, name what you feel, reach out to one person, and notice numbing habits.",
        },
      ],
    },
    {
      id: "how-do-dbt-skills-help-with-functional-freeze",
      h2: "How Do DBT Skills Help With Functional Freeze?",
      blocks: [
        {
          p: "DBT is a skills-based therapy. It teaches four sets of skills: mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness.",
        },
        {
          p: "For functional freeze, these skills give you a plan for the moments when you shut down. Mindfulness brings you back to the present. Distress tolerance helps you ride out a wave of overwhelm without numbing out. Emotion regulation helps you understand your feelings and change the ones that keep you stuck.",
        },
        {
          p: "Research supports DBT skills across many conditions. In a study at Rush University Medical Center in Chicago, 136 outpatients with a range of mental health conditions took part in a DBT skills group. Each of the four skill modules was linked to improvements in emotion regulation.",
        },
      ],
    },
    {
      id: "how-does-trauma-therapy-help",
      h2: "How Does Trauma Therapy Help?",
      blocks: [
        {
          p: "When functional freeze is rooted in trauma, skills are often one part of care. Trauma-focused therapy works with the traumatic experience itself and what it means to you. The VA National Center for PTSD names three talk therapies with the most research support for PTSD:",
        },
        {
          ul: [
            "<strong>Cognitive processing therapy (CPT)</strong> helps you work through stuck thoughts about the trauma, such as blaming yourself for what happened.",
            "<strong><a href=\"/treatment-methods/emdr/\">Eye movement desensitization and reprocessing (EMDR)</a></strong> helps your brain process painful memories so they feel less intense.",
            "<strong>Prolonged exposure (PE)</strong> helps you slowly face memories and situations you have been avoiding until they feel less frightening.",
          ],
        },
        {
          p: "With any of these therapies, a trauma-informed therapist lets you set the pace and builds safety and coping skills before you work on the trauma itself.",
        },
      ],
    },
    {
      id: "when-should-you-get-help-for-functional-freeze",
      h2: "When Should You Get Help for Functional Freeze?",
      blocks: [
        {
          p: "Reach out to a mental health professional if:",
        },
        {
          ul: [
            "Numbness or shutting down has lasted for weeks and is not easing",
            "Your work, relationships, or health are starting to suffer",
            "You rely on alcohol, drugs, or other habits to get through the day",
            "You have lived through trauma and feel stuck in reactions you cannot shake",
            "Self-help steps have not made a difference",
          ],
        },
        {
          p: "If you are having thoughts of harming yourself, <a href=\"https://988lifeline.org/\" target=\"_blank\" rel=\"noopener noreferrer\">call or text 988</a> to reach the 988 Suicide &amp; Crisis Lifeline at any time. In an emergency, call 911. For more on grounding and calming trauma responses in the moment, see our guide to <a href=\"/post/trauma-is-a-trigger-word-how-to-calm-the-trauma-storms/\">calming the trauma storms</a>.",
        },
      ],
    },
    {
      id: "what-does-treatment-include",
      h2: "What Does Treatment Include?",
      blocks: [
        {
          p: "Care starts with an assessment. A clinician will ask about your symptoms, your history of stress or trauma, and how you are sleeping, working, and connecting with others.",
        },
        {
          p: "At Hopewell Health Solutions, our therapists offer individual therapy in person and by telehealth. For trauma and PTSD, our clinicians use EMDR, CPT, and trauma-focused cognitive behavioral therapy. Skills from DBT are part of care across our programs.",
        },
        {
          p: "When weekly therapy is not enough, our <a href=\"/programs/adult-mental-health-iop/\">Adult Mental Health IOP</a> offers structured, DBT-based group care in <a href=\"/location/glastonbury-ct-2/\">Glastonbury</a> and <a href=\"/location/westbrook-ct/\">Westbrook</a>. Our <a href=\"/programs/womens-trauma-iop/\">Women's Trauma IOP</a> is a women-only, trauma-informed program at our Downtown Glastonbury office. In Westbrook, our Women's Wellness IOP offers a women-only morning group for women dealing with stress, anxiety, and mood changes.",
        },
        {
          p: "To get started, <a href=\"/admissions/\">contact our admissions team</a> at (860) 735-1448, and our team will verify your insurance benefits at no cost before your first appointment.",
        },
      ],
    },
    {
      id: "what-matters-most",
      h2: "What Matters Most",
      blocks: [
        {
          ul: [
            "Functional freeze means getting through daily tasks while feeling numb, flat, or stuck inside.",
            "It is not a diagnosis. It describes a long-running form of the body's freeze response.",
            "Trauma and chronic stress are common roots of functional freeze.",
            "Small body-based steps, DBT skills, and trauma therapy can help you get unstuck.",
            "Reach out for help if the numbness lasts or affects your life. Call or text 988 in a crisis.",
          ],
        },
      ],
    },
    {
      id: "there-is-hope-to-heal",
      h2: "There Is Hope to Heal",
      blocks: [
        {
          p: "Hopewell Health Solutions provides outpatient mental health and psychiatric care from six Connecticut offices in Glastonbury, South Glastonbury, West Hartford, East Hampton, and Westbrook, plus telehealth statewide.",
        },
        {
          p: "More than 50 licensed clinicians, prescribers, psychologists, and therapists work with us, and we have been a Joint Commission accredited practice serving Connecticut clients since 2013.",
        },
        {
          p: "Whether you are asking for yourself or for someone you love, admissions will walk you through the next step.",
        },
        {
          p: "Call (860) 735-1448.",
        },
      ],
    },
  ],
  sources: [
    {
      text: "National Institute of Mental Health. 2023. Post-Traumatic Stress Disorder. National Institute of Mental Health, NIH Publication No. 23-MH-8124.",
      href: "https://www.nimh.nih.gov/health/publications/post-traumatic-stress-disorder-ptsd",
    },
    {
      text: "Rubin, D.C. and Bell, C.F. 2023. Tonic Immobility (Freezing) During Sexual and Physical Assaults Produces Stronger Memory Effects Than Other Characteristics of the Assaults. Memory, 31(5), 678–688.",
      href: "https://pubmed.ncbi.nlm.nih.gov/36933228/",
    },
    {
      text: "National Center for PTSD. 2026. Common Reactions After Trauma. U.S. Department of Veterans Affairs.",
      href: "https://www.ptsd.va.gov/understand/isitptsd/common_reactions.asp",
    },
    {
      text: "American Psychological Association. 2023. 2023 Work in America Survey: Workplaces as Engines of Psychological Health and Well-Being. American Psychological Association.",
      href: "https://www.apa.org/pubs/reports/work-in-america/2023-workplace-health-well-being",
    },
    {
      text: "Heath, N., Midkiff, M.F., Gerhart, J., et al. 2021. Group-Based DBT Skills Training Modules Are Linked to Independent and Additive Improvements in Emotion Regulation in a Heterogeneous Outpatient Sample. Psychotherapy Research, 31(8), 1001–1011.",
      href: "https://pubmed.ncbi.nlm.nih.gov/33539233/",
    },
    {
      text: "National Center for PTSD. 2026. PTSD Treatment Basics. U.S. Department of Veterans Affairs.",
      href: "https://www.ptsd.va.gov/understand_tx/tx_basics.asp",
    },
  ],
};
