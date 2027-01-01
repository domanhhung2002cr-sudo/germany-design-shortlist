/* ==========================================================================
   DE // M.A. DESIGN SHORTLIST 2026 — Interactive Atlas Application
   Plain Vanilla JS + D3.js v7 + TopoJSON Client v3
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "de_design_shortlist_edits_v1";
  const PLAYBOOK_STORAGE_KEY = "de_design_playbook_checks_v1";

  const PLAYBOOK_DATA = {
    tracks: [
      {
        id: "track-a",
        cls: "track-a",
        label: "TRACK A // UNI-ASSIST VPD & DUAL-PATH",
        fee: "€75 first + €30 add'l",
        desc: "Submit degree + transcripts + APS on uni-assist 6–8 weeks ahead. For KISD, do NOT upload your portfolio to uni-assist — upload it to TH Köln CaMS.",
        schools: [
          { id: "tha-augsburg", label: "TH Augsburg" },
          { id: "th-koeln-kisd", label: "TH Köln (KISD)" },
          { id: "bauhaus-weimar", label: "Bauhaus Weimar" },
          { id: "haw-hamburg", label: "HAW Hamburg" },
          { id: "hsbi-bielefeld", label: "HSBI Bielefeld" }
        ]
      },
      {
        id: "track-b",
        cls: "track-b",
        label: "TRACK B // STUDIENKOLLEG KONSTANZ",
        fee: "FREE (BW State)",
        desc: "Send foreign degree documents to the Foreign Studies Commission of Baden-Württemberg 2–3 months before May 15 / Nov 15, then apply directly to HfG.",
        schools: [
          { id: "hfg-schwaebisch-gmuend", label: "HfG Gmünd" }
        ]
      },
      {
        id: "track-c",
        cls: "track-c",
        label: "TRACK C // DIRECT UNIVERSITY PORTALS",
        fee: "Direct Upload",
        desc: "Upload academic credentials, APS & portfolio directly via the university's portals (Pforzheim uses 2 portals for MACD; HM uses HM Portal + NINE).",
        schools: [
          { id: "hs-pforzheim", courseIndex: 0, label: "Pforzheim MACD" },
          { id: "hs-pforzheim", courseIndex: 1, label: "Pforzheim MCM" },
          { id: "hm-muenchen", label: "HM München (verify VPD: TBD)" },
          { id: "hs-hannover", label: "HS Hannover (verify route: TBD)" }
        ]
      }
    ],
    phases: [
      {
        id: "phase-0",
        eyebrow: "PHASE 0 // JAN – MAR 2027",
        title: "Eligibility Audit & TBD Verification",
        defaultOpen: true,
        tasks: [
          {
            id: "p0-ects",
            title: "Verify Bachelor's ECTS equivalence (180 vs. 210 vs. 240 CP)",
            detail: "180 ECTS direct: Weimar, Pforzheim MACD, KISD. 210 ECTS ideal (180 bridgeable): HfG Gmünd, TH Augsburg, HM (>=18-wk practical catch-up). 240 CP: HS Hannover (180/210 bridgeable with >=4 mo work experience)."
          },
          {
            id: "p0-gpa",
            title: "Convert GPA using Modified Bavarian Formula",
            detail: "Check thresholds: Pforzheim MCM (<=2.5 Design / <=2.0 Business), HM München (<=2.5), Pforzheim MACD (above-average GPA)."
          },
          {
            id: "p0-tbd-emails",
            title: "Email admissions offices to clear remaining TBD items",
            detail: "Confirm: exact German cert for Hannover/HSBI/THA; uni-assist VPD route for Hannover & HM Design; APS at Studienkolleg Konstanz for Vietnam; portfolio requirement for Pforzheim MCM."
          },
          {
            id: "p0-intake",
            title: "Lock in WiSe 2028/29 (Oct 2028) + SoSe 2029 (Mar 2029) strategy",
            detail: "WiSe 2028/29 covers 9 of 10 programs (apply Jan – Jul 2028). SoSe 2029 covers HM München (Nov 15, 2028 – Jan 15, 2029) plus backup intakes at HfG Gmünd & HSBI."
          }
        ]
      },
      {
        id: "phase-1",
        eyebrow: "PHASE 1 // MAR – SEP 2027",
        title: "Core Gatekeepers (APS + Language Exams)",
        defaultOpen: true,
        tasks: [
          {
            id: "p1-aps",
            title: "Apply for APS Certificate (Vietnam) early in 2027",
            detail: "Critical bottleneck: uni-assist will not process Vietnamese degrees without APS, and APS is required for Pforzheim & student visa."
          },
          {
            id: "p1-german",
            title: "Pass German C1 exam (TestDaF TDN 4 / DSH-2 / telc C1 Hochschule)",
            detail: "Aim for TestDaF >16 (all 4s) or DSH-2 by Sep 2027 — covers Weimar, HAW, Pforzheim MACD & MCM, HfG Gmünd, and HM simultaneously."
          },
          {
            id: "p1-english",
            title: "Complete English test (TOEFL iBT >= 72 or IELTS)",
            detail: "Mandatory for 100% English-taught TH Köln (KISD); English B2 also required alongside German C1 for Pforzheim MCM."
          },
          {
            id: "p1-translations",
            title: "Prepare certified EN/DE translations & copies",
            detail: "High school diploma, Bachelor's degree certificate, and full Transcript of Records showing credits and grades."
          }
        ]
      },
      {
        id: "phase-2",
        eyebrow: "PHASE 2 // Q2 & OCT – NOV 2027",
        title: "Full Scholarship Wave (DAAD for Oct 2028 Start)",
        defaultOpen: false,
        tasks: [
          {
            id: "p2-daad-portal",
            title: "Check DAAD Q2 2027 call & apply Autumn 2027 (~Oct – Nov 2027)",
            detail: "DAAD Study Scholarship (Fine Art, Design, Visual Comm & Film): €992/mo + insurance + €460/yr study allowance + travel for Oct 2028 start (exact 2027 deadline published Q2 2027 on daad.de: TBD). Waives blocked account & enables BW LHGebG tuition exemption."
          },
          {
            id: "p2-daad-media",
            title: "Upload curated portfolio to DAAD Media Database (Autumn 2027)",
            detail: "After registering in the DAAD portal, upload work samples via the Media Database link per discipline guidelines."
          },
          {
            id: "p2-foundations",
            title: "Optional: Check German Begabtenförderwerke deadlines (Autumn 2027)",
            detail: "Heinrich-Böll, Friedrich-Ebert, Konrad-Adenauer, Rosa-Luxemburg (~€992/mo + study allowance; strong German & civic engagement required)."
          }
        ]
      },
      {
        id: "phase-3",
        eyebrow: "PHASE 3 // NOV 2027 – JAN 2028",
        title: "Master Asset Kit & Tailored Materials",
        defaultOpen: false,
        tasks: [
          {
            id: "p3-core-docs",
            title: "Assemble reusable core PDFs (CV DE + EN, transcripts, work proofs)",
            detail: "Include employment/internship letters if bridging <240 CP for HS Hannover or <210 ECTS for HM München."
          },
          {
            id: "p3-rec-letters",
            title: "Secure 1–2 academic / professional recommendation letters",
            detail: "Mandatory for TH Köln (KISD) and HS Pforzheim MACD; helpful supporting document for HS Hannover."
          },
          {
            id: "p3-portfolio",
            title: "Build modular Master Design Portfolio",
            detail: "Clearly state design problem, audience, process, theory & your exact individual contribution per project (covers Weimar, HAW authorship & KISD)."
          },
          {
            id: "p3-outlines",
            title: "Draft school-specific Project Outlines / Exposés / Intent Letters",
            detail: "Weimar topic outline · Hannover thesis synopsis · HSBI Exposé · HfG Gmünd Projektskizze (2–3 pp, max 500 words) · HAW signed Statement of Authorship · KISD English Letter of Intent."
          },
          {
            id: "p3-consult",
            title: "Optional: Book free HS Hannover Zoom portfolio consultation (Nov–Dec 2027)",
            detail: "Get direct German faculty feedback ahead of the Jan–Jul 2028 submission sprint."
          }
        ]
      },
      {
        id: "phase-4",
        eyebrow: "PHASE 4 // JAN – FEB 2028 (6–8 WKS LEAD TIME)",
        title: "Credential Verification Routing (WiSe 2028/29)",
        defaultOpen: false,
        tasks: [
          {
            id: "p4-vpd-batch",
            title: "Submit Track A uni-assist VPDs early (Jan – early Feb 2028)",
            detail: "Prioritize TH Augsburg (due Apr 15, 2028), TH Köln KISD (Mar 31, 2028), Weimar (Mar 31, 2028), HAW Hamburg, and HSBI Bielefeld. Allow 4–8 weeks."
          },
          {
            id: "p4-konstanz",
            title: "Send HfG Schwäbisch Gmünd docs to Studienkolleg Konstanz (Feb – Mar 2028)",
            detail: "Free BW state credential recognition — send 2–3 months before May 15, 2028 (or Aug–Sep 2028 for SoSe 2029)."
          }
        ]
      },
      {
        id: "phase-5",
        eyebrow: "PHASE 5 // JAN 2028 – JAN 2029",
        title: "WiSe 2028/29 + SoSe 2029 Submissions & Deutschlandstipendium",
        defaultOpen: false,
        tasks: [
          {
            id: "p5-mar",
            title: "March 2028: HS Hannover (Mar 15), Weimar (Mar 31), KISD uni-assist (Mar 31)",
            detail: "Watch Hannover's international March 15, 2028 deadline (5 weeks earlier than domestic April 19). Also opens HSBI Studienfonds OWL Deutschlandstipendium (Mar 15 – May 5, 2028)."
          },
          {
            id: "p5-apr",
            title: "April 2028: TH Augsburg (Apr 15), Pforzheim MACD (Apr 30), KISD CaMS (~Apr 30)",
            detail: "MACD uses 2 separate portals on desktop with strict Ausschlussfrist cut-off; upload KISD portfolio only to CaMS."
          },
          {
            id: "p5-may",
            title: "May 2028: HAW Portfolio (~early May, TBD) & HfG Gmünd WiSe (May 15, 2028)",
            detail: "Also check Deutschlandstipendium windows for HsH (Spring 2028), Pforzheim (Spring/Summer 2028), HfG Gmünd (~May/Jun 2028) & THA (~May/Jun 2028)."
          },
          {
            id: "p5-jun-jul",
            title: "Jun–Jul 2028: HAW Interviews, Pforzheim MCM & HSBI Reg (Jun 15), myHAW/HSBI (Jul 15), THA Exam (Jul)",
            detail: "Complete Step 2 formal enrollments with VPD + passed aptitude proofs; apply TH Köln Deutschlandstipendium (~Mid-Aug – Mid-Sep 2028)."
          },
          {
            id: "p5-hm",
            title: "SoSe 2029 Wave (Nov 2028 – Jan 2029): HM München (Nov 15 – Jan 15), HfG (Nov 15/18), HSBI (Dec 15 / Jan 15)",
            detail: "For HM München: submit HM Portal + NINE portfolio by Jan 15, 2029 (interview ~Jan–Feb 2029, enroll Mar 2029). Apply HM Deutschlandstipendium late Apr – mid-May 2029."
          }
        ]
      },
      {
        id: "phase-6",
        eyebrow: "PHASE 6 // JUL – SEP 2028 (WISE) · FEB – MAR 2029 (SOSE)",
        title: "Enrollment, Finance, Housing, Visa & Enrolled Scholarships",
        defaultOpen: false,
        tasks: [
          {
            id: "p6-finance",
            title: "Finalize financial proof (DAAD Award Letter OR €11,904 Sperrkonto)",
            detail: "If enrolling in BW (€1,500/sem) or Munich (€700/sem), request LHGebG / § 8 tuition exemption with DAAD letter or add tuition proof."
          },
          {
            id: "p6-housing",
            title: "Apply to Studierendenwerk dorms immediately upon admission",
            detail: "Dorm waitlists move slowly — apply the same week your Zulassungsbescheid arrives."
          },
          {
            id: "p6-visa-enroll",
            title: "Arrange health insurance (~€140–€145/mo), German student visa & enrollment",
            detail: "Pay semester contribution (€97–€460), enroll (Immatrikulation), and track post-enrollment Deutschlandstipendium calls: HAW (Dec 1–31, 2028), Weimar (Nov/Dec 2028 – Jan 15, 2029), HM (late Apr – mid-May 2029)."
          }
        ]
      }
    ],
    calendar: [
      {
        date: "Q2 2027 (CHECK LIVE)",
        level: "early",
        action: "DAAD publishes exact Autumn 2027 deadline for Vietnam (for Oct 2028 start) on daad.de. Finish APS & German C1 by Sep 2027.",
        schools: []
      },
      {
        date: "OCT – NOV 2027",
        level: "urgent",
        action: "DAAD Study Scholarship (Fine Art, Design, Visual Comm & Film) application + Media Database portfolio upload (for Oct 2028 WiSe 2028/29).",
        schools: []
      },
      {
        date: "JAN – EARLY FEB 2028",
        level: "early",
        action: "Submit uni-assist VPD requests (6–8 wks lead time) + send HfG Gmünd docs to Studienkolleg Konstanz.",
        schools: [
          { id: "tha-augsburg", label: "TH Augsburg" },
          { id: "haw-hamburg", label: "HAW Hamburg" },
          { id: "hfg-schwaebisch-gmuend", label: "HfG Gmünd" }
        ]
      },
      {
        date: "JAN 1 – MAR 15, 2028",
        level: "urgent",
        action: "HS Hannover international deadline (5 weeks earlier than domestic April 19, 2028!).",
        schools: [{ id: "hs-hannover", label: "HS Hannover" }]
      },
      {
        date: "MID-FEB – MAR 31, 2028",
        level: "urgent",
        action: "Bauhaus Weimar (CampusPortal + uni-assist) & KISD uni-assist academic submission. HSBI Studienfonds OWL Deutschlandstipendium opens Mar 15 – May 5, 2028.",
        schools: [
          { id: "bauhaus-weimar", label: "Bauhaus Weimar" },
          { id: "th-koeln-kisd", label: "TH Köln (KISD)" },
          { id: "hsbi-bielefeld", label: "HSBI (Stipendium)" }
        ]
      },
      {
        date: "MAR 5 – APR 15, 2028",
        level: "urgent",
        action: "TH Augsburg Stage 1 upload (VPD + Portfolio + CV + Letter of Application).",
        schools: [{ id: "tha-augsburg", label: "TH Augsburg" }]
      },
      {
        date: "APR 15 – APR 30, 2028",
        level: "urgent",
        action: "Pforzheim MACD hard cut-off across 2 portals (desktop) & KISD CaMS portfolio upload (~Apr 30, 2028).",
        schools: [
          { id: "hs-pforzheim", courseIndex: 0, label: "Pforzheim MACD" },
          { id: "th-koeln-kisd", label: "TH Köln (KISD)" }
        ]
      },
      {
        date: "MAY 2028 (~EARLY MAY & MAY 15)",
        level: "early",
        action: "HAW Hamburg Step 1 portfolio (~early May 2028, TBD; 2027 ref: May 4) & HfG Gmünd WiSe 2028/29 deadline (May 15, 2028). Check HsH/Pforzheim/HfG/THA Deutschlandstipendium calls (Spring–Jun 2028, TBD).",
        schools: [
          { id: "haw-hamburg", label: "HAW Hamburg" },
          { id: "hfg-schwaebisch-gmuend", label: "HfG Gmünd" }
        ]
      },
      {
        date: "JUN 1 – JUL 15, 2028 & JUL 2028",
        level: "normal",
        action: "HAW Interviews (~early Jun, TBD), Pforzheim MCM & HSBI Step 1 Reg (Jun 15), myHAW & HSBI Step 2 (Jul 15), THA Colloquium (Jul 2028).",
        schools: [
          { id: "hs-pforzheim", courseIndex: 1, label: "Pforzheim MCM" },
          { id: "hsbi-bielefeld", label: "HSBI Bielefeld" },
          { id: "haw-hamburg", label: "HAW Hamburg" },
          { id: "tha-augsburg", label: "TH Augsburg" }
        ]
      },
      {
        date: "MID-AUG – SEP 2028",
        level: "normal",
        action: "TH Köln Deutschlandstipendium (~Mid-Aug – Mid-Sep 2028, TBD). WiSe 2028/29 enrollment, visa & relocation for Oct 2028!",
        schools: [{ id: "th-koeln-kisd", label: "TH Köln (KISD)" }]
      },
      {
        date: "NOV 15, 2028 – JAN 15, 2029 (SOSE 2029)",
        level: "urgent",
        action: "HM München SoSe 2029 (HM Portal + NINE by Jan 15, 2029) + backup SoSe 2029 intakes: HfG Gmünd (Nov 15/18, 2028) & HSBI (Dec 15 / Jan 15). Also enrolled Deutschlandstipendium: HAW (Dec 1–31, 2028) & Weimar (by Jan 15, 2029).",
        schools: [
          { id: "hm-muenchen", label: "HM München (SoSe 29)" },
          { id: "hfg-schwaebisch-gmuend", label: "HfG Gmünd (SoSe 29)" },
          { id: "hsbi-bielefeld", label: "HSBI (SoSe 29)" }
        ]
      },
      {
        date: "MAR – MAY 2029 (SOSE 2029 START)",
        level: "normal",
        action: "SoSe 2029 classes start (~Mar 2029). Apply HM Deutschlandstipendium (late Apr – mid-May 2029, TBD).",
        schools: [{ id: "hm-muenchen", label: "HM München" }]
      }
    ],
    matrix: [
      { id: "th-koeln-kisd", courseIndex: 0, priority: "wishlist", name: "★ TH Köln (KISD) · Integrated Design", aps: "Yes", verify: "uni-assist + CaMS", lang: "EN (IELTS >=6.0 / TOEFL >=72)", portfolio: "Yes (CaMS only)", outline: "In Letter of Intent", motivation: "Letter of Intent", rec: "Yes (>=1)", exam: "Verify (TBD)" },
      { id: "bauhaus-weimar", courseIndex: 0, priority: "wishlist", name: "★ Bauhaus Weimar · Visual Comm", aps: "Yes", verify: "uni-assist", lang: "DE (DSH-2 / TestDaF 4)", portfolio: "Yes", outline: "Yes (Topic Outline)", motivation: "—", rec: "—", exam: "Aptitude Test" },
      { id: "hs-pforzheim", courseIndex: 0, priority: "wishlist", name: "★ HS Pforzheim · MACD", aps: "Yes", verify: "Direct (2 portals)", lang: "DE (DSH-2 / TestDaF >16 / C2)", portfolio: "Yes (2nd portal)", outline: "—", motivation: "Verify (TBD)", rec: "Yes", exam: "Internal Test" },
      { id: "hs-pforzheim", courseIndex: 1, priority: "wishlist", name: "★ HS Pforzheim · MCM", aps: "Yes", verify: "Direct (campus)", lang: "DE C1 + EN B2", portfolio: "Verify (TBD)", outline: "—", motivation: "Yes", rec: "—", exam: "Verify (TBD)" },
      { id: "hfg-schwaebisch-gmuend", courseIndex: 0, priority: "wishlist", name: "★ HfG Gmünd · Strategic Design", aps: "Verify (TBD)", verify: "Studienkolleg Konstanz", lang: "DE (DSH-2 / TestDaF 4)", portfolio: "Yes", outline: "Yes (<=500w Skizze)", motivation: "Optional (1 A4)", rec: "—", exam: "Interview (~3 wks)" },
      { id: "hm-muenchen", courseIndex: 0, priority: "wishlist", name: "★ HM München · Design Research (SoSe 29)", aps: "Verify (TBD)", verify: "Verify VPD (TBD)", lang: "DE (DSH-2 / TestDaF-3)", portfolio: "Yes (via NINE)", outline: "—", motivation: "—", rec: "—", exam: "Interview" },
      { id: "hs-hannover", courseIndex: 0, priority: "backup", name: "HS Hannover · Design & Media", aps: "Yes", verify: "Verify uni-assist (TBD)", lang: "DE (TBD)", portfolio: "Yes", outline: "Yes (Thesis Synopsis)", motivation: "Yes", rec: "Optional", exam: "NC Faculty Review" },
      { id: "tha-augsburg", courseIndex: 0, priority: "backup", name: "TH Augsburg · Identity Design", aps: "Yes", verify: "uni-assist VPD", lang: "DE (TBD)", portfolio: "Yes", outline: "—", motivation: "Yes (Bewerbung)", rec: "—", exam: "Colloquium (July)" },
      { id: "haw-hamburg", courseIndex: 0, priority: "backup", name: "HAW Hamburg · Comm Design", aps: "Yes", verify: "uni-assist VPD", lang: "DE C1", portfolio: "Yes (+ Authorship)", outline: "In Letter of Intent", motivation: "Letter of Intent", rec: "—", exam: "Interviews (~Jun)" },
      { id: "hsbi-bielefeld", courseIndex: 0, priority: "backup", name: "HSBI Bielefeld · Design", aps: "Yes", verify: "uni-assist VPD", lang: "DE (TBD)", portfolio: "Yes", outline: "Yes (Exposé)", motivation: "Yes", rec: "—", exam: "Feststellungsverfahren" }
    ],
    ieltsPlan: {
      eyebrow: "ENGLISH SPRINT // FEB – APR 2027 (8 WEEKS · 8–10 HRS/WK)",
      title: "IELTS Academic: Band 7.5 – 8.0 Plan",
      callout: "Leverage your EF SET C2 Listening & Reading (8.5–9.0) — focus 60% of prep on Writing (7.0–7.5) & Speaking (7.5). Taking IELTS in Mar–Apr 2027 keeps the 2-year validity alive through Spring 2029 (covers DAAD, ★ KISD, ★ Pforzheim MCM & SoSe 2029) before German hits B1–C1!",
      bands: [
        { k: "Listening", v: "8.5–9.0" },
        { k: "Reading", v: "8.5–9.0" },
        { k: "Speaking", v: "7.5" },
        { k: "Writing", v: "7.0–7.5" }
      ],
      tasks: [
        {
          id: "ielts-w1",
          tag: "WEEK 1",
          title: "Take timed Computer-Delivered Academic diagnostic + study Band 7–8 rubric",
          detail: "Use Cambridge IELTS 17–19; benchmark exact Writing Task 1/2 & Speaking weaknesses against official public descriptors."
        },
        {
          id: "ielts-w2-3",
          tag: "WEEKS 2–3",
          title: "Master Writing Task 1 (18m) & Task 2 (38m) structures",
          detail: "Cover all Task 1 visuals (charts, processes, maps) and Task 2 essay archetypes. Write 3 timed essays/week with qualified Band 8 feedback."
        },
        {
          id: "ielts-w4-5",
          tag: "WEEKS 4–5",
          title: "Speaking Part 2/3 fluency + Writing precision drill",
          detail: "Record 15 mins/day of 2-min Part 2 design/culture cue cards & abstract Part 3 follow-ups; fix recurring Writing cohesion/grammar habits."
        },
        {
          id: "ielts-w6-7",
          tag: "WEEKS 6–7",
          title: "Run 4 full timed computer-delivered mocks (2/week)",
          detail: "Eliminate Reading True/False/Not Given traps and Listening Part 3/4 distractors to lock in 8.5+ on both."
        },
        {
          id: "ielts-w8",
          tag: "WEEK 8 · MAR/APR 2027",
          title: "Sit official Computer-Delivered IELTS Academic (BC or IDP Vietnam)",
          detail: "Results arrive in 1–5 days. Target Overall Band 7.5 – 8.0 (valid until Mar–Apr 2029)."
        }
      ]
    },
    germanPlan: {
      eyebrow: "GERMAN ROADMAP // JAN 2027 → OCT 2028 (15–20 HRS/WK · 800–1,000 HRS)",
      title: "A0 → TestDaF TDN 4×4 / DSH-2 Plan",
      callout: "Digital TestDaF runs 6–8 dates/yr with ~3-week results (vs. 6 wks paper), but Goethe Hanoi/HCMC has ~30 seats/session — register the day seats open! Safety net: ★ KISD needs 0 German, ★ Weimar allows a prep path, and ★ HfG SoSe 2029 / ★ HM SoSe 2029 give you 22–24 full months.",
      tasks: [
        {
          id: "de-a1-a2",
          tag: "JAN – MAR 2027",
          title: "Complete A1 → A2 foundation (12–15 hrs/wk alongside IELTS)",
          detail: "Intensive Goethe-Institut / structured course + DW Nicos Weg + Anki core 1,500 words (cases, modal verbs, Perfekt/Präteritum, Nebensätze)."
        },
        {
          id: "de-b1",
          tag: "APR – JUN 2027",
          title: "Go all-in on B1 (18–20 hrs/wk once IELTS is done)",
          detail: "Intensive B1 course + 30 min/day Easy German / DW Top-Thema + 2×/wk 1-on-1 tutor. Pass Goethe B1 mock >= 80%."
        },
        {
          id: "de-b2",
          tag: "JUL – OCT 2027",
          title: "Build solid B2 across all 4 skills (18–20 hrs/wk)",
          detail: "Aspekte neu B2 / Sicher! B2 + read German design media (PAGE, Slanted, Form) + 2 structured essays/week with tutor corrections."
        },
        {
          id: "de-c1-drill",
          tag: "NOV 2027 – JAN 2028",
          title: "C1 core + Digital TestDaF exam simulation (20 hrs/wk)",
          detail: "Mit Erfolg zum digitalen TestDaF + official testdaf.de model exams (fast reading, graph description, timed computer speaking)."
        },
        {
          id: "de-exam1",
          tag: "JAN – MAR 2028",
          title: "Sit Digital TestDaF Attempt #1 (~3-week results)",
          detail: "Target TDN 4×4 (and >16 for ★ Pforzheim MACD). Covers ★ Weimar (Mar 31), ★ Pforzheim MACD (Apr 30), ★ HfG WiSe (May 15), ★ Pforzheim MCM (Jun 15)."
        },
        {
          id: "de-exam2",
          tag: "APR – MAY 2028",
          title: "Backup Attempt #2 (if needed: Digital TestDaF or telc C1 Hochschule)",
          detail: "Target only weakest TDN section(s) to cover ★ HfG Gmünd WiSe (May 15), ★ Pforzheim MCM (Jun 15), and Backups (HAW/HSBI Jul 15)."
        },
        {
          id: "de-sose29",
          tag: "JUN – OCT 2028",
          title: "SoSe 2029 Lock-In (if aiming ★ HfG SoSe 2029 or ★ HM München SoSe 2029)",
          detail: "Take final TestDaF / telc C1 in Sep–Oct 2028 (22-month runway; ★ HM accepts TestDaF-3 / DSH-2 by Jan 15, 2029)."
        }
      ]
    },
    scholarships: [
      {
        id: "sc-daad-q2",
        window: "Q2 2027 (MONITOR)",
        tier: "wishlist",
        title: "DAAD Design Scholarship — Verify Live Autumn 2027 Vietnam Deadline",
        amount: "€992/mo + insurance + €460/yr + travel",
        detail: "DAAD publishes exact country dates in Q2 each year on daad.de (exact 2027 date: TBD).",
        schools: []
      },
      {
        id: "sc-daad-apply",
        window: "OCT – NOV 2027 (TOP PRIORITY)",
        tier: "wishlist",
        title: "Apply: DAAD Study Scholarship (Fine Art, Design, Visual Comm & Film)",
        amount: "€992/mo · Waives Sperrkonto + enables BW LHGebG €1,500 tuition waiver",
        detail: "Submit DAAD Portal + upload portfolio to DAAD Media Database for Oct 2028 (WiSe 2028/29) start. Verify HM SoSe 2029 alignment (TBD).",
        schools: [
          { id: "th-koeln-kisd", label: "★ KISD" },
          { id: "bauhaus-weimar", label: "★ Weimar" },
          { id: "hs-pforzheim", label: "★ Pforzheim" },
          { id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }
        ]
      },
      {
        id: "sc-foundations",
        window: "OCT – NOV 2027 (OPTIONAL)",
        tier: "backup",
        title: "Check German Foundations (Begabtenförderwerke)",
        amount: "~€992/mo + study allowance",
        detail: "Heinrich-Böll, Friedrich-Ebert, Konrad-Adenauer, Rosa-Luxemburg (requires strong German + civic/social engagement).",
        schools: []
      },
      {
        id: "sc-owl",
        window: "MAR 15 – MAY 5, 2028",
        tier: "backup",
        title: "Deutschlandstipendium — HSBI Bielefeld (Studienfonds OWL)",
        amount: "€300/mo (€3,600/yr)",
        detail: "Fixed annual window on studienfonds-owl.de for upcoming WiSe 2028/29.",
        schools: [{ id: "hsbi-bielefeld", label: "HSBI Bielefeld" }]
      },
      {
        id: "sc-spring28-wish",
        window: "SPRING / SUMMER 2028 (~MAY–JUN · TBD)",
        tier: "wishlist",
        title: "Deutschlandstipendium — ★ Pforzheim & ★ HfG Gmünd (WiSe 2028/29)",
        amount: "€300/mo (min. 2 semesters)",
        detail: "Pforzheim opens preceding Summer Semester (~mid-to-late Spring on e-campus); HfG Gmünd historically May/Jun (deutschlandstipendium@hfg-gmuend.de).",
        schools: [
          { id: "hs-pforzheim", label: "★ Pforzheim" },
          { id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }
        ]
      },
      {
        id: "sc-spring28-bk",
        window: "SPRING / MID-JUN 2028 (TBD)",
        tier: "backup",
        title: "Deutschlandstipendium — HS Hannover (WIR) & TH Augsburg",
        amount: "€300/mo",
        detail: "HsH WIR-Stipendium opens every Spring (link emailed to student account); TH Augsburg opens once/yr in Summer Semester (~mid-June).",
        schools: [
          { id: "hs-hannover", label: "HS Hannover" },
          { id: "tha-augsburg", label: "TH Augsburg" }
        ]
      },
      {
        id: "sc-kisd",
        window: "MID-AUG – MID-SEP 2028 (TBD)",
        tier: "wishlist",
        title: "Deutschlandstipendium — ★ TH Köln (KISD)",
        amount: "€300/mo",
        detail: "Great timing right after WiSe 2028/29 admission on th-koeln.de (renewals ~Aug 15 – Sep 1).",
        schools: [{ id: "th-koeln-kisd", label: "★ TH Köln (KISD)" }]
      },
      {
        id: "sc-stibet",
        window: "OCT 2028 – 2029 (ENROLLED)",
        tier: "wishlist",
        title: "DAAD STIBET / DAAD-Prize — ★ Weimar & ★ Pforzheim",
        amount: "~€1,000 – €1,500 one-off grants",
        detail: "Contact/graduation grants & annual DAAD-Prize via each university's International Office once enrolled.",
        schools: [
          { id: "bauhaus-weimar", label: "★ Weimar" },
          { id: "hs-pforzheim", label: "★ Pforzheim" }
        ]
      },
      {
        id: "sc-weimar-haw",
        window: "DEC 2028 – JAN 15, 2029",
        tier: "wishlist",
        title: "Deutschlandstipendium — ★ Weimar (by Jan 15, 2029) & HAW (Dec 1–31, 2028)",
        amount: "€300/mo",
        detail: "Weimar opens Nov/Dec 2028, closes Jan 15, 2029 (starts Apr 2029); HfG SoSe call historically Jan (TBD); HAW backup Dec 1–31, 2028.",
        schools: [
          { id: "bauhaus-weimar", label: "★ Weimar" },
          { id: "hfg-schwaebisch-gmuend", label: "★ HfG (SoSe)" },
          { id: "haw-hamburg", label: "HAW Hamburg" }
        ]
      },
      {
        id: "sc-hm",
        window: "LATE APR – MID-MAY 2029 (TBD)",
        tier: "wishlist",
        title: "Deutschlandstipendium — ★ HM München (SoSe 2029 Entrants)",
        amount: "€300/mo + HM career network",
        detail: "Apply via hm.edu/Deutschlandstipendium during your first semester at HM (awards start WiSe 2029/30).",
        schools: [{ id: "hm-muenchen", label: "★ HM München" }]
      }
    ],
    visaAndFlights: {
      visaWise: [
        {
          id: "visa-aps",
          tag: "MAR – JUN 2027",
          title: "Complete APS Vietnam early (4–8 wks avg; 2–3 mos peak)",
          detail: "APS DigZert does NOT expire and is mandatory before both uni-assist (Jan 2028) and your German student visa."
        },
        {
          id: "visa-wise-fin",
          tag: "MID-JUN – EARLY JUL 2028",
          title: "Open Sperrkonto (€11,904/yr) OR prepare DAAD Award Letter + Health Insurance",
          detail: "Add BW €1,500/sem proof if enrolling at ★ Pforzheim or ★ HfG without DAAD. Arrange German statutory health insurance (~€140–€145/mo, incl. incoming travel coverage)."
        },
        {
          id: "visa-wise-vfs",
          tag: "EARLY – MID-JUL 2028",
          title: "Submit visa via Auslandsportal & attend VFS Global biometrics (Hanoi / HCMC / Da Nang)",
          detail: "Apply >=3 months before departure (processing takes 6–12 weeks via Embassy Hanoi / Consulate HCMC + local Ausländerbehörde)."
        },
        {
          id: "visa-wise-stamp",
          tag: "LATE AUG – MID-SEP 2028",
          title: "Receive WiSe 2028/29 student visa stamp",
          detail: "Double-check visa entry validity date matches your flight & health insurance start date."
        }
      ],
      visaSose: [
        {
          id: "visa-sose-prep",
          tag: "DEC 2028",
          title: "Pre-assemble Sperrkonto (€11,904 + €700/sem HM tuition) & all visa PDFs",
          detail: "HM München's Jan 15, 2029 deadline leaves a tight window before mid-March 2029 — have everything ready to upload the day admission arrives."
        },
        {
          id: "visa-sose-vfs",
          tag: "DEC 2028 – EARLY FEB 2029",
          title: "Submit Auslandsportal + VFS Global immediately upon admission",
          detail: "If visa takes 8–10 weeks, notify ★ HM / ★ HfG International Office early for late-arrival grace period if needed."
        }
      ],
      flights: [
        {
          id: "flt-alerts",
          tag: "JUN 2028 (WISE) · NOV/DEC 2028 (SOSE)",
          title: "Set price alerts only (3–4 months prior) — DO NOT buy non-refundable tickets yet",
          detail: "Track HAN/SGN → Germany (Vietnam Airlines direct to FRA/MUC, Qatar, Emirates, Singapore Airlines, Turkish). Check student fares for 30–40 kg luggage!"
        },
        {
          id: "flt-visa-res",
          tag: "AT VISA APPOINTMENT",
          title: "Provide flight reservation only if VFS explicitly requests it",
          detail: "Never lock a non-refundable fare before your passport comes back with the visa stamp."
        },
        {
          id: "flt-book",
          tag: "UPON VISA STAMP (4–8 WKS PRIOR)",
          title: "Book one-way flight to land 10–14 days before orientation",
          detail: "Target landing ~Sep 15–20, 2028 (WiSe 2028/29) or ~Mar 1–5, 2029 (SoSe 2029) to complete Anmeldung, dorm key pickup, bank unblocking & Semesterticket."
        }
      ],
      airports: [
        { id: "th-koeln-kisd", code: "FRA / DUS / CGN", uni: "★ TH Köln (KISD)", route: "Frankfurt (FRA) → ~1 hr direct ICE train to Köln Hbf, or Düsseldorf (DUS) ~40 min regional train." },
        { id: "bauhaus-weimar", code: "FRA / BER", uni: "★ Bauhaus Weimar", route: "Frankfurt (FRA) → ~2.5–3 hrs ICE to Erfurt + 15 min regional train to Weimar." },
        { id: "hs-pforzheim", code: "FRA / STR", uni: "★ HS Pforzheim", route: "Frankfurt (FRA) → ~1.5–2 hrs ICE via Karlsruhe, or Stuttgart (STR) ~1 hr train." },
        { id: "hfg-schwaebisch-gmuend", code: "STR / FRA", uni: "★ HfG Gmünd", route: "Stuttgart (STR) → ~1 hr regional train, or Frankfurt (FRA) ~2.5 hrs via Stuttgart." },
        { id: "hm-muenchen", code: "MUC (DIRECT)", uni: "★ HM München", route: "Munich (MUC) — Vietnam Airlines direct HAN/SGN ↔ MUC, then ~40 min S-Bahn S1/S8." }
      ]
    }
  };

  const COLORS = {
    English: "#5EEAD4",
    German: "#FF6B35",
    Mixed: "#FBBF24"
  };

  const STATE_DE_TO_EN = {
    "baden-württemberg": "Baden-Württemberg",
    "bayern": "Bavaria",
    "berlin": "Berlin",
    "brandenburg": "Brandenburg",
    "bremen": "Bremen",
    "hamburg": "Hamburg",
    "hessen": "Hesse",
    "mecklenburg-vorpommern": "Mecklenburg-Vorpommern",
    "niedersachsen": "Lower Saxony",
    "nordrhein-westfalen": "North Rhine-Westphalia",
    "rheinland-pfalz": "Rhineland-Palatinate",
    "saarland": "Saarland",
    "sachsen": "Saxony",
    "sachsen-anhalt": "Saxony-Anhalt",
    "schleswig-holstein": "Schleswig-Holstein",
    "thüringen": "Thuringia"
  };

  // Multi-source cartography loader: primary official TopoJSON + reliable jsDelivr GeoJSON fallbacks
  const MAP_SOURCES = [
    {
      name: "Eurostat GISCO NUTS-1 TopoJSON",
      url: "https://gisco-services.ec.europa.eu/distribution/v2/nuts/topojson/NUTS_RG_10M_2021_4326_LEVL_1.json",
      type: "gisco-topo"
    },
    {
      name: "deutschlandGeoJSON (jsDelivr)",
      url: "https://cdn.jsdelivr.net/gh/isellsoap/deutschlandGeoJSON@main/2_bundeslaender/3_mittel.geo.json",
      type: "geojson"
    },
    {
      name: "deutschlandGeoJSON (GitHub Raw)",
      url: "https://raw.githubusercontent.com/isellsoap/deutschlandGeoJSON/main/2_bundeslaender/4_niedrig.geo.json",
      type: "geojson"
    },
    {
      name: "world-atlas Germany TopoJSON",
      url: "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json",
      type: "world-atlas"
    }
  ];

  // Tuned architectural elbow offsets per school so close clusters (especially Southern BW/Bavaria) stay collision-free
  const LABEL_LAYOUT = {
    "haw-hamburg": { dx: 42, dy: -20, align: "start" },
    "hs-hannover": { dx: 52, dy: -10, align: "start" },
    "hsbi-bielefeld": { dx: -48, dy: -16, align: "end" },
    "th-koeln-kisd": { dx: -44, dy: 6, align: "end" },
    "bauhaus-weimar": { dx: 48, dy: -4, align: "start" },
    // Southern cluster: fanned cleanly into 4 separate quadrants (W-SW, NW, NE, E-SE)
    "hs-pforzheim": { dx: -52, dy: 20, align: "end" },
    "hfg-schwaebisch-gmuend": { dx: -28, dy: -48, align: "end" },
    "tha-augsburg": { dx: 46, dy: -38, align: "start" },
    "hm-muenchen": { dx: 46, dy: 22, align: "start" }
  };

  // Application State
  const state = {
    schools: [],
    activeFilter: "all",
    activeView: "map",
    selectedSchoolId: null,
    activeCourseIndex: 0,
    isEditing: false,
    hasLocalEdits: false,
    playbookChecks: {},
    activePlaybookTab: "roadmap",
    geoData: null, // { states: FeatureCollection, internalBorders: GeoJSON|null, outerBorder: GeoJSON|null }
    projection: null,
    pathGenerator: null
  };

  // DOM References
  const dom = {
    svgEl: document.getElementById("germany-map"),
    svg: null,
    mapStatus: document.getElementById("map-status"),
    mapTooltip: document.getElementById("map-tooltip"),
    mapView: document.getElementById("map-view"),
    listView: document.getElementById("list-view"),
    playbookView: document.getElementById("playbook-view"),
    playbookRoot: document.getElementById("playbook-root"),
    filterBar: document.getElementById("filter-bar"),
    cardsGrid: document.getElementById("cards-grid"),
    visibleCount: document.getElementById("visible-count"),
    coordReadout: document.getElementById("coord-readout"),
    hoveredState: document.getElementById("hovered-state"),
    filterChips: document.querySelectorAll(".filter-chip"),
    viewButtons: document.querySelectorAll(".view-btn"),
    exportBtn: document.getElementById("export-data-btn"),
    unsavedDot: document.getElementById("unsaved-dot"),
    legendPanel: document.getElementById("legend-panel"),
    legendToggle: document.getElementById("legend-toggle"),
    drawer: document.getElementById("detail-drawer"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawerCloseBtn: document.getElementById("drawer-close-btn"),
    drawerCoords: document.getElementById("drawer-coords"),
    drawerTitle: document.getElementById("drawer-university-name"),
    drawerLocation: document.getElementById("drawer-location"),
    drawerBadges: document.getElementById("drawer-badges"),
    courseTabs: document.getElementById("course-tabs"),
    drawerBody: document.getElementById("drawer-body"),
    sheetHandleZone: document.getElementById("sheet-handle-zone"),
    toast: document.getElementById("toast")
  };

  /* ========================================================================
     DATA HYDRATION & ENCODING HELPERS
     ======================================================================== */

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadSchoolsWithLocalEdits() {
    if (typeof SCHOOLS === "undefined" || !Array.isArray(SCHOOLS)) {
      console.error("Global SCHOOLS array not found. Ensure ./data.js is loaded.");
      return [];
    }

    const base = cloneData(SCHOOLS);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;

      const edits = JSON.parse(raw);
      if (!edits || typeof edits !== "object") return base;

      let applied = false;
      base.forEach((school) => {
        const schoolEdit = edits[school.id];
        if (!schoolEdit) return;

        if (typeof schoolEdit.vpd_required === "boolean") {
          school.vpd_required = schoolEdit.vpd_required;
          applied = true;
        }
        if (typeof schoolEdit.early_deadline === "boolean") {
          school.early_deadline = schoolEdit.early_deadline;
          applied = true;
        }
        if (schoolEdit.courses && typeof schoolEdit.courses === "object") {
          Object.entries(schoolEdit.courses).forEach(([idxStr, cEdit]) => {
            const idx = Number(idxStr);
            const course = school.courses[idx];
            if (!course || !cEdit) return;
            if (typeof cEdit.tuitionFee === "string") {
              course.fee.tuitionFee = cEdit.tuitionFee;
              applied = true;
            }
            if (typeof cEdit.semesterContribution === "string") {
              course.fee.semesterContribution = cEdit.semesterContribution;
              applied = true;
            }
            if (typeof cEdit.keyDate === "string") {
              course.keyDate = cEdit.keyDate;
              applied = true;
            }
            if (cEdit.notesVi && typeof cEdit.notesVi === "object") {
              course.notesVi = { ...course.notesVi, ...cEdit.notesVi };
              applied = true;
            }
          });
        }
      });

      state.hasLocalEdits = applied;
    } catch (err) {
      console.warn("Could not read saved local edits:", err);
    }

    return base;
  }

  function saveCourseEdit(schoolId, courseIndex, payload) {
    const school = state.schools.find((s) => s.id === schoolId);
    if (!school || !school.courses[courseIndex]) return;

    const course = school.courses[courseIndex];
    course.fee.tuitionFee = payload.tuitionFee.trim() || "TBD";
    course.fee.semesterContribution = payload.semesterContribution.trim() || "TBD";
    course.keyDate = payload.keyDate.trim() || "TBD";
    school.vpd_required = Boolean(payload.vpd_required);
    school.early_deadline = Boolean(payload.early_deadline);

    if (payload.noteTuition !== undefined) {
      course.notesVi = course.notesVi || {};
      course.notesVi.tuition = payload.noteTuition.trim();
      course.notesVi.requirements = payload.noteRequirements.trim();
      course.notesVi.deadline = payload.noteDeadline.trim();
    }

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      existing[schoolId] = existing[schoolId] || { courses: {} };
      existing[schoolId].vpd_required = school.vpd_required;
      existing[schoolId].early_deadline = school.early_deadline;
      existing[schoolId].courses = existing[schoolId].courses || {};
      existing[schoolId].courses[courseIndex] = {
        tuitionFee: course.fee.tuitionFee,
        semesterContribution: course.fee.semesterContribution,
        keyDate: course.keyDate,
        notesVi: course.notesVi
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      state.hasLocalEdits = true;
      updateUnsavedIndicator();
    } catch (err) {
      console.warn("Unable to persist edit to localStorage:", err);
    }

    state.isEditing = false;
    refreshAllViews();
    renderDrawerContent();
    showToast("Saved locally · Click EXPORT DATA.JS to download updated file");
  }

  function resetLocalEdits() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) {
      // ignore
    }
    state.hasLocalEdits = false;
    state.isEditing = false;
    state.schools = cloneData(SCHOOLS);
    updateUnsavedIndicator();
    refreshAllViews();
    if (state.selectedSchoolId) {
      renderDrawerContent();
    }
    showToast("Reset to original data.js");
  }

  function exportUpdatedDataJs() {
    const fileContent =
      `/**\n` +
      ` * Germany M.A. Design Shortlist 2026\n` +
      ` * Exported from Germany Design Atlas (${new Date().toISOString().slice(0, 10)})\n` +
      ` * Structure: SCHOOLS[] -> { university metadata, coordinates, flags, courses[] }\n` +
      ` */\n\n` +
      `const SCHOOLS = ${JSON.stringify(state.schools, null, 2)};\n\n` +
      `if (typeof window !== "undefined") {\n` +
      `  window.SCHOOLS = SCHOOLS;\n` +
      `}\n\n` +
      `if (typeof module !== "undefined" && module.exports) {\n` +
      `  module.exports = SCHOOLS;\n` +
      `}\n`;

    const blob = new Blob([fileContent], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("Downloaded updated data.js");
  }

  function getPrimaryLanguage(school) {
    const langs = new Set();
    school.courses.forEach((c) => {
      const val = (c.language || "").toLowerCase();
      if (val.includes("english") && val.includes("german")) {
        langs.add("Mixed");
      } else if (val.includes("english")) {
        langs.add("English");
      } else if (val.includes("german")) {
        langs.add("German");
      } else if (val) {
        langs.add("Mixed");
      }
    });
    if (langs.has("Mixed") || langs.size > 1) return "Mixed";
    if (langs.has("English")) return "English";
    return "German";
  }

  function getLanguageColor(lang) {
    return COLORS[lang] || COLORS.German;
  }

  function isTBD(value) {
    return !value || String(value).trim().toUpperCase() === "TBD";
  }

  function isPaidTuitionValue(feeStr) {
    if (isTBD(feeStr)) return false;
    const normalized = String(feeStr).toLowerCase().trim();
    if (
      normalized.startsWith("none") ||
      normalized.startsWith("free") ||
      normalized.startsWith("no tuition") ||
      normalized === "0" ||
      /^€?\s*0([.,]0+)?(\s*(eur|euro|€))?(\s*\/\s*sem(ester)?)?$/.test(normalized)
    ) {
      return false;
    }
    const nums = normalized.replace(/,/g, "").match(/\d+(\.\d+)?/g);
    if (!nums) return false;
    return nums.some((n) => parseFloat(n) > 0);
  }

  function hasPaidTuition(school) {
    return school.courses.some((c) => isPaidTuitionValue(c.fee?.tuitionFee));
  }

  function hasPulseAlert(school) {
    return Boolean(school.vpd_required || school.early_deadline);
  }

  function matchesFilter(school, filterKey) {
    switch (filterKey) {
      case "wishlist":
        return school.priority === "wishlist";
      case "tuition-free":
        return !hasPaidTuition(school);
      case "english":
        return school.courses.some((c) => (c.language || "").toLowerCase().includes("english"));
      case "two-courses":
        return school.courses.length > 1;
      case "vpd-alert":
        return Boolean(school.vpd_required);
      case "all":
      default:
        return true;
    }
  }

  function getFilteredSchools() {
    return state.schools.filter((s) => matchesFilter(s, state.activeFilter));
  }

  function formatCoords(lat, lng) {
    return `${lat.toFixed(4)}° N · ${lng.toFixed(4)}° E`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function linkifyText(str) {
    const safe = escapeHtml(str);
    return safe.replace(
      /(https?:\/\/[^\s)]+)/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer">$1 ↗</a>'
    );
  }

  function highlightTbdInline(str) {
    return escapeHtml(str).replace(/\bTBD\b/g, '<span class="inline-tbd">TBD</span>');
  }

  function renderDossierBlock(course) {
    const d = course.dossier;
    if (!d) return "";

    const ov = d.overview || {};
    const proc = d.applicationProcess || {};
    const docs = Array.isArray(d.documents) ? d.documents : [];
    const scholarships = Array.isArray(d.scholarships) ? d.scholarships : [];
    const exp = d.livingExpenses || {};
    const bd = exp.breakdown || {};

    const expenseRows = [
      { k: "Tuition Fee / Sem", v: course.fee?.tuitionFee || exp.tuitionPerSemester || "TBD", hi: true },
      { k: "Semester Fee / Sem", v: course.fee?.semesterContribution || exp.semesterFeePerSemester || "TBD", hi: true },
      { k: "Rent (Dorm / WG)", v: bd.rent || "TBD" },
      { k: "Food & Groceries", v: bd.food || "TBD" },
      { k: "Health Insurance", v: bd.healthInsurance || "TBD" },
      { k: "Public Transport", v: bd.transport || "TBD" },
      { k: "Other / Materials", v: bd.other || "TBD" }
    ];

    return `
      <section class="dossier-stack" aria-label="Full research dossier">
        <div class="section-kicker">
          <span>RESEARCH DOSSIER // FULL DETAILS</span>
          <span>00 – 04</span>
        </div>

        <!-- 0. STUDY PROGRAM OVERVIEW -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">00</span><span>STUDY PROGRAM OVERVIEW</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            ${ov.summary ? `<p class="dossier-lead">${highlightTbdInline(ov.summary)}</p>` : ""}
            <div class="dossier-meta-grid">
              <div class="dossier-meta-box">
                <span class="dossier-meta-k">INTAKE</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.intake || "TBD")}</span>
              </div>
              <div class="dossier-meta-box">
                <span class="dossier-meta-k">CREDITS / ECTS</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.ects || "TBD")}</span>
              </div>
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">PREREQUISITES</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.prerequisites || "TBD")}</span>
              </div>
            </div>
            ${
              ov.focusAreas && ov.focusAreas.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">CORE FOCUS AREAS</div>
                    <div class="focus-pills">
                      ${ov.focusAreas.map((f) => `<span class="focus-pill">${escapeHtml(f)}</span>`).join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </details>

        <!-- 1. APPLICATION PROCESS & PROPOSED TIMELINE -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">01</span><span>APPLICATION PROCESS &amp; TIMELINE</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <div class="dossier-meta-box">
              <span class="dossier-meta-k">ADMISSION MODE</span>
              <span class="dossier-meta-v">${highlightTbdInline(proc.mode || "TBD")}</span>
            </div>
            ${
              proc.portals && proc.portals.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">PORTALS</div>
                    <div class="focus-pills">
                      ${proc.portals.map((p) => `<span class="focus-pill">${highlightTbdInline(p)}</span>`).join("")}
                    </div>
                  </div>`
                : ""
            }
            ${
              proc.steps && proc.steps.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">STEP-BY-STEP PROCESS</div>
                    <ul class="dossier-list">
                      ${proc.steps
                        .map((s) => `<li class="${/\bTBD\b/.test(s) ? "has-tbd" : ""}">${highlightTbdInline(s)}</li>`)
                        .join("")}
                    </ul>
                  </div>`
                : ""
            }
            ${
              proc.proposedTimeline && proc.proposedTimeline.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:8px;">PROPOSED TIMELINE</div>
                    <div class="timeline-list">
                      ${proc.proposedTimeline
                        .map(
                          (t) => `
                        <div class="timeline-item">
                          <span class="timeline-period">${highlightTbdInline(t.period)}</span>
                          <span class="timeline-action">${highlightTbdInline(t.action)}</span>
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          </div>
        </details>

        <!-- 2. APPLICATION DOCUMENTS -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">02</span><span>APPLICATION DOCUMENTS (${docs.length})</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <ul class="dossier-list">
              ${docs
                .map((item) => `<li class="${/\bTBD\b/.test(item) ? "has-tbd" : ""}">${highlightTbdInline(item)}</li>`)
                .join("")}
            </ul>
          </div>
        </details>

        <!-- 3. SCHOLARSHIP OPPORTUNITIES -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">03</span><span>SCHOLARSHIP OPPORTUNITIES (${scholarships.length})</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <div class="scholarship-list">
              ${scholarships
                .map(
                  (sc) => `
                <div class="scholarship-card">
                  <div class="scholarship-name">${escapeHtml(sc.name)}</div>
                  <div class="scholarship-amount">${highlightTbdInline(sc.amount)}</div>
                  <div class="scholarship-note">${highlightTbdInline(sc.note)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </details>

        <!-- 4. LIVING EXPENSES BREAKDOWN -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">04</span><span>LIVING EXPENSES &amp; FEES</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <div class="dossier-meta-grid">
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">EST. MONTHLY LIVING COST</span>
                <span class="dossier-meta-v">${highlightTbdInline(exp.monthlyTotalEstimate || "TBD")}</span>
              </div>
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">VISA BLOCKED ACCOUNT (SPERRKONTO)</span>
                <span class="dossier-meta-v">${highlightTbdInline(exp.visaBlockedAccount || "€992 / month (€11,904 / year)")}</span>
              </div>
            </div>
            <div class="expense-table">
              ${expenseRows
                .map(
                  (r) => `
                <div class="expense-row${r.hi ? " is-highlight" : ""}">
                  <span class="expense-k">${escapeHtml(r.k)}</span>
                  <span class="expense-v${/^TBD\b/.test(String(r.v).trim()) ? " is-tbd-val" : ""}">${highlightTbdInline(r.v)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </details>
      </section>
    `;
  }

  function getShortMetaTag(school) {
    const lang = getPrimaryLanguage(school);
    const parts = [];
    if (school.priority === "wishlist") parts.push("★");
    parts.push(lang === "English" ? "EN" : lang === "Mixed" ? "MIX" : "DE");
    if (school.courses.length > 1) parts.push(`${school.courses.length}×`);
    if (hasPaidTuition(school)) parts.push("€ TUITION");
    if (school.vpd_required) parts.push("VPD");
    return parts.join(" · ");
  }

  /* ========================================================================
     MAP CARTOGRAPHY LOADER (D3 + TOPOJSON)
     ======================================================================== */

  async function fetchWithTimeout(url, ms = 6500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function normalizeStateName(props = {}) {
    return (
      props.NUTS_NAME ||
      props.NAME_1 ||
      props.name ||
      props.GEN ||
      props.BEZ ||
      "Germany"
    );
  }

  function getEnglishStateName(rawName) {
    const key = String(rawName || "").trim().toLowerCase();
    return STATE_DE_TO_EN[key] || rawName;
  }

  function formatBilingualState(rawName) {
    const en = getEnglishStateName(rawName);
    if (en.toLowerCase() === String(rawName).toLowerCase()) {
      return rawName.toUpperCase();
    }
    return `${String(rawName).toUpperCase()} // ${en.toUpperCase()}`;
  }

  async function loadGermanyCartography() {
    for (const source of MAP_SOURCES) {
      try {
        const raw = await fetchWithTimeout(source.url, 6500);

        if (source.type === "gisco-topo" && typeof topojson !== "undefined") {
          const objKey = Object.keys(raw.objects)[0];
          const allFeatures = topojson.feature(raw, raw.objects[objKey]);
          const deFeatures = allFeatures.features.filter(
            (f) => f.properties && f.properties.CNTR_CODE === "DE"
          );
          if (deFeatures.length >= 10) {
            const internalBorders = topojson.mesh(
              raw,
              raw.objects[objKey],
              (a, b) =>
                a !== b &&
                a.properties?.CNTR_CODE === "DE" &&
                b.properties?.CNTR_CODE === "DE"
            );
            const outerBorder = topojson.mesh(
              raw,
              raw.objects[objKey],
              (a, b) =>
                (a.properties?.CNTR_CODE === "DE") !== (b.properties?.CNTR_CODE === "DE") ||
                (a === b && a.properties?.CNTR_CODE === "DE")
            );
            return {
              states: { type: "FeatureCollection", features: deFeatures },
              internalBorders,
              outerBorder,
              sourceName: source.name
            };
          }
        }

        if (source.type === "geojson" && raw && Array.isArray(raw.features)) {
          return {
            states: raw,
            internalBorders: null,
            outerBorder: null,
            sourceName: source.name
          };
        }

        if (source.type === "world-atlas" && typeof topojson !== "undefined") {
          const countries = topojson.feature(raw, raw.objects.countries);
          const germany = countries.features.filter((f) => String(f.id) === "276");
          if (germany.length) {
            return {
              states: { type: "FeatureCollection", features: germany },
              internalBorders: null,
              outerBorder: null,
              sourceName: source.name
            };
          }
        }
      } catch (err) {
        console.warn(`Map source failed (${source.name}):`, err.message);
      }
    }

    // Graceful offline bounding box fallback so nodes & drawer still work
    return {
      states: {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            properties: { name: "Germany (Offline Coordinate Frame)" },
            geometry: {
              type: "Polygon",
              coordinates: [
                [
                  [5.86, 47.27],
                  [15.04, 47.27],
                  [15.04, 55.06],
                  [5.86, 55.06],
                  [5.86, 47.27]
                ]
              ]
            }
          }
        ]
      },
      internalBorders: null,
      outerBorder: null,
      sourceName: "Offline Fallback"
    };
  }

  /* ========================================================================
     D3 VECTOR MAP RENDERER
     ======================================================================== */

  function setupSvgDefs(svg) {
    const defs = svg.append("defs");

    // Soft glowing halo filter for university nodes
    const glowFilter = defs
      .append("filter")
      .attr("id", "node-glow-filter")
      .attr("x", "-80%")
      .attr("y", "-80%")
      .attr("width", "260%")
      .attr("height", "260%");

    glowFilter
      .append("feGaussianBlur")
      .attr("stdDeviation", "4.2")
      .attr("result", "coloredBlur");

    const feMerge = glowFilter.append("feMerge");
    feMerge.append("feMergeNode").attr("in", "coloredBlur");
    feMerge.append("feMergeNode").attr("in", "SourceGraphic");
  }

  function computeProjection(width, height) {
    const isMobile = width < 768;
    const padTop = isMobile ? 132 : 126;
    const padBottom = isMobile ? 74 : 48;
    const padLeft = isMobile ? 24 : 220;
    const padRight = isMobile ? 24 : 180;

    // Ensure valid extent even on tiny windows
    const left = Math.min(padLeft, width * 0.24);
    const right = Math.max(left + 120, width - Math.min(padRight, width * 0.22));
    const top = Math.min(padTop, height * 0.24);
    const bottom = Math.max(top + 140, height - padBottom);

    const projection = d3
      .geoMercator()
      .fitExtent(
        [
          [left, top],
          [right, bottom]
        ],
        state.geoData.states
      );

    return projection;
  }

  function renderMap() {
    if (!state.geoData || !dom.svg) return;

    const container = dom.mapView.getBoundingClientRect();
    const width = Math.max(320, container.width || window.innerWidth);
    const height = Math.max(420, container.height || window.innerHeight);
    const isMobile = width < 768;

    dom.svg.selectAll("*").remove();
    dom.svg.attr("viewBox", `0 0 ${width} ${height}`);

    setupSvgDefs(dom.svg);

    state.projection = computeProjection(width, height);
    state.pathGenerator = d3.geoPath().projection(state.projection);

    // 1. Subtle Graticule Layer
    const graticule = d3.geoGraticule().step([2, 2]).extent([[4, 46], [17, 56]]);
    dom.svg
      .append("g")
      .attr("class", "layer-graticule")
      .append("path")
      .datum(graticule())
      .attr("class", "graticule-path")
      .attr("d", state.pathGenerator);

    // 2. Subtle ambient silhouette glow behind Germany
    const landLayer = dom.svg.append("g").attr("class", "layer-land");

    landLayer
      .selectAll(".germany-glow")
      .data(state.geoData.states.features)
      .join("path")
      .attr("class", "germany-glow")
      .attr("d", state.pathGenerator);

    // 3. Federal State Polygons (#111318 fill, 0.75px borders)
    const activeStates = new Set(
      getFilteredSchools().map((s) => s.state.toLowerCase())
    );

    landLayer
      .selectAll(".state-path")
      .data(state.geoData.states.features)
      .join("path")
      .attr("class", (d) => {
        const rawName = normalizeStateName(d.properties);
        const enName = getEnglishStateName(rawName).toLowerCase();
        return activeStates.has(enName) || activeStates.has(rawName.toLowerCase())
          ? "state-path has-active-school"
          : "state-path";
      })
      .attr("d", state.pathGenerator)
      .on("mouseenter", function (_, d) {
        const rawName = normalizeStateName(d.properties);
        dom.hoveredState.textContent = formatBilingualState(rawName);
      })
      .on("mouseleave", function () {
        dom.hoveredState.textContent = "GERMANY // 16 STATES";
      })
      .on("click", () => {
        if (state.selectedSchoolId) closeDrawer();
      });

    // Crisp TopoJSON shared internal borders + outer boundary (when available)
    if (state.geoData.internalBorders) {
      landLayer
        .append("path")
        .datum(state.geoData.internalBorders)
        .attr("class", "state-internal-borders")
        .attr("d", state.pathGenerator);
    }

    if (state.geoData.outerBorder) {
      landLayer
        .append("path")
        .datum(state.geoData.outerBorder)
        .attr("class", "country-outer-border")
        .attr("d", state.pathGenerator);
    }

    // Live cursor telemetry readout (map.kmcd.dev detail)
    dom.svg.on("mousemove", (event) => {
      if (isMobile) return;
      const [mx, my] = d3.pointer(event);
      const inverted = state.projection.invert([mx, my]);
      if (inverted && Number.isFinite(inverted[0]) && Number.isFinite(inverted[1])) {
        dom.coordReadout.textContent = formatCoords(inverted[1], inverted[0]);
      }
    });

    // 4. Leader Lines & Crisp Architectural Labels Layer
    const leaderLayer = dom.svg.append("g").attr("class", "layer-leaders");
    const nodeLayer = dom.svg.append("g").attr("class", "layer-nodes");

    const scaleFactor = isMobile ? Math.min(0.74, width / 560) : Math.min(1.12, Math.max(0.84, width / 1280));

    state.schools.forEach((school) => {
      const projected = state.projection([school.lng, school.lat]);
      if (!projected) return;
      const [x, y] = projected;

      const isVisible = matchesFilter(school, state.activeFilter);
      const isSelected = state.selectedSchoolId === school.id;
      const lang = getPrimaryLanguage(school);
      const color = getLanguageColor(lang);
      const paid = hasPaidTuition(school);
      const multi = school.courses.length > 1;
      const pulse = hasPulseAlert(school);

      // --- LEADER LINE & LABEL ---
      const cfg = LABEL_LAYOUT[school.id] || { dx: 40, dy: -16, align: "start" };
      const dx = cfg.dx * scaleFactor;
      const dy = cfg.dy * scaleFactor;

      // 2-segment angled elbow (45 deg diagonal -> clean horizontal stem)
      const diagLen = Math.min(Math.abs(dx) * 0.45, Math.abs(dy) * 0.85, 22);
      const bendX = x + Math.sign(dx) * diagLen;
      const bendY = y + dy;
      let endX = x + dx;
      const endY = bendY;

      const nameText = school.shortName || school.city;
      const metaText = isMobile ? school.city.toUpperCase() : getShortMetaTag(school);
      const charWidth = isMobile ? 6.1 : 6.7;
      const pillW = Math.max(nameText.length * charWidth, metaText.length * 5.2) + 16;
      const pillH = isMobile ? 22 : 30;

      // Clamp label inside viewport horizontally so nothing ever clips
      const margin = 12;
      let align = cfg.align;
      if (align === "start" && endX + pillW + margin > width) {
        endX = Math.max(x + 8, width - pillW - margin);
      } else if (align === "end" && endX - pillW - margin < 0) {
        endX = Math.min(x - 8, pillW + margin);
      }
      const clampedBendX =
        align === "start" ? Math.min(bendX, endX) : Math.max(bendX, endX);

      const pillX = align === "start" ? endX + 5 : endX - pillW - 5;
      const pillY = endY - pillH / 2;

      const leaderGroup = leaderLayer
        .append("g")
        .attr("class", `leader-group${!isVisible ? " is-dimmed" : ""}${isSelected ? " is-selected" : ""}`)
        .attr("data-school-id", school.id);

      leaderGroup
        .append("path")
        .attr("class", "leader-line")
        .attr("d", `M ${x.toFixed(1)},${y.toFixed(1)} L ${clampedBendX.toFixed(1)},${bendY.toFixed(1)} L ${endX.toFixed(1)},${endY.toFixed(1)}`);

      leaderGroup
        .append("circle")
        .attr("class", "leader-dot")
        .attr("cx", endX)
        .attr("cy", endY)
        .attr("r", 1.7);

      const labelBox = leaderGroup
        .append("g")
        .on("mouseenter", (event) => handleSchoolHover(school, event, true))
        .on("mousemove", (event) => moveTooltip(event))
        .on("mouseleave", (event) => handleSchoolHover(school, event, false))
        .on("click", (event) => {
          event.stopPropagation();
          selectSchool(school.id);
        });

      labelBox
        .append("rect")
        .attr("class", "label-pill-bg")
        .attr("x", pillX)
        .attr("y", pillY)
        .attr("width", pillW)
        .attr("height", pillH);

      labelBox
        .append("text")
        .attr("class", "label-name")
        .attr("x", align === "start" ? pillX + 8 : pillX + pillW - 8)
        .attr("y", isMobile ? pillY + 14.5 : pillY + 13)
        .attr("text-anchor", align)
        .text(nameText);

      if (!isMobile) {
        labelBox
          .append("text")
          .attr("class", "label-meta")
          .attr("x", align === "start" ? pillX + 8 : pillX + pillW - 8)
          .attr("y", pillY + 24)
          .attr("text-anchor", align)
          .text(metaText);
      }

      // --- GLOWING UNIVERSITY NODE ---
      const node = nodeLayer
        .append("g")
        .attr("class", `school-node${!isVisible ? " is-dimmed" : ""}${isSelected ? " is-selected" : ""}`)
        .attr("transform", `translate(${x.toFixed(2)}, ${y.toFixed(2)})`)
        .attr("data-school-id", school.id)
        .attr("tabindex", isVisible ? "0" : "-1")
        .attr("role", "button")
        .attr("aria-label", `${school.university}, ${school.location}`)
        .on("mouseenter", (event) => handleSchoolHover(school, event, true))
        .on("mousemove", (event) => moveTooltip(event))
        .on("mouseleave", (event) => handleSchoolHover(school, event, false))
        .on("click", (event) => {
          event.stopPropagation();
          selectSchool(school.id);
        })
        .on("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectSchool(school.id);
          }
        });

      // Invisible generous touch/click target
      node.append("circle").attr("class", "node-hit-area").attr("r", isMobile ? 22 : 18);

      // Subtle slow pulse ONLY for vpd_required or early_deadline
      if (pulse && isVisible) {
        node
          .append("circle")
          .attr("class", "node-pulse-ring")
          .attr("r", multi ? 13 : 9.5)
          .attr("stroke", school.vpd_required ? "#F43F5E" : color);
      }

      // Double concentric ring when courses.length > 1
      if (multi) {
        node
          .append("circle")
          .attr("class", "node-multi-ring-inner")
          .attr("r", 10)
          .attr("stroke", color)
          .attr("stroke-width", 1.25)
          .attr("stroke-opacity", 0.85);

        node
          .append("circle")
          .attr("class", "node-multi-ring-outer")
          .attr("r", 14.5)
          .attr("stroke", color)
          .attr("stroke-width", 1.05)
          .attr("stroke-opacity", 0.48);
      }

      // Dashed outer ring for paid tuition
      if (paid) {
        node
          .append("circle")
          .attr("class", "node-paid-ring")
          .attr("r", multi ? 19 : 12.5)
          .attr("stroke", "#E2E8F0")
          .attr("stroke-opacity", 0.82);
      }

      // Soft ambient glow
      node
        .append("circle")
        .attr("class", "node-glow")
        .attr("r", isSelected ? 12 : 9.5)
        .attr("fill", color)
        .attr("filter", "url(#node-glow-filter)");

      // Core node dot
      node
        .append("circle")
        .attr("class", "node-core")
        .attr("r", isSelected ? 6.4 : 5.2)
        .attr("fill", color);
    });
  }

  function handleSchoolHover(school, event, entering) {
    const leader = dom.svg.select(`.leader-group[data-school-id="${school.id}"]`);
    leader.classed("is-hovered", entering);

    if (entering) {
      dom.coordReadout.textContent = formatCoords(school.lat, school.lng);
      dom.hoveredState.textContent = school.state.toUpperCase();
      showTooltip(school, event);
    } else {
      dom.hoveredState.textContent = "GERMANY // 16 STATES";
      hideTooltip();
    }
  }

  function showTooltip(school, event) {
    if (window.innerWidth < 768) return;
    const primaryCourse = school.courses[0];
    const lang = getPrimaryLanguage(school);
    const feePreview = hasPaidTuition(school)
      ? primaryCourse.fee.tuitionFee
      : primaryCourse.fee.semesterContribution;

    dom.mapTooltip.innerHTML = `
      <div class="tooltip-eyebrow">${escapeHtml(school.location)}</div>
      <div class="tooltip-title">${escapeHtml(school.university)}</div>
      <div class="tooltip-row">
        <span>${school.courses.length} ${school.courses.length > 1 ? "COURSES" : "COURSE"} · ${escapeHtml(lang.toUpperCase())}</span>
        <span>${escapeHtml(primaryCourse.duration.label.split(" ")[0])} SEM</span>
      </div>
      <div class="tooltip-row">
        <span>${hasPaidTuition(school) ? "TUITION" : "CONTRIB."}</span>
        <span>${escapeHtml(feePreview.length > 22 ? feePreview.slice(0, 22) + "…" : feePreview)}</span>
      </div>
      <div class="tooltip-hint">CLICK TO OPEN DOSSIER →</div>
    `;
    dom.mapTooltip.hidden = false;
    moveTooltip(event);
  }

  function moveTooltip(event) {
    if (dom.mapTooltip.hidden || window.innerWidth < 768) return;
    const offset = 16;
    const tipRect = dom.mapTooltip.getBoundingClientRect();
    let x = event.clientX + offset;
    let y = event.clientY + offset;

    if (x + tipRect.width > window.innerWidth - 16) {
      x = event.clientX - tipRect.width - offset;
    }
    if (y + tipRect.height > window.innerHeight - 16) {
      y = event.clientY - tipRect.height - offset;
    }

    dom.mapTooltip.style.left = `${x}px`;
    dom.mapTooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    dom.mapTooltip.hidden = true;
  }

  /* ========================================================================
     LIST VIEW RENDERER
     ======================================================================== */

  function renderListView() {
    const filtered = getFilteredSchools();

    if (!filtered.length) {
      dom.cardsGrid.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-title">NO UNIVERSITIES MATCH THIS FILTER</div>
          <p>Switch back to ALL or adjust your filter selection.</p>
        </div>
      `;
      return;
    }

    dom.cardsGrid.innerHTML = filtered
      .map((school) => {
        const lang = getPrimaryLanguage(school);
        const color = getLanguageColor(lang);
        const paid = hasPaidTuition(school);
        const multi = school.courses.length > 1;
        const isSelected = state.selectedSchoolId === school.id;

        const badges = [];
        if (school.priority === "wishlist") {
          badges.push(`<span class="tag-pill tag-wish">★ Top 5 Wishlist</span>`);
        } else {
          badges.push(`<span class="tag-pill tag-backup">Backup</span>`);
        }
        badges.push(
          `<span class="tag-pill ${lang === "English" ? "tag-en" : "tag-de"}">${escapeHtml(lang)}</span>`
        );
        if (multi) {
          badges.push(`<span class="tag-pill tag-multi">${school.courses.length} Courses</span>`);
        }
        if (paid) {
          badges.push(`<span class="tag-pill tag-paid">Paid Tuition</span>`);
        }
        if (school.vpd_required) {
          badges.push(`<span class="tag-pill tag-vpd">VPD Alert</span>`);
        }
        if (school.early_deadline) {
          badges.push(`<span class="tag-pill tag-early">Early Deadline</span>`);
        }

        const coursesHtml = school.courses
          .map(
            (c) => `
            <div class="card-course-row">
              <div class="card-course-name">${escapeHtml(c.degree)} ${escapeHtml(c.courseName)}</div>
              <div class="card-course-meta">
                <span>${escapeHtml(c.duration.label)}</span>
                <span>•</span>
                <span>Tuition: ${escapeHtml(c.fee.tuitionFee)}</span>
                <span>•</span>
                <span>Deadline: ${escapeHtml(c.keyDate.length > 28 ? c.keyDate.slice(0, 28) + "…" : c.keyDate)}</span>
              </div>
            </div>
          `
          )
          .join("");

        const leadNote = school.courses[0]?.notesVi?.tuition || "";

        return `
          <article class="school-card${isSelected ? " is-selected" : ""}" data-school-id="${escapeHtml(school.id)}" tabindex="0" role="button">
            <div class="card-top">
              <div>
                <div class="card-eyebrow">
                  <span class="card-lang-dot" style="background:${color}; box-shadow: 0 0 8px ${color};"></span>
                  <span>${escapeHtml(school.location)}</span>
                </div>
                <h3 class="card-title">${escapeHtml(school.university)}</h3>
              </div>
            </div>
            <div class="card-badges">${badges.join("")}</div>
            <div class="card-courses">${coursesHtml}</div>
            ${leadNote ? `<p class="card-vi-note">${escapeHtml(leadNote)}</p>` : ""}
          </article>
        `;
      })
      .join("");

    dom.cardsGrid.querySelectorAll(".school-card").forEach((card) => {
      const id = card.getAttribute("data-school-id");
      card.addEventListener("click", () => selectSchool(id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectSchool(id);
        }
      });
    });
  }

  /* ========================================================================
     RIGHT EDITORIAL DRAWER / MOBILE BOTTOM SHEET
     ======================================================================== */

  function selectSchool(schoolId, courseIndex = 0) {
    state.selectedSchoolId = schoolId;
    state.activeCourseIndex = courseIndex;
    state.isEditing = false;

    const school = state.schools.find((s) => s.id === schoolId);
    if (!school) return;

    dom.coordReadout.textContent = formatCoords(school.lat, school.lng);
    renderDrawerContent();
    openDrawer();
    refreshSelectionHighlight();
  }

  function openDrawer() {
    document.body.classList.add("drawer-open");
    dom.drawer.classList.add("is-open");
    dom.drawer.setAttribute("aria-hidden", "false");
    dom.drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      dom.drawerBackdrop.classList.add("is-visible");
    });
  }

  function closeDrawer() {
    state.selectedSchoolId = null;
    state.isEditing = false;
    document.body.classList.remove("drawer-open");
    dom.drawer.classList.remove("is-open", "is-expanded");
    dom.drawer.style.transform = "";
    dom.drawer.setAttribute("aria-hidden", "true");
    dom.drawerBackdrop.classList.remove("is-visible");
    setTimeout(() => {
      if (!state.selectedSchoolId) dom.drawerBackdrop.hidden = true;
    }, 280);
    refreshSelectionHighlight();
  }

  function refreshSelectionHighlight() {
    if (dom.svg) {
      dom.svg.selectAll(".school-node").classed("is-selected", function () {
        return this.getAttribute("data-school-id") === state.selectedSchoolId;
      });
      dom.svg.selectAll(".leader-group").classed("is-selected", function () {
        return this.getAttribute("data-school-id") === state.selectedSchoolId;
      });
    }
    dom.cardsGrid.querySelectorAll(".school-card").forEach((el) => {
      el.classList.toggle("is-selected", el.getAttribute("data-school-id") === state.selectedSchoolId);
    });
  }

  function renderDrawerContent() {
    const school = state.schools.find((s) => s.id === state.selectedSchoolId);
    if (!school) return;

    const courseIndex = Math.min(state.activeCourseIndex, school.courses.length - 1);
    const course = school.courses[courseIndex];
    const lang = getPrimaryLanguage(school);

    dom.drawerCoords.textContent = `${formatCoords(school.lat, school.lng)} · ${school.state.toUpperCase()}`;
    dom.drawerTitle.textContent = school.university;
    dom.drawerLocation.textContent = `${school.location} · ${school.types.join(" / ")}`;

    // Badges
    const badgeList = [];
    if (school.priority === "wishlist") {
      badgeList.push(`<span class="tag-pill tag-wish">★ Top 5 Wishlist</span>`);
    } else {
      badgeList.push(`<span class="tag-pill tag-backup">Backup</span>`);
    }
    badgeList.push(
      `<span class="tag-pill ${lang === "English" ? "tag-en" : "tag-de"}">${escapeHtml(course.language)}</span>`
    );
    if (school.courses.length > 1) {
      badgeList.push(`<span class="tag-pill tag-multi">${school.courses.length} Courses Nested</span>`);
    }
    if (isPaidTuitionValue(course.fee.tuitionFee)) {
      badgeList.push(`<span class="tag-pill tag-paid">Paid Tuition</span>`);
    }
    if (school.vpd_required) {
      badgeList.push(`<span class="tag-pill tag-vpd">VPD Required</span>`);
    }
    if (school.early_deadline) {
      badgeList.push(`<span class="tag-pill tag-early">Early Deadline</span>`);
    }
    dom.drawerBadges.innerHTML = badgeList.join("");

    // Course Tabs (only when courses.length > 1)
    if (school.courses.length > 1) {
      dom.courseTabs.hidden = false;
      dom.courseTabs.innerHTML = school.courses
        .map(
          (c, i) => `
          <button
            type="button"
            class="course-tab-btn${i === courseIndex ? " is-active" : ""}"
            role="tab"
            aria-selected="${i === courseIndex}"
            data-course-index="${i}"
          >
            <span class="course-tab-index">0${i + 1} // ${escapeHtml(c.degree)}</span>
            <span class="course-tab-name">${escapeHtml(c.shortLabel || c.courseName)}</span>
          </button>
        `
        )
        .join("");

      dom.courseTabs.querySelectorAll(".course-tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.activeCourseIndex = Number(btn.getAttribute("data-course-index"));
          state.isEditing = false;
          renderDrawerContent();
        });
      });
    } else {
      dom.courseTabs.hidden = true;
      dom.courseTabs.innerHTML = "";
    }

    const tuitionIsTbd = isTBD(course.fee.tuitionFee);
    const contribIsTbd = isTBD(course.fee.semesterContribution);
    const dateIsTbd = isTBD(course.keyDate);
    const degreeClass =
      course.language === "English" ? "" : course.language === "German" ? " is-de" : " is-mixed";

    const editorBlock = state.isEditing
      ? `
      <form class="inline-editor" id="inline-edit-form">
        <div class="editor-title">QUICK EDIT // FILL TBD OR UPDATE NOTES</div>
        <div class="editor-field">
          <label for="edit-tuition">Tuition Fee (Học phí)</label>
          <input type="text" id="edit-tuition" value="${escapeHtml(course.fee.tuitionFee)}" placeholder="e.g. €0 / Free or €1,500 / semester" />
        </div>
        <div class="editor-field">
          <label for="edit-contrib">Semester Contribution (Phí học kỳ)</label>
          <input type="text" id="edit-contrib" value="${escapeHtml(course.fee.semesterContribution)}" placeholder="e.g. €210 / semester" />
        </div>
        <div class="editor-field">
          <label for="edit-keydate">Key Date / Deadline</label>
          <input type="text" id="edit-keydate" value="${escapeHtml(course.keyDate)}" placeholder="e.g. May 15th" />
        </div>
        <div class="editor-checkbox-row">
          <label class="editor-check">
            <input type="checkbox" id="edit-vpd" ${school.vpd_required ? "checked" : ""} />
            <span>VPD Required</span>
          </label>
          <label class="editor-check">
            <input type="checkbox" id="edit-early" ${school.early_deadline ? "checked" : ""} />
            <span>Early Deadline</span>
          </label>
        </div>
        <div class="editor-field">
          <label for="edit-note-tuition">Ghi chú học phí (VI)</label>
          <textarea id="edit-note-tuition" rows="2">${escapeHtml(course.notesVi?.tuition || "")}</textarea>
        </div>
        <div class="editor-field">
          <label for="edit-note-req">Ghi chú yêu cầu &amp; hồ sơ (VI)</label>
          <textarea id="edit-note-req" rows="2">${escapeHtml(course.notesVi?.requirements || "")}</textarea>
        </div>
        <div class="editor-field">
          <label for="edit-note-deadline">Ghi chú deadline (VI)</label>
          <textarea id="edit-note-deadline" rows="2">${escapeHtml(course.notesVi?.deadline || "")}</textarea>
        </div>
        <div class="editor-actions">
          <button type="submit" class="btn-primary" style="flex:1;">SAVE CHANGES</button>
          <button type="button" class="btn-secondary" id="cancel-edit-btn">CANCEL</button>
        </div>
      </form>
      `
      : "";

    dom.drawerBody.innerHTML = `
      <div class="program-headline">
        <div>
          <div class="program-degree${degreeClass}">${escapeHtml(course.degree)} · ${escapeHtml(course.model.join(" / "))}</div>
          <h3 class="program-name">${escapeHtml(course.courseName)}</h3>
        </div>
        <button type="button" class="edit-toggle-btn${state.isEditing ? " is-active" : ""}" id="toggle-edit-btn">
          <span>${state.isEditing ? "CLOSE EDIT" : "EDIT TBD"}</span>
        </button>
      </div>

      ${editorBlock}

      <div class="spec-grid">
        <div class="spec-card">
          <div class="spec-label"><span>DURATION</span></div>
          <div class="spec-value">${escapeHtml(course.duration.semesters)} Semesters</div>
          <div class="spec-sub">${escapeHtml(course.duration.years)} ${course.duration.years === 1 ? "Year" : "Years"}</div>
        </div>

        <div class="spec-card">
          <div class="spec-label"><span>LANGUAGE &amp; MODEL</span></div>
          <div class="spec-value">${escapeHtml(course.language)}</div>
          <div class="spec-sub">${escapeHtml(course.model.join(" · "))}</div>
        </div>

        <div class="spec-card${tuitionIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>TUITION FEE</span>
            ${tuitionIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${tuitionIsTbd ? "To be confirmed" : escapeHtml(course.fee.tuitionFee)}</div>
          <div class="spec-sub">Học phí</div>
        </div>

        <div class="spec-card${contribIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>SEMESTER CONTRIB.</span>
            ${contribIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${contribIsTbd ? "To be confirmed" : escapeHtml(course.fee.semesterContribution)}</div>
          <div class="spec-sub">Semesterbeitrag</div>
        </div>

        <div class="spec-card is-full${dateIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>KEY DATE // APPLICATION DEADLINE</span>
            ${dateIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${dateIsTbd ? "Chưa có deadline — bấm EDIT TBD để bổ sung" : linkifyText(course.keyDate)}</div>
        </div>
      </div>

      <section class="vi-section" aria-label="Vietnamese notes">
        <div class="section-kicker">
          <span>GHI CHÚ TIẾNG VIỆT // VI BRIEF</span>
          <span>EN + VI</span>
        </div>

        <div class="vi-note-card note-tuition">
          <span class="vi-note-label">HỌC PHÍ &amp; CHI PHÍ</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.tuition || "Chưa có ghi chú.")}</p>
        </div>

        <div class="vi-note-card note-req">
          <span class="vi-note-label">YÊU CẦU &amp; HỒ SƠ (VPD / PORTFOLIO)</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.requirements || "Chưa có ghi chú.")}</p>
        </div>

        <div class="vi-note-card note-deadline">
          <span class="vi-note-label">MỐC THỜI GIAN &amp; LƯU Ý</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.deadline || "Chưa có ghi chú.")}</p>
        </div>
      </section>

      ${renderDossierBlock(course)}

      <div class="drawer-actions">
        <a href="${escapeHtml(course.officialLink)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          <span>OFFICIAL PROGRAM PAGE</span>
          <span aria-hidden="true">↗</span>
        </a>
        ${
          course.instagramAccount
            ? `<a href="${escapeHtml(course.instagramAccount)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                <span>DEPARTMENT INSTAGRAM</span>
                <span aria-hidden="true">↗</span>
              </a>`
            : ""
        }
        ${
          state.hasLocalEdits
            ? `<button type="button" class="btn-ghost-danger" id="reset-edits-btn">Reset all local edits back to data.js</button>`
            : ""
        }
      </div>
    `;

    // Bind Drawer Actions
    const toggleEditBtn = document.getElementById("toggle-edit-btn");
    if (toggleEditBtn) {
      toggleEditBtn.addEventListener("click", () => {
        state.isEditing = !state.isEditing;
        renderDrawerContent();
      });
    }

    const editForm = document.getElementById("inline-edit-form");
    if (editForm) {
      editForm.addEventListener("submit", (e) => {
        e.preventDefault();
        saveCourseEdit(school.id, courseIndex, {
          tuitionFee: document.getElementById("edit-tuition").value,
          semesterContribution: document.getElementById("edit-contrib").value,
          keyDate: document.getElementById("edit-keydate").value,
          vpd_required: document.getElementById("edit-vpd").checked,
          early_deadline: document.getElementById("edit-early").checked,
          noteTuition: document.getElementById("edit-note-tuition").value,
          noteRequirements: document.getElementById("edit-note-req").value,
          noteDeadline: document.getElementById("edit-note-deadline").value
        });
      });

      const cancelBtn = document.getElementById("cancel-edit-btn");
      if (cancelBtn) {
        cancelBtn.addEventListener("click", () => {
          state.isEditing = false;
          renderDrawerContent();
        });
      }
    }

    const resetBtn = document.getElementById("reset-edits-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetLocalEdits);
    }

    dom.drawerBody.scrollTop = 0;
  }

  /* ========================================================================
     MOBILE DRAGGABLE BOTTOM SHEET GESTURES
     ======================================================================== */

  function initBottomSheetDrag() {
    let startY = 0;
    let deltaY = 0;
    let isDragging = false;

    const onStart = (clientY) => {
      if (window.innerWidth >= 768 || !dom.drawer.classList.contains("is-open")) return;
      isDragging = true;
      startY = clientY;
      deltaY = 0;
      dom.drawer.classList.add("is-dragging");
    };

    const onMove = (clientY) => {
      if (!isDragging) return;
      deltaY = clientY - startY;
      if (deltaY > 0) {
        dom.drawer.style.transform = `translateY(${deltaY}px)`;
      } else {
        // Gentle upward resistance before snapping to expanded
        dom.drawer.style.transform = `translateY(${Math.max(deltaY * 0.25, -40)}px)`;
      }
    };

    const onEnd = () => {
      if (!isDragging) return;
      isDragging = false;
      dom.drawer.classList.remove("is-dragging");
      dom.drawer.style.transform = "";

      if (deltaY > 95) {
        if (dom.drawer.classList.contains("is-expanded")) {
          dom.drawer.classList.remove("is-expanded");
        } else {
          closeDrawer();
        }
      } else if (deltaY < -55) {
        dom.drawer.classList.add("is-expanded");
      }
    };

    // Touch events on grab handle
    dom.sheetHandleZone.addEventListener(
      "touchstart",
      (e) => onStart(e.touches[0].clientY),
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (isDragging) onMove(e.touches[0].clientY);
      },
      { passive: true }
    );
    window.addEventListener("touchend", onEnd);

    // Mouse drag support for mobile preview testing
    dom.sheetHandleZone.addEventListener("mousedown", (e) => {
      e.preventDefault();
      onStart(e.clientY);
    });
    window.addEventListener("mousemove", (e) => {
      if (isDragging) onMove(e.clientY);
    });
    window.addEventListener("mouseup", onEnd);
  }

  /* ========================================================================
     PLAYBOOK / GENERAL APPLICATION PROCESS VIEW
     ======================================================================== */

  function loadPlaybookChecks() {
    try {
      const raw = localStorage.getItem(PLAYBOOK_STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function savePlaybookChecks() {
    try {
      localStorage.setItem(PLAYBOOK_STORAGE_KEY, JSON.stringify(state.playbookChecks));
    } catch (_) {
      // ignore storage errors
    }
  }

  function formatMatrixCell(val) {
    if (val === "—") return '<span class="matrix-dash">—</span>';
    if (val === "Yes") return '<span class="matrix-yes">Yes</span>';
    return highlightTbdInline(val);
  }

  function renderPlaybookView() {
    if (!dom.playbookRoot) return;

    // Collect every checkable task across all Playbook modules
    const phaseTasks = PLAYBOOK_DATA.phases.flatMap((p) => p.tasks);
    const langTasks = [...PLAYBOOK_DATA.ieltsPlan.tasks, ...PLAYBOOK_DATA.germanPlan.tasks];
    const scholarshipTasks = PLAYBOOK_DATA.scholarships;
    const visaFlightTasks = [
      ...PLAYBOOK_DATA.visaAndFlights.visaWise,
      ...PLAYBOOK_DATA.visaAndFlights.visaSose,
      ...PLAYBOOK_DATA.visaAndFlights.flights
    ];

    const countDone = (arr) => arr.filter((t) => Boolean(state.playbookChecks[t.id])).length;
    const allTasks = [...phaseTasks, ...langTasks, ...scholarshipTasks, ...visaFlightTasks];
    const totalCount = allTasks.length;
    const doneCount = countDone(allTasks);
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    // Remember open phases when on roadmap tab
    const openPhases = new Set();
    dom.playbookRoot.querySelectorAll(".phase-card[open]").forEach((el) => {
      openPhases.add(el.getAttribute("data-phase-id"));
    });
    const hadPhasesDom = dom.playbookRoot.querySelector(".phase-card") !== null;

    const wishlistSchools = state.schools.filter((s) => s.priority === "wishlist");
    const backupSchools = state.schools.filter((s) => s.priority !== "wishlist");

    const renderTaskRow = (task, tagClass = "") => {
      const checked = Boolean(state.playbookChecks[task.id]);
      return `
        <label class="task-row${checked ? " is-checked" : ""}">
          <input type="checkbox" class="task-checkbox" data-task-id="${escapeHtml(task.id)}" ${checked ? "checked" : ""} />
          <span class="task-content">
            <span class="task-title">
              ${task.tag ? `<span class="task-meta-tag${tagClass ? " " + tagClass : ""}">${escapeHtml(task.tag)}</span>` : ""}
              ${highlightTbdInline(task.title)}
            </span>
            <span class="task-detail">${highlightTbdInline(task.detail)}</span>
          </span>
        </label>
      `;
    };

    const subtabs = [
      { id: "roadmap", label: "01 // ROADMAP", badge: `${countDone(phaseTasks)}/${phaseTasks.length}` },
      { id: "languages", label: "02 // DE & IELTS PLANS", badge: `${countDone(langTasks)}/${langTasks.length}` },
      { id: "scholarships", label: "03 // SCHOLARSHIPS", badge: `${countDone(scholarshipTasks)}/${scholarshipTasks.length}` },
      { id: "visa-flights", label: "04 // VISA & FLIGHTS", badge: `${countDone(visaFlightTasks)}/${visaFlightTasks.length}` },
      { id: "matrix", label: "05 // DOC MATRIX", badge: `${PLAYBOOK_DATA.matrix.length}` }
    ];

    let activePanelHtml = "";

    if (state.activePlaybookTab === "roadmap") {
      const tracksHtml = PLAYBOOK_DATA.tracks
        .map(
          (tr) => `
          <article class="track-card ${tr.cls}">
            <div class="track-head">
              <span class="track-label">${escapeHtml(tr.label)}</span>
              <span class="track-fee">${escapeHtml(tr.fee)}</span>
            </div>
            <p class="track-desc">${highlightTbdInline(tr.desc)}</p>
            <div class="school-jump-row">
              ${tr.schools
                .map((s) => {
                  const isWish = wishlistSchools.some((w) => w.id === s.id);
                  return `<button type="button" class="school-jump-pill${isWish ? " is-wish" : ""}" data-open-school="${escapeHtml(s.id)}" data-course-index="${s.courseIndex || 0}">${isWish ? "★ " : ""}${highlightTbdInline(s.label)} ↗</button>`;
                })
                .join("")}
            </div>
          </article>
        `
        )
        .join("");

      const phasesHtml = PLAYBOOK_DATA.phases
        .map((phase) => {
          const phaseDone = countDone(phase.tasks);
          const isComplete = phaseDone === phase.tasks.length;
          const isOpen = hadPhasesDom ? openPhases.has(phase.id) : phase.defaultOpen;

          return `
            <details class="phase-card" data-phase-id="${escapeHtml(phase.id)}"${isOpen ? " open" : ""}>
              <summary class="phase-summary">
                <div class="phase-title-group">
                  <span class="phase-eyebrow">${escapeHtml(phase.eyebrow)}</span>
                  <span class="phase-name">${escapeHtml(phase.title)}</span>
                </div>
                <div class="phase-right">
                  <span class="phase-count-pill${isComplete ? " is-complete" : ""}">${phaseDone} / ${phase.tasks.length}</span>
                  <span class="dossier-chevron" aria-hidden="true">+</span>
                </div>
              </summary>
              <div class="phase-tasks">
                ${phase.tasks.map((task) => renderTaskRow(task)).join("")}
              </div>
            </details>
          `;
        })
        .join("");

      const calendarHtml = PLAYBOOK_DATA.calendar
        .map((item) => {
          const levelClass = item.level === "urgent" ? " is-urgent" : item.level === "early" ? " is-early" : "";
          return `
            <div class="cal-item${levelClass}">
              <span class="cal-date">${escapeHtml(item.date)}</span>
              <p class="cal-action">${highlightTbdInline(item.action)}</p>
              ${
                item.schools.length
                  ? `<div class="school-jump-row">
                      ${item.schools
                        .map((s) => {
                          const isWish = wishlistSchools.some((w) => w.id === s.id);
                          return `<button type="button" class="school-jump-pill${isWish ? " is-wish" : ""}" data-open-school="${escapeHtml(s.id)}" data-course-index="${s.courseIndex || 0}">${isWish ? "★ " : ""}${escapeHtml(s.label)} ↗</button>`;
                        })
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("");

      activePanelHtml = `
        <section class="priority-strip" aria-label="Wishlist priority tiers">
          <div class="priority-box is-wishlist">
            <div class="priority-box-head">
              <span>★ TOP 5 WISHLIST (PRIORITY TIER 1 · 6 PROGRAMS)</span>
              <span>WISE 2028/29 + SOSE 2029</span>
            </div>
            <div class="school-jump-row">
              ${wishlistSchools
                .map(
                  (s) =>
                    `<button type="button" class="school-jump-pill is-wish" data-open-school="${escapeHtml(s.id)}" data-course-index="0">★ ${escapeHtml(s.shortName)} ↗</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="priority-box">
            <div class="priority-box-head">
              <span>BACKUP SCHOOLS (TIER 2 · 4 PROGRAMS)</span>
              <span>ALL TUITION-FREE</span>
            </div>
            <div class="school-jump-row">
              ${backupSchools
                .map(
                  (s) =>
                    `<button type="button" class="school-jump-pill" data-open-school="${escapeHtml(s.id)}" data-course-index="0">${escapeHtml(s.shortName)} ↗</button>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <section aria-label="Credential verification tracks">
          <div class="playbook-block-kicker" style="margin-bottom: 12px;">
            <span>CREDENTIAL VERIFICATION ROUTER // 3 TRACKS</span>
            <span>DO NOT MIX PORTALS</span>
          </div>
          <div class="tracks-grid">${tracksHtml}</div>
        </section>

        <section class="playbook-main-grid">
          <div class="phases-column">
            <div class="playbook-block-kicker">
              <span>STEP-BY-STEP CHECKLIST // 7 PHASES</span>
              <span>AUTO-SAVED LOCALLY</span>
            </div>
            ${phasesHtml}
          </div>

          <div class="calendar-column">
            <div class="playbook-block-kicker">
              <span>CHRONOLOGICAL CALENDAR // 2027 → 2029</span>
              <span>CLICK SCHOOL FOR DOSSIER</span>
            </div>
            <div class="calendar-card">
              <div class="cal-timeline">${calendarHtml}</div>
            </div>
          </div>
        </section>
      `;
    } else if (state.activePlaybookTab === "languages") {
      const ielts = PLAYBOOK_DATA.ieltsPlan;
      const german = PLAYBOOK_DATA.germanPlan;
      activePanelHtml = `
        <section class="two-col-modules" aria-label="German and IELTS study plans">
          <article class="module-panel">
            <div class="module-header">
              <div>
                <div class="module-eyebrow">${escapeHtml(ielts.eyebrow)}</div>
                <h3 class="module-title">${escapeHtml(ielts.title)}</h3>
              </div>
              <span class="phase-count-pill${countDone(ielts.tasks) === ielts.tasks.length ? " is-complete" : ""}">${countDone(ielts.tasks)} / ${ielts.tasks.length}</span>
            </div>
            <p class="module-callout">${escapeHtml(ielts.callout)}</p>
            <div class="band-math-grid">
              ${ielts.bands
                .map(
                  (b) => `
                <div class="band-cell">
                  <div class="band-cell-k">${escapeHtml(b.k)}</div>
                  <div class="band-cell-v">${escapeHtml(b.v)}</div>
                </div>
              `
                )
                .join("")}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${ielts.tasks.map((t) => renderTaskRow(t)).join("")}
            </div>
          </article>

          <article class="module-panel">
            <div class="module-header">
              <div>
                <div class="module-eyebrow is-de">${escapeHtml(german.eyebrow)}</div>
                <h3 class="module-title">${escapeHtml(german.title)}</h3>
              </div>
              <span class="phase-count-pill${countDone(german.tasks) === german.tasks.length ? " is-complete" : ""}">${countDone(german.tasks)} / ${german.tasks.length}</span>
            </div>
            <p class="module-callout is-de">${escapeHtml(german.callout)}</p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${german.tasks.map((t) => renderTaskRow(t, "is-de")).join("")}
            </div>
          </article>
        </section>
      `;
    } else if (state.activePlaybookTab === "scholarships") {
      const schHtml = PLAYBOOK_DATA.scholarships
        .map((item) => {
          const checked = Boolean(state.playbookChecks[item.id]);
          const isWish = item.tier === "wishlist";
          return `
            <div class="task-row${checked ? " is-checked" : ""}" style="flex-direction:column;gap:8px;cursor:default;">
              <label style="display:flex;align-items:flex-start;gap:11px;width:100%;cursor:pointer;">
                <input type="checkbox" class="task-checkbox" data-task-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                <span class="task-content">
                  <span class="task-title">
                    <span class="task-meta-tag${isWish ? " is-wish" : ""}">${escapeHtml(item.window)}</span>
                    ${highlightTbdInline(item.title)}
                  </span>
                  <span class="scholarship-amount" style="margin-top:2px;">${highlightTbdInline(item.amount)}</span>
                  <span class="task-detail">${highlightTbdInline(item.detail)}</span>
                </span>
              </label>
              ${
                item.schools && item.schools.length
                  ? `<div class="school-jump-row" style="padding-left:28px;">
                      ${item.schools
                        .map(
                          (s) =>
                            `<button type="button" class="school-jump-pill${s.label.includes("★") ? " is-wish" : ""}" data-open-school="${escapeHtml(s.id)}" data-course-index="0">${escapeHtml(s.label)} ↗</button>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>
          `;
        })
        .join("");

      activePanelHtml = `
        <section class="module-panel" aria-label="All scholarships timeline">
          <div class="module-header">
            <div>
              <div class="module-eyebrow is-wish">FUNDING TRACKER // DAAD + ALL 9 DEUTSCHLANDSTIPENDIUM WINDOWS</div>
              <h3 class="module-title">All Scholarships Timeline (2027 → 2029)</h3>
            </div>
            <span class="phase-count-pill${countDone(scholarshipTasks) === scholarshipTasks.length ? " is-complete" : ""}">${countDone(scholarshipTasks)} / ${scholarshipTasks.length}</span>
          </div>
          <p class="module-callout is-warn">
            <strong>Priority Strategy:</strong> DAAD (Autumn 2027, €992/mo) is the only full-ride scholarship — it waives the €11,904 blocked account AND enables Baden-Württemberg LHGebG €1,500 tuition exemption at ★ Pforzheim &amp; ★ HfG Gmünd. Deutschlandstipendium (€300/mo) is a partial merit supplement available at all 9 schools.
          </p>
          <div style="display:flex;flex-direction:column;gap:10px;">${schHtml}</div>
        </section>
      `;
    } else if (state.activePlaybookTab === "visa-flights") {
      const vf = PLAYBOOK_DATA.visaAndFlights;
      activePanelHtml = `
        <section class="two-col-modules" aria-label="Visa and flight timelines">
          <article class="module-panel">
            <div class="module-header">
              <div>
                <div class="module-eyebrow">VIETNAM → GERMANY // APS (4–8 WKS) + VFS GLOBAL (6–12 WKS)</div>
                <h3 class="module-title">Visa Application Timeline</h3>
              </div>
              <span class="phase-count-pill">${countDone([...vf.visaWise, ...vf.visaSose])} / ${vf.visaWise.length + vf.visaSose.length}</span>
            </div>
            <div class="dossier-sublabel">TRACK A // WISE 2028/29 (OCT 2028 ARRIVAL — ★ KISD, ★ WEIMAR, ★ PFORZHEIM, ★ HFG)</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${vf.visaWise.map((t) => renderTaskRow(t, "is-wish")).join("")}
            </div>
            <div class="dossier-sublabel" style="margin-top:6px;">TRACK B // SOSE 2029 (MAR 2029 ARRIVAL — ★ HM MÜNCHEN, ★ HFG SOSE)</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${vf.visaSose.map((t) => renderTaskRow(t, "is-de")).join("")}
            </div>
          </article>

          <article class="module-panel">
            <div class="module-header">
              <div>
                <div class="module-eyebrow is-wish">RELOCATION // VIETNAM → GERMANY AIRPORTS</div>
                <h3 class="module-title">Flight Tickets &amp; Arrival Timeline</h3>
              </div>
              <span class="phase-count-pill">${countDone(vf.flights)} / ${vf.flights.length}</span>
            </div>
            <p class="module-callout is-warn">
              <strong>Golden Rule:</strong> Never buy a non-refundable flight before your German student visa is stamped! Aim to land 10–14 days before orientation for Anmeldung, dorm keys &amp; bank activation.
            </p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${vf.flights.map((t) => renderTaskRow(t)).join("")}
            </div>
            <div class="dossier-sublabel" style="margin-top:6px;">BEST DESTINATION AIRPORTS FOR YOUR ★ TOP 5 WISHLIST</div>
            <div class="airport-grid">
              ${vf.airports
                .map(
                  (a) => `
                <div class="airport-card" data-open-school="${escapeHtml(a.id)}" data-course-index="0">
                  <span class="airport-code">${escapeHtml(a.code)}</span>
                  <span class="airport-uni">${escapeHtml(a.uni)}</span>
                  <span class="airport-route">${escapeHtml(a.route)}</span>
                </div>
              `
                )
                .join("")}
            </div>
          </article>
        </section>
      `;
    } else if (state.activePlaybookTab === "matrix") {
      const matrixRowsHtml = PLAYBOOK_DATA.matrix
        .map(
          (row) => `
          <tr class="${row.priority === "wishlist" ? "is-wish-row" : ""}" data-open-school="${escapeHtml(row.id)}" data-course-index="${row.courseIndex}">
            <td class="matrix-program-cell">${escapeHtml(row.name)}</td>
            <td>${formatMatrixCell(row.aps)}</td>
            <td>${formatMatrixCell(row.verify)}</td>
            <td>${formatMatrixCell(row.lang)}</td>
            <td>${formatMatrixCell(row.portfolio)}</td>
            <td>${formatMatrixCell(row.outline)}</td>
            <td>${formatMatrixCell(row.motivation)}</td>
            <td>${formatMatrixCell(row.rec)}</td>
            <td>${formatMatrixCell(row.exam)}</td>
          </tr>
        `
        )
        .join("");

      activePanelHtml = `
        <section class="matrix-card" aria-label="Quick-reference document matrix">
          <div class="playbook-block-kicker">
            <span>QUICK-REFERENCE DOCUMENT MATRIX // ★ TOP 5 WISHLIST FIRST, THEN 4 BACKUPS</span>
            <span>CLICK ANY ROW TO INSPECT</span>
          </div>
          <div class="matrix-scroll">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>APS (VN)</th>
                  <th>Verification</th>
                  <th>Language</th>
                  <th>Portfolio</th>
                  <th>Outline / Exposé</th>
                  <th>Motivation</th>
                  <th>Rec Letter</th>
                  <th>Test / Interview</th>
                </tr>
              </thead>
              <tbody>${matrixRowsHtml}</tbody>
            </table>
          </div>
        </section>
      `;
    }

    dom.playbookRoot.innerHTML = `
      <header class="playbook-hero">
        <div>
          <div class="playbook-eyebrow">TARGET INTAKE // WISE 2028/29 (OCT 2028) – SOSE 2029 (MAR 2029)</div>
          <h2 class="playbook-title">MASTER PLAYBOOK &amp; 2027–2029 ROADMAP</h2>
          <p class="playbook-subtitle">
            Prioritized around your ★ Top 5 Wishlist (KISD, Weimar, Pforzheim, HfG Gmünd, HM) — combining Application Phases, German A0→TestDaF 4 &amp; IELTS 7.5–8.0 Study Plans, All Scholarships, Visa &amp; Flights. Every checkbox auto-saves locally.
          </p>
        </div>
        <div class="playbook-progress-box">
          <div class="playbook-progress-meta">
            <span>${String(doneCount).padStart(2, "0")} / ${totalCount} TASKS DONE</span>
            <span class="playbook-progress-pct">${pct}%</span>
          </div>
          <div class="playbook-progress-track">
            <div class="playbook-progress-fill" style="width: ${pct}%;"></div>
          </div>
          ${
            doneCount > 0
              ? `<button type="button" class="playbook-reset-btn" id="reset-playbook-btn">Reset all checkboxes</button>`
              : ""
          }
        </div>
      </header>

      <nav class="playbook-subtabs" role="tablist" aria-label="Playbook sections">
        ${subtabs
          .map(
            (tab) => `
          <button
            type="button"
            class="playbook-subtab${state.activePlaybookTab === tab.id ? " is-active" : ""}"
            role="tab"
            aria-selected="${state.activePlaybookTab === tab.id}"
            data-playbook-tab="${tab.id}"
          >
            <span>${tab.label}</span>
            <span class="subtab-badge">${tab.badge}</span>
          </button>
        `
          )
          .join("")}
      </nav>

      ${activePanelHtml}
    `;

    // Bind Playbook sub-tabs
    dom.playbookRoot.querySelectorAll("[data-playbook-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePlaybookTab = btn.getAttribute("data-playbook-tab");
        renderPlaybookView();
      });
    });

    // Bind checkbox persistence
    dom.playbookRoot.querySelectorAll(".task-checkbox").forEach((input) => {
      input.addEventListener("change", () => {
        const taskId = input.getAttribute("data-task-id");
        state.playbookChecks[taskId] = input.checked;
        savePlaybookChecks();
        renderPlaybookView();
      });
    });

    // Bind Reset Checklist
    const resetPlaybookBtn = document.getElementById("reset-playbook-btn");
    if (resetPlaybookBtn) {
      resetPlaybookBtn.addEventListener("click", () => {
        state.playbookChecks = {};
        savePlaybookChecks();
        renderPlaybookView();
        showToast("Playbook checklist reset");
      });
    }

    // Bind clickable school pills, airport cards & matrix rows -> open 1/3 editorial drawer directly!
    dom.playbookRoot.querySelectorAll("[data-open-school]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const schoolId = el.getAttribute("data-open-school");
        const courseIdx = Number(el.getAttribute("data-course-index") || 0);
        selectSchool(schoolId, courseIdx);
      });
    });
  }

  /* ========================================================================
     HUD COUNTS, FILTERS, VIEW TOGGLE & EVENTS
     ======================================================================== */

  function updateFilterCounts() {
    const keys = ["all", "wishlist", "tuition-free", "english", "two-courses", "vpd-alert"];
    keys.forEach((key) => {
      const count = state.schools.filter((s) => matchesFilter(s, key)).length;
      const badge = document.querySelector(`[data-count-for="${key}"]`);
      if (badge) badge.textContent = String(count);
    });

    const visibleSchools = getFilteredSchools();
    const visibleCourses = visibleSchools.reduce((sum, s) => sum + s.courses.length, 0);
    const pad2 = (n) => String(n).padStart(2, "0");
    dom.visibleCount.textContent = `${pad2(visibleSchools.length)} UNIVERSITIES · ${pad2(visibleCourses)} COURSES`;
  }

  function updateUnsavedIndicator() {
    dom.unsavedDot.hidden = !state.hasLocalEdits;
  }

  function refreshAllViews() {
    updateFilterCounts();
    renderMap();
    renderListView();
  }

  function setView(viewName) {
    state.activeView = viewName;
    dom.viewButtons.forEach((btn) => {
      const active = btn.getAttribute("data-view") === viewName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const isMap = viewName === "map";
    const isList = viewName === "list";
    const isPlaybook = viewName === "playbook";

    dom.mapView.hidden = !isMap;
    dom.listView.hidden = !isList;
    if (dom.playbookView) dom.playbookView.hidden = !isPlaybook;
    if (dom.filterBar) dom.filterBar.hidden = isPlaybook;

    if (isMap) {
      requestAnimationFrame(() => renderMap());
    } else if (isList) {
      hideTooltip();
      renderListView();
    } else if (isPlaybook) {
      hideTooltip();
      renderPlaybookView();
    }
  }

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    requestAnimationFrame(() => dom.toast.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove("is-visible");
      setTimeout(() => {
        dom.toast.hidden = true;
      }, 260);
    }, 3000);
  }

  function bindEvents() {
    // Filter chips
    dom.filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.activeFilter = chip.getAttribute("data-filter");
        dom.filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        refreshAllViews();
      });
    });

    // Map / List toggle
    dom.viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.getAttribute("data-view")));
    });

    // Export updated data.js
    dom.exportBtn.addEventListener("click", exportUpdatedDataJs);

    // Legend collapse toggle
    const setLegendState = (collapsed) => {
      dom.legendPanel.classList.toggle("is-collapsed", collapsed);
      dom.legendToggle.setAttribute("aria-expanded", String(!collapsed));
      const chevron = dom.legendToggle.querySelector(".legend-chevron");
      if (chevron) chevron.textContent = collapsed ? "+" : "−";
    };

    if (window.innerWidth < 768) {
      setLegendState(true);
    }

    dom.legendToggle.addEventListener("click", () => {
      setLegendState(!dom.legendPanel.classList.contains("is-collapsed"));
    });

    // Drawer close controls
    dom.drawerCloseBtn.addEventListener("click", closeDrawer);
    dom.drawerBackdrop.addEventListener("click", closeDrawer);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.selectedSchoolId) {
        closeDrawer();
      }
    });

    // Responsive resize debounce
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.activeView === "map") renderMap();
      }, 120);
    });

    initBottomSheetDrag();
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */

  async function init() {
    state.schools = loadSchoolsWithLocalEdits();
    state.playbookChecks = loadPlaybookChecks();
    updateUnsavedIndicator();
    updateFilterCounts();
    bindEvents();
    renderPlaybookView();

    if (typeof d3 === "undefined") {
      dom.mapStatus.innerHTML =
        '<span>D3.JS CDN UNAVAILABLE OFFLINE · SWITCH TO LIST OR PLAYBOOK VIEW</span>';
      renderListView();
      return;
    }

    dom.svg = d3.select(dom.svgEl);
    state.geoData = await loadGermanyCartography();
    dom.mapStatus.classList.add("is-hidden");

    renderMap();
    renderListView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
