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
        label: "Track A · uni-assist VPD & Dual-Path",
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
        label: "Track B · Studienkolleg Konstanz",
        fee: "FREE (BW State)",
        desc: "Send foreign degree documents to the Foreign Studies Commission of Baden-Württemberg 2–3 months before May 15 / Nov 15, then apply directly to HfG.",
        schools: [
          { id: "hfg-schwaebisch-gmuend", label: "HfG Gmünd" }
        ]
      },
      {
        id: "track-c",
        cls: "track-c",
        label: "Track C · Direct University Portals",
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
    masterTimeline: [
      {
        id: "block-01",
        period: "Block 01 · Jan – Apr 2027",
        title: "Foundation Audit, IELTS 7.5–8.0 Sprint, German A1→A2 & APS Start",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "p0-ects",
            cat: "application",
            date: "JAN – FEB 2027",
            wishlist: true,
            title: "Verify ECTS equivalence (180 vs 210 vs 240 CP), convert GPA & clear TBD emails",
            detail: "180 ECTS direct: ★ Weimar, ★ Pforzheim MACD, ★ KISD. 210 ECTS ideal (180 bridgeable): ★ HfG Gmünd, ★ HM (>=18-wk practical), TH Augsburg. 240 CP: HS Hannover (bridgeable w/ >=4 mo work). Convert GPA (★ Pforzheim MCM <=2.5 Design; ★ HM <=2.5) and confirm remaining TBD rules via email."
          },
          {
            id: "ielts-w1",
            cat: "ielts",
            date: "FEB 2027 · WKS 1–3",
            wishlist: true,
            title: "IELTS Sprint Part 1: Timed diagnostic + Writing Task 1 (18m) & Task 2 (38m) mastery",
            detail: "Leverage your EF SET C2 Listening & Reading (target 8.5–9.0). Focus 60% of prep on Writing (7.0–7.5): write 3 timed essays/week with Band 8 rubric feedback."
          },
          {
            id: "ielts-w4-5",
            cat: "ielts",
            date: "MAR 2027 · WKS 4–7",
            wishlist: true,
            title: "IELTS Sprint Part 2: Speaking Part 2/3 daily drill + 4 full computer-delivered mocks",
            detail: "15 min/day recorded design/culture cue cards + 2 timed mocks/week (Cambridge 17–19) to eliminate Reading Not Given traps and lock 8.5+ L/R."
          },
          {
            id: "ielts-w8",
            cat: "ielts",
            date: "LATE MAR / EARLY APR 2027",
            wishlist: true,
            title: "Sit official Computer-Delivered IELTS Academic (Target: Band 7.5 – 8.0)",
            detail: "Results in 1–5 days. Taking IELTS in Mar–Apr 2027 keeps the 2-year validity alive through Mar–Apr 2029 — covering DAAD (Autumn 2027), ★ KISD, ★ Pforzheim MCM & SoSe 2029 before German ramps up!",
            schools: [
              { id: "th-koeln-kisd", label: "★ KISD" },
              { id: "hs-pforzheim", courseIndex: 1, label: "★ Pforzheim MCM" }
            ]
          },
          {
            id: "de-a1-a2",
            cat: "german",
            date: "JAN – MAR 2027",
            wishlist: true,
            title: "Complete German A1 → A2 foundation (12–15 hrs/wk alongside IELTS)",
            detail: "Goethe-Institut / structured intensive course + DW Nicos Weg + Anki core 1,500 words (cases, modal verbs, Perfekt/Präteritum, Nebensätze)."
          },
          {
            id: "p1-aps",
            cat: "visa",
            date: "MAR – APR 2027",
            wishlist: true,
            title: "Apply for APS Certificate Vietnam early (4–8 wks avg; 2–3 mos peak)",
            detail: "Critical gatekeeper: APS DigZert never expires and is mandatory BEFORE uni-assist (Jan 2028), ★ Pforzheim & your German student visa."
          },
          {
            id: "p1-translations",
            cat: "application",
            date: "MAR – APR 2027",
            wishlist: false,
            title: "Prepare certified EN/DE translations & copies of academic documents",
            detail: "High school diploma, Bachelor's degree certificate, and full Transcript of Records showing credits and grades."
          }
        ]
      },
      {
        id: "block-02",
        period: "Block 02 · May – Sep 2027",
        title: "German B1 → B2 All-In, APS Completion & DAAD Q2 Live Check",
        priorityBlock: false,
        defaultOpen: true,
        items: [
          {
            id: "sc-daad-q2",
            cat: "scholarship",
            date: "Q2 2027 (CHECK LIVE)",
            wishlist: true,
            title: "Check DAAD Design Scholarship live Autumn 2027 deadline for Vietnam on daad.de",
            detail: "DAAD updates country-specific deadlines every Q2 (exact Autumn 2027 date: TBD). Confirm exact portfolio Media Database specs."
          },
          {
            id: "de-b1",
            cat: "german",
            date: "APR – JUN 2027",
            wishlist: true,
            title: "Go all-in on German B1 (18–20 hrs/wk — IELTS is done!)",
            detail: "Intensive B1 course + 30 min/day Easy German / DW Top-Thema + 2×/wk 1-on-1 speaking tutor. Pass Goethe B1 mock >= 80%."
          },
          {
            id: "visa-aps",
            cat: "visa",
            date: "MAY – JUN 2027",
            wishlist: true,
            title: "Receive digital APS DigZert (Vietnam)",
            detail: "Verify name/degree details carefully and archive PDF for uni-assist, direct portals & VFS Global."
          },
          {
            id: "de-b2",
            cat: "german",
            date: "JUL – OCT 2027",
            wishlist: true,
            title: "Build solid German B2 across all 4 skills (18–20 hrs/wk)",
            detail: "Aspekte neu B2 / Sicher! B2 + read German design media (PAGE, Slanted, Form) + 2 structured essays/week with tutor corrections. Check if B2 qualifies for ★ Weimar prep path."
          }
        ]
      },
      {
        id: "block-03",
        period: "Block 03 · Oct – Nov 2027",
        title: "★ Full Scholarship Wave (DAAD Autumn 2027) & Recommendation Letters",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "sc-daad-apply",
            cat: "scholarship",
            date: "OCT – NOV 2027 (TOP PRIORITY)",
            wishlist: true,
            title: "Apply: DAAD Study Scholarship (Fine Art, Design, Visual Comm & Film) for Oct 2028",
            detail: "€992/mo + insurance + €460/yr study allowance + travel. Waives €11,904 Sperrkonto for visa AND enables BW LHGebG €1,500 tuition exemption at ★ Pforzheim & ★ HfG Gmünd! Submit DAAD Portal + upload portfolio to DAAD Media Database.",
            schools: [
              { id: "th-koeln-kisd", label: "★ KISD" },
              { id: "bauhaus-weimar", label: "★ Weimar" },
              { id: "hs-pforzheim", label: "★ Pforzheim" },
              { id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }
            ]
          },
          {
            id: "sc-foundations",
            cat: "scholarship",
            date: "OCT – NOV 2027 (OPTIONAL)",
            wishlist: false,
            title: "Optional: Check German Begabtenförderwerke deadlines",
            detail: "Heinrich-Böll, Friedrich-Ebert, Konrad-Adenauer, Rosa-Luxemburg (~€992/mo + study allowance; strong German & civic engagement required)."
          },
          {
            id: "p3-rec-letters",
            cat: "application",
            date: "NOV 2027",
            wishlist: true,
            title: "Secure 1–2 academic / professional recommendation letters",
            detail: "Mandatory for ★ TH Köln (KISD) and ★ HS Pforzheim MACD; optional supporting proof for HS Hannover.",
            schools: [
              { id: "th-koeln-kisd", label: "★ KISD" },
              { id: "hs-pforzheim", courseIndex: 0, label: "★ Pforzheim MACD" }
            ]
          }
        ]
      },
      {
        id: "block-04",
        period: "Block 04 · Dec 2027 – Feb 2028",
        title: "German C1 + Digital TestDaF #1, Master Portfolio & Credential Verification",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "de-c1-drill",
            cat: "german",
            date: "NOV 2027 – JAN 2028",
            wishlist: true,
            title: "C1 core + Digital TestDaF simulation (20 hrs/wk) & book exam seat early!",
            detail: "Mit Erfolg zum digitalen TestDaF + testdaf.de model exams. Goethe Hanoi/HCMC has ~30 seats/session — register the day seats open."
          },
          {
            id: "p3-portfolio",
            cat: "application",
            date: "DEC 2027 – JAN 2028",
            wishlist: true,
            title: "Build modular Master Design Portfolio + tailored school outlines/letters",
            detail: "Document problem, audience, process, theory & exact personal role per project. Draft: ★ Weimar topic outline, ★ KISD English Letter of Intent, ★ HfG Projektskizze (<=500w), Hannover synopsis (optional free Zoom consult!), HSBI Exposé, HAW signed Authorship."
          },
          {
            id: "de-exam1",
            cat: "german",
            date: "JAN – FEB 2028",
            wishlist: true,
            title: "Sit Digital TestDaF Attempt #1 (~3-week results turnaround)",
            detail: "Target TDN 4×4 (and >16 for ★ Pforzheim MACD) so results arrive before March 31 (★ Weimar) and April 30 (★ Pforzheim MACD)."
          },
          {
            id: "p4-vpd-batch",
            cat: "application",
            date: "JAN – EARLY FEB 2028 (TRACK A)",
            wishlist: true,
            title: "Submit Track A uni-assist VPDs early (allow 6–8 weeks!)",
            detail: "€75 first + €30/additional. Submit degree + transcripts + APS for ★ Weimar, ★ KISD (academic docs only — NO portfolio to uni-assist), TH Augsburg (due Apr 15!), HAW & HSBI.",
            schools: [
              { id: "bauhaus-weimar", label: "★ Weimar" },
              { id: "th-koeln-kisd", label: "★ KISD" },
              { id: "tha-augsburg", label: "TH Augsburg" },
              { id: "haw-hamburg", label: "HAW Hamburg" },
              { id: "hsbi-bielefeld", label: "HSBI" }
            ]
          },
          {
            id: "p4-konstanz",
            cat: "application",
            date: "FEB 2028 (TRACK B)",
            wishlist: true,
            title: "Send ★ HfG Schwäbisch Gmünd docs to Studienkolleg Konstanz (Free)",
            detail: "Free BW state credential recognition — send 2–3 months before the May 15, 2028 WiSe deadline.",
            schools: [{ id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }]
          }
        ]
      },
      {
        id: "block-05",
        period: "Block 05 · Mar – Apr 2028",
        title: "★ Core WiSe 2028/29 Submission Sprint (KISD, Weimar, Pforzheim MACD)",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "p5-hannover",
            cat: "application",
            date: "JAN 1 – MAR 15, 2028",
            wishlist: false,
            title: "Backup: Submit HS Hannover international application before March 15",
            detail: "5 weeks earlier than the domestic April 19 deadline! Submit portfolio + Master's thesis synopsis.",
            schools: [{ id: "hs-hannover", label: "HS Hannover" }]
          },
          {
            id: "sc-owl",
            cat: "scholarship",
            date: "MAR 15 – MAY 5, 2028",
            wishlist: false,
            title: "Backup: HSBI Bielefeld Deutschlandstipendium (Studienfonds OWL)",
            detail: "€300/mo (€3,600/yr) — fixed annual window on studienfonds-owl.de for WiSe 2028/29.",
            schools: [{ id: "hsbi-bielefeld", label: "HSBI Bielefeld" }]
          },
          {
            id: "p5-mar",
            cat: "application",
            date: "MID-FEB – MAR 31, 2028",
            wishlist: true,
            title: "★ Submit Bauhaus Weimar (Mar 31) & TH Köln KISD uni-assist (Mar 31)",
            detail: "Weimar: Bauhaus.CampusPortal + uni-assist + portfolio & topic outline. KISD Path A: academic credentials + APS via uni-assist.",
            schools: [
              { id: "bauhaus-weimar", label: "★ Weimar" },
              { id: "th-koeln-kisd", label: "★ KISD" }
            ]
          },
          {
            id: "p5-tha",
            cat: "application",
            date: "MAR 5 – APR 15, 2028",
            wishlist: false,
            title: "Backup: Submit TH Augsburg Stage 1 (VPD + Portfolio + CV + Letter)",
            detail: "Upload to THA portal by April 15, 2028; Stage 2 Colloquium takes place in July 2028.",
            schools: [{ id: "tha-augsburg", label: "TH Augsburg" }]
          },
          {
            id: "p5-apr",
            cat: "application",
            date: "APR 15 – APR 30, 2028",
            wishlist: true,
            title: "★ Submit Pforzheim MACD (Apr 30 hard cut-off) & KISD CaMS (~Apr 30)",
            detail: "MACD uses 2 separate portals on desktop (Ausschlussfrist — incomplete files rejected). KISD Path B: upload English portfolio, Letter of Intent & Rec Letter to TH Köln CaMS.",
            schools: [
              { id: "hs-pforzheim", courseIndex: 0, label: "★ Pforzheim MACD" },
              { id: "th-koeln-kisd", label: "★ KISD" }
            ]
          },
          {
            id: "de-exam2",
            cat: "german",
            date: "APR – MAY 2028 (IF NEEDED)",
            wishlist: true,
            title: "German Backup Attempt #2 (Digital TestDaF or telc C1 Hochschule)",
            detail: "Only if Attempt #1 missed a TDN 4 section — covers ★ HfG WiSe (May 15), ★ Pforzheim MCM (Jun 15) & HAW/HSBI (Jul 15)."
          }
        ]
      },
      {
        id: "block-06",
        period: "Block 06 · May – Jul 2028",
        title: "★ HfG WiSe, ★ Pforzheim MCM, Aptitude Exams, Summer Stipendien & Flight Alerts",
        priorityBlock: false,
        defaultOpen: true,
        items: [
          {
            id: "p5-haw-port",
            cat: "application",
            date: "~EARLY MAY 2028 (TBD · 2027 REF: MAY 4)",
            wishlist: false,
            title: "Backup: HAW Hamburg Step 1 digital portfolio (Mappe) & Statement of Authorship",
            detail: "Upload via HAW Design portal; shortlisted candidates attend online interviews (~early June 2028, TBD).",
            schools: [{ id: "haw-hamburg", label: "HAW Hamburg" }]
          },
          {
            id: "p5-may",
            cat: "application",
            date: "BY MAY 15, 2028",
            wishlist: true,
            title: "★ Submit HfG Schwäbisch Gmünd (WiSe 2028/29) direct application",
            detail: "Portfolio + Projektskizze (<=500 words) + Studienkolleg Konstanz recognition. Selection interview follows ~3 weeks later.",
            schools: [{ id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }]
          },
          {
            id: "sc-spring28-wish",
            cat: "scholarship",
            date: "SPRING / SUMMER 2028 (~MAY–JUN · TBD)",
            wishlist: true,
            title: "★ Apply Deutschlandstipendium (€300/mo) — Pforzheim, HfG Gmünd (+ HsH & THA)",
            detail: "Pforzheim opens preceding Summer Semester (e-campus); HfG Gmünd ~May/Jun (deutschlandstipendium@hfg-gmuend.de); Backups HsH (Spring) & THA (~mid-Jun).",
            schools: [
              { id: "hs-pforzheim", label: "★ Pforzheim" },
              { id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" },
              { id: "hs-hannover", label: "HS Hannover" },
              { id: "tha-augsburg", label: "TH Augsburg" }
            ]
          },
          {
            id: "p5-jun-jul",
            cat: "application",
            date: "BY JUN 15 & JUL 15, 2028",
            wishlist: true,
            title: "★ Submit Pforzheim MCM (Jun 15) + Backups: HSBI (Jun 15 / Jul 15), myHAW (Jul 15), THA Exam (Jul)",
            detail: "Upload MCM on campus.hs-pforzheim.de (German C1 + English B2). Complete Step 2 VPD + aptitude uploads for HAW & HSBI.",
            schools: [
              { id: "hs-pforzheim", courseIndex: 1, label: "★ Pforzheim MCM" },
              { id: "hsbi-bielefeld", label: "HSBI" },
              { id: "haw-hamburg", label: "HAW Hamburg" },
              { id: "tha-augsburg", label: "TH Augsburg" }
            ]
          },
          {
            id: "flt-alerts",
            cat: "flight",
            date: "JUN 2028",
            wishlist: true,
            title: "Set WiSe 2028/29 flight price alerts only — DO NOT buy non-refundable tickets yet!",
            detail: "Track HAN/SGN → FRA / DUS / STR (Vietnam Airlines, Qatar, Emirates, Singapore, Turkish; look for 30–40 kg student baggage deals)."
          }
        ]
      },
      {
        id: "block-07",
        period: "Block 07 · Jul – Sep 2028",
        title: "★ WiSe 2028/29 Visa (VFS), Dorms, KISD Stipendium & Flight Arrival",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "visa-wise-fin",
            cat: "visa",
            date: "MID-JUN – EARLY JUL 2028",
            wishlist: true,
            title: "Set up Sperrkonto (€11,904/yr) OR DAAD Award Letter + Statutory Health Insurance",
            detail: "Add BW €1,500/sem proof if enrolling at ★ Pforzheim / ★ HfG without DAAD. Arrange German statutory health insurance (~€140–€145/mo, incl. incoming travel coverage)."
          },
          {
            id: "p6-housing",
            cat: "application",
            date: "IMMEDIATELY ON ADMISSION",
            wishlist: true,
            title: "Apply to Studierendenwerk dorms the same week your admission letter arrives",
            detail: "Dorm waitlists move slowly — apply right away for Cologne, Weimar, Pforzheim or Schwäbisch Gmünd."
          },
          {
            id: "visa-wise-vfs",
            cat: "visa",
            date: "EARLY – MID-JUL 2028",
            wishlist: true,
            title: "Submit WiSe 2028/29 Student Visa via Auslandsportal + VFS Global (6–12 wks)",
            detail: "Upload admission, APS DigZert, IELTS/TestDaF, financial proof & insurance → attend VFS biometrics (Hanoi / HCMC / Da Nang). Provide flight itinerary only if requested."
          },
          {
            id: "sc-kisd",
            cat: "scholarship",
            date: "MID-AUG – MID-SEP 2028 (TBD)",
            wishlist: true,
            title: "★ Apply TH Köln (KISD) Deutschlandstipendium (€300/mo)",
            detail: "Apply on th-koeln.de right after receiving your KISD WiSe 2028/29 admission (renewals ~Aug 15 – Sep 1).",
            schools: [{ id: "th-koeln-kisd", label: "★ KISD" }]
          },
          {
            id: "flt-book",
            cat: "flight",
            date: "LATE AUG – MID-SEP 2028",
            wishlist: true,
            title: "Visa stamped → Book one-way flight & land ~Sep 15–20, 2028 (10–14 days pre-orientation)",
            detail: "Verify visa entry date matches flight & insurance. Extra 10–14 days cover Anmeldung, dorm keys, Sperrkonto unblocking & Semesterticket!"
          }
        ]
      },
      {
        id: "block-08",
        period: "Block 08 · Oct 2028 – Jan 2029",
        title: "★ SoSe 2029 Wave (HM München + HfG SoSe) & Enrolled Scholarships",
        priorityBlock: true,
        defaultOpen: true,
        items: [
          {
            id: "de-sose29",
            cat: "german",
            date: "SEP – OCT 2028 (IF SOSE 2029)",
            wishlist: true,
            title: "Final German TestDaF / telc C1 lock-in for SoSe 2029 (22-month runway!)",
            detail: "★ HM München accepts DSH-2 / TestDaF-3; ★ HfG Gmünd SoSe 2029 requires DSH-2 / TestDaF 4."
          },
          {
            id: "sc-stibet",
            cat: "scholarship",
            date: "OCT 2028 – 2029 (ENROLLED WISE)",
            wishlist: true,
            title: "★ Apply DAAD STIBET / DAAD-Prize (~€1,000–€1,500) if enrolled at Weimar or Pforzheim",
            detail: "Contact/graduation grants via each university's International Office.",
            schools: [
              { id: "bauhaus-weimar", label: "★ Weimar" },
              { id: "hs-pforzheim", label: "★ Pforzheim" }
            ]
          },
          {
            id: "p5-hfg-sose",
            cat: "application",
            date: "BY NOV 15 / 18, 2028",
            wishlist: true,
            title: "★ HfG Schwäbisch Gmünd SoSe 2029 deadline (send Konstanz docs Aug–Sep 2028)",
            detail: "Direct digital application + Projektskizze (<=500w) + Konstanz recognition; interview ~3 weeks after.",
            schools: [{ id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" }]
          },
          {
            id: "p5-hm",
            cat: "application",
            date: "NOV 15, 2028 – JAN 15, 2029",
            wishlist: true,
            title: "★ Submit HM München (SoSe 2029) via HM Portal + NINE portfolio by Jan 15, 2029",
            detail: "Also Backup HSBI SoSe 2029 (Reg Dec 15 / Portal Jan 15). HM selection interview runs ~late Jan – Feb 2029.",
            schools: [
              { id: "hm-muenchen", label: "★ HM München" },
              { id: "hsbi-bielefeld", label: "HSBI (SoSe 29)" }
            ]
          },
          {
            id: "sc-weimar-haw",
            cat: "scholarship",
            date: "DEC 2028 – JAN 15, 2029",
            wishlist: true,
            title: "★ Enrolled Deutschlandstipendium (€300/mo): Weimar (Jan 15), HfG SoSe (Jan, TBD) & HAW (Dec 1–31)",
            detail: "Bauhaus Weimar opens Nov/Dec 2028, closes Jan 15, 2029 (funding starts Apr 2029).",
            schools: [
              { id: "bauhaus-weimar", label: "★ Weimar" },
              { id: "hfg-schwaebisch-gmuend", label: "★ HfG Gmünd" },
              { id: "haw-hamburg", label: "HAW Hamburg" }
            ]
          },
          {
            id: "visa-sose-prep",
            cat: "visa",
            date: "DEC 2028",
            wishlist: true,
            title: "SoSe 2029 Prep: Pre-assemble Sperrkonto (€11,904 + €700 HM tuition), visa PDFs & MUC flight alerts",
            detail: "HM's Jan 15 deadline leaves a tight window before mid-March 2029 — be ready to submit Auslandsportal the day admission arrives."
          }
        ]
      },
      {
        id: "block-09",
        period: "Block 09 · Feb – May 2029",
        title: "★ SoSe 2029 Visa, Munich Flight Arrival & HM Deutschlandstipendium",
        priorityBlock: false,
        defaultOpen: true,
        items: [
          {
            id: "visa-sose-vfs",
            cat: "visa",
            date: "DEC 2028 – EARLY FEB 2029",
            wishlist: true,
            title: "Submit SoSe 2029 Student Visa via Auslandsportal + VFS Global immediately on admission",
            detail: "Notify ★ HM / ★ HfG International Office early if 8–10 wk processing requires a late-arrival grace period."
          },
          {
            id: "flt-sose",
            cat: "flight",
            date: "FEB – EARLY MAR 2029",
            wishlist: true,
            title: "Visa stamped → Book flight (Vietnam Airlines direct HAN/SGN ↔ MUC!) & land ~Mar 1–5, 2029",
            detail: "S-Bahn S1/S8 takes ~40 min from Munich Airport (MUC) to city center; arrive 10–14 days pre-orientation.",
            schools: [{ id: "hm-muenchen", label: "★ HM München" }]
          },
          {
            id: "sc-hm",
            cat: "scholarship",
            date: "LATE APR – MID-MAY 2029 (TBD)",
            wishlist: true,
            title: "★ Apply HM München Deutschlandstipendium (€300/mo + HM career network)",
            detail: "Annual window late Apr – mid-May via hm.edu/Deutschlandstipendium (awards start WiSe 2029/30).",
            schools: [{ id: "hm-muenchen", label: "★ HM München" }]
          }
        ]
      }
    ],
    ieltsBands: [
      { k: "Listening", v: "8.5–9.0" },
      { k: "Reading", v: "8.5–9.0" },
      { k: "Speaking", v: "7.5" },
      { k: "Writing", v: "7.0–7.5" }
    ],
    airports: [
      { id: "th-koeln-kisd", code: "FRA / DUS / CGN", uni: "★ TH Köln (KISD)", route: "Frankfurt (FRA) → ~1 hr direct ICE train to Köln Hbf, or Düsseldorf (DUS) ~40 min regional train." },
      { id: "bauhaus-weimar", code: "FRA / BER", uni: "★ Bauhaus Weimar", route: "Frankfurt (FRA) → ~2.5–3 hrs ICE to Erfurt + 15 min regional train to Weimar." },
      { id: "hs-pforzheim", code: "FRA / STR", uni: "★ HS Pforzheim", route: "Frankfurt (FRA) → ~1.5–2 hrs ICE via Karlsruhe, or Stuttgart (STR) ~1 hr train." },
      { id: "hfg-schwaebisch-gmuend", code: "STR / FRA", uni: "★ HfG Gmünd", route: "Stuttgart (STR) → ~1 hr regional train, or Frankfurt (FRA) ~2.5 hrs via Stuttgart." },
      { id: "hm-muenchen", code: "MUC (DIRECT)", uni: "★ HM München", route: "Munich (MUC) — Vietnam Airlines direct HAN/SGN ↔ MUC, then ~40 min S-Bahn S1/S8." }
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
    ]
  };

  function isDarkScheme() {
    return (
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    );
  }

  function getThemePalette() {
    return isDarkScheme()
      ? {
          English: "#5EEAD4",
          German: "#FF6B35",
          Mixed: "#FBBF24",
          vpd: "#FF453A",
          paidRing: "#E5E5EA"
        }
      : {
          English: "#0D9488",
          German: "#FF6B35",
          Mixed: "#E08E00",
          vpd: "#FF3B30",
          paidRing: "#475569"
        };
  }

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
    timelineFilter: "all",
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
    showToast("Saved locally · Click Export to download updated data.js");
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
    const palette = getThemePalette();
    return palette[lang] || palette.German;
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
          <span>Research Dossier</span>
          <span>5 Sections</span>
        </div>

        <!-- 0. STUDY PROGRAM OVERVIEW -->
        <details class="dossier-section">
          <summary class="dossier-summary">
            <span class="dossier-summary-left"><span class="dossier-num">00</span><span>Study Program Overview</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            ${ov.summary ? `<p class="dossier-lead">${highlightTbdInline(ov.summary)}</p>` : ""}
            <div class="dossier-meta-grid">
              <div class="dossier-meta-box">
                <span class="dossier-meta-k">Intake</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.intake || "TBD")}</span>
              </div>
              <div class="dossier-meta-box">
                <span class="dossier-meta-k">Credits / ECTS</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.ects || "TBD")}</span>
              </div>
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">Prerequisites</span>
                <span class="dossier-meta-v">${highlightTbdInline(ov.prerequisites || "TBD")}</span>
              </div>
            </div>
            ${
              ov.focusAreas && ov.focusAreas.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">Core Focus Areas</div>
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
            <span class="dossier-summary-left"><span class="dossier-num">01</span><span>Application Process &amp; Timeline</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <div class="dossier-meta-box">
              <span class="dossier-meta-k">Admission Mode</span>
              <span class="dossier-meta-v">${highlightTbdInline(proc.mode || "TBD")}</span>
            </div>
            ${
              proc.portals && proc.portals.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">Portals</div>
                    <div class="focus-pills">
                      ${proc.portals.map((p) => `<span class="focus-pill">${highlightTbdInline(p)}</span>`).join("")}
                    </div>
                  </div>`
                : ""
            }
            ${
              proc.steps && proc.steps.length
                ? `<div>
                    <div class="dossier-sublabel" style="margin-bottom:6px;">Step-by-Step Process</div>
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
                    <div class="dossier-sublabel" style="margin-bottom:8px;">Proposed Timeline</div>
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
            <span class="dossier-summary-left"><span class="dossier-num">02</span><span>Application Documents (${docs.length})</span></span>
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
            <span class="dossier-summary-left"><span class="dossier-num">03</span><span>Scholarship Opportunities (${scholarships.length})</span></span>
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
            <span class="dossier-summary-left"><span class="dossier-num">04</span><span>Living Expenses &amp; Fees</span></span>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="dossier-content">
            <div class="dossier-meta-grid">
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">Est. Monthly Living Cost</span>
                <span class="dossier-meta-v">${highlightTbdInline(exp.monthlyTotalEstimate || "TBD")}</span>
              </div>
              <div class="dossier-meta-box is-full">
                <span class="dossier-meta-k">Visa Blocked Account (Sperrkonto)</span>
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
      return rawName;
    }
    return `${rawName} · ${en}`;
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
        dom.hoveredState.textContent = "Germany · 16 States";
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

      const palette = getThemePalette();

      // Subtle slow pulse ONLY for vpd_required or early_deadline
      if (pulse && isVisible) {
        node
          .append("circle")
          .attr("class", "node-pulse-ring")
          .attr("r", multi ? 13 : 9.5)
          .attr("stroke", school.vpd_required ? palette.vpd : color);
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
          .attr("stroke", palette.paidRing)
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
      dom.hoveredState.textContent = school.state;
      showTooltip(school, event);
    } else {
      dom.hoveredState.textContent = "Germany · 16 States";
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
        <span>${school.courses.length} ${school.courses.length > 1 ? "Courses" : "Course"} · ${escapeHtml(lang)}</span>
        <span>${escapeHtml(primaryCourse.duration.label.split(" ")[0])} sem</span>
      </div>
      <div class="tooltip-row">
        <span>${hasPaidTuition(school) ? "Tuition" : "Semester Fee"}</span>
        <span>${escapeHtml(feePreview.length > 22 ? feePreview.slice(0, 22) + "…" : feePreview)}</span>
      </div>
      <div class="tooltip-hint">Open dossier →</div>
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
          <div class="empty-state-title">No universities match this filter</div>
          <p>Switch back to All or adjust your filter selection.</p>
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
          `<span class="tag-pill ${lang === "English" ? "tag-en" : lang === "Mixed" ? "tag-mixed" : "tag-de"}">${escapeHtml(lang)}</span>`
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
                  <span class="card-lang-dot" style="background:${color};"></span>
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

    dom.drawerCoords.textContent = `${formatCoords(school.lat, school.lng)} · ${school.state}`;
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
      `<span class="tag-pill ${lang === "English" ? "tag-en" : lang === "Mixed" ? "tag-mixed" : "tag-de"}">${escapeHtml(course.language)}</span>`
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
            <span class="course-tab-index">0${i + 1} · ${escapeHtml(c.degree)}</span>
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
        <div class="editor-title">Quick Edit · Fill TBD or Update Notes</div>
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
          <button type="submit" class="btn-primary" style="flex:1;">Save Changes</button>
          <button type="button" class="btn-secondary" id="cancel-edit-btn">Cancel</button>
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
          <span>${state.isEditing ? "Done" : "Edit TBD"}</span>
        </button>
      </div>

      ${editorBlock}

      <div class="spec-grid">
        <div class="spec-card">
          <div class="spec-label"><span>Duration</span></div>
          <div class="spec-value">${escapeHtml(course.duration.semesters)} Semesters</div>
          <div class="spec-sub">${escapeHtml(course.duration.years)} ${course.duration.years === 1 ? "Year" : "Years"}</div>
        </div>

        <div class="spec-card">
          <div class="spec-label"><span>Language &amp; Model</span></div>
          <div class="spec-value">${escapeHtml(course.language)}</div>
          <div class="spec-sub">${escapeHtml(course.model.join(" · "))}</div>
        </div>

        <div class="spec-card${tuitionIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>Tuition Fee</span>
            ${tuitionIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${tuitionIsTbd ? "To be confirmed" : escapeHtml(course.fee.tuitionFee)}</div>
          <div class="spec-sub">Học phí</div>
        </div>

        <div class="spec-card${contribIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>Semester Fee</span>
            ${contribIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${contribIsTbd ? "To be confirmed" : escapeHtml(course.fee.semesterContribution)}</div>
          <div class="spec-sub">Semesterbeitrag</div>
        </div>

        <div class="spec-card is-full${dateIsTbd ? " is-tbd" : ""}">
          <div class="spec-label">
            <span>Key Date · Application Deadline</span>
            ${dateIsTbd ? '<span class="tbd-badge">TBD</span>' : ""}
          </div>
          <div class="spec-value">${dateIsTbd ? "Chưa có deadline — bấm Edit TBD để bổ sung" : linkifyText(course.keyDate)}</div>
        </div>
      </div>

      <section class="vi-section" aria-label="Vietnamese notes">
        <div class="section-kicker">
          <span>Ghi chú tiếng Việt · VI Brief</span>
          <span>EN + VI</span>
        </div>

        <div class="vi-note-card note-tuition">
          <span class="vi-note-label">Học phí &amp; Chi phí</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.tuition || "Chưa có ghi chú.")}</p>
        </div>

        <div class="vi-note-card note-req">
          <span class="vi-note-label">Yêu cầu &amp; Hồ sơ (VPD / Portfolio)</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.requirements || "Chưa có ghi chú.")}</p>
        </div>

        <div class="vi-note-card note-deadline">
          <span class="vi-note-label">Mốc thời gian &amp; Lưu ý</span>
          <p class="vi-note-text">${escapeHtml(course.notesVi?.deadline || "Chưa có ghi chú.")}</p>
        </div>
      </section>

      ${renderDossierBlock(course)}

      <div class="drawer-actions">
        <a href="${escapeHtml(course.officialLink)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          <span>Official Program Page</span>
          <span aria-hidden="true">↗</span>
        </a>
        ${
          course.instagramAccount
            ? `<a href="${escapeHtml(course.instagramAccount)}" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                <span>Department Instagram</span>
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
     MOBILE FLUID BOTTOM SHEET GESTURES (APPLE WWDC RUBBER-BAND + PROJECTION)
     ======================================================================== */

  function rubberband(overshoot, dim, coeff = 0.55) {
    return (1 - 1 / ((overshoot * coeff) / dim + 1)) * dim;
  }

  function projectMomentum(velocityPxPerSec, decelerationRate = 0.998) {
    return (velocityPxPerSec / 1000) * decelerationRate / (1 - decelerationRate);
  }

  function initBottomSheetDrag() {
    let startY = 0;
    let deltaY = 0;
    let isDragging = false;
    let activePointerId = null;
    let samples = [];

    const recordSample = (y, t) => {
      samples.push({ y, t });
      const cutoff = t - 100;
      while (samples.length > 2 && samples[0].t < cutoff) {
        samples.shift();
      }
    };

    const computeVelocity = () => {
      if (samples.length < 2) return 0;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const dt = (last.t - first.t) / 1000;
      return dt > 0.004 ? (last.y - first.y) / dt : 0;
    };

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      activePointerId = null;

      const velocity = computeVelocity();
      const projectedDelta = deltaY + projectMomentum(velocity, 0.998) * 0.18;

      dom.drawer.classList.remove("is-dragging");
      dom.drawer.style.transform = "";

      if (projectedDelta > 110 || velocity > 720) {
        if (dom.drawer.classList.contains("is-expanded") && velocity < 1300) {
          dom.drawer.classList.remove("is-expanded");
        } else {
          closeDrawer();
        }
      } else if (projectedDelta < -65 || velocity < -620) {
        dom.drawer.classList.add("is-expanded");
      }

      samples = [];
    };

    dom.sheetHandleZone.addEventListener("pointerdown", (e) => {
      if (window.innerWidth >= 768 || !dom.drawer.classList.contains("is-open")) return;
      isDragging = true;
      activePointerId = e.pointerId;
      startY = e.clientY;
      deltaY = 0;
      samples = [];
      recordSample(e.clientY, e.timeStamp);
      dom.drawer.classList.add("is-dragging");
      try {
        dom.sheetHandleZone.setPointerCapture(e.pointerId);
      } catch (_) {
        // ignore if unsupported
      }
    });

    dom.sheetHandleZone.addEventListener("pointermove", (e) => {
      if (!isDragging || e.pointerId !== activePointerId) return;
      deltaY = e.clientY - startY;
      recordSample(e.clientY, e.timeStamp);

      if (deltaY > 0) {
        dom.drawer.style.transform = `translateY(${deltaY.toFixed(1)}px)`;
      } else {
        const sheetHeight = dom.drawer.getBoundingClientRect().height || 520;
        const resisted = -rubberband(Math.abs(deltaY), sheetHeight * 0.35, 0.55);
        dom.drawer.style.transform = `translateY(${resisted.toFixed(1)}px)`;
      }
    });

    dom.sheetHandleZone.addEventListener("pointerup", (e) => {
      if (e.pointerId === activePointerId) endDrag();
    });

    dom.sheetHandleZone.addEventListener("pointercancel", (e) => {
      if (e.pointerId === activePointerId) endDrag();
    });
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

    const CAT_LABELS = {
      ielts: "IELTS",
      german: "German",
      scholarship: "Scholarship",
      application: "Application",
      visa: "Visa",
      flight: "Flight"
    };

    const allItems = PLAYBOOK_DATA.masterTimeline.flatMap((b) => b.items);
    const totalCount = allItems.length;
    const doneCount = allItems.filter((item) => Boolean(state.playbookChecks[item.id])).length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    // Preserve open/closed states of time blocks & reference panels across re-renders
    const openBlocks = new Set();
    dom.playbookRoot.querySelectorAll(".time-block[open]").forEach((el) => {
      openBlocks.add(el.getAttribute("data-block-id"));
    });
    const openRefs = new Set();
    dom.playbookRoot.querySelectorAll(".ref-panel[open]").forEach((el) => {
      openRefs.add(el.getAttribute("data-ref-id"));
    });
    const hadDom = dom.playbookRoot.querySelector(".time-block") !== null;

    const wishlistSchools = state.schools.filter((s) => s.priority === "wishlist");
    const backupSchools = state.schools.filter((s) => s.priority !== "wishlist");

    const matchesTimelineFilter = (item) => {
      if (state.timelineFilter === "all") return true;
      if (state.timelineFilter === "wishlist") return Boolean(item.wishlist);
      return item.cat === state.timelineFilter;
    };

    const filters = [
      { key: "all", label: `All (${totalCount})`, dot: "" },
      { key: "wishlist", label: "★ Wishlist", dot: "tl-dot-wish" },
      { key: "ielts", label: "IELTS", dot: "tl-dot-ielts" },
      { key: "german", label: "German", dot: "tl-dot-german" },
      { key: "scholarship", label: "Scholarships", dot: "tl-dot-scholarship" },
      { key: "application", label: "Applications", dot: "tl-dot-application" },
      { key: "visa", label: "Visa", dot: "tl-dot-visa" },
      { key: "flight", label: "Flights", dot: "tl-dot-flight" }
    ];

    const blocksHtml = PLAYBOOK_DATA.masterTimeline
      .map((block) => {
        const visibleItems = block.items.filter(matchesTimelineFilter);
        if (!visibleItems.length) return "";

        const blockDone = visibleItems.filter((it) => Boolean(state.playbookChecks[it.id])).length;
        const isComplete = blockDone === visibleItems.length;
        // Auto-open matching blocks when filtering by a specific category so filtered tasks are immediately visible
        const isOpen =
          state.timelineFilter !== "all"
            ? true
            : hadDom
              ? openBlocks.has(block.id)
              : block.defaultOpen;

        const itemsHtml = visibleItems
          .map((item) => {
            const checked = Boolean(state.playbookChecks[item.id]);
            const schoolsHtml =
              item.schools && item.schools.length
                ? `<div class="school-jump-row" style="padding-left:28px;">
                    ${item.schools
                      .map(
                        (s) =>
                          `<button type="button" class="school-jump-pill${s.label.includes("★") ? " is-wish" : ""}" data-open-school="${escapeHtml(s.id)}" data-course-index="${s.courseIndex || 0}">${escapeHtml(s.label)} ↗</button>`
                      )
                      .join("")}
                  </div>`
                : "";

            return `
              <div class="unified-task cat-${escapeHtml(item.cat)}${checked ? " is-checked" : ""}">
                <label class="unified-task-label">
                  <input type="checkbox" class="task-checkbox" data-task-id="${escapeHtml(item.id)}" ${checked ? "checked" : ""} />
                  <span class="task-content">
                    <span class="task-badges-row">
                      <span class="cat-badge cat-${escapeHtml(item.cat)}">${escapeHtml(CAT_LABELS[item.cat] || item.cat)}</span>
                      <span class="date-chip">${escapeHtml(item.date)}</span>
                      ${item.wishlist ? '<span class="wish-chip">★ Wishlist</span>' : ""}
                    </span>
                    <span class="task-title">${highlightTbdInline(item.title)}</span>
                    <span class="task-detail">${highlightTbdInline(item.detail)}</span>
                  </span>
                </label>
                ${schoolsHtml}
              </div>
            `;
          })
          .join("");

        return `
          <details class="time-block${block.priorityBlock ? " is-priority-block" : ""}" data-block-id="${escapeHtml(block.id)}"${isOpen ? " open" : ""}>
            <summary class="time-block-summary">
              <div class="time-block-meta">
                <span class="time-block-period">${escapeHtml(block.period)}</span>
                <span class="time-block-title">${escapeHtml(block.title)}</span>
              </div>
              <div class="phase-right">
                <span class="phase-count-pill${isComplete ? " is-complete" : ""}">${blockDone} / ${visibleItems.length}</span>
                <span class="dossier-chevron" aria-hidden="true">+</span>
              </div>
            </summary>
            <div class="time-block-body">${itemsHtml}</div>
          </details>
        `;
      })
      .join("");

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

    dom.playbookRoot.innerHTML = `
      <header class="playbook-hero">
        <div>
          <div class="playbook-eyebrow">Unified Master Timeline · Jan 2027 – May 2029</div>
          <h2 class="playbook-title">Germany M.A. Design Roadmap</h2>
          <p class="playbook-subtitle">
            All 6 tracks merged chronologically into 9 time blocks — IELTS 7.5–8.0, German A0→TestDaF 4, DAAD &amp; Deutschlandstipendium, ★ Top 5 Wishlist Applications, VFS Visa &amp; Flights. Check off items as you go (auto-saved locally).
          </p>
        </div>
        <div class="playbook-progress-box">
          <div class="playbook-progress-meta">
            <span>${doneCount} / ${totalCount} milestones done</span>
            <span class="playbook-progress-pct">${pct}%</span>
          </div>
          <div class="playbook-progress-track">
            <div class="playbook-progress-fill" style="width: ${pct}%;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
            <button type="button" class="playbook-reset-btn" id="expand-all-blocks-btn">Expand / Collapse all</button>
            ${
              doneCount > 0
                ? `<button type="button" class="playbook-reset-btn" id="reset-playbook-btn">Reset checkboxes</button>`
                : ""
            }
          </div>
        </div>
      </header>

      <section class="priority-strip" aria-label="Wishlist priority tiers">
        <div class="priority-box is-wishlist">
          <div class="priority-box-head">
            <span>★ Top 5 Wishlist · 6 Programs</span>
            <span>WiSe 2028/29 + SoSe 2029</span>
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
            <span>Backup Schools · 4 Programs</span>
            <span>All Tuition-Free</span>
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

      <nav class="timeline-filter-bar" aria-label="Filter unified timeline by track">
        ${filters
          .map(
            (f) => `
          <button type="button" class="tl-filter-btn${state.timelineFilter === f.key ? " is-active" : ""}" data-tl-filter="${f.key}">
            ${f.dot ? `<span class="tl-filter-dot ${f.dot}" aria-hidden="true"></span>` : ""}
            <span>${f.label}</span>
          </button>
        `
          )
          .join("")}
      </nav>

      <section class="master-spine" aria-label="Chronological master checklist">
        ${blocksHtml}
      </section>

      <section class="ref-accordions" aria-label="Quick reference tools">
        <div class="playbook-block-kicker">
          <span>Quick Reference Toolbox</span>
          <span>Routers · Airports · Matrix</span>
        </div>

        <details class="ref-panel" data-ref-id="ref-tracks"${openRefs.has("ref-tracks") ? " open" : ""}>
          <summary class="time-block-summary">
            <div class="time-block-meta">
              <span class="time-block-period">Reference 01 · Credential Verification</span>
              <span class="time-block-title">3-Track Portal Router (uni-assist vs. Konstanz vs. Direct)</span>
            </div>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="ref-panel-body">
            <div class="tracks-grid">${tracksHtml}</div>
          </div>
        </details>

        <details class="ref-panel" data-ref-id="ref-ielts-airports"${openRefs.has("ref-ielts-airports") ? " open" : ""}>
          <summary class="time-block-summary">
            <div class="time-block-meta">
              <span class="time-block-period">Reference 02 · Score Math &amp; Arrival</span>
              <span class="time-block-title">IELTS Band 8.0 Target Breakdown &amp; ★ Top 5 Wishlist Airports</span>
            </div>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="ref-panel-body">
            <div class="dossier-sublabel">IELTS Band 8.0 Math (leveraging EF SET C2 Listening &amp; Reading)</div>
            <div class="band-math-grid">
              ${PLAYBOOK_DATA.ieltsBands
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
            <div class="dossier-sublabel" style="margin-top:4px;">Best Destination Airports for ★ Top 5 Wishlist</div>
            <div class="airport-grid">
              ${PLAYBOOK_DATA.airports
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
          </div>
        </details>

        <details class="ref-panel" data-ref-id="ref-matrix"${openRefs.has("ref-matrix") ? " open" : ""}>
          <summary class="time-block-summary">
            <div class="time-block-meta">
              <span class="time-block-period">Reference 03 · 10 Programs</span>
              <span class="time-block-title">Quick-Reference Document Matrix (★ Top 5 Wishlist First)</span>
            </div>
            <span class="dossier-chevron" aria-hidden="true">+</span>
          </summary>
          <div class="ref-panel-body">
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
          </div>
        </details>
      </section>
    `;

    // Bind timeline category filter pills
    dom.playbookRoot.querySelectorAll("[data-tl-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.timelineFilter = btn.getAttribute("data-tl-filter");
        renderPlaybookView();
      });
    });

    // Bind Expand / Collapse All blocks
    const expandAllBtn = document.getElementById("expand-all-blocks-btn");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        const blocks = [...dom.playbookRoot.querySelectorAll(".time-block")];
        const anyClosed = blocks.some((b) => !b.open);
        blocks.forEach((b) => {
          b.open = anyClosed;
        });
      });
    }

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
    dom.visibleCount.textContent = `${visibleSchools.length} ${visibleSchools.length === 1 ? "University" : "Universities"} · ${visibleCourses} ${visibleCourses === 1 ? "Course" : "Courses"}`;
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

    // Live system Light / Dark appearance sync for SVG map & card dots
    if (typeof window.matchMedia === "function") {
      const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
      const onThemeChange = () => {
        if (state.activeView === "map") renderMap();
        renderListView();
      };
      if (typeof darkMedia.addEventListener === "function") {
        darkMedia.addEventListener("change", onThemeChange);
      } else if (typeof darkMedia.addListener === "function") {
        darkMedia.addListener(onThemeChange);
      }
    }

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
        '<span>D3.js CDN unavailable offline · Switch to List or Playbook view</span>';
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
