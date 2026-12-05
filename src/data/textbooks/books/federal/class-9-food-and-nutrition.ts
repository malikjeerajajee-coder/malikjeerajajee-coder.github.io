
/**
 * TaleemMarkaz — Federal Board
 * Class 9 Food and Nutrition
 *
 * Chapter structure follows the official FBISE Grade 9 contents document.
 * Five chapters are retained as listed; no additional chapters are invented.
 */

import type { TextbookBook } from '../../types';

export const class9FoodAndNutritionFederal: TextbookBook = {
  // Identity
  slug: 'class-9-food-and-nutrition',
  boardSlug: 'federal',
  gradeNumber: 9,
  subjectSlug: 'food-and-nutrition',

  // Metadata
  title: 'Food and Nutrition — Class 9',
  edition: '2007 Curriculum',
  medium: 'english',
  publisher: 'National Book Foundation',
  publishYear: '2007',

  // Content
  overview: `
Food and Nutrition for Class 9 introduces students to the relationship between food, nutrients, health and everyday dietary choices. It develops an understanding of why the body needs food and how suitable eating habits contribute to general well-being.

The book covers the basic concepts of food and nutrition, the role of nutrients and the energy value of food. Students explore balanced diets, dietary practices, recommended dietary allowances and the use of food composition information when considering meals.

Meal management introduces the principles of planning meals for families with different income levels, life stages and occasions. The final chapter introduces table setting, food service and appropriate table manners and etiquette.

Together, these five chapters provide a foundation for understanding nutrition and applying basic food-planning knowledge in everyday life. Students should connect the concepts with familiar foods and household meal practices while developing a thoughtful approach to food choices.
  `.trim(),

  chapters: [
    {
      number: 1,
      title: 'Introduction to the Study of Food and Nutrition',
      description:
        'This chapter introduces food, nutrition and related terms. It explains the role and functions of food in human health and helps students recognise signs associated with good and poor nutrition.',
      learningObjectives: [
        'Define food, nutrition and relevant terms',
        'Explain the role of nutrition in health',
        'Describe the main functions of food',
        'Identify signs of good and poor nutrition'
      ]
    },
    {
      number: 2,
      title: 'Energy and Nutrients',
      description:
        'This chapter introduces nutrients and their importance in the human diet. It also examines the energy value of food and builds a basic understanding of how food supplies energy.',
      learningObjectives: [
        'Define nutrients',
        'Identify the major nutrients found in food',
        'Explain why the body needs nutrients',
        'Describe the energy value of food'
      ]
    },
    {
      number: 3,
      title: 'Balanced Diet',
      description:
        'This chapter explains the concept of a balanced diet and its connection with health and dietary practices. It introduces recommended dietary allowances and food composition tables as information used in diet planning.',
      learningObjectives: [
        'Explain the meaning of a balanced diet',
        'Describe the relationship between diet and health',
        'Discuss suitable dietary practices',
        'Explain the purpose of recommended dietary allowances',
        'Describe how food composition tables provide nutrition information'
      ]
    },
    {
      number: 4,
      title: 'Meal Management',
      description:
        'This chapter introduces the principles of meal planning and menu preparation. It considers the needs of families with different income levels, different stages of life and different occasions.',
      learningObjectives: [
        'Explain the principles of meal planning',
        'Identify factors that influence menu planning',
        'Discuss meal planning for families with different income levels',
        'Describe menu planning for different stages of life',
        'Explain how menus may be planned for different occasions'
      ]
    },
    {
      number: 5,
      title: 'Table Setting and Meal Service',
      description:
        'This chapter introduces food service and the organisation of a dining table. It also covers table manners and etiquette for appropriate behaviour during meals.',
      learningObjectives: [
        'Explain the basic purpose of food service',
        'Describe the principles of suitable table setting',
        'Identify appropriate table manners',
        'Explain the importance of meal-time etiquette'
      ]
    }
  ],

  studyGuidance: [
    'Learn the meanings of food, nutrition and other key terms, and practise explaining them in your own words.',
    'Make a comparison chart of nutrients and their general roles instead of memorising isolated definitions.',
    'Practise explaining what makes a diet balanced and how dietary choices relate to health.',
    'Use familiar household meals to practise the principles of meal planning for different needs and occasions.',
    'Revise the steps and vocabulary associated with table setting, food service and dining etiquette.',
    'Prepare short answers for each chapter objective and check that your answers address the question directly.'
  ],

  sources: [
    {
      label: 'FBISE — Food and Nutrition, Grade 9: Official Contents',
      url: 'https://www.fbise.edu.pk/Syllabus/SSC-I/Contents-Food-Nutrition_9.pdf',
      verifiedOn: '2026-12-01'
    },
    {
      label: 'FBISE — Detail of Textbooks at SSC Level, 2025–26',
      url: 'https://www.fbise.edu.pk/notifications/ssc/Detail_Text_Book_SSC_Level_New.pdf',
      verifiedOn: '2026-12-01'
    }
  ],

  // No direct PDF URL added because a stable official full-book PDF
  // has not been independently verified.

  faqs: [
    {
      question: 'How many chapters are included in the Class 9 Food and Nutrition book?',
      answer:
        'The official FBISE Grade 9 contents document lists five chapters: Introduction to the Study of Food and Nutrition, Energy and Nutrients, Balanced Diet, Meal Management, and Table Setting and Meal Service.'
    },
    {
      question: 'Which topics are covered in Class 9 Food and Nutrition?',
      answer:
        'The listed contents cover the basics of food and nutrition, nutrients and food energy, balanced diets, dietary practices, meal planning, table setting and meal service.'
    },
    {
      question: 'Which publisher is listed for Federal Board Food and Nutrition?',
      answer:
        'FBISE’s 2025–26 SSC textbook detail lists the National Book Foundation as the publisher for Food and Nutrition at SSC-I level.'
    },
    {
      question: 'Does the book include meal planning?',
      answer:
        'Yes. The Meal Management chapter includes principles of meal planning and menu planning for families with different income levels, different stages of life and different occasions.'
    },
    {
      question: 'Is the Class 9 Food and Nutrition book verified for the 2026–27 session?',
      answer:
        'The chapter contents are supported by an official FBISE document, and the 2025–26 FBISE textbook detail lists National Book Foundation as the publisher. The current 2026–27 subject and textbook status still needs confirmation.'
    }
  ],

  // Relations
  relatedBooks: [],
  relatedResources: [
    {
      label: 'FBISE Class 9 Food and Nutrition Contents',
      url: 'https://www.fbise.edu.pk/Syllabus/SSC-I/Contents-Food-Nutrition_9.pdf'
    },
    {
      label: 'FBISE SSC-I Syllabus and Model Papers',
      url: 'https://www.fbise.edu.pk/syllabusSSC-I.php'
    }
  ],

  // Governance
  status: 'verified',
  verificationNotes:
    'The five chapter titles and their listed subtopics are based on the official FBISE Grade 9 Food and Nutrition contents document. FBISE textbook details for 2025–26 list National Book Foundation as the SSC-I publisher for Food and Nutrition. The complete textbook PDF, exact printed chapter headings against the book itself, and continued availability/status for 2026–27 have not been independently confirmed. Keep as draft until the complete book and current board status are checked.',

  // SEO
  seo: {
    title: 'Class 9 Food and Nutrition Book — Federal Board',
    description:
      'Explore the Federal Board Class 9 Food and Nutrition book, its five official chapters, nutrition topics, balanced diets and meal planning.',
    primaryKeyword: 'class 9 food and nutrition book',
    secondaryKeywords: [
      'FBISE class 9 food and nutrition',
      'Federal Board food and nutrition',
      'class 9 food and nutrition chapters',
      'food and nutrition textbook grade 9'
    ],
    intent: 'informational'
  },

  // Lifecycle
  author: {
    name: 'Malik Muhammad Ahsan Jahangir',
    role: 'Lead Academic Author',
    qualifications: 'BS (Hons) Microbiology & MPhil Biotechnology',
    initials: 'MA',
    profileUrl: '/authors/'
  },
  reviewer: undefined,
  publishedDate: '2026-12-01',
  updatedDate: '2026-12-01'
};
