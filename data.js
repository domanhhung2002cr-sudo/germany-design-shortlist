/**
 * Germany M.A. Design Shortlist 2026
 * Structure: SCHOOLS[] -> { university metadata, coordinates, flags, courses[] -> { ..., dossier } }
 * Verified from official university domains; unconfirmed items are explicitly kept as "TBD".
 */

const SCHOOLS = [
  {
    id: "bauhaus-weimar",
    university: "Bauhaus-Universität Weimar",
    shortName: "Bauhaus Weimar",
    priority: "wishlist",
    city: "Weimar",
    state: "Thuringia",
    location: "Weimar, Thuringia",
    lat: 50.9744,
    lng: 11.3283,
    types: ["Public", "Research University"],
    vpd_required: true,
    early_deadline: true,
    courses: [
      {
        courseName: "Visual Communication",
        shortLabel: "Visual Comm",
        degree: "M.A.",
        duration: {
          semesters: 4,
          years: 2,
          label: "4 semesters (2 years)"
        },
        fee: {
          tuitionFee: "None",
          semesterContribution: "€358.20 (first enrolment), €338.20 (after that)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "Winter Semester 2028/29: March 31, 2028 (annual deadline — verify 2028 portal)",
        instagramAccount: null,
        officialLink: "https://www.uni-weimar.de/en/studies/degree-programmes/visual-communication-ma/",
        notesVi: {
          tuition: "Không yêu cầu đóng học phí (trường công lập bang Thuringia). Phí học kỳ €358.20 kỳ đầu (gồm phí thẻ thoska ~€20), từ kỳ sau €338.20.",
          requirements: "Bằng đại học ngành thiết kế/nghệ thuật (6–8 kỳ), nộp qua uni-assist + Bauhaus.CampusPortal, bắt buộc APS. Tiếng Đức: DSH-2 / TestDaF (tối thiểu TDN 4); có thể học dự bị tiếng. Bắt buộc bài thi năng khiếu/portfolio & đề cương dự án Master.",
          deadline: "Kỳ Đông 2028/29: hạn nộp sớm 31/03/2028 (cổng thường mở đầu 02/2028) — cần xong APS & tiếng Đức trong năm 2027."
        },
        dossier: {
          overview: {
            summary: "Project-based M.A. at the Faculty of Art and Design combining practical studio work with historical, theoretical, and critical visual culture analysis.",
            intake: "Winter Semester only",
            ects: "120 ECTS (4 semesters; 2-semester track possible depending on prior ECTS — verify)",
            focusAreas: [
              "Graphic Design & Typography",
              "Information Design",
              "Photography & Image/Text Conception",
              "Film/Video, Advertising & Visual Culture"
            ],
            prerequisites: "First qualifying degree (B.A./B.F.A., 6–8 semesters) in Visual Communication, Graphic/Media Design or equivalent; German DSH-2 / TestDaF (TDN 4 min); artistic aptitude test."
          },
          applicationProcess: {
            mode: "Online Portal + Artistic Aptitude Test (künstlerische Eignungsprüfung) & uni-assist (international)",
            portals: ["Bauhaus.CampusPortal", "uni-assist (for international credentials / APS check)"],
            steps: [
              "1. Obtain APS certificate (mandatory for Vietnamese degrees) and prepare certified degree translations.",
              "2. Register and submit online via Bauhaus.CampusPortal (opens ~early Feb) + follow uni-assist requirement for foreign degrees.",
              "3. Upload curated portfolio + Master's project topic outline before March 31 (auto-registers for artistic aptitude assessment).",
              "4. Complete entrance aptitude test / evaluation (exact test dates: TBD — verify per cycle).",
              "5. Enroll upon admission and pay initial semester contribution (€358.20)."
            ],
            proposedTimeline: [
              { period: "Mar – Sep 2027", action: "Complete APS (Vietnam) & German DSH-2 / TestDaF (TDN 4 min) or prep course plan." },
              { period: "Oct – Nov 2027", action: "Apply for DAAD Design Scholarship (for Oct 2028 start; exact 2027 date: TBD on daad.de)." },
              { period: "Nov 2027 – Jan 2028", action: "Curate portfolio & write Master's project topic outline." },
              { period: "Early Feb – Mar 31, 2028", action: "Submit uni-assist & Bauhaus.CampusPortal before March 31, 2028 deadline." },
              { period: "Spring – Sep 2028", action: "Aptitude test (exact 2028 date: TBD), admission, visa / blocked account & Oct 2028 enrollment." }
            ]
          },
          documents: [
            "First professionally qualifying degree certificate & transcripts (B.A./B.F.A. in design/arts)",
            "Curated Portfolio (clearly explaining design problem, audience, medium, process, theory & individual contribution)",
            "Master's Project Outline / Topic Proposal",
            "Curriculum Vitae (CV)",
            "German language certificate: DSH-2 / TestDaF (min. TDN 4) — or prep course registration (verify)",
            "APS Certificate (mandatory for Vietnam) & foreign certificate recognition via uni-assist",
            "Exact portfolio page/file-size limits: TBD (check current cycle PDF ordinance)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published in Q2 2027 on daad.de: TBD). Waives blocked account."
            },
            {
              name: "Deutschlandstipendium (Bauhaus-Universität Weimar)",
              amount: "€300 / month (min. 2 semesters, funding starts April)",
              note: "Annual call opens Nov/Dec, hard deadline Jan 15 (e.g. Jan 15, 2027 for 2027/28). For WiSe 2028/29 entrants: apply Nov/Dec 2028 – Jan 15, 2029 (starts Apr 2029). Does not exempt semester fee."
            },
            {
              name: "DAAD STIBET & DAAD-Prize (Weimar)",
              amount: "DAAD-Prize €1,000 (one-off); STIBET amounts: TBD",
              note: "Institutional international student support grants; check uni-weimar.de international office."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€850 – €1,100 / month (lower than major hubs)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None",
            semesterFeePerSemester: "€358.20 (1st sem), €338.20 (subsequent) — includes regional transit ticket",
            breakdown: {
              rent: "TBD (verify Studierendenwerk Thüringen dorms / Weimar WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "Included in semester contribution (regional transit)",
              other: "TBD (materials, broadcasting fee €18.36/mo shared, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "haw-hamburg",
    university: "Hamburg University of Applied Sciences",
    shortName: "HAW Hamburg",
    priority: "backup",
    city: "Hamburg",
    state: "Hamburg",
    location: "Hamburg, Hamburg",
    lat: 53.5556,
    lng: 10.0165,
    types: ["Applied Science", "Public"],
    vpd_required: true,
    early_deadline: false,
    courses: [
      {
        courseName: "Communication Design",
        shortLabel: "Comm Design",
        degree: "M.A.",
        duration: {
          semesters: 3,
          years: 1.5,
          label: "3 semesters (1.5 years)"
        },
        fee: {
          tuitionFee: "None",
          semesterContribution: "€400 / semester (official WS; CSV noted €379 — verify latest)"
        },
        language: "German",
        model: ["Full-time", "Part-time"],
        keyDate: "WiSe 2028/29 — Portfolio: ~Early May 2028 (exact 2028 date: TBD; 2027 ref: May 4); Interviews: ~Early June 2028 (TBD; 2027 ref: Jun 1–3); myHAW: June 1 – July 15, 2028",
        instagramAccount: null,
        officialLink: "https://www.haw-hamburg.de/en/master-communication-design/",
        notesVi: {
          tuition: "Không thu học phí (trường công lập Hamburg). Phí học kỳ công bố kỳ Đông là €400/kỳ (CSV cũ ghi €379 — kiểm tra lại khi nhập học), đã gồm vé giao thông công cộng.",
          requirements: "Quy trình 2 bước: (1) Nộp portfolio (Mappe) & phỏng vấn online thi năng khiếu; (2) Xin VPD qua uni-assist (cần APS với bằng VN) rồi nộp lên cổng myHAW. Yêu cầu tiếng Đức C1 (TestDaF 4 / DSH-2 / telc C1 Hochschule / Goethe C1). Hỗ trợ Full-time & Part-time.",
          deadline: "Kỳ Đông 2028/29: nộp portfolio khoảng đầu 05/2028 (lịch 2028 chính thức: TBD; tham chiếu 2027 là 04/05), phỏng vấn đầu 06/2028, cổng myHAW 01/06 – 15/07/2028. Nên xin VPD từ 02–03/2028."
        },
        dossier: {
          overview: {
            summary: "Holistic, media-driven M.A. focusing on planning, designing, and executing complex communication products across image, text, and sound while sharpening an individual design profile.",
            intake: "Winter Semester (verify if Summer intake exists: TBD)",
            ects: "90 ECTS (3 semesters — verify exact ECTS prerequisite: TBD)",
            focusAreas: [
              "Holistic Visual & Media Communication",
              "Image, Text & Sound Systems",
              "Conceptual Design Methods & Critical Analysis",
              "Individual Profile Refinement (Full-time or Part-time)"
            ],
            prerequisites: "First professional degree (Bachelor's/Diplom) in design; passed HAW artistic aptitude test; German C1 (Goethe C1, TestDaF 4, telc C1 Hochschule, DSH-2); uni-assist VPD."
          },
          applicationProcess: {
            mode: "Strict Two-Step Procedure (Aptitude Test + myHAW Portal with uni-assist VPD)",
            portals: ["HAW Hamburg Design Applicant Portal (Aptitude Test)", "uni-assist (VPD)", "myHAW Portal (Final Admission)"],
            steps: [
              "1. Request VPD via uni-assist (include APS certificate for Vietnam; allow 4–8 weeks).",
              "2. Step 1 (Aptitude Test): Submit digital portfolio (Mappe), authorship declaration & letter of intent via HAW Design portal by May 4, 2027 (23:59).",
              "3. If shortlisted, attend Aptitude Test Part 2: online individual interviews (June 1–3, 2027).",
              "4. Step 2 (Official Application): Upload passed aptitude certificate + uni-assist VPD + degree/language docs in myHAW portal between June 1 and July 15.",
              "5. Enroll upon admission and pay semester contribution (€400)."
            ],
            proposedTimeline: [
              { period: "Mar – Sep 2027", action: "Complete APS (Vietnam) & German C1 certificate (TestDaF 4 / DSH-2 / telc C1 / Goethe C1)." },
              { period: "Oct – Nov 2027", action: "Apply for DAAD Design Scholarship (for Oct 2028 start)." },
              { period: "Feb – Mar 2028", action: "Request uni-assist VPD (allow 6–8 weeks) & finalize portfolio + signed Statement of Authorship." },
              { period: "~Early May 2028 (TBD)", action: "Step 1: Upload digital portfolio (Mappe) on HAW Design portal (2027 ref: May 4)." },
              { period: "~Early June 2028 (TBD)", action: "Aptitude Test Part 2: online individual interviews (2027 ref: June 1–3)." },
              { period: "June 1 – July 15, 2028", action: "Step 2: Submit formal myHAW application with VPD + aptitude proof; enroll for Oct 2028." }
            ]
          },
          documents: [
            "Bachelor's / Diplom certificate & transcripts",
            "uni-assist VPD (Vorprüfungsdokumentation) + APS certificate (for Vietnam)",
            "Digital Portfolio (Mappe) for artistic aptitude test",
            "Signed Statement of Authorship (explicitly detailing individual role in collaborative works)",
            "Letter of Intent (artistic/project outline or desired competencies)",
            "Proof of German C1 proficiency (Goethe C1, TestDaF 4, telc C1 Hochschule, DSH-2)",
            "Proof of passed artistic aptitude test (uploaded in Step 2 to myHAW)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published in Q2 2027 on daad.de: TBD). Waives blocked account."
            },
            {
              name: "Deutschlandstipendium (HAW Hamburg)",
              amount: "€300 / month",
              note: "Annual window: Dec 1 – Dec 31 via online form on haw-hamburg.de. For WiSe 2028/29 entrants: apply Dec 1 – Dec 31, 2028 (verify if pre-enrolled Dec 2027 is eligible: TBD)."
            },
            {
              name: "HAW Hamburg International Grants / Merit Scholarships",
              amount: "TBD (check HAW Hamburg International Office)",
              note: "Additional HAW internal funding for enrolled international students — verify eligibility."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "High cost-of-living city (~€950 – €1,300+ / month; visa baseline €992/mo)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None",
            semesterFeePerSemester: "€400 / semester (includes Studierendenwerk, AStA, admin & public transit Semesterticket)",
            breakdown: {
              rent: "€350 – €750 / month (student dorm or WG)",
              food: "€200 – €350 / month",
              healthInsurance: "~€145 / month (statutory student rate)",
              transport: "Included in €400 semester contribution",
              other: "TBD (study materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "hs-hannover",
    university: "The Hochschule Hannover - University of Applied Sciences and Arts",
    shortName: "HS Hannover",
    priority: "backup",
    city: "Hannover",
    state: "Lower Saxony",
    location: "Hannover, Lower Saxony",
    lat: 52.3537,
    lng: 9.7227,
    types: ["Applied Science", "Public"],
    vpd_required: false,
    early_deadline: true,
    courses: [
      {
        courseName: "Design and Media",
        shortLabel: "Design & Media",
        degree: "M.A.",
        duration: {
          semesters: 2,
          years: 1,
          label: "2 semesters (1 year)"
        },
        fee: {
          tuitionFee: "None",
          semesterContribution: "€459.80 / semester (CSV; official site notes ~€440+ — verify latest)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29 — International (EU & Non-EU): Jan 1 – March 15, 2028; Domestic/Bildungsinländer: March 1 – April 19, 2028",
        instagramAccount: null,
        officialLink: "https://f3.hs-hannover.de/en/courses/master-studiengaenge/design-and-media-mdm",
        notesVi: {
          tuition: "Không thu học phí (trường công lập bang Lower Saxony). Phí học kỳ €459.80/kỳ (đã gồm vé giao thông công cộng vùng Hannover).",
          requirements: "Khoá ngắn 2 học kỳ (1 năm) dạy tiếng Đức, yêu cầu 240 ECTS (nếu chỉ có 180/210 ECTS có thể bù bằng >=4 tháng kinh nghiệm làm việc liên quan hoặc learning agreement). Cần nộp Synopsis & đề cương luận văn Master + Portfolio. Kiểm tra lại kênh nộp uni-assist với bằng VN (TBD).",
          deadline: "Kỳ Đông 2028/29 — LƯU Ý HẠN SỚM CHO SV QUỐC TẾ: 01/01 – 15/03/2028 (mốc 19/04 là của SV bằng Đức). Nên đăng ký tư vấn portfolio miễn phí vào 11–12/2027."
        },
        dossier: {
          overview: {
            summary: "Intensive 2-semester (1-year) Master's at Faculty III (Media, Information and Design) focused on self-directed advanced design projects addressing social, cultural, and strategic dimensions.",
            intake: "Winter Semester (verify if Summer intake exists: TBD)",
            ects: "60 ECTS (2 semesters); requires 240 CP entry degree (180/210 CP bridgeable via >=4 mo practical work or learning agreement)",
            focusAreas: [
              "Social, Cultural & Strategic Design",
              "Self-Directed Master's Research & Thesis Project",
              "Interdisciplinary Design (Communication, Product, Fashion, Interior, Stage/Media)"
            ],
            prerequisites: "Design Bachelor's/Diplom (240 CP; 180/210 CP possible with >=4 months relevant work experience or learning agreement); German fluency (exact certificate level: TBD — verify on F3 page); local NC selection."
          },
          applicationProcess: {
            mode: "Restricted-Admission (NC) Faculty Review + Online Portal / uni-assist (verify route)",
            portals: ["Hochschule Hannover Online Portal", "uni-assist (check exact international credential route: TBD)"],
            steps: [
              "1. Optional & recommended: Join free HsH portfolio consultation (Zoom or Expo Plaza Design Center) to get faculty feedback.",
              "2. Confirm whether your international Bachelor's (and 180/210 vs 240 CP bridge) routes through uni-assist or HsH portal (verify + prepare APS).",
              "3. Submit online application with portfolio, CV, motivation letter, and Master's thesis proposal/synopsis before March 15 (international window: Jan 1 – March 15).",
              "4. Faculty selection board evaluates application materials & project proposal.",
              "5. Enroll upon admission and pay semester contribution (~€440–€459.80)."
            ],
            proposedTimeline: [
              { period: "Mar – Sep 2027", action: "Complete APS, German certificate & verify 240 CP vs 180/210 CP work-experience bridge with Faculty F3." },
              { period: "Oct – Nov 2027", action: "Apply for DAAD Design Scholarship (10–24 mo covers this 1-year M.A. for Oct 2028 start)." },
              { period: "Nov – Dec 2027", action: "Join free HsH Zoom portfolio consultation; draft Master's thesis synopsis & proposal." },
              { period: "Jan 1 – Mar 15, 2028", action: "Submit international application (allow uni-assist time if required) before March 15, 2028!" },
              { period: "Apr – Sep 2028", action: "Admission notice, visa / blocked account (€11,904/yr) & Hannover housing for Oct 2028." }
            ]
          },
          documents: [
            "Bachelor's / Diplom degree certificate & transcripts (with GPA and credit/CP record)",
            "Portfolio of current, self-directed creative & design works",
            "Master's Thesis Proposal & Project Synopsis",
            "Tabular Curriculum Vitae (CV)",
            "Letter of Motivation",
            "Supporting proof of relevant professional/practical experience (>=4 months if bridging <240 CP), internships, or recommendation letters",
            "German language proficiency proof (exact level e.g. DSH-2/TestDaF: TBD — verify) & APS (if Vietnam degree)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "10–24 mo covers this 1-year M.A. For Oct 2028 start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD)."
            },
            {
              name: "WIR-Stipendium / Deutschlandstipendium (Hochschule Hannover)",
              amount: "€300 / month (2 semesters, Oct – Sep)",
              note: "Annual window: every Spring (for Oct start; portal link sent to HsH student email). Target: Spring 2028 (exact 2028 dates: TBD — verify if incoming admits can apply)."
            },
            {
              name: "Studentenwerk Hannover Semesterbeitragstipendium",
              amount: "Semester contribution subsidy (exact amount: TBD)",
              note: "Targeted social/financial hardship support administered by Studentenwerk Hannover."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€850 – €930+ / month (visa baseline: €992/mo)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None",
            semesterFeePerSemester: "€459.80 / semester (~€440–€460 range; includes Hannover & regional transit ticket)",
            breakdown: {
              rent: "TBD (verify Studentenwerk Hannover dorms / WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "Included in semester contribution (Hannover & regional network)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "hsbi-bielefeld",
    university: "Bielefeld University - University of Applied Sciences and Arts",
    shortName: "HSBI Bielefeld",
    priority: "backup",
    city: "Bielefeld",
    state: "North Rhine-Westphalia",
    location: "Bielefeld, North Rhine-Westphalia",
    lat: 52.0355,
    lng: 8.5032,
    types: ["Applied Science", "Public"],
    vpd_required: true,
    early_deadline: false,
    courses: [
      {
        courseName: "Design",
        shortLabel: "Design",
        degree: "M.A.",
        duration: {
          semesters: 4,
          years: 2,
          label: "4 semesters (2 years)"
        },
        fee: {
          tuitionFee: "None",
          semesterContribution: "Bielefeld: €356.55 / sem; Minden: €354.80 / sem; Gütersloh: €248.80 / sem (verify current term — HSBI notes ~€220–€330+ incl. Deutschlandticket)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29: Reg June 15, 2028; Portal June 1 – July 15, 2028 | SoSe 2029: Reg Dec 15, 2028; Portal Dec 1, 2028 – Jan 15, 2029 (https://www.hsbi.de/gestaltung/studieninteressierte/ma)",
        instagramAccount: "https://www.instagram.com/design_hsbi/",
        officialLink: "https://www.hsbi.de/studiengaenge/gestaltung-viersemestrig",
        notesVi: {
          tuition: "Không thu học phí (trường công lập bang NRW). Phí học kỳ cơ sở Bielefeld ~€356.55/kỳ (gồm Deutschlandticket toàn quốc & xe đạp flowBie Siggi — kiểm tra mức cập nhật mới nhất).",
          requirements: "Quy trình 2 bước: (1) Thi đánh giá năng khiếu tại khoa (Feststellungsverfahren: nộp Portfolio, Exposé dự án Master, CV, Thư động lực); (2) Nộp hồ sơ trên cổng HSBI kèm VPD từ uni-assist (cần APS với bằng VN, phí uni-assist €75). 4 chuyên ngành hoặc học liên ngành (transdisziplinär).",
          deadline: "Có cả 2 đợt phù hợp kế hoạch: Kỳ Đông 2028/29 (đăng ký 15/06/2028, nộp 01/06–15/07/2028) hoặc dự phòng Kỳ Hè 2029 (đăng ký 15/12/2028, nộp 01/12/2028–15/01/2029). Xin VPD trước 4–6 tuần."
        },
        dossier: {
          overview: {
            summary: "Four-semester M.A. Design (Gestaltung – viersemestrig) at HSBI Faculty of Design featuring an integrated practical or internationalization semester and flexible specialization or transdisciplinary study.",
            intake: "Both Winter Semester & Summer Semester",
            ects: "120 ECTS (4 semesters; includes integrated practical or internationalization semester)",
            focusAreas: [
              "Digital Media & Experiment (VR/AR, Motion, Generative/AI, Spatial Media)",
              "Photography & Media Practices (Fotografie und Bildmedien)",
              "Communication Design (Kommunikationsdesign)",
              "Fashion (Mode) or Transdisciplinary Track"
            ],
            prerequisites: "Qualifying Bachelor's/Diplom in design; passed Faculty of Design Artistic Assessment (Feststellungsverfahren); uni-assist VPD for foreign degrees; German language proof (exact level: TBD — verify on HSBI page)."
          },
          applicationProcess: {
            mode: "Two-Step Procedure (Faculty Artistic Assessment + HSBI Portal with uni-assist VPD)",
            portals: ["HSBI Faculty of Design Assessment (Step 1)", "uni-assist (VPD — €75 first university)", "HSBI Online Applicant Portal (Step 2)"],
            steps: [
              "1. Apply for VPD via uni-assist at least 4–6 weeks ahead (with APS certificate for Vietnam; ~€75 processing fee).",
              "2. Step 1 (Feststellungsverfahren): Register with Faculty of Design (by June 15 for WiSe / Dec 15 for SoSe) and submit Portfolio, Master's Project Exposé, CV & Motivation Letter.",
              "3. Receive artistic aptitude confirmation from the Faculty of Design.",
              "4. Step 2 (Hochschulbewerbung): Submit formal university application on HSBI portal with VPD and aptitude confirmation (June 1 – July 15 for WiSe / Dec 1 – Jan 15 for SoSe).",
              "5. Enroll and pay semester contribution (includes Deutschlandticket for students)."
            ],
            proposedTimeline: [
              { period: "Mar – Nov 2027", action: "Complete APS, German certificate & apply for DAAD Scholarship (Oct–Nov 2027 for WiSe 2028/29)." },
              { period: "Mar – Apr 2028 (WiSe) / Oct 2028 (SoSe)", action: "Request uni-assist VPD (4–6 weeks) & prepare Portfolio + Master's Exposé." },
              { period: "By June 15, 2028 (WiSe) / Dec 15, 2028 (SoSe)", action: "Step 1: Register for Faculty Artistic Assessment (Feststellungsverfahren)." },
              { period: "June 1 – July 15, 2028 (WiSe) / Dec 1, 2028 – Jan 15, 2029 (SoSe)", action: "Step 2: Formal HSBI portal application with VPD & aptitude results." },
              { period: "Aug – Sep 2028 (WiSe) / Feb – Mar 2029 (SoSe)", action: "Enrollment, visa / blocked account (€11,904/yr) & Bielefeld dorm/WG search." }
            ]
          },
          documents: [
            "First university degree certificate & transcripts (Bachelor's/Diplom in design)",
            "uni-assist VPD (Vorprüfungsdokumentation) + APS certificate (for Vietnam)",
            "Portfolio with own artistic-design work samples (Arbeitsproben)",
            "Master's Project Exposé (proposal outlining intended Master's project)",
            "Curriculum Vitae (CV)",
            "Letter of Motivation (explaining study direction & goals)",
            "German language certificate (exact level e.g. DSH-2/TestDaF: TBD — verify on hsbi.de)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD). Waives blocked account."
            },
            {
              name: "Deutschlandstipendium via Stiftung Studienfonds OWL",
              amount: "€300 / month (€3,600 / year)",
              note: "Annual window: March 15 – May 5 on studienfonds-owl.de (for upcoming Winter Semester). Target: March 15 – May 5, 2028 for WiSe 2028/29 (or Mar 15 – May 5, 2029 if starting SoSe 2029)."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€850 – €1,100 / month (visa baseline: €992/mo)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None",
            semesterFeePerSemester: "Bielefeld: €356.55 / sem (CSV; HSBI notes ~€220–€330+ incl. nationwide Deutschlandticket & flowBie Siggi bike-share — verify current)",
            breakdown: {
              rent: "€250 – €550 / month (Studierendenwerk Bielefeld dorm or WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "Included in semester contribution (nationwide Deutschlandticket + local bike-share)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "hs-pforzheim",
    university: "Hochschule Pforzheim",
    shortName: "HS Pforzheim",
    priority: "wishlist",
    city: "Pforzheim",
    state: "Baden-Württemberg",
    location: "Pforzheim, Baden-Württemberg",
    lat: 48.8787,
    lng: 8.7166,
    types: ["Applied Science", "Public"],
    vpd_required: false,
    early_deadline: true,
    courses: [
      {
        courseName: "Creative Direction (MACD)",
        shortLabel: "MACD",
        degree: "M.A.",
        duration: {
          semesters: 4,
          years: 2,
          label: "4 semesters (2 years)"
        },
        fee: {
          tuitionFee: "€1,500 / semester",
          semesterContribution: "Approx. €160 / semester (Studierendenwerk Karlsruhe) + ~€20 student ID (verify exact total: TBD)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29: April 30, 2028 (hard cut-off / Ausschlussfrist; portals open ~April 15–30, 2028)",
        instagramAccount: "https://www.instagram.com/macd_design_pf/",
        officialLink: "https://designpf.hs-pforzheim.de/en/macd",
        notesVi: {
          tuition: "Bang Baden-Württemberg thu học phí €1,500/kỳ cho SV ngoài EU. Phí xã hội/học kỳ khoảng €160/kỳ + phí thẻ SV ~€20 (cần kiểm tra tổng chính xác kỳ mới nhất).",
          requirements: "Nộp song song trên 2 cổng riêng của trường (Application Portal + Portfolio Portal, khuyến cáo dùng máy tính). Bằng ĐH thiết kế (>=180 ECTS, GPA trên trung bình), bắt buộc APS (VN), tiếng Đức nâng cao (DSH-2 / TestDaF >16 / telc C1 Hochschule / Goethe C2), thư giới thiệu & thi năng khiếu nội bộ.",
          deadline: "Kỳ Đông 2028/29 — HẠN CỨNG (Ausschlussfrist): 30/04/2028 (cổng mở ngắn khoảng 15/04 – 30/04/2028) — hồ sơ thiếu hoặc trễ bị loại tự động!"
        },
        dossier: {
          overview: {
            summary: "4-semester executive design Master's bridging creative execution and strategic leadership — integrating design competency with cognitive sciences (psychology, philosophy, ethics, behavioral research) for Creative Director & Innovation roles.",
            intake: "Winter Semester only (late September / early October)",
            ects: "120 ECTS (4 semesters; entry requires >=180 ECTS design Bachelor's)",
            focusAreas: [
              "Creative Direction & Design Leadership",
              "Systemic Innovation & Market Anticipation",
              "Cognitive Sciences, Ethics & Behavioral Research",
              "Interdisciplinary Design Strategy"
            ],
            prerequisites: "Design Bachelor's/Diplom (>=180 ECTS) with above-average grade; German DSH-2 / TestDaF >16 / telc C1 Hochschule / Goethe C2; APS (mandatory for Vietnam); internal aptitude test."
          },
          applicationProcess: {
            mode: "Dual Pforzheim Portals (Application Portal + Portfolio Portal) + Internal Aptitude Test",
            portals: ["Pforzheim Online Application Portal", "Pforzheim Dedicated Portfolio Portal (desktop recommended)"],
            steps: [
              "1. Complete APS certificate (mandatory for Vietnam) and secure advanced German proof (DSH-2 / TestDaF >16 / telc C1 / Goethe C2).",
              "2. Obtain academic and/or professional letter of recommendation.",
              "3. Between ~April 15 and April 30, submit credentials on the Application Portal AND upload your curated design portfolio on the separate Portfolio Portal.",
              "4. Note strict cut-off deadline (April 30 Ausschlussfrist) — incomplete submissions are rejected.",
              "5. Complete internal aptitude test / selection interview (exact dates: TBD — verify on designpf.hs-pforzheim.de)."
            ],
            proposedTimeline: [
              { period: "Mar – Sep 2027", action: "Complete APS (Vietnam) & German C1/C2 proof (DSH-2 / TestDaF >16 / telc C1 / Goethe C2)." },
              { period: "Oct – Nov 2027", action: "Apply for DAAD Design Scholarship (for Oct 2028 start & potential BW €1,500 tuition exemption)." },
              { period: "Dec 2027 – Mar 2028", action: "Request recommendation letter & finalize curated design portfolio." },
              { period: "April 15 – April 30, 2028", action: "Submit complete files to BOTH Application Portal & Portfolio Portal (desktop) before April 30, 2028 cut-off." },
              { period: "May – Sep 2028", action: "Internal aptitude test (TBD), admission, visa & BW tuition / exemption setup for Oct 2028." }
            ]
          },
          documents: [
            "Bachelor's / Diplom certificate & transcripts in a design discipline (>=180 ECTS, above-average grade; EN/DE translation)",
            "Curated Design Portfolio (uploaded to dedicated Portfolio Portal)",
            "German language certificate: DSH-2, TestDaF (>16), telc Deutsch C1 Hochschule, or Goethe-Zertifikat C2",
            "APS Certificate (mandatory for Vietnam, China, India)",
            "Letter of Recommendation / Reference (academic and/or professional)",
            "CV & Motivation Letter / exact portfolio specs: TBD (verify inside portal guidelines)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + allowances (check LHGebG BW tuition exemption with award letter)",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD)."
            },
            {
              name: "Deutschlandstipendium (Hochschule Pforzheim)",
              amount: "€300 / month (min. 2 semesters, starts Winter Semester)",
              note: "Annual window: preceding Summer Semester (~mid-to-late Spring) via hs-pforzheim.de / e-campus. Target: Spring/Summer 2028 (exact 2028 date: TBD)."
            },
            {
              name: "DAAD STIBET I (Pforzheim International Office)",
              amount: "~€1,000 – €1,500 total (contact / graduation grants)",
              note: "Partial support administered by Pforzheim University to help offset international expenses; no automatic blanket BW tuition waiver."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€850 – €1,200 / month (excl. €1,500/sem BW tuition = +€250/mo equivalent)",
            visaBlockedAccount: "€992 / month (€11,904 / year) + proof of BW tuition fee funds",
            tuitionPerSemester: "€1,500 / semester (Baden-Württemberg non-EU/EEA)",
            semesterFeePerSemester: "Approx. €160 / semester (Studierendenwerk Karlsruhe + regional transit) + ~€20 student ID (verify exact total: TBD)",
            breakdown: {
              rent: "€250 – €600 / month (Studentenwerk dorm or WG)",
              food: "TBD",
              healthInsurance: "€140 – €150+ / month (statutory student rate under 30)",
              transport: "Regional transit access via Studierendenwerk contribution (verify scope)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      },
      {
        courseName: "Creative Communication & Brand Management (MCM)",
        shortLabel: "MCM",
        degree: "M.A.",
        duration: {
          semesters: 3,
          years: 1.5,
          label: "3 semesters (1.5 years)"
        },
        fee: {
          tuitionFee: "€1,500 / semester",
          semesterContribution: "Approx. €160 – €250 / semester + ~€20 student ID (verify exact total: TBD)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29: June 15, 2028",
        instagramAccount: null,
        officialLink: "https://businesspf.hs-pforzheim.de/en/studies/master/creative_communication_brand_management_ma",
        notesVi: {
          tuition: "Học phí €1,500/kỳ (bang Baden-Württemberg, SV ngoài EU). Phí học kỳ/nhập học khoảng €160–€250/kỳ + thẻ SV ~€20 (kiểm tra tổng chính xác kỳ mới nhất).",
          requirements: "Chương trình liên ngành Thiết kế & Marketing (Business PF, 90 ECTS): SV gốc Thiết kế học nền tảng Marketing ở kỳ 1 (yêu cầu GPA <= 2.5 thang Đức; gốc Kinh doanh <= 2.0). Yêu cầu tiếng Đức C1 + tiếng Anh B2, APS (VN), CV, thư động lực — nộp qua campus.hs-pforzheim.de.",
          deadline: "Kỳ Đông 2028/29: hạn nộp 15/06/2028 (muộn hơn MACD 30/04/2028 — có thể nộp cả 2 ngành của Pforzheim theo 2 mốc khác nhau)."
        },
        dossier: {
          overview: {
            summary: "3-semester (90 ECTS) interdisciplinary M.A. bridging Design and Business Administration (Marketing). Semester 1 builds cross-disciplinary foundations (Design graduates take Marketing; Marketing graduates take Design), followed by joint industry/luxury brand projects.",
            intake: "Winter Semester (annual deadline June 15)",
            ects: "90 ECTS (3 semesters, incl. Master's thesis)",
            focusAreas: [
              "Creative Communications & Brand Strategy",
              "Cross-Disciplinary Design + Marketing Bridge (Sem 1)",
              "National, Global & Luxury Sector Brand Projects"
            ],
            prerequisites: "Bachelor's in Design (German GPA <= 2.5) or Business/Marketing (German GPA <= 2.0); German C1 + English B2; APS (Vietnam)."
          },
          applicationProcess: {
            mode: "Direct Online Application via Pforzheim Campus Portal",
            portals: ["campus.hs-pforzheim.de"],
            steps: [
              "1. Prepare APS certificate (Vietnam), certified degree translations (EN/DE), German C1 & English B2 certificates.",
              "2. Verify GPA conversion meets threshold (<= 2.5 German grade for Design graduates; <= 2.0 for Business).",
              "3. Submit online application via campus.hs-pforzheim.de by June 15.",
              "4. Verify if portfolio or selection interview is required for Design-track entrants (TBD — confirm via mcm@hs-pforzheim.de).",
              "5. Enroll upon admission and pay BW non-EU tuition (€1,500) + semester contribution."
            ],
            proposedTimeline: [
              { period: "Mar – Nov 2027", action: "Complete APS (Vietnam), check DAAD eligibility & confirm portfolio/ECTS rules via mcm@hs-pforzheim.de." },
              { period: "Dec 2027 – Apr 2028", action: "Complete German C1 & English B2 tests; verify GPA conversion (<= 2.5 Design / <= 2.0 Business)." },
              { period: "May – June 15, 2028", action: "Draft CV & motivation letter; submit on campus.hs-pforzheim.de by June 15, 2028." },
              { period: "July – Sep 2028", action: "Admission notice, visa / blocked account (€11,904/yr + BW tuition) & housing for Oct 2028." }
            ]
          },
          documents: [
            "University entrance qualification (High school diploma)",
            "Bachelor's degree certificate & transcripts (Design GPA <= 2.5 or Business GPA <= 2.0; EN/DE translation)",
            "Curriculum Vitae (CV)",
            "Letter of Motivation",
            "German C1 certificate + English B2 certificate",
            "APS Certificate (mandatory for Vietnam)",
            "Portfolio requirement for Design entrants: TBD (confirm via mcm@hs-pforzheim.de)"
          ],
          scholarships: [
            {
              name: "DAAD Scholarships (check Design vs All-Disciplines eligibility)",
              amount: "€992 / month + allowances (verify hybrid Business/Design eligibility & BW LHGebG exemption)",
              note: "For Oct 2028 start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD)."
            },
            {
              name: "Deutschlandstipendium (Hochschule Pforzheim)",
              amount: "€300 / month (min. 2 semesters, starts Winter Semester)",
              note: "Annual window: preceding Summer Semester (~mid-to-late Spring) via hs-pforzheim.de / e-campus. Target: Spring/Summer 2028 (exact 2028 date: TBD)."
            },
            {
              name: "DAAD STIBET I (Pforzheim International Office)",
              amount: "~€1,000 – €1,500 total (contact / graduation grants)",
              note: "Partial international student grants administered by Pforzheim University."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€850 – €1,200 / month (excl. €1,500/sem BW tuition = +€250/mo equivalent)",
            visaBlockedAccount: "€992 / month (€11,904 / year) + proof of BW tuition fee funds",
            tuitionPerSemester: "€1,500 / semester (Baden-Württemberg non-EU/EEA)",
            semesterFeePerSemester: "Approx. €160 – €250 / semester + ~€20 student ID (verify exact current total: TBD)",
            breakdown: {
              rent: "€250 – €600 / month (Studentenwerk dorm or WG)",
              food: "TBD",
              healthInsurance: "€140 – €150+ / month (statutory student rate under 30)",
              transport: "Regional transit access via Studierendenwerk contribution (verify scope)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "hfg-schwaebisch-gmuend",
    university: "HfG Schwäbisch Gmünd",
    shortName: "HfG Gmünd",
    priority: "wishlist",
    city: "Schwäbisch Gmünd",
    state: "Baden-Württemberg",
    location: "Schwäbisch Gmünd, Baden-Württemberg",
    lat: 48.7931,
    lng: 9.7936,
    types: ["Applied Science", "Public"],
    vpd_required: false,
    early_deadline: false,
    courses: [
      {
        courseName: "Strategische Gestaltung (Strategic Design)",
        shortLabel: "Strategic Design",
        degree: "M.A.",
        duration: {
          semesters: 3,
          years: 1.5,
          label: "3 semesters (1.5 years)"
        },
        fee: {
          tuitionFee: "€1,500 / semester",
          semesterContribution: "€178 / semester (Studierendenwerk Ulm €82 + Admin €80 + Student Body €16; verify — previously marked None)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29: May 15, 2028 | SoSe 2029: Nov 15 / Nov 18, 2028 (verify 2028 portal)",
        instagramAccount: null,
        officialLink: "https://www.hfg-gmuend.de/studium/strategische-gestaltung",
        notesVi: {
          tuition: "Học phí €1,500/kỳ (bang Baden-Württemberg, SV ngoài EU). Trang chính thức hfg-gmuend.de công bố phí học kỳ €178/kỳ (€82 Studierendenwerk Ulm + €80 quản lý + €16 hội SV — cần kiểm tra lại vì bản trước bạn để None).",
          requirements: "Thẩm định bằng nước ngoài MIỄN PHÍ qua Studienkolleg Konstanz (Foreign Studies Commission of Baden-Württemberg), sau đó nộp trực tiếp cho HfG (không qua VPD/uni-assist). Bằng ĐH cần 210 ECTS (180 ECTS vẫn nộp được và bù 30 ECTS tại HfG). Tiếng Đức: DSH-2 / TestDaF 4. Nộp Portfolio + Projektskizze (2–3 trang, tối đa 500 từ) + phỏng vấn tuyển chọn.",
          deadline: "Có cả 2 đợt phù hợp kế hoạch: Kỳ Đông 2028/29 (hạn cứng 15/05/2028) hoặc Kỳ Hè 2029 (15/11–18/11/2028). Gửi thẩm định Studienkolleg Konstanz trước 2–3 tháng; phỏng vấn sau hạn ~3 tuần."
        },
        dossier: {
          overview: {
            summary: "3-semester full-time M.A. in Strategic Design focusing on complex, socially and structurally relevant design challenges across communication, product, interaction, and systems strategy.",
            intake: "Both Winter Semester & Summer Semester",
            ects: "90 ECTS (3 semesters; ideal entry 210 ECTS — 180 ECTS applicants can bridge 30 ECTS via HfG projects/events)",
            focusAreas: [
              "Strategic & Systemic Design Thinking",
              "Socially Relevant Design Research",
              "Product, Communication & Interaction Strategy"
            ],
            prerequisites: "Design or media-oriented Bachelor's/Diplom (210 ECTS ideal; 180 ECTS bridgeable); Studienkolleg Konstanz recognition (free); German DSH-2 / TestDaF 4; selection interview."
          },
          applicationProcess: {
            mode: "Studienkolleg Konstanz Recognition (Free) + Direct HfG Submission & Selection Interview (No uni-assist VPD)",
            portals: ["Studienkolleg Konstanz (BW foreign credential recognition)", "HfG Schwäbisch Gmünd Portal / bewerbungseingang@hfg-gmuend.de"],
            steps: [
              "1. Submit foreign school/university credentials to Studienkolleg Konstanz (Foreign Studies Commission of BW — free of charge) well in advance.",
              "2. Prepare Portfolio (Arbeitsproben) + Project Outline (Projektskizze: 2–3 pages, max 500 words on a socio-relevant topic).",
              "3. Submit complete digital application directly to HfG Schwäbisch Gmünd by May 15 (WiSe) or Nov 15/18 (SoSe).",
              "4. If formally eligible, attend online or on-site selection interview (~3 weeks after deadline).",
              "5. Enroll and pay BW non-EU tuition (€1,500/sem) + semester contribution (€178/sem)."
            ],
            proposedTimeline: [
              { period: "Mar – Nov 2027", action: "Complete German DSH-2/TestDaF 4, apply for DAAD (Oct–Nov 2027 for WiSe 2028/29) & confirm Vietnam APS rule at Studienkolleg Konstanz (TBD)." },
              { period: "Feb – Mar 2028 (WiSe) / Aug – Sep 2028 (SoSe)", action: "Send foreign degree documents to Studienkolleg Konstanz for free BW recognition." },
              { period: "Apr 2028 (WiSe) / Oct 2028 (SoSe)", action: "Finalize Portfolio & Projektskizze (2–3 pages, max 500 words)." },
              { period: "By May 15, 2028 (WiSe) / Nov 15–18, 2028 (SoSe)", action: "Strict application deadline (Ausschlussfrist) directly to HfG Gmünd." },
              { period: "Early June 2028 (WiSe) / Dec 2028 (SoSe)", action: "Online/on-site selection interview (~3 weeks post-deadline), admission & visa setup." }
            ]
          },
          documents: [
            "Tabular CV (Tabellarischer Lebenslauf) + Passport photo",
            "Certified copies of higher education entrance qualification & Bachelor's degree certificate",
            "Transcript of Records / Exmatriculation certificate (if applicable)",
            "Studienkolleg Konstanz credential recognition certificate (for foreign degrees)",
            "German language proof: DSH-2 or TestDaF 4",
            "Selected Work Samples / Portfolio (Arbeitsproben)",
            "Project Outline (Projektskizze: 2–3 pages, max. 500 words on a socio-relevant topic, optional images)",
            "Optional: Letter of motivation (~1 DIN A4 page) & proof of practical experience/internships; APS check for Vietnam: TBD (site specifically mentions China — confirm)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + allowances (check LHGebG BW tuition exemption with award letter)",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD)."
            },
            {
              name: "Deutschlandstipendium (HfG Schwäbisch Gmünd)",
              amount: "€300 / month",
              note: "Set per call — historically May/June for Winter Semester (target: May/June 2028, exact date: TBD) or January for Summer Semester (Jan 2029). Contact deutschlandstipendium@hfg-gmuend.de."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€900 – €1,200 / month (excl. €1,500/sem BW tuition = +€250/mo equivalent)",
            visaBlockedAccount: "€992 / month (€11,904 / year) + proof of BW tuition fee funds",
            tuitionPerSemester: "€1,500 / semester (Baden-Württemberg non-EU/EEA)",
            semesterFeePerSemester: "€178 / semester (Studierendenwerk Ulm €82 + Admin €80 + Student Body €16)",
            breakdown: {
              rent: "TBD (verify Studierendenwerk Ulm / Schwäbisch Gmünd WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "TBD (check if Semesterticket / JugendticketBW is extra)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "tha-augsburg",
    university: "Technische Hochschule Augsburg (THA)",
    shortName: "TH Augsburg",
    priority: "backup",
    city: "Augsburg",
    state: "Bavaria",
    location: "Augsburg, Bavaria",
    lat: 48.3553,
    lng: 10.9046,
    types: ["Applied Science", "Public"],
    vpd_required: true,
    early_deadline: true,
    courses: [
      {
        courseName: "Identity Design",
        shortLabel: "Identity Design",
        degree: "M.A.",
        duration: {
          semesters: 3,
          years: 1.5,
          label: "3 semesters (1.5 years)"
        },
        fee: {
          tuitionFee: "None (standard consecutive M.A.; verify Bavarian non-EU updates)",
          semesterContribution: "€185.25 / semester (€85 Studierendenwerk + €100.25 Semesterticket; CSV noted €182)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29 — Application: March 5 – April 15, 2028; Aptitude Test (Eignungsprüfung): July 2028",
        instagramAccount: "https://www.instagram.com/ma_identity_design",
        officialLink: "https://www.tha.de/hochschule/fakultaet/gestaltung/studienangebot/identity-design/",
        notesVi: {
          tuition: "Hiện không thu học phí cho hệ Master liên thông chuẩn (cần kiểm tra thêm nếu Bavaria cập nhật phí SV ngoài EU tại THA). Phí học kỳ rất thấp: €185.25/kỳ (gồm €85 Studierendenwerk + €100.25 Semesterticket).",
          requirements: "Quy trình 2 vòng: (1) Xin VPD qua uni-assist (cần APS với bằng VN) rồi nộp lên cổng THA kèm Portfolio, CV, thư ứng tuyển & chứng chỉ tiếng Đức; (2) Thi năng khiếu/vấn đáp (Eignungsprüfung) vào tháng 7. Bằng ĐH 210 ECTS (180 ECTS vẫn nộp được, bù 30 ECTS trong năm đầu).",
          deadline: "Kỳ Đông 2028/29: cổng nộp 05/03 – 15/04/2028 + phải có VPD trước khi đóng cổng, nên nộp uni-assist từ 01–02/2028. Thi năng khiếu diễn ra 07/2028 (thư mời gửi trước ~10 ngày)."
        },
        dossier: {
          overview: {
            summary: "3-semester M.A. investigating identity-building communication across social, cultural, economic, and political contexts — moving beyond surface corporate branding into collective identity and societal relevance.",
            intake: "Winter Semester only",
            ects: "90 ECTS (3 semesters; ideal entry 210 ECTS — 180 ECTS applicants can bridge 30 ECTS in Year 1)",
            focusAreas: [
              "Identity-Building Communication Systems",
              "Social, Cultural & Political Context of Identity",
              "Strategic Branding Beyond Surface Aesthetics"
            ],
            prerequisites: "Bachelor's in Communication Design, Visual Communication or related field (210 ECTS ideal, 180 ECTS bridgeable; career changers with strong experience considered); uni-assist VPD; German proficiency (exact level: TBD — verify); 2-stage aptitude exam."
          },
          applicationProcess: {
            mode: "Two-Stage Aptitude Procedure (Pre-selection + July Colloquium) + uni-assist VPD",
            portals: ["uni-assist (VPD — mandatory for international degrees)", "THA Online Application Portal"],
            steps: [
              "1. Request VPD from uni-assist early (Jan – Feb, with APS for Vietnam; allow 4–6 weeks).",
              "2. Stage 1 (March 5 – April 15): Submit VPD, degree transcripts, CV, letter of application, German proof & mandatory Portfolio via THA portal.",
              "3. Examination board pre-selects candidates; invitations to Stage 2 are emailed ~10 days before the test.",
              "4. Stage 2 (July): Complete Aptitude Assessment / Colloquium (Eignungsprüfung); admission notices follow ~1 week later.",
              "5. Enroll and pay €185.25 semester contribution."
            ],
            proposedTimeline: [
              { period: "Mar – Nov 2027", action: "Complete APS (Vietnam), German certificate & apply for DAAD Scholarship (Oct–Nov 2027)." },
              { period: "Jan – Early Feb 2028", action: "Submit uni-assist VPD request immediately so VPD arrives well before April 15, 2028!" },
              { period: "March 5 – April 15, 2028", action: "Stage 1: Upload VPD, Portfolio, CV & Letter of Application to THA portal." },
              { period: "July 2028", action: "Stage 2: Complete Aptitude Assessment / Colloquium (invitation ~10 days prior)." },
              { period: "Late July – Sep 2028", action: "Admission notice (~1 week post-test), visa / blocked account (€11,904/yr) & Augsburg housing." }
            ]
          },
          documents: [
            "Bachelor's degree certificate & Transcript of Records (210 ECTS or 180 ECTS bridgeable)",
            "uni-assist VPD (Vorprüfungsdokumentation) + APS certificate (for Vietnam)",
            "Mandatory Design Portfolio (conceptual depth in visual communication, branding & identity systems)",
            "Letter of Application / Motivation Letter (Bewerbungsschreiben)",
            "Curriculum Vitae (CV)",
            "Proof of German language proficiency (exact certificate level e.g. DSH-2/TestDaF: TBD — verify on tha.de)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD). Waives blocked account."
            },
            {
              name: "Deutschlandstipendium (TH Augsburg)",
              amount: "€300 / month (1 year, renewable)",
              note: "Annual window: once a year during Summer Semester (~mid-June on tha.de). Target: May/June 2028 for WiSe 2028/29 (exact 2028 date: TBD)."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€1,000 – €1,300 / month (more moderate than nearby Munich)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None (standard consecutive M.A.; verify Bavarian non-EU updates)",
            semesterFeePerSemester: "€185.25 / semester (€85 Studierendenwerk + €100.25 Semesterticket)",
            breakdown: {
              rent: "€300 – €500+ / month (student dorm or WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "Included in €185.25 semester contribution (€100.25 Semesterticket)",
              other: "TBD (materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  },
  {
    id: "hm-muenchen",
    university: "Hochschule München (HM)",
    shortName: "HM München",
    priority: "wishlist",
    city: "Munich",
    state: "Bavaria",
    location: "Munich, Bavaria",
    lat: 48.1532,
    lng: 11.5531,
    types: ["Public"],
    vpd_required: false,
    early_deadline: false,
    courses: [
      {
        courseName: "Applied Design Research",
        shortLabel: "Design Research",
        degree: "M.A.",
        duration: {
          semesters: 3,
          years: 1.5,
          label: "3 semesters (1.5 years)"
        },
        fee: {
          tuitionFee: "€700 / semester (non-EU/EEA; verify Design faculty rate on hm.edu)",
          semesterContribution: "€97 / semester (Studentenwerk München; transit ticket optional extra)"
        },
        language: "German",
        model: ["Full-time"],
        keyDate: "SoSe 2029: November 15, 2028 – January 15, 2029 (Summer Semester intake)",
        instagramAccount: null,
        officialLink: "https://design.hm.edu/studieninteressierte/masterstudiengaenge/angewandte_designforschung/index.en.html",
        notesVi: {
          tuition: "HM áp dụng học phí cho SV ngoài EU (€700/kỳ cho bậc Master theo quy định Bavaria — xác nhận lại biểu phí mới nhất của Khoa Thiết kế). Phí học kỳ Studentenwerk là €97/kỳ (chưa gồm vé đi lại Deutschlandticket SV ~€38–€43/tháng). Munich có chi phí sinh hoạt cao nhất danh sách (€1,000–€1,500/tháng).",
          requirements: "Bằng ĐH Thiết kế (GPA <= 2.5 thang Đức, 210 ECTS gồm kỳ thực tập >=18 tuần; nếu 180 ECTS được nhận có điều kiện và bù trong năm đầu). Tiếng Đức DSH-2 / TestDaF-3. Nộp hồ sơ trên cổng HM + upload Portfolio lên hệ thống NINE của khoa + phỏng vấn. Kiểm tra kỹ khoa Thiết kế có yêu cầu VPD uni-assist cho bằng VN hay không (TBD).",
          deadline: "Kỳ Hè 2029 (khớp kế hoạch 2028–2029!): khung nộp 15/11/2028 – 15/01/2029 (hạn cứng), nhập học ~03/2029."
        },
        dossier: {
          overview: {
            summary: "3-semester (90 ECTS) experiment- and research-driven M.A. merging design practice with transformative/social design, design theory, sustainability, and future studies.",
            intake: "Summer Semester (application Nov 15 – Jan 15)",
            ects: "90 ECTS (3 semesters; requires 210 ECTS incl. >=18-week practical semester — 180 ECTS admitted conditionally with catch-up in Year 1)",
            focusAreas: [
              "Transformative & Social Design",
              "Design Theory, Culture & Criticism",
              "Sustainability, Resource Conservation & Digital Shift",
              "Research-Driven Design, Strategic Planning & Academia"
            ],
            prerequisites: "Design/related Bachelor's with GPA <= 2.5 (German scale) & 210 ECTS (180 ECTS conditional); German DSH-2 or TestDaF-3; portfolio via NINE + admission interview; verify uni-assist VPD requirement per HM Design faculty (TBD)."
          },
          applicationProcess: {
            mode: "HM Online Portal + NINE Portfolio Upload + Selection Interview (verify VPD requirement)",
            portals: ["HM Munich Online Application Portal", "NINE (Department of Design digital portfolio upload tool)", "uni-assist VPD (verify if Design faculty requires VPD for foreign degrees: TBD)"],
            steps: [
              "1. Verify with HM International Office / Design faculty whether VPD via uni-assist (and APS for Vietnam) is required (~4–6 weeks if needed).",
              "2. Register and upload academic/personal documents in the HM Munich application portal between Nov 15 and Jan 15.",
              "3. Upload digital portfolio / work samples separately via the department's NINE upload tool before Jan 15.",
              "4. If shortlisted after pre-selection, attend the aptitude / admission interview (exact dates: TBD).",
              "5. Enroll for Summer Semester and pay non-EU tuition (€700) + Studentenwerk contribution (€97)."
            ],
            proposedTimeline: [
              { period: "Aug – Sep 2028", action: "Verify VPD & APS requirements for HM Design; confirm 210 vs 180 ECTS practical semester bridge." },
              { period: "Oct – Early Nov 2028", action: "Request VPD via uni-assist (if required); finalize German proof (DSH-2/TestDaF) & digital portfolio." },
              { period: "Nov 15, 2028 – Jan 15, 2029", action: "Submit formal application on HM portal AND upload portfolio to NINE before Jan 15, 2029 hard cutoff." },
              { period: "Late Jan – Feb 2029 (TBD)", action: "Aptitude / selection interview & admission decision." },
              { period: "Feb – Mar 2029", action: "Summer Semester 2029 enrollment (starts ~mid-March 2029), visa / blocked account & Munich housing." }
            ]
          },
          documents: [
            "Higher education entrance qualification (High school diploma)",
            "Bachelor's / Diplom certificate & transcript (showing >=210 ECTS or 180 ECTS + GPA <= 2.5)",
            "Curriculum Vitae (CV)",
            "Digital Portfolio / Work Samples (uploaded via NINE tool)",
            "Proof of German language proficiency (DSH-2 or TestDaF-3)",
            "uni-assist VPD & APS (Vietnam): TBD — verify directly on HM Design faculty international guidelines"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + allowances",
              note: "DAAD funds typically start in October (Autumn 2027 call -> Oct 2028; Autumn 2028 call -> Oct 2029) — verify whether DAAD aligns with HM's March 2029 (SoSe 2029) start: TBD."
            },
            {
              name: "Deutschlandstipendium (Hochschule München)",
              amount: "€300 / month (min. 2 semesters) + HM career/networking framework",
              note: "Annual window: late April – mid-May via hm.edu/Deutschlandstipendium (awards start Winter Semester). For SoSe 2029 entrants: apply late Apr – mid-May 2029 (exact 2029 date: TBD)."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€1,000 – €1,500 / month (most expensive city on shortlist)",
            visaBlockedAccount: "€992 / month (€11,904 / year) + proof of non-EU tuition funds",
            tuitionPerSemester: "€700 / semester (non-EU/EEA; verify Design faculty rate)",
            semesterFeePerSemester: "€97 / semester (Studentenwerk München; does NOT include transit ticket)",
            breakdown: {
              rent: "€400 – €600+ / month (dorm/WG); €700 – €1,000+ (private apartment)",
              food: "€200 – €300 / month",
              healthInsurance: "€100 – €145 / month",
              transport: "€38 – €43 / month (discounted student Deutschlandticket)",
              other: "€50 – €75 / month (internet, phone, broadcasting fee) + study materials (TBD)"
            }
          }
        }
      }
    ]
  },
  {
    id: "th-koeln-kisd",
    university: "TH Köln (KISD)",
    shortName: "TH Köln (KISD)",
    priority: "wishlist",
    city: "Cologne",
    state: "North Rhine-Westphalia",
    location: "Cologne, North Rhine-Westphalia",
    lat: 50.9213,
    lng: 6.9631,
    types: ["Applied Science", "Public"],
    vpd_required: true,
    early_deadline: true,
    courses: [
      {
        courseName: "Integrated Design",
        shortLabel: "Integrated Design",
        degree: "M.A.",
        duration: {
          semesters: 4,
          years: 2,
          label: "4 semesters (2 years)"
        },
        fee: {
          tuitionFee: "None",
          semesterContribution: "Approx. €320 / semester (official th-koeln.de; CSV noted ~€300)"
        },
        language: "English",
        model: ["Full-time"],
        keyDate: "WiSe 2028/29 — uni-assist: Mid-Feb – March 31, 2028; TH Köln CaMS Portal: April (~April 30, 2028)",
        instagramAccount: "https://www.instagram.com/kisdesign/?hl=en",
        officialLink: "https://kisd.de/en/application/ma-integrated-design/",
        notesVi: {
          tuition: "Không yêu cầu đóng học phí (trường công lập bang NRW). Phí học kỳ khoảng €320/kỳ (đã gồm vé giao thông công cộng). Phí thẩm định uni-assist €75 cho trường đầu tiên.",
          requirements: "Trường duy nhất trong shortlist dạy 100% bằng TIẾNG ANH (M.A. Integrated Design Research, 120 ECTS, yêu cầu bằng ĐH >=180 ECTS + TOEFL iBT >=72 hoặc IELTS tương đương). Nộp song song 2 kênh: (1) uni-assist (bằng cấp + APS VN); (2) TH Köln CaMS portal (Portfolio, Letter of Intent, >=1 thư giới thiệu — không cần up portfolio lên uni-assist).",
          deadline: "Kỳ Đông 2028/29: hạn nộp sớm 2 mốc — uni-assist (giữa 02 – 31/03/2028) và cổng TH Köln CaMS (trong tháng 04/2028, khoảng 30/04/2028)."
        },
        dossier: {
          overview: {
            summary: "English-taught, 4-semester (120 ECTS) interdisciplinary M.A. Integrated Design Research at Köln International School of Design (KISD / TH Köln), merging research-through-design with studio practice across four thematic clusters.",
            intake: "Winter Semester only",
            ects: "120 ECTS (4 semesters; requires >=180 ECTS Bachelor's in design or related field)",
            focusAreas: [
              "Material Systems & Lab Culture",
              "Social & Public Innovation",
              "Urban Intensities & Resources",
              "Visual Cultures & Politics"
            ],
            prerequisites: "Bachelor's (>=180 ECTS) in design or design-related field; English proficiency (TOEFL iBT >= 72 or IELTS equivalent); dual submission via uni-assist + TH Köln CaMS."
          },
          applicationProcess: {
            mode: "Dual-Path Online Submission (uni-assist Credential Check + TH Köln CaMS Portfolio Portal)",
            portals: ["uni-assist (academic credential evaluation — €75 first university)", "TH Köln CaMS Portal (Portfolio, Letter of Intent & Recommendation Letters)"],
            steps: [
              "1. Prepare APS certificate (Vietnam), English certificate (TOEFL iBT >= 72 / IELTS), CV, Letter of Intent, >=1 Recommendation Letter & Portfolio (all in English).",
              "2. Path A (Mid-Feb – March 31): Submit foreign degree credentials + APS through uni-assist (€75 first course / €30 additional).",
              "3. Path B (April – ~April 30): Upload Portfolio, Letter of Intent & Recommendation Letter directly to TH Köln CaMS portal (do NOT upload portfolio to uni-assist).",
              "4. Faculty evaluation & selection (verify if interview is held: TBD).",
              "5. Enroll for Winter Semester and pay ~€320 semester contribution."
            ],
            proposedTimeline: [
              { period: "Mar – Sep 2027", action: "Complete APS (Vietnam) & English test (TOEFL iBT >= 72 or IELTS equivalent)." },
              { period: "Oct – Nov 2027", action: "Apply for DAAD Design Scholarship (for Oct 2028 start; exact 2027 date: TBD on daad.de)." },
              { period: "Dec 2027 – Jan 2028", action: "Request >=1 recommendation letter & curate English portfolio + Letter of Intent." },
              { period: "Mid-Feb – Mar 31, 2028", action: "Path A: Submit academic credentials & APS via uni-assist before March 31, 2028." },
              { period: "April 2028 (by ~Apr 30)", action: "Path B: Upload Portfolio, Letter of Intent & Recommendation Letter to TH Köln CaMS." },
              { period: "June – Sep 2028", action: "Admission decision, visa / blocked account (€11,904/yr) & Cologne housing for Oct 2028." }
            ]
          },
          documents: [
            "First-cycle university degree certificate & transcripts (>=180 ECTS; in English/translated)",
            "APS Certificate (mandatory for Vietnam) submitted via uni-assist",
            "Proof of English proficiency (TOEFL iBT >= 72 or IELTS equivalent)",
            "Curated Portfolio (academic, professional, or independent works — uploaded directly to CaMS)",
            "Letter of Intent / Motivation Letter (why Integrated Design Research, why KISD, research focus — uploaded to CaMS)",
            "At least one Letter of Recommendation (academic or professional — uploaded to CaMS)",
            "Curriculum Vitae (CV)"
          ],
          scholarships: [
            {
              name: "DAAD Study Scholarships (Fine Art, Design, Visual Communication & Film)",
              amount: "€992 / month + travel & €460/yr study allowance + insurance",
              note: "For Oct 2028 (WiSe 2028/29) start: apply Autumn 2027 (~Oct – Nov 2027; exact 2027 date published Q2 2027 on daad.de: TBD). Waives blocked account."
            },
            {
              name: "Deutschlandstipendium (TH Köln)",
              amount: "€300 / month",
              note: "Annual window: ~mid-August – mid-September (renewals ~Aug 15 – Sep 1 on th-koeln.de). Target: Mid-Aug – Mid-Sep 2028 for WiSe 2028/29 (exact 2028 dates: TBD)."
            }
          ],
          livingExpenses: {
            monthlyTotalEstimate: "€992+ / month (TH Köln references federal BAföG/visa baseline of €992/mo; Cologne rent can push higher — TBD)",
            visaBlockedAccount: "€992 / month (€11,904 / year)",
            tuitionPerSemester: "None",
            semesterFeePerSemester: "Approx. €320 / semester (includes administrative fee & public transport ticket)",
            breakdown: {
              rent: "TBD (verify Kölner Studierendenwerk dorms / Cologne WG)",
              food: "TBD",
              healthInsurance: "TBD (verify German statutory student rate)",
              transport: "Included in ~€320 semester contribution",
              other: "TBD (uni-assist €75 one-time, materials, broadcasting fee, personal)"
            }
          }
        }
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.SCHOOLS = SCHOOLS;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = SCHOOLS;
}
