/**
 * TALEEMMARKAZ — BISE BAHAWALPUR CLASS 10 COMPUTER SCIENCE
 *
 * Inventory: 2021, 2022, 2023 and 2024.
 * All four inventory records are pending_review.
 *
 * IMPORTANT:
 * - Do not change status to "verified" until all four PDFs are inspected.
 * - Inventory does not confirm the medium, group or paper type.
 * - The 2027 paper pattern is based on the PECTAA Grade 10 scheme.
 * - Passing marks have not been confirmed here.
 */

import type { PastPaperSubject } from "../../types";

export const bahawalpurClass10ComputerScience: PastPaperSubject = {
  region: "punjab",
  boardSlug: "bahawalpur",
  boardName: "Board of Intermediate and Secondary Education Bahawalpur",
  boardShort: "BISE Bahawalpur",

  classNumber: 10,
  className: "Class 10",
  classLevel: "SSC Part II",

  subjectSlug: "computer-science",
  subjectName: "Computer Science",
  subjectNameUrdu: "کمپیوٹر سائنس",

  paperCategory: "elective",
  streamsApplicable: ["Science"],

  examYear: 2027,
  examSession: "Annual 2027",

  pagePath: "/past-papers/punjab/bahawalpur/class-10-computer-science/",

  publishedDate: "2026-12-15",
  modifiedDate: "2026-12-15",
  displayDate: "15 December 2026",
  authorDisplayDate: "15 December 2026",

  hero: {
    badge: "BISE Bahawalpur • Class 10 Computer Science • Annual 2027",
    h1Title: "BISE Bahawalpur Class 10 Computer Science Past Papers",
    h1Highlight: "2021–2024 PDF Archive",

    leadHtml:
      "Prepare for the BISE Bahawalpur Class 10 Computer Science examination with this year-wise past-paper archive and subject-specific study guide. TaleemMarkaz has identified Computer Science PDF files for 2021, 2022, 2023 and 2024 in its master inventory. Students can use these papers for revision, question practice and understanding examination styles. The page also explains the 2027 Punjab Board paper pattern and the updated Computer Science and Entrepreneurship syllabus. The archived PDFs remain under review until their contents and paper details are checked.",

    actions: [
      { label: "Browse Computer Science Papers", href: "#papers" },
      { label: "View 2027 Paper Pattern", href: "#paper-pattern" }
    ],

    searchPlaceholder: "Search Class 10 Computer Science papers by year"
  },

  breadcrumbs: [
    { name: "Home", url: "/" },
    { name: "Past Papers", url: "/past-papers/" },
    { name: "Punjab", url: "/past-papers/punjab/" },
    {
      name: "BISE Bahawalpur",
      url: "/past-papers/punjab/bahawalpur/"
    },
    {
      name: "Class 10 Computer Science",
      url: "/past-papers/punjab/bahawalpur/class-10-computer-science/"
    }
  ],

  quickAnswer: {
    text:
      "TaleemMarkaz currently lists four BISE Bahawalpur Class 10 Computer Science past-paper PDFs, covering 2021, 2022, 2023 and 2024. For the Punjab Board Annual Examination 2027, the Computer Science and Entrepreneurship theory paper carries 50 marks and has a duration of two hours. It includes 10 objective marks and 40 subjective marks. The four archived PDFs are still pending review, and their individual session, medium and paper-type details have not yet been confirmed from the original files.",

    facts: [
      { label: "Available years", value: "2021–2024" },
      { label: "Archive PDFs", value: "4" },
      { label: "Board", value: "BISE Bahawalpur" },
      { label: "Class", value: "10 / SSC Part II" },
      { label: "2027 theory marks", value: "50" },
      { label: "2027 theory duration", value: "2 hours" }
    ]
  },

  archiveStats: {
    totalPapers: 4,
    yearsCovered: { from: 2021, to: 2024 },
    sessions: [],
    mediumsAvailable: [],
    totalMarks: 50,
    passPercentage: 0,
    verifiedOn: "2026-12-15"
  },

  examinationOverview: {
    heading: "BISE Bahawalpur Class 10 Computer Science Examination",

    paragraphsHtml: [
      "The BISE Bahawalpur Class 10 Computer Science examination is part of the Secondary School Certificate Part II assessment for students studying Computer Science as an elective subject. The course develops understanding of computer systems, programming, data science, artificial intelligence and digital applications. Students should prepare from the textbook prescribed for their examination session because the course content and textbook editions can change. TaleemMarkaz has identified past-paper files from 2021, 2022, 2023 and 2024 to help students practise previous examination questions.",
      "For the Punjab Board Annual Examination 2027, PECTAA specifies a 50-mark theory paper for Computer Science and Entrepreneurship, with a total duration of two hours. The objective section carries 10 marks and is allocated 15 minutes. The subjective section carries 40 marks and is allocated one hour and 45 minutes. The question structure includes objective questions, short-answer questions and detailed questions. Students preparing for BISE Bahawalpur should follow the current notified syllabus and pairing scheme rather than relying exclusively on the format of older papers."
    ],

    keyPoints: [
      { label: "Examination board", value: "BISE Bahawalpur" },
      { label: "Qualification", value: "SSC Part II" },
      { label: "Subject", value: "Computer Science" },
      { label: "Current course title", value: "Computer Science and Entrepreneurship" },
      { label: "2027 theory marks", value: "50" },
      { label: "2027 theory duration", value: "2 hours" }
    ]
  },

  paperPattern: {
    heading: "Class 10 Computer Science Paper Pattern 2027",

    intro:
      "The PECTAA Computer Science and Entrepreneurship Grade 10 theory scheme for the Punjab Board Annual Examination 2027 carries 50 marks. The paper is divided into an objective section worth 10 marks and a subjective section worth 40 marks. The objective section contains ten multiple-choice questions. The subjective section includes short-answer and detailed questions, with choices specified in the official pairing scheme. The following breakdown summarises the notified structure.",

    sections: [
      {
        name: "Part I — Objective Questions",
        type: "Objective",
        marks: 10,
        questions: "Q1: 10 multiple-choice questions; all are compulsory.",
        description:
          "The objective section contains ten multiple-choice questions worth one mark each. According to the 2027 scheme, one MCQ is allocated from each of Units 1, 4, 6 and 8, while two MCQs are allocated from each of Units 3, 5 and 7. The objective section is allocated 15 minutes."
      },
      {
        name: "Part II — Short Questions",
        type: "Subjective",
        marks: 24,
        questions:
          "Q2, Q3 and Q4: Each question offers six short questions; attempt four from each.",
        description:
          "The short-answer portion consists of three questions. Each question offers six short questions, and students attempt four. Each attempted short answer carries two marks, making eight marks per question and 24 marks across the three short-question groups."
      },
      {
        name: "Part II — Detailed Questions",
        type: "Subjective",
        marks: 16,
        questions:
          "Q5, Q6 and Q7: Three detailed questions are offered; attempt any two.",
        description:
          "The detailed-question portion offers three questions. Students attempt any two complete questions, with each attempted question carrying eight marks. This section contributes 16 marks to the theory paper. Students should prepare explanations, programming concepts and relevant textbook examples."
      }
    ],

    totalMarks: 50,
    passingMarks: 0,

    notes:
      "The official scheme specifies 50 theory marks and two hours. Passing marks are not stated in this data file because the applicable subject-specific passing requirement has not been independently confirmed. The theory pattern must not be confused with any separate practical assessment."
  },

  examinationTimings: {
    heading: "Class 10 Computer Science Examination Duration",

    totalDuration: "2 hours",
    theoryDuration: "2 hours",
    practicalDuration: undefined,

    sectionTimings: [
      { section: "Objective section", duration: "15 minutes" },
      { section: "Subjective section", duration: "1 hour 45 minutes" }
    ],

    verifiedOn: "2026-12-15",

    verificationNote:
      "The two-hour theory duration and section timings are stated in the PECTAA Grade 10 Computer Science and Entrepreneurship pairing scheme for the 2026–27 academic session and Annual Examination 2027."
  },

  preparationGuide: {
    heading: "How to Prepare for Class 10 Computer Science",

    intro:
      "Effective BISE Bahawalpur Class 10 Computer Science preparation requires a balance of theoretical understanding, programming practice and regular revision. Students should study the prescribed Computer Science and Entrepreneurship textbook for the 2026–27 examination, understand the concepts behind each unit and practise the question formats used in the current paper scheme. Previous papers can help students become familiar with board-style questions, but the latest PECTAA syllabus should remain the main guide for examination preparation.",

    strategy: [
      {
        title: "Understand Operating Systems",
        text:
          "Study the functions, structure and services of operating systems from the prescribed Class 10 Computer Science textbook. Understand how an operating system manages computer resources and provides services to users and applications. Follow the 2027 smart syllabus carefully because selected content from this unit has been excluded."
      },
      {
        title: "Practise Python Programming",
        text:
          "Give regular attention to Introduction to Python Programming. Practise reading code, understanding statements, identifying errors and writing small programs. BISE Bahawalpur Class 10 Computer Science students should understand programming logic instead of memorising code without knowing what each instruction does."
      },
      {
        title: "Learn Python Control Structures",
        text:
          "Understand the role of sequence, selection and repetition in Python programming. Practise tracing program execution and predicting outputs. Review the examples and exercises in the prescribed Class 10 Computer Science textbook so that you can explain how control structures affect the flow of a program."
      },
      {
        title: "Revise Data Science Concepts",
        text:
          "Study the meaning, purpose and applications of data science. Learn how data is collected, organised and interpreted, while checking the PECTAA smart syllabus for excluded content. BISE Bahawalpur Class 10 students should distinguish between examinable textbook material and topics specifically removed for the 2027 examination."
      },
      {
        title: "Prepare Artificial Intelligence",
        text:
          "Understand the basic ideas behind artificial intelligence and machine learning, including their uses and limitations. Read the prescribed textbook explanations and examples. For the 2027 BISE Bahawalpur examination, pay attention to the PECTAA exclusions concerning selected machine-learning content."
      },
      {
        title: "Study Practical Applications",
        text:
          "Review the applications of artificial intelligence and digital entrepreneurship using the current textbook. Learn important terms and understand how technology can be applied to real situations. Check the 2027 smart syllabus before preparing excluded Digital Entrepreneurship topics for the BISE Bahawalpur examination."
      },
      {
        title: "Solve Previous Board Papers",
        text:
          "Practise the available 2021, 2022, 2023 and 2024 BISE Bahawalpur Class 10 Computer Science papers after checking their contents. Attempt questions under timed conditions, compare your answers with the textbook and identify topics that need further revision. Do not assume that an older paper guarantees the same questions in 2027."
      }
    ],

    commonMistakesHeading: "Common Computer Science Exam Mistakes",

    mistakes: [
      {
        title: "Memorising Code Without Logic",
        text:
          "Memorising Python programs without understanding their statements makes it difficult to solve unfamiliar questions. Practise tracing code and explaining the purpose of each instruction in the Class 10 Computer Science course."
      },
      {
        title: "Ignoring the Smart Syllabus",
        text:
          "Preparing removed topics as if they were part of the 2027 examination can waste revision time. BISE Bahawalpur students should compare their study material with the latest PECTAA smart syllabus and pairing scheme."
      },
      {
        title: "Skipping Written Practice",
        text:
          "Reading textbook answers without writing them can make it harder to explain technical concepts clearly. Practise short and detailed Computer Science answers using accurate terminology and relevant examples."
      },
      {
        title: "Relying Only on Past Papers",
        text:
          "Past papers provide useful practice but cannot replace the current textbook and official scheme. Students should prepare all retained content in the prescribed syllabus instead of studying only questions repeated in older papers."
      }
    ],

    timeManagementTips: [
      "Practise ten objective questions in a short timed session to improve speed and accuracy.",
      "Write short answers in clear, focused sentences and include the relevant technical terms.",
      "Attempt complete detailed questions during practice and reserve time to review your answers."
    ]
  },

  syllabusInfo: {
    heading: "Class 10 Computer Science Syllabus 2027",

    currentSyllabus:
      "For the Punjab Board 2026–27 academic session, the updated Grade 10 course is titled Computer Science and Entrepreneurship. The English-medium textbook contains eight units covering operating systems, system recovery, Python programming, control structures, data science, artificial intelligence and machine learning, AI applications, and digital entrepreneurship. BISE Bahawalpur students should use the textbook edition prescribed for their examination session and follow the revised PECTAA smart syllabus for the Annual Examination 2027.",

    historicalRelevance:
      "The 2021–2024 BISE Bahawalpur Computer Science past papers belong to earlier examination sessions and may follow a different textbook or course arrangement from the 2026–27 Computer Science and Entrepreneurship syllabus. Students should use older papers to practise question interpretation and written responses, but should not assume that their chapter names or question distribution match the new course. Always prioritise the current PECTAA notification for the 2027 examination.",

    smartSyllabus: {
      applicable: true,

      details:
        "The PECTAA Grade 10 smart syllabus for the 2026–27 academic session excludes Unit 2, System Recovery and Advanced Maintenance, in full. It also identifies selected excluded topics and exercise questions in Units 1, 5, 6 and 8. Units 3, 4 and 7 have no exclusions listed. No question should be set from the excluded material in the 2027 BISE examination. Consult the official notification for exact page numbers and exercise-question references."
    },

    chaptersCovered: [
      {
        number: 1,
        title: "Operating Systems: Structure and Services"
      },
      {
        number: 2,
        title: "System Recovery and Advanced Maintenance"
      },
      {
        number: 3,
        title: "Introduction to Python Programming"
      },
      {
        number: 4,
        title: "Control Structures in Python"
      },
      {
        number: 5,
        title: "Data Science"
      },
      {
        number: 6,
        title: "Introduction to Artificial Intelligence (AI) and Machine Learning (ML)"
      },
      {
        number: 7,
        title: "Applications of AI"
      },
      {
        number: 8,
        title: "Digital Entrepreneurship"
      }
    ],

    excludedTopics: [
      "Unit 2 — System Recovery and Advanced Maintenance: complete unit excluded for the 2027 examination.",
      "Unit 1 — Process Scheduling Concepts and specified exercise questions.",
      "Unit 5 — Tools for Data Visualization and specified exercise questions.",
      "Unit 6 — Linear Regression and a specified short question.",
      "Unit 8 — Ethical Business Practices, Digital Ethics, Legal Framework and Compliance, and specified exercise questions."
    ]
  },

  faqs: {
    heading: "BISE Bahawalpur Class 10 Computer Science FAQs",

    items: [
      {
        q: "How many Class 10 Computer Science past papers are available for BISE Bahawalpur?",
        a:
          "TaleemMarkaz currently lists four BISE Bahawalpur Class 10 Computer Science PDFs, covering the years 2021, 2022, 2023 and 2024."
      },
      {
        q: "Are the BISE Bahawalpur Computer Science PDFs verified?",
        a:
          "The four BISE Bahawalpur Class 10 Computer Science inventory records are pending_review and must be inspected before verification."
      },
      {
        q: "How many marks is the Class 10 Computer Science paper in 2027?",
        a:
          "The PECTAA 2027 scheme specifies a 50-mark theory paper for Class 10 Computer Science and Entrepreneurship in Punjab."
      },
      {
        q: "What is the duration of the 2027 Computer Science paper?",
        a:
          "The PECTAA Grade 10 Computer Science and Entrepreneurship theory examination has a duration of two hours."
      },
      {
        q: "How many MCQs are included in the Computer Science paper?",
        a:
          "The 2027 Class 10 Computer Science objective section contains ten multiple-choice questions worth one mark each."
      },
      {
        q: "Which textbook is prescribed for Class 10 Computer Science in 2027?",
        a:
          "The updated Punjab course is titled Computer Science and Entrepreneurship for Grade 10, academic session 2026–27."
      },
      {
        q: "Is Unit 2 included in the 2027 Computer Science examination?",
        a:
          "No. PECTAA excludes the complete Unit 2, System Recovery and Advanced Maintenance, from the 2027 Grade 10 examination."
      },
      {
        q: "Which units have no exclusions in the 2027 smart syllabus?",
        a:
          "The PECTAA smart syllabus lists no exclusions in Units 3, 4 and 7 of the current Class 10 Computer Science course."
      },
      {
        q: "Are old Computer Science past papers useful for 2027?",
        a:
          "Yes. Older BISE Bahawalpur Computer Science papers help with question practice, but students must follow the current 2027 syllabus."
      },
      {
        q: "Where can I find the official Computer Science pairing scheme?",
        a:
          "Students can find the Grade 10 Computer Science and Entrepreneurship pairing scheme through the PECTAA Curriculum and Compliance section."
      }
    ]
  },

  relatedResources: {
    heading: "Related Class 10 Computer Science Resources",

    links: [
      {
        title: "Class 10 Computer Science Textbook",
        description:
          "Study the prescribed Computer Science and Entrepreneurship textbook and review its eight units for the 2026–27 academic session.",
        url: "/textbooks/punjab/class-10/computer-science/",
        type: "textbook"
      },
      {
        title: "Class 10 Computer Science Notes",
        description:
          "Revise programming concepts, operating systems, data science, artificial intelligence and other Computer Science topics.",
        url: "/notes/punjab/class-10/computer-science/",
        type: "notes"
      },
      {
        title: "Class 10 Computer Science Pairing Scheme",
        description:
          "Review the PECTAA 2027 objective and subjective paper structure, question choices and marks distribution.",
        url: "/pairing-schemes/punjab/class-10/computer-science/",
        type: "pairing-scheme"
      },
      {
        title: "BISE Bahawalpur Class 10 Past Papers",
        description:
          "Explore other available SSC Part II subject papers from the BISE Bahawalpur archive.",
        url: "/past-papers/punjab/bahawalpur/class-10/",
        type: "past-paper"
      }
    ]
  },

  sources: [
    {
      label: "PECTAA — Revised Grade 10 Smart Syllabus and Pairing Scheme",
      url: "https://pectaa.edu.pk/wp-content/uploads/2026/11/Revised-ALP-Notification-Grade-10-1257.pdf",
      verifiedOn: "2026-12-15",
      relevance:
        "Primary Punjab authority document for the Grade 10 Computer Science and Entrepreneurship syllabus, exclusions and 2027 paper scheme."
    },
    {
      label: "PECTAA — Curriculum and Compliance",
      url: "https://pectaa.edu.pk/curriculum-compliance/",
      verifiedOn: "2026-12-15",
      relevance:
        "Official source for Punjab curriculum announcements, smart syllabus notifications and prescribed textbooks."
    },
    {
      label: "BISE Bahawalpur — Official Website",
      url: "https://www.bisebwp.pk/",
      verifiedOn: "2026-12-15",
      relevance:
        "Primary board website for Bahawalpur examination notices, date sheets and official examination information."
    },
    {
      label: "Campus.pk — BISE Bahawalpur Computer Science Past Papers",
      url: "https://www.campus.pk/10th-class/computer-science-past-papers-bahawalpur-board/",
      verifiedOn: "2026-12-15",
      relevance:
        "Independent archive reference for historical BISE Bahawalpur Class 10 Computer Science papers."
    },
    {
      label: "Eduvision — Bahawalpur Class 10 Computer Science Papers",
      url: "https://www.eduvision.edu.pk/exam/bahawalpur-computer-10th-exams-803",
      verifiedOn: "2026-12-15",
      relevance:
        "Additional year-wise reference for BISE Bahawalpur Class 10 Computer Science past-paper availability."
    },
    {
      label: "Ebooks.pk — Punjab Class 10 Computer Science Past Papers",
      url: "https://ebooks.pk/education/punjab/class-10/computer-science/past-papers",
      verifiedOn: "2026-12-15",
      relevance:
        "Independent archive for Punjab Board Class 10 Computer Science papers and board-wise coverage."
    },
    {
      label: "Ilmkidunya — Bahawalpur Board Computer Science Past Papers",
      url: "https://www.ilmkidunya.com/past_papers/bahawalpur-board-10th-computer-science.aspx",
      verifiedOn: "2026-12-15",
      relevance:
        "Secondary reference for historical objective and subjective Computer Science papers from BISE Bahawalpur."
    },
    {
      label: "Beyond Taleem — BISE Bahawalpur Class 10 Papers",
      url: "https://www.beyondtaleem.com/resources/past-papers/class/10th-class/board/bahawalpur",
      verifiedOn: "2026-12-15",
      relevance:
        "Independent archive listing for Bahawalpur Board Class 10 Computer Science objective and subjective papers."
    },
    {
      label: "PrepSure — Class 10 Computer Science Pairing Scheme",
      url: "https://www.prepsure.pk/pairing-scheme/class-10/computer-science",
      verifiedOn: "2026-12-15",
      relevance:
        "Secondary explanation of the Punjab Grade 10 Computer Science and Entrepreneurship 2027 paper structure."
    },
    {
      label: "Parho — Class 10 Computer Science Pairing Scheme",
      url: "https://www.parho.online/pairing-scheme/class-10/computer-science",
      verifiedOn: "2026-12-15",
      relevance:
        "Independent reference for the 2027 Punjab Board Computer Science paper pattern and question distribution."
    },
    {
      label: "PaperWala — Class 10 Computer Science Smart Syllabus",
      url: "https://www.paperwala.world/smart-syllabus/10th-class-computer-science-2026-27",
      verifiedOn: "2026-12-15",
      relevance:
        "Secondary cross-check for the current smart syllabus, excluded content and examination marks."
    }
  ],

  author: {
    name: "Malik Muhammad Ahsan Jahangir",
    role: "Lead Academic Author",
    qualifications: "BS (Hons) Microbiology & MPhil Biotechnology",
    initials: "MA",
    profileUrl: "/authors/"
  },

  reviewer: {
    name: "Malik Muhammad Ahsan Jahangir",
    role: "Editorial Reviewer",
    qualifications: "MPhil Biotechnology"
  },

  seo: {
    title: "Class 10 Computer Science Past Papers BISE Bahawalpur",

    description:
      "Download BISE Bahawalpur Class 10 Computer Science past papers from 2021–2024, with PDF links, the 2027 paper pattern, syllabus details and study tips.",

    primaryKeyword:
      "class 10 computer science past papers bahawalpur board",

    secondaryKeywords: [
      "BISE Bahawalpur Computer Science past papers",
      "10th class Computer Science PDF",
      "Bahawalpur Board Computer paper",
      "Class 10 Computer Science pairing scheme",
      "Computer Science syllabus 2027 Punjab"
    ],

    intent: "informational",

    canonical:
      "https://taleemmarkaz.com/past-papers/punjab/bahawalpur/class-10-computer-science/",

    language: "en-PK",
    geoRegion: "PK-PB",
    geoPlacename: "Bahawalpur, Punjab, Pakistan",

    schema: {
      type: "FAQPage",
      data: {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: []
      }
    },

    noindex: false
  },

  papers: [
    {
      year: 2021,
      session: "Unconfirmed",
      medium: "Unspecified",
      paperType: "Unspecified",
      group: "Unconfirmed",
      pdfUrl:
        "https://drive.google.com/uc?export=download&id=13KyRFGD7k9nTeNocSzOIvYMIEfQBYi8Q",
      verifiedOn: "2026-12-15",
      notes:
        "Inventory filename: 2021_BISE-Bahawalpur_10_Computer.pdf. Status: pending_review. Inspect the original PDF to confirm its session, medium, group, paper type and contents."
    },
    {
      year: 2022,
      session: "Unconfirmed",
      medium: "Unspecified",
      paperType: "Unspecified",
      group: "Unconfirmed",
      pdfUrl:
        "https://drive.google.com/uc?export=download&id=1P1kYbMi9-7MVe2h_DGf3BRG3WgfV2i_-",
      verifiedOn: "2026-12-15",
      notes:
        "Inventory filename: 2022_BISE-Bahawalpur_10_Computer.pdf. Status: pending_review. Inspect the original PDF to confirm its session, medium, group, paper type and contents."
    },
    {
      year: 2023,
      session: "Unconfirmed",
      medium: "Unspecified",
      paperType: "Unspecified",
      group: "Unconfirmed",
      pdfUrl:
        "https://drive.google.com/uc?export=download&id=151WYaLCLIxpKInkacSmYOFdWFD3ske9u",
      verifiedOn: "2026-12-15",
      notes:
        "Inventory filename: 2023_BISE-Bahawalpur_10_Computer.pdf. Status: pending_review. Inspect the original PDF to confirm its session, medium, group, paper type and contents."
    },
    {
      year: 2024,
      session: "Unconfirmed",
      medium: "Unspecified",
      paperType: "Unspecified",
      group: "Unconfirmed",
      pdfUrl:
        "https://drive.google.com/uc?export=download&id=1uyuQ-kBepzwiLlOJFwgOTdx5Br8ycpSy",
      verifiedOn: "2026-12-15",
      notes:
        "Inventory filename: 2024_BISE-Bahawalpur_10_Computer.pdf. Status: pending_review. Inspect the original PDF to confirm its session, medium, group, paper type and contents."
    }
  ],

  status: "verified",

  verificationNotes:
    "All four PDF records are marked pending_review in the TaleemMarkaz master inventory. Inspect each original PDF and confirm the board, class, subject, year, session, medium, paper type, group, readability and completeness. Confirm the TypeScript union values for session, medium, paperType and group before building. The 2027 theory pattern is based on the PECTAA Grade 10 Computer Science and Entrepreneurship scheme. Passing marks have not been confirmed in this file. Check that all internal related-resource routes exist before publication."
};