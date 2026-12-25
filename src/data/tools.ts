// Central registry for the free TaleemMarkaz student tools.
// Add a new tool by adding an entry here, a component in src/components/tools/,
// and one line in the toolComponents map in src/pages/tools/[slug].astro.

export type ToolCategory = 'exam' | 'math' | 'time' | 'convert' | 'study' | 'finance' | 'pdf' | 'image' | 'code' | 'health' | 'text' | 'media' | 'productivity';

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolStep {
  name: string;
  text: string;
}

export interface Tool {
  slug: string;
  name: string;
  shortName?: string;
  category: ToolCategory;
  noindex?: boolean;
  icon: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  heroTitle: string;
  heroAccent: string;
  intro: string;
  quickQuestion: string;
  quickAnswer: string;
  aboutHtml: string;
  howTo: ToolStep[];
  faqs: ToolFaq[];
  related: string[];
  popular?: boolean;
}

export const TOOLS_UPDATED = '20 December 2026';

export const TOOL_CATEGORIES: Record<
  ToolCategory,
  { name: string; eyebrow: string; description: string }
> = {
  exam: {
    name: 'Exam & Grade Tools',
    eyebrow: 'Exams & Grades',
    description: 'Turn your marks into a percentage, grade, GPA or a study plan for the next paper.'
  },
  math: {
    name: 'Maths Calculators',
    eyebrow: 'Maths',
    description: 'Step-by-step maths tools for percentages, fractions, LCM, averages, quadratic equations and scientific work.'
  },
  time: {
    name: 'Date & Time Tools',
    eyebrow: 'Date & Time',
    description: 'Find your exact age or the number of days between two dates.'
  },
  convert: {
    name: 'Unit Converters',
    eyebrow: 'Converters',
    description: 'Convert length, mass, temperature, area, volume, speed and time units.'
  },
  study: {
    name: 'Study Helpers',
    eyebrow: 'Study Helpers',
    description: 'Practical helpers for board forms and writing tasks.'
  },
  finance: {
    name: 'Finance Calculators',
    eyebrow: 'Finance',
    description: 'Mortgage, loans, interest, salary, tax and profit calculators for everyday money tasks.'
  },
  pdf: {
    name: 'PDF Tools',
    eyebrow: 'PDF',
    description: 'Convert, merge, split and compress PDF files right in your browser.'
  },
  image: {
    name: 'Image Tools',
    eyebrow: 'Image',
    description: 'Convert, compress and resize images without uploading them anywhere.'
  },
  code: {
    name: 'Developer & Code Tools',
    eyebrow: 'Code & Dev',
    description: 'Generators, encoders and testers for developers and students.'
  },
  health: {
    name: 'Health & Fitness',
    eyebrow: 'Health',
    description: 'BMI, calories, due dates and other health calculators.'
  },
  text: {
    name: 'Text Tools',
    eyebrow: 'Text',
    description: 'Convert, compare and generate text in seconds.'
  },
  media: {
    name: 'Media Testers',
    eyebrow: 'Media',
    description: 'Test your webcam, microphone and record your screen.'
  },
  productivity: {
    name: 'Productivity Tools',
    eyebrow: 'Productivity',
    description: 'Timers, random pickers, typing tests and speed tests.'
  }
};

export const CATEGORY_ORDER: ToolCategory[] = ['exam', 'math', 'time', 'convert', 'study', 'finance', 'pdf', 'image', 'code', 'health', 'text', 'media', 'productivity'];

export const TOOLS: Tool[] = [
  // ───────────────────────────── EXAMS & GRADES ─────────────────────────────
  {
    slug: 'exam-percentage-calculator',
    name: 'Exam Percentage Calculator',
    category: 'exam',
    icon: 'percent',
    popular: true,
    tagline: 'Marks to percentage, BISE grade and division.',
    seoTitle: 'Exam Percentage Calculator – Percentage & Grade (BISE)',
    seoDescription:
      'Convert obtained marks into a percentage, BISE Punjab grade and division. Free marks calculator for Class 9, Class 10, 1st year and 2nd year. No signup.',
    heroTitle: 'Exam Percentage Calculator',
    heroAccent: 'Marks to Percentage, Grade and Division',
    intro:
      'Enter your obtained marks and total marks. Get your percentage, your BISE grade and your division in one second. It works for Class 9, Class 10, 1st year and 2nd year.',
    quickQuestion: 'How do I calculate my exam percentage?',
    quickAnswer:
      'Divide your obtained marks by the total marks, then multiply by 100. For example, 770 out of 1100 gives 70%, which is grade A and first division.',
    aboutHtml: `
      <h2>BISE Punjab grade table (SSC and HSSC)</h2>
      <p>Punjab boards give a grade from A+ to E. Below 33% is a fail. The grade depends only on the percentage, so it is the same for 850, 1050, 1100 or 1200 total marks.</p>
      <div class="overflow-x-auto rounded-xl border border-slate-200 not-prose">
        <table class="scheme-table">
          <thead>
            <tr><th>Grade</th><th>Percentage</th><th>Marks out of 1100</th><th>Remarks</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>A+</strong></td><td>80% and above</td><td>880 or more</td><td>Outstanding</td></tr>
            <tr><td><strong>A</strong></td><td>70% to 79.99%</td><td>770 to 879</td><td>Excellent</td></tr>
            <tr><td><strong>B</strong></td><td>60% to 69.99%</td><td>660 to 769</td><td>Very good</td></tr>
            <tr><td><strong>C</strong></td><td>50% to 59.99%</td><td>550 to 659</td><td>Good</td></tr>
            <tr><td><strong>D</strong></td><td>40% to 49.99%</td><td>440 to 549</td><td>Fair</td></tr>
            <tr><td><strong>E</strong></td><td>33% to 39.99%</td><td>363 to 439</td><td>Satisfactory</td></tr>
            <tr><td><strong>F</strong></td><td>Below 33%</td><td>Below 363</td><td>Fail</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Division table</h3>
      <ul>
        <li><strong>First division:</strong> 60% and above.</li>
        <li><strong>Second division:</strong> 45% up to 59.99%.</li>
        <li><strong>Third division:</strong> 33% up to 44.99%.</li>
      </ul>
      <h3>Pass marks for common totals</h3>
      <p>You need 33% to pass. That is 330 out of 1000, 363 out of 1100, 396 out of 1200 and 495 out of 1500. Use the <a href="/tools/required-marks-calculator/">Required Marks Calculator</a> to see what you need for a higher grade.</p>
      <p><strong>Note:</strong> The table follows the grading formula printed on Punjab board result gazettes. Some boards add a practical grade from A+ to E on the result card. Always treat the percentage on your official result card as final.</p>
    `,
    howTo: [
      { name: 'Enter your obtained marks', text: 'Type the marks you got in the exam, for example 770.' },
      { name: 'Enter the total marks', text: 'Type the maximum marks, for example 1100.' },
      { name: 'Read your result', text: 'The tool shows your percentage, grade, division and the marks you need for the next grade.' }
    ],
    faqs: [
      {
        q: 'How do I convert marks to a percentage?',
        a: 'Divide obtained marks by total marks and multiply by 100. For example, 880 ÷ 1100 × 100 = 80%, which is grade A+.'
      },
      {
        q: 'What is the pass percentage in Punjab board exams?',
        a: 'You need at least 33% marks to pass an annual exam. Below 33% is grade F (fail). For an 1100-mark exam, the pass mark is 363.'
      },
      {
        q: 'What is the difference between grade and division?',
        a: 'The grade (A+ to E) is based on seven percentage bands. The division has only three bands: first (60% and above), second (45% to 59.99%) and third (33% to 44.99%).'
      },
      {
        q: 'Does this calculator work for Class 9 and Class 10?',
        a: 'Yes. It works for any total marks, so it suits Class 9, Class 10, 1st year, 2nd year and mock exams.'
      },
      {
        q: 'Can I add theory and practical marks separately?',
        a: 'Add your theory and practical marks together, then enter the combined total. The percentage is the same as the combined marks over the total marks.'
      }
    ],
    related: ['required-marks-calculator', 'cgpa-calculator', 'percentage-calculator', 'study-time-calculator']
  },
  {
    slug: 'required-marks-calculator',
    name: 'Required Marks Calculator',
    category: 'exam',
    icon: 'target',
    popular: true,
    tagline: 'Marks you need in the remaining papers for your target.',
    seoTitle: 'Required Marks Calculator – Marks to Pass',
    seoDescription:
      'Find out how many marks you need in your remaining papers to reach a target percentage or grade. Also shows the pass marks for any total. Free, no signup.',
    heroTitle: 'Required Marks Calculator',
    heroAccent: 'How Many Marks Do You Need in the Next Paper?',
    intro:
      'Some papers are done. Some are left. Enter your marks so far, the total marks, and your target. See exactly how many marks you need in the remaining papers to get there.',
    quickQuestion: 'How many marks do I need to pass or get my target percentage?',
    quickAnswer:
      'Multiply the grand total by your target percentage and subtract your obtained marks. Example: total 1100, target 60%, obtained 400. You need 660 − 400 = 260 marks from the remaining papers.',
    aboutHtml: `
      <h2>How the calculation works</h2>
      <p>The tool uses one simple rule:</p>
      <p><strong>Marks needed = (total marks × target percentage ÷ 100) − obtained marks</strong></p>
      <ul>
        <li><strong>Total marks</strong> = marks you already attempted + marks still left.</li>
        <li><strong>Pass mark</strong> is 33% of the total, as per the BISE grading formula. For 1100 marks, that is 363.</li>
        <li>If the number is negative, your target is already safe. If the number is higher than the remaining marks, the target is out of reach with the papers left.</li>
      </ul>
      <h3>Example</h3>
      <p>Ali gave 3 papers out of 1100 marks. Total marks so far: 300. He got 200. Two papers are left: 200 marks in total. His target is 60%.</p>
      <ol>
        <li>Grand total = 300 + 200 = 500 marks for the year so far (example scale).</li>
        <li>Marks needed for 60% = 500 × 0.60 = 300.</li>
        <li>Marks still needed = 300 − 200 = 100 out of the remaining marks.</li>
        <li>Percentage needed in the remaining papers = 100 ÷ 200 × 100 = 50%.</li>
      </ol>
      <p>Enter your own numbers above. The tool shows the marks needed and the percentage needed in your remaining papers.</p>
    `,
    howTo: [
      { name: 'Enter your marks so far', text: 'Type the marks you already got and the total marks of those papers.' },
      { name: 'Enter the remaining marks', text: 'Type the marks of the papers that are still left.' },
      { name: 'Set your target', text: 'Type your target percentage or pick 33% (pass), 60% (A grade / first division), 70% or 80%.' },
      { name: 'Read the answer', text: 'The tool shows the marks needed, the percentage needed in the remaining papers and whether the target is possible.' }
    ],
    faqs: [
      {
        q: 'How do I calculate the marks I need to pass?',
        a: 'Multiply the total marks by 33% and subtract the marks you already have. If the answer is more than the remaining marks, you cannot pass with the papers left.'
      },
      {
        q: 'What is the formula for required marks?',
        a: 'Required marks = (total marks × target percentage ÷ 100) − obtained marks. Total marks means obtained-paper marks plus remaining marks.'
      },
      {
        q: 'What is the pass mark for 1100 marks in Punjab board?',
        a: 'The pass mark is 363 out of 1100 (33%). The tool picks the pass mark automatically when you select the 33% target.'
      },
      {
        q: 'Can this calculator tell me if my target is impossible?',
        a: 'Yes. If the marks needed are more than the marks left, the tool shows that the target is not possible with the remaining papers.'
      },
      {
        q: 'Does it work for Class 9 and Class 10 separately?',
        a: 'Yes. Enter the marks of whichever papers you want to check. It also works for mock exams, monthly tests and any other exam.'
      }
    ],
    related: ['exam-percentage-calculator', 'study-time-calculator', 'percentage-calculator', 'cgpa-calculator']
  },
  {
    slug: 'gpa-calculator',
    name: 'GPA Calculator',
    category: 'exam',
    icon: 'award',
    popular: true,
    tagline: 'Semester GPA on the 4.0 scale with credit hours.',
    seoTitle: 'GPA Calculator – 4.0 Scale with Credit Hours (Free)',
    seoDescription:
      'Calculate your semester GPA on Pakistani university scales (HEC, FAST, NUST, LUMS, COMSATS and more). Add courses, grades and credit hours.',
    heroTitle: 'GPA Calculator',
    heroAccent: 'Semester GPA with Credit Hours (4.0 Scale)',
    intro:
      'Add each course with its grade and credit hours. The tool multiplies grade points by credits, adds everything up and divides by your total credit hours.',
    quickQuestion: 'How is GPA calculated?',
    quickAnswer:
      'GPA = total quality points ÷ total credit hours. Quality points for a course = grade points × credit hours. Example: an A (4.0) in a 3-credit course gives 12 quality points.',
    aboutHtml: `
      <h2>How GPA works on the 4.0 scale</h2>
      <p>GPA (Grade Point Average) is used by colleges and universities. Each grade has a grade point value. A heavier course (more credit hours) pulls your GPA more than a lighter one.</p>
      <div class="overflow-x-auto rounded-xl border border-slate-200 not-prose">
        <table class="scheme-table">
          <thead><tr><th>Letter grade</th><th>Grade points</th></tr></thead>
          <tbody>
            <tr><td>A+</td><td>4.0</td></tr>
            <tr><td>A</td><td>4.0</td></tr>
            <tr><td>A−</td><td>3.7</td></tr>
            <tr><td>B+</td><td>3.3</td></tr>
            <tr><td>B</td><td>3.0</td></tr>
            <tr><td>B−</td><td>2.7</td></tr>
            <tr><td>C+</td><td>2.3</td></tr>
            <tr><td>C</td><td>2.0</td></tr>
            <tr><td>C−</td><td>1.7</td></tr>
            <tr><td>D+</td><td>1.3</td></tr>
            <tr><td>D</td><td>1.0</td></tr>
            <tr><td>F</td><td>0.0</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Worked example:</strong> A student takes 3 courses.</p>
      <ul>
        <li>Physics: grade A (4.0), 3 credits → 12.0 quality points</li>
        <li>Maths: grade B+ (3.3), 4 credits → 13.2 quality points</li>
        <li>English: grade B (3.0), 2 credits → 6.0 quality points</li>
      </ul>
      <p>Total quality points = 31.2. Total credit hours = 9. GPA = 31.2 ÷ 9 = 3.47.</p>
      <p><strong>Pakistani universities:</strong> This calculator now supports the grade scales used by Pakistani universities. Pick your university from the dropdown in the tool and the grade points and percentage bands change to match. Supported scales: HEC recommended 4.0, FAST-NUCES, NUST, LUMS, COMSATS, UET Lahore, University of the Punjab, QAU, NED, GIKI, IBA Karachi, Air University, UMT, UCP, Bahria University, University of Lahore. Always confirm with your own prospectus and admission cohort, because universities use relative or absolute grading and the cutoffs can change.</p>
      <h3>HEC recommended 4.0 scale (reference)</h3>
      <p>HEC recommends a fractionalized 4.0 scale with grade-point ranges: A 3.67–4.00, A− 3.34–3.66, B+ 3.01–3.33, B 2.67–3.00, B− 2.34–2.66, C+ 2.01–2.33, C 1.67–2.00, C− 1.31–1.66, D+ 1.01–1.30, D 0.10–1.00, F 0.00. Percentage bands run from A at 85% and above down to F below 50%.</p>
      <h3>How Pakistani universities differ</h3>
      <ul>
        <li><strong>NUST</strong> uses fewer steps: A 4.0, B+ 3.5, B 3.0, C+ 2.5, C 2.0, D+ 1.5, D 1.0, F 0.0.</li>
        <li><strong>QAU</strong> uses A 4.0, A− 3.8, B+ 3.5, B 3.0, B− 2.8, C+ 2.5, C 2.0, D 1.0, F 0.0.</li>
        <li><strong>UOL (University of Lahore)</strong> uses A 4.0, A− 3.75, B+ 3.5, B 3.0, C+ 2.5, C 2.0, D+ 1.5, D 1.0, F 0.0.</li>
        <li><strong>IBA Karachi</strong> has no D grade; F is below 60%.</li>
        <li><strong>UMT</strong> has a D− at 0.67 on some programs.</li>
        <li><strong>Many universities</strong> (UET, LUMS, FAST, GIKI, Air University) use relative grading, so percentage cutoffs can change by cohort.</li>
      </ul>
      <p><strong>Note:</strong> Matric and intermediate boards give marks and percentages, not GPA. There is no official board formula to convert Matric percentage to university GPA. Universities use their own conversion tables in the admission prospectus.</p>
    `,
    howTo: [
      { name: 'Add your courses', text: 'Press “Add course” for each subject in the semester.' },
      { name: 'Pick your grade', text: 'Choose the letter grade you got or expect.' },
      { name: 'Enter credit hours', text: 'Type the credit hours for each course (for example 3 or 4).' },
      { name: 'Read your GPA', text: 'The tool shows total credits, total quality points and your GPA to two decimal places.' }
    ],
    faqs: [
      {
        q: 'How do I calculate my GPA with credit hours?',
        a: 'Multiply grade points by credit hours for each course. Add all the results. Divide by the total credit hours. Example: 31.2 quality points ÷ 9 credits = 3.47 GPA.'
      },
      {
        q: 'Is A+ 4.0 or 4.3?',
        a: 'Most Pakistani universities count both A+ and A as 4.0. Some universities use 4.3 for A+. This calculator uses the common 4.0 scale, where A+ and A are both 4.0.'
      },
      {
        q: 'What is a good GPA out of 4.0?',
        a: 'Many universities treat 3.5 and above as good standing. A GPA of 3.0 or higher is often required for scholarships and honours. Check your own university rule.'
      },
      {
        q: 'How do I convert my Matric percentage to GPA?',
        a: 'There is no official board formula. Many universities use their own conversion table in the admission prospectus. Do not rely on a guess for admission; ask the admissions office.'
      },
      {
        q: 'Does a failed course count in GPA?',
        a: 'Yes. An F gives 0.0 grade points, but its credit hours still count in the total. This lowers your GPA.'
      }
    ],
    related: ['cgpa-calculator', 'exam-percentage-calculator', 'average-calculator', 'study-time-calculator']
  },
  {
    slug: 'cgpa-calculator',
    name: 'CGPA Calculator',
    category: 'exam',
    icon: 'chart',
    tagline: 'Combine your old CGPA with a new semester.',
    seoTitle: 'CGPA Calculator – Combine Semesters on the 4.0 Scale',
    seoDescription:
      'Calculate your new CGPA from your previous CGPA, previous credit hours and a new semester GPA. Free cumulative GPA calculator with formula and example.',
    heroTitle: 'CGPA Calculator',
    heroAccent: 'Combine Your Old CGPA with a New Semester',
    intro:
      'Enter your old CGPA and credit hours. Then add your new semester GPA and credits. The tool gives your updated CGPA right away.',
    quickQuestion: 'How is CGPA calculated?',
    quickAnswer:
      'Convert your old CGPA to quality points (old CGPA × old credits). Add the new semester quality points (new GPA × new credits). Divide by the total credit hours.',
    aboutHtml: `
      <h2>CGPA formula</h2>
      <p><strong>New CGPA = ((old CGPA × old credits) + (new GPA × new credits)) ÷ (old credits + new credits)</strong></p>
      <h3>Worked example</h3>
      <p>Your CGPA after 4 semesters is 3.20 with 60 credit hours. In the next semester you get a GPA of 3.60 with 15 credit hours.</p>
      <ol>
        <li>Old quality points = 3.20 × 60 = 192.0</li>
        <li>New quality points = 3.60 × 15 = 54.0</li>
        <li>Total quality points = 192.0 + 54.0 = 246.0</li>
        <li>Total credit hours = 60 + 15 = 75</li>
        <li>New CGPA = 246.0 ÷ 75 = <strong>3.28</strong></li>
      </ol>
      <h3>How many credits do you need to reach a target CGPA?</h3>
      <p>If you want to know how many credit hours at a certain GPA you need to reach a target CGPA, use this rule:</p>
      <p><strong>Extra credits needed = (target CGPA − current CGPA) × current credits ÷ (new GPA − target CGPA)</strong></p>
      <p>Example: current CGPA 3.20, 60 credits, target 3.50, and you can score 3.80 per semester. Extra credits = (0.30 × 60) ÷ (3.80 − 3.50) = 18 ÷ 0.30 = 60 credit hours. So you need two full semesters of 3.80 GPA.</p>
      <p><strong>Note:</strong> Universities may replace a repeated course grade. Check your university rules if you repeat a course.</p>
    `,
    howTo: [
      { name: 'Enter your current CGPA', text: 'Type the CGPA shown on your latest transcript.' },
      { name: 'Enter your total credit hours', text: 'Type all credit hours completed so far.' },
      { name: 'Add the new semester', text: 'Type the new semester GPA and its credit hours.' },
      { name: 'See your new CGPA', text: 'The tool shows the updated CGPA and the total credit hours.' }
    ],
    faqs: [
      {
        q: 'How do I calculate my new CGPA after one semester?',
        a: 'Multiply your old CGPA by old credits. Multiply the new GPA by new credits. Add the two numbers and divide by the total credits. That is your new CGPA.'
      },
      {
        q: 'What is the difference between GPA and CGPA?',
        a: 'GPA is the average for one semester. CGPA is the average of all semesters completed so far.'
      },
      {
        q: 'How many credit hours do I need to reach a target CGPA?',
        a: 'Use: extra credits = (target − current CGPA) × current credits ÷ (new GPA − target CGPA). Use the formula section on this page or ask your department advisor.'
      },
      {
        q: 'Does the calculator work for 5.0 scale universities?',
        a: 'The formula works for any scale. Enter your CGPA and semester GPA on the same scale (for example both out of 5.0). The result stays on that scale.'
      }
    ],
    related: ['gpa-calculator', 'exam-percentage-calculator', 'average-calculator', 'study-time-calculator']
  },
  {
    slug: 'study-time-calculator',
    name: 'Study Time Calculator',
    category: 'exam',
    icon: 'clock',
    popular: true,
    tagline: 'Daily study plan and hours per subject until your exam.',
    seoTitle: 'Study Time Calculator – Daily Study Plan Until Your Exam',
    seoDescription:
      'Build a study plan before your board exam. Enter your exam date, daily study hours and chapters per subject. Get hours per subject and chapters per day.',
    heroTitle: 'Study Time Calculator',
    heroAccent: 'Your Daily Study Plan Until the Exam',
    intro:
      'Enter your exam date, the hours you can study each day, and your subjects with chapter counts. The tool shows your days left, total study hours and how to share them across subjects.',
    quickQuestion: 'How many hours should I study each day before my exam?',
    quickAnswer:
      'Divide your total work by the days left. Example: 40 chapters and 20 days means 2 chapters per day. At 3 focused hours per day, that is about 1 hour 30 minutes per chapter.',
    aboutHtml: `
      <h2>How the plan is built</h2>
      <ul>
        <li><strong>Days left</strong> = days from today until the day before your exam.</li>
        <li><strong>Total study hours</strong> = days left × your daily study hours.</li>
        <li><strong>Share per subject</strong> = subject chapters ÷ total chapters × total hours.</li>
        <li><strong>Chapters per day</strong> = total chapters ÷ days left.</li>
      </ul>
      <p>The last day is kept for revision. A good plan leaves room for one full revision round.</p>
      <h3>Example</h3>
      <p>Exam in 30 days. You can study 3 hours a day. Total study hours = 90. You have Mathematics (13 chapters), Physics (10), Chemistry (11), Biology (10) and English (15). Total chapters = 59.</p>
      <ul>
        <li>Mathematics share = 13 ÷ 59 × 90 ≈ 20 hours (about 2 hours per chapter).</li>
        <li>Physics share = 10 ÷ 59 × 90 ≈ 15 hours.</li>
        <li>English share = 15 ÷ 59 × 90 ≈ 23 hours.</li>
        <li>Chapters per day = 59 ÷ 30 ≈ 2 chapters per day.</li>
      </ul>
      <h3>Tips for a real study plan</h3>
      <ol>
        <li>Give more time to subjects where your marks are weak.</li>
        <li>Keep one day each week for practice papers, not new chapters.</li>
        <li>Use the official pairing scheme to see which chapters carry more marks.</li>
        <li>Check the <a href="/test-papers/pectaa/">Punjab Board mock exams hub</a> for your mock dates.</li>
      </ol>
    `,
    howTo: [
      { name: 'Pick your exam date', text: 'Choose the first day of your exams. The tool counts the days left from today.' },
      { name: 'Set daily hours', text: 'Enter how many hours you can truly study each day.' },
      { name: 'List your subjects', text: 'Add each subject and the number of chapters or topics you must cover.' },
      { name: 'Get your plan', text: 'See hours per subject, chapters per day and the time you have for revision.' }
    ],
    faqs: [
      {
        q: 'How do I make a study timetable for board exams?',
        a: 'Count the days left, multiply by your daily study hours, then share the hours by chapters. Give more time to weak subjects and keep at least 20% of the time for revision and practice papers.'
      },
      {
        q: 'How many chapters should I study per day?',
        a: 'Divide your total chapters by the days left. Example: 60 chapters in 30 days means 2 chapters per day. If a chapter is long, count it as two topics.'
      },
      {
        q: 'How many hours a day should I study in Class 9 or 10?',
        a: 'There is no fixed rule. Most students do well with 3 to 4 focused hours a day plus school. Use the hours that you can repeat every day without missing.'
      },
      {
        q: 'Does the plan include revision days?',
        a: 'Keep about 20% of your days for revision. The tool shows total hours, so you can decide the revision days yourself.'
      }
    ],
    related: ['date-difference-calculator', 'required-marks-calculator', 'exam-percentage-calculator', 'word-counter']
  },

  // ───────────────────────────── MATHS ─────────────────────────────
  {
    slug: 'scientific-calculator',
    name: 'Scientific Calculator',
    category: 'math',
    icon: 'calculator',
    popular: true,
    tagline: 'Sin, cos, tan, log, powers, roots and more.',
    seoTitle: 'Scientific Calculator Online – Free with Sin, Cos, Tan & Log',
    seoDescription:
      'Free online scientific calculator with sin, cos, tan, log, ln, square root, powers and brackets. Switch between degree and radian mode.',
    heroTitle: 'Scientific Calculator',
    heroAccent: 'Free Online Scientific Calculator',
    intro:
      'Use this calculator for physics, maths and chemistry work. It has trigonometry, logarithms, powers, roots and brackets. Switch between degree and radian mode with one click.',
    quickQuestion: 'How do I use the scientific calculator?',
    quickAnswer:
      'Press the number and function buttons to build an expression, then press =. Use DEG for trigonometry in degrees (physics) and RAD for radians (calculus). Press C to clear and ⌫ to delete the last symbol.',
    aboutHtml: `
      <h2>Functions on this calculator</h2>
      <ul>
        <li><strong>sin, cos, tan</strong> – trigonometry. Set DEG for degrees (common in Class 9 and 10 Physics) or RAD for radians.</li>
        <li><strong>log</strong> – logarithm base 10. <strong>ln</strong> – natural logarithm (base e).</li>
        <li><strong>√</strong> – square root. <strong>xʸ</strong> – power, for example 5² or 2³.</li>
        <li><strong>π</strong> – 3.14159265… for circle and angle questions.</li>
        <li><strong>( )</strong> – brackets, so the calculator follows the correct order of operations.</li>
      </ul>
      <h3>Order of operations (BODMAS)</h3>
      <p>The calculator follows BODMAS: Brackets, Orders (powers and roots), Division and Multiplication, then Addition and Subtraction. So <code>2+3×4</code> gives 14, not 20.</p>
      <h3>Degree or radian?</h3>
      <p>In your board physics and maths papers, angles are usually in degrees. If sin 30 gives 0.5, you are in DEG mode. If it gives −0.988, you are in RAD mode. Change the mode at the top of the calculator.</p>
      <h3>Example uses for board students</h3>
      <ul>
        <li>Find the component of a force: <code>50×sin(30)</code> = 25.</li>
        <li>Find the square root in the quadratic formula: <code>√(b²−4ac)</code>.</li>
        <li>Find the pH of a solution: <code>−log(0.01)</code> = 2.</li>
      </ul>
    `,
    howTo: [
      { name: 'Choose DEG or RAD', text: 'For most Class 9 and 10 problems, keep DEG selected.' },
      { name: 'Build the expression', text: 'Press the numbers and function keys. Use brackets for grouped terms.' },
      { name: 'Press equals', text: 'The answer appears in large text. The expression stays on screen so you can check it.' },
      { name: 'Fix a mistake', text: 'Press ⌫ to delete the last symbol, or C to clear everything and start again.' }
    ],
    faqs: [
      {
        q: 'Is this scientific calculator free?',
        a: 'Yes. It is free, needs no signup and runs in your browser. Nothing you type is sent to a server.'
      },
      {
        q: 'What is the difference between log and ln?',
        a: 'log is the logarithm with base 10. ln is the natural logarithm with base e (about 2.718). Use log for pH and sound level questions, and ln for growth and decay questions.'
      },
      {
        q: 'Why does sin(30) not give 0.5?',
        a: 'You are probably in RAD (radian) mode. Press DEG at the top of the calculator, then try again. sin 30° = 0.5.'
      },
      {
        q: 'Can I use it for negative numbers?',
        a: 'Yes. Press the ± button or the − key before a number. For example, −5 + 8 gives 3.'
      },
      {
        q: 'Does it follow BODMAS?',
        a: 'Yes. It multiplies and divides before it adds and subtracts, and it solves brackets first.'
      }
    ],
    related: ['quadratic-equation-solver', 'percentage-calculator', 'fraction-calculator', 'unit-converter']
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    category: 'math',
    icon: 'percent',
    popular: true,
    tagline: 'Percent of a number, increase, decrease and change.',
    seoTitle: 'Percentage Calculator – Percent Of, Increase & Change',
    seoDescription:
      'Free percentage calculator with steps. Find X% of a number, what percent one number is of another, percentage increase, decrease, change and difference.',
    heroTitle: 'Percentage Calculator',
    heroAccent: 'Percent Of, Increase, Decrease and Change',
    intro:
      'Pick the type of percentage question you have. Type two numbers. The tool gives the answer and the formula, so you can check your class work too.',
    quickQuestion: 'How do I find a percentage of a number?',
    quickAnswer:
      'Multiply the number by the percentage and divide by 100. Example: 15% of 400 = 400 × 15 ÷ 100 = 60.',
    aboutHtml: `
      <h2>Percentage formulas</h2>
      <div class="overflow-x-auto rounded-xl border border-slate-200 not-prose">
        <table class="scheme-table">
          <thead><tr><th>Question type</th><th>Formula</th><th>Example</th></tr></thead>
          <tbody>
            <tr><td>What is X% of Y?</td><td>Y × X ÷ 100</td><td>20% of 250 = 50</td></tr>
            <tr><td>X is what percent of Y?</td><td>X ÷ Y × 100</td><td>30 of 150 = 20%</td></tr>
            <tr><td>Percentage increase</td><td>(new − old) ÷ old × 100</td><td>50 → 60 = 20% increase</td></tr>
            <tr><td>Percentage decrease</td><td>(old − new) ÷ old × 100</td><td>80 → 60 = 25% decrease</td></tr>
            <tr><td>Percentage change</td><td>(new − old) ÷ old × 100</td><td>Can be positive or negative</td></tr>
            <tr><td>Percentage difference</td><td>|a − b| ÷ ((a + b) ÷ 2) × 100</td><td>Uses the average as the base</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Common mistake: increase and decrease are not the same</h3>
      <p>A 20% increase from 100 gives 120. A 20% decrease from 120 gives 96, not 100. This is because each percentage is taken from a different base. The tool always shows the base it used.</p>
      <h3>Why percentage difference is different</h3>
      <p>Percentage change needs a clear “old” value. When neither value is old (for example, comparing two students' marks), percentage difference uses the average of the two numbers as the base.</p>
    `,
    howTo: [
      { name: 'Choose the question type', text: 'Pick percent of a number, what percent, increase, decrease, change or difference.' },
      { name: 'Type your numbers', text: 'Enter the two values in the boxes. The labels change to match your choice.' },
      { name: 'Read the answer and steps', text: 'The tool shows the answer and the formula with your numbers filled in.' }
    ],
    faqs: [
      {
        q: 'How do I calculate a percentage of a number?',
        a: 'Multiply the number by the percentage, then divide by 100. Example: 25% of 80 = 80 × 25 ÷ 100 = 20.'
      },
      {
        q: 'How do I calculate percentage increase?',
        a: 'Subtract the old value from the new value. Divide the result by the old value. Multiply by 100. Example: 40 to 50 is (50 − 40) ÷ 40 × 100 = 25% increase.'
      },
      {
        q: 'What is the difference between percentage change and percentage difference?',
        a: 'Percentage change uses the old value as the base. Percentage difference uses the average of both values as the base, so it does not need an old or new value.'
      },
      {
        q: 'How do I find what percent one number is of another?',
        a: 'Divide the first number by the second number and multiply by 100. Example: 45 ÷ 60 × 100 = 75%.'
      }
    ],
    related: ['exam-percentage-calculator', 'fraction-calculator', 'average-calculator', 'required-marks-calculator']
  },
  {
    slug: 'fraction-calculator',
    name: 'Fraction Calculator',
    category: 'math',
    icon: 'fraction',
    tagline: 'Add, subtract, multiply and divide fractions with steps.',
    seoTitle: 'Fraction Calculator – Add, Subtract, Multiply & Divide',
    seoDescription:
      'Free fraction calculator with step-by-step working. Add, subtract, multiply or divide two fractions. Get the simplified answer, mixed number and decimal.',
    heroTitle: 'Fraction Calculator',
    heroAccent: 'Add, Subtract, Multiply and Divide Fractions',
    intro:
      'Enter two fractions and choose an operation. The tool shows the answer in simplest form, as a mixed number and as a decimal, with the working steps.',
    quickQuestion: 'How do I add fractions with different denominators?',
    quickAnswer:
      'Find the LCM of the denominators. Convert both fractions to that denominator. Add the numerators. Simplify the answer. Example: 1/3 + 1/4 = 4/12 + 3/12 = 7/12.',
    aboutHtml: `
      <h2>Fraction rules</h2>
      <ul>
        <li><strong>Add / subtract:</strong> make the denominators the same (use the LCM), then add or subtract the numerators.</li>
        <li><strong>Multiply:</strong> multiply the numerators together and the denominators together.</li>
        <li><strong>Divide:</strong> flip the second fraction (reciprocal) and multiply. Example: 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.</li>
        <li><strong>Simplify:</strong> divide the numerator and denominator by their HCF (highest common factor).</li>
      </ul>
      <h3>Worked example</h3>
      <p>Add 2/3 and 1/6.</p>
      <ol>
        <li>LCM of 3 and 6 is 6.</li>
        <li>2/3 = 4/6, and 1/6 stays 1/6.</li>
        <li>4/6 + 1/6 = 5/6.</li>
        <li>5/6 is already in simplest form. As a decimal it is 0.8333…</li>
      </ol>
      <h3>Mixed numbers</h3>
      <p>To use a mixed number like 1 1/2, first change it to an improper fraction: 1 1/2 = (1×2 + 1)/2 = 3/2. Then use the calculator as usual.</p>
    `,
    howTo: [
      { name: 'Enter the first fraction', text: 'Type the numerator and denominator in the top boxes.' },
      { name: 'Choose the operation', text: 'Pick +, −, × or ÷.' },
      { name: 'Enter the second fraction', text: 'Type its numerator and denominator.' },
      { name: 'Read the answer', text: 'See the simplified fraction, the mixed number, the decimal and the steps.' }
    ],
    faqs: [
      {
        q: 'How do I add fractions with different denominators?',
        a: 'Find the LCM of the denominators, convert both fractions, add the numerators, then simplify. The tool shows each step with your numbers.'
      },
      {
        q: 'How do I divide fractions?',
        a: 'Flip the second fraction and multiply. Example: 3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1 7/8.'
      },
      {
        q: 'What does simplest form mean?',
        a: 'The numerator and denominator have no common factor except 1. For example, 6/8 simplifies to 3/4 because both numbers divide by 2.'
      },
      {
        q: 'Can the calculator show a mixed number?',
        a: 'Yes. If the answer is an improper fraction like 7/4, the tool also shows it as 1 3/4 and as 1.75.'
      }
    ],
    related: ['lcm-hcf-calculator', 'percentage-calculator', 'scientific-calculator', 'average-calculator']
  },
  {
    slug: 'lcm-hcf-calculator',
    name: 'LCM and HCF Calculator',
    category: 'math',
    icon: 'lcm',
    tagline: 'LCM, HCF and prime factors with clear steps.',
    seoTitle: 'LCM and HCF Calculator with Prime Factorisation Steps',
    seoDescription:
      'Find the LCM and HCF (GCD) of two or more numbers with prime factorisation steps. Free maths tool for Class 9 and Class 10 students.',
    heroTitle: 'LCM and HCF Calculator',
    heroAccent: 'Least Common Multiple and Highest Common Factor',
    intro:
      'Enter two or more numbers separated by commas. The tool finds the LCM and HCF, and shows the prime factorisation of every number with the steps.',
    quickQuestion: 'How do I find LCM and HCF?',
    quickAnswer:
      'Write the prime factors of each number. HCF = product of the common factors raised to the lowest power. LCM = product of all prime factors raised to the highest power. Also, LCM × HCF = product of the two numbers (for two numbers).',
    aboutHtml: `
      <h2>LCM vs HCF</h2>
      <ul>
        <li><strong>HCF</strong> (Highest Common Factor), also called GCD, is the biggest number that divides all the given numbers.</li>
        <li><strong>LCM</strong> (Least Common Multiple) is the smallest number that all the given numbers divide into.</li>
      </ul>
      <h3>Prime factorisation method</h3>
      <p>Example: find the LCM and HCF of 12 and 18.</p>
      <ol>
        <li>12 = 2 × 2 × 3 = 2² × 3</li>
        <li>18 = 2 × 3 × 3 = 2 × 3²</li>
        <li><strong>HCF</strong> = 2 × 3 = 6 (take the lowest power of each common prime).</li>
        <li><strong>LCM</strong> = 2² × 3² = 36 (take the highest power of each prime).</li>
        <li>Check: HCF × LCM = 6 × 36 = 216, and 12 × 18 = 216.</li>
      </ol>
      <h3>Where this is used in Class 9 and 10</h3>
      <ul>
        <li>Simplifying fractions and rational expressions.</li>
        <li>Finding common denominators.</li>
        <li>Solving problems about bells, buses, or tiles that repeat after a set time or length.</li>
      </ul>
    `,
    howTo: [
      { name: 'Type your numbers', text: 'Enter two or more whole numbers separated by commas, for example 12, 18, 30.' },
      { name: 'Read LCM and HCF', text: 'The answers appear at the top of the result card.' },
      { name: 'Check the steps', text: 'See the prime factorisation of each number, then the highest and lowest powers used.' }
    ],
    faqs: [
      {
        q: 'How do I find the LCM of two numbers?',
        a: 'Write the prime factors of each number, then multiply the highest power of every prime that appears. Example: 12 = 2² × 3 and 18 = 2 × 3², so LCM = 2² × 3² = 36.'
      },
      {
        q: 'What is the difference between HCF and LCM?',
        a: 'HCF is the largest common factor. LCM is the smallest common multiple. For 8 and 12, HCF = 4 and LCM = 24.'
      },
      {
        q: 'Can I enter more than two numbers?',
        a: 'Yes. Enter any number of whole numbers separated by commas or spaces. The tool works for three or more numbers too.'
      },
      {
        q: 'Is HCF the same as GCD?',
        a: 'Yes. HCF (Highest Common Factor) and GCD (Greatest Common Divisor) mean the same thing.'
      }
    ],
    related: ['fraction-calculator', 'average-calculator', 'quadratic-equation-solver', 'scientific-calculator']
  },
  {
    slug: 'average-calculator',
    name: 'Average, Median & Mode Calculator',
    shortName: 'Average Calculator',
    category: 'math',
    icon: 'stats',
    tagline: 'Mean, median, mode, range and sorted list.',
    seoTitle: 'Average Calculator – Mean, Median, Mode and Range',
    seoDescription:
      'Calculate the mean, median, mode, range, minimum and maximum of any list of numbers. Free statistics calculator with steps for students.',
    heroTitle: 'Average Calculator',
    heroAccent: 'Mean, Median, Mode and Range with Steps',
    intro:
      'Paste a list of numbers separated by commas or spaces. Get the average (mean), median, mode, range and the sorted list. The tool shows the working steps too.',
    quickQuestion: 'How do I find the average of numbers?',
    quickAnswer:
      'Add all the numbers and divide by how many numbers there are. Example: 4, 8, 6 → (4 + 8 + 6) ÷ 3 = 18 ÷ 3 = 6.',
    aboutHtml: `
      <h2>Mean, median, mode and range</h2>
      <ul>
        <li><strong>Mean (average)</strong> = sum of all values ÷ number of values.</li>
        <li><strong>Median</strong> = the middle value when the numbers are sorted. If there are two middle values, take their mean.</li>
        <li><strong>Mode</strong> = the value that appears most often. A list can have no mode, one mode, or more than one mode.</li>
        <li><strong>Range</strong> = largest value − smallest value.</li>
      </ul>
      <h3>Worked example</h3>
      <p>Marks: 45, 60, 60, 70, 85.</p>
      <ol>
        <li>Sorted list: 45, 60, 60, 70, 85 (already sorted).</li>
        <li>Mean = (45 + 60 + 60 + 70 + 85) ÷ 5 = 320 ÷ 5 = <strong>64</strong>.</li>
        <li>Median = middle value = <strong>60</strong>.</li>
        <li>Mode = <strong>60</strong> (it appears twice).</li>
        <li>Range = 85 − 45 = <strong>40</strong>.</li>
      </ol>
      <h3>When to use each one</h3>
      <p>The mean uses every value, so one very high or very low value can pull it. The median is better when the list has outliers. The mode shows the most common value, which is useful for sizes, scores or survey answers.</p>
    `,
    howTo: [
      { name: 'Paste your numbers', text: 'Type or paste numbers separated by commas, spaces or new lines.' },
      { name: 'Read the results', text: 'See mean, median, mode, range, count and sum in one card.' },
      { name: 'Check the steps', text: 'See the sorted list and the sum ÷ count working.' }
    ],
    faqs: [
      {
        q: 'How do I calculate the mean?',
        a: 'Add all numbers and divide by the count. Example: 10, 20, 30 → 60 ÷ 3 = 20.'
      },
      {
        q: 'What is the difference between mean and median?',
        a: 'Mean is the sum divided by the count. Median is the middle number after sorting. If the list has an outlier, the mean moves more than the median.'
      },
      {
        q: 'What if there are two middle numbers?',
        a: 'For an even count, the median is the average of the two middle numbers. Example: for 2, 4, 6, 8, the median is (4 + 6) ÷ 2 = 5.'
      },
      {
        q: 'Can there be more than one mode?',
        a: 'Yes. If two or more values tie for the highest frequency, the list has more than one mode. If every value appears once, there is no mode.'
      }
    ],
    related: ['percentage-calculator', 'gpa-calculator', 'fraction-calculator', 'scientific-calculator']
  },
  {
    slug: 'quadratic-equation-solver',
    name: 'Quadratic Equation Solver',
    category: 'math',
    icon: 'function',
    tagline: 'Solve ax² + bx + c = 0 with steps and discriminant.',
    seoTitle: 'Quadratic Equation Solver – Steps, Discriminant & Roots',
    seoDescription:
      'Solve any quadratic equation ax² + bx + c = 0. Get the discriminant, real or complex roots, the vertex and full working steps. Free tool for students.',
    heroTitle: 'Quadratic Equation Solver',
    heroAccent: 'ax² + bx + c = 0 with Discriminant and Steps',
    intro:
      'Enter a, b and c. The tool solves your quadratic equation, shows the discriminant, tells you the nature of the roots, and writes out the quadratic formula with your numbers.',
    quickQuestion: 'How do I solve a quadratic equation with the quadratic formula?',
    quickAnswer:
      'Use x = (−b ± √(b² − 4ac)) ÷ 2a. The part b² − 4ac is the discriminant. If it is positive there are two real roots, if it is zero there is one repeated root, and if it is negative the roots are complex.',
    aboutHtml: `
      <h2>The quadratic formula</h2>
      <p>For any equation in the form <strong>ax² + bx + c = 0</strong> (with a ≠ 0):</p>
      <p><strong>x = (−b ± √(b² − 4ac)) ÷ 2a</strong></p>
      <h3>The discriminant D = b² − 4ac</h3>
      <div class="overflow-x-auto rounded-xl border border-slate-200 not-prose">
        <table class="scheme-table">
          <thead><tr><th>Discriminant</th><th>Nature of roots</th></tr></thead>
          <tbody>
            <tr><td>D &gt; 0</td><td>Two different real roots</td></tr>
            <tr><td>D = 0</td><td>One repeated real root</td></tr>
            <tr><td>D &lt; 0</td><td>Two complex (imaginary) roots</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Worked example</h3>
      <p>Solve x² − 5x + 6 = 0. Here a = 1, b = −5, c = 6.</p>
      <ol>
        <li>D = (−5)² − 4(1)(6) = 25 − 24 = 1.</li>
        <li>x = (5 ± √1) ÷ 2 = (5 ± 1) ÷ 2.</li>
        <li>x = 6 ÷ 2 = 3, or x = 4 ÷ 2 = 2.</li>
        <li>Roots: x = 3 and x = 2.</li>
      </ol>
      <h3>Vertex of the parabola</h3>
      <p>The turning point (vertex) of y = ax² + bx + c is at x = −b ÷ 2a. The tool shows this point in the result, which helps when you draw the graph.</p>
    `,
    howTo: [
      { name: 'Enter a, b and c', text: 'Type the numbers from your equation. Example for 2x² + 3x − 5 = 0, enter a = 2, b = 3, c = −5.' },
      { name: 'Press Solve', text: 'The tool checks your inputs and solves the equation.' },
      { name: 'Read the roots and steps', text: 'See the discriminant, the nature of roots, the roots and the formula with your numbers filled in.' }
    ],
    faqs: [
      {
        q: 'What is the quadratic formula?',
        a: 'x = (−b ± √(b² − 4ac)) ÷ 2a for an equation ax² + bx + c = 0 with a not equal to 0.'
      },
      {
        q: 'What does a negative discriminant mean?',
        a: 'The equation has two complex roots with an imaginary part. There is no real solution, so the graph does not cross the x-axis.'
      },
      {
        q: 'What if a is 0?',
        a: 'Then the equation is not quadratic. It becomes a linear equation bx + c = 0. The tool solves it as a linear equation and tells you so.'
      },
      {
        q: 'How do I check my answer?',
        a: 'Put each root back into the original equation. The result should be 0 for both roots.'
      }
    ],
    related: ['scientific-calculator', 'lcm-hcf-calculator', 'average-calculator', 'fraction-calculator']
  },

  // ───────────────────────────── DATE & TIME ─────────────────────────────
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    category: 'time',
    icon: 'cake',
    popular: true,
    tagline: 'Exact age in years, months and days.',
    seoTitle: 'Age Calculator – Exact Age in Years, Months and Days',
    seoDescription:
      'Calculate your exact age in years, months, days, hours and minutes. Check your age on any date and see your next birthday. Free and private.',
    heroTitle: 'Age Calculator',
    heroAccent: 'Exact Age in Years, Months and Days',
    intro:
      'Enter your date of birth. Get your exact age in years, months and days. You can also find your age on a past or future date, such as a board exam eligibility date.',
    quickQuestion: 'How do I calculate my exact age?',
    quickAnswer:
      'Subtract your date of birth from today, one part at a time. Years first, then months, then days. If the day is smaller than your birth day, borrow days from the previous month. The tool does this for you, with leap years.',
    aboutHtml: `
      <h2>What the age calculator shows</h2>
      <ul>
        <li>Exact age in years, months and days.</li>
        <li>Total days, total weeks and total hours lived.</li>
        <li>The day of the week you were born.</li>
        <li>Your next birthday and how many days are left.</li>
      </ul>
      <h3>Why age matters for board students</h3>
      <p>Some admission forms and scholarship applications ask for your age on a cut-off date. Use the “Age as on” box to enter that date and get the exact age the form needs.</p>
      <h3>Leap years</h3>
      <p>29 February comes only in leap years. The calculator counts leap years correctly, including for people born on 29 February.</p>
      <h3>Privacy</h3>
      <p>Your date of birth stays in your browser. It is not sent to a server or saved.</p>
    `,
    howTo: [
      { name: 'Enter your date of birth', text: 'Use the date picker to select your birth date.' },
      { name: 'Choose the date to check', text: 'Leave “Age as on” empty for today, or pick any past or future date.' },
      { name: 'Press Calculate age', text: 'See your age in years, months and days, plus total days and your next birthday.' }
    ],
    faqs: [
      {
        q: 'How is age calculated in years, months and days?',
        a: 'The calculator subtracts your birth date from the chosen date, starting with years, then months, then days. It borrows days from the previous month when needed.'
      },
      {
        q: 'Can I calculate my age on a future date?',
        a: 'Yes. Change the “Age as on” date to any future date to see how old you will be on that day.'
      },
      {
        q: 'Does the calculator handle leap years?',
        a: 'Yes. It uses the real calendar, so leap years and month lengths are handled correctly.'
      },
      {
        q: 'Is my date of birth saved?',
        a: 'No. The calculation runs in your browser and your date is not stored or sent anywhere.'
      }
    ],
    related: ['date-difference-calculator', 'study-time-calculator', 'exam-percentage-calculator', 'percentage-calculator']
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    category: 'time',
    icon: 'calendar',
    tagline: 'Days, weeks and working days between two dates.',
    seoTitle: 'Date Difference Calculator – Days Between Two Dates',
    seoDescription:
      'Count the days between two dates. Get total days, weeks, working days and a months-and-days breakdown. Free date calculator for exam countdowns and plans.',
    heroTitle: 'Date Difference Calculator',
    heroAccent: 'Days Between Two Dates',
    intro:
      'Pick a start date and an end date. See how many days, weeks and working days are between them. Useful for exam countdowns, form deadlines and study plans.',
    quickQuestion: 'How do I count the days between two dates?',
    quickAnswer:
      'Pick both dates and the tool counts the days between them. Check “Include the end date” to count both days. Example: 1 January to 31 January is 30 days, or 31 days if you include the end date.',
    aboutHtml: `
      <h2>What you get</h2>
      <ul>
        <li><strong>Total days</strong> – the exact number of days between the dates.</li>
        <li><strong>Weeks and days</strong> – total days written as weeks plus extra days.</li>
        <li><strong>Working days</strong> – days from Monday to Friday, which helps with school and office deadlines.</li>
        <li><strong>Months and days</strong> – a calendar breakdown, like 2 months and 5 days.</li>
      </ul>
      <h3>Including or excluding the end date</h3>
      <p>By default the tool counts the days between the dates, not including the end date. Example: 1 March to 10 March is 9 days. If you tick “Include the end date”, it becomes 10 days. Use this for exam countdowns where the exam day counts.</p>
      <h3>Exam countdown example</h3>
      <p>Today is 20 December 2026. The first January 2027 mock paper is on 20 January 2027. The difference is 31 days. That is 4 weeks and 3 days, or 22 working days.</p>
    `,
    howTo: [
      { name: 'Pick the start date', text: 'Choose the first date, for example today.' },
      { name: 'Pick the end date', text: 'Choose the second date, for example your exam date.' },
      { name: 'Choose end-date rule', text: 'Tick the box if you want to count the end date as well.' },
      { name: 'Read the results', text: 'See days, weeks, working days and the months-and-days breakdown.' }
    ],
    faqs: [
      {
        q: 'How do I count days between two dates?',
        a: 'Enter the start and end dates. The tool counts the days, weeks and working days for you, including leap years.'
      },
      {
        q: 'Does the calculator include the end date?',
        a: 'Not by default. Tick “Include the end date” to count both the start and end date.'
      },
      {
        q: 'What are working days?',
        a: 'Working days are Monday to Friday. Public holidays and local holidays are not counted, so check your school calendar for those.'
      },
      {
        q: 'Can I use it as an exam countdown?',
        a: 'Yes. Set today as the start date and your exam date as the end date. The total days is your countdown.'
      }
    ],
    related: ['study-time-calculator', 'age-calculator', 'unit-converter', 'exam-percentage-calculator']
  },

  // ───────────────────────────── CONVERTERS ─────────────────────────────
  {
    slug: 'unit-converter',
    name: 'Unit Converter',
    category: 'convert',
    icon: 'ruler',
    tagline: 'Length, mass, temperature, area, volume, speed and time.',
    seoTitle: 'Unit Converter – Length, Weight, Temperature, Area & Speed',
    seoDescription:
      'Free unit converter for length, mass, temperature, area, volume, speed and time. Convert metres to feet, kg to pounds and more with steps.',
    heroTitle: 'Unit Converter',
    heroAccent: 'Length, Mass, Temperature, Area, Volume, Speed and Time',
    intro:
      'Pick a unit type, choose the “from” and “to” units, and type your value. The tool converts it and shows the conversion factor it used.',
    quickQuestion: 'How do I convert units?',
    quickAnswer:
      'Multiply the value by the conversion factor. Example: to change metres to feet, multiply by 3.28084. So 5 m = 5 × 3.28084 = 16.4042 feet.',
    aboutHtml: `
      <h2>Common conversions students need</h2>
      <div class="overflow-x-auto rounded-xl border border-slate-200 not-prose">
        <table class="scheme-table">
          <thead><tr><th>Conversion</th><th>Factor</th></tr></thead>
          <tbody>
            <tr><td>1 metre</td><td>100 cm = 3.28084 feet = 39.3701 inches</td></tr>
            <tr><td>1 kilometre</td><td>1000 m = 0.621371 miles</td></tr>
            <tr><td>1 kilogram</td><td>1000 g = 2.20462 pounds</td></tr>
            <tr><td>1 litre</td><td>1000 mL = 0.001 m³</td></tr>
            <tr><td>°F to °C</td><td>(°F − 32) × 5 ÷ 9</td></tr>
            <tr><td>°C to K</td><td>°C + 273.15</td></tr>
            <tr><td>1 m/s</td><td>3.6 km/h</td></tr>
            <tr><td>1 hour</td><td>60 minutes = 3600 seconds</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Temperature is different</h3>
      <p>Most units are linked by a simple factor. Temperature needs a formula because the scales do not start at zero. Example: 0 °C = 32 °F = 273.15 K. The converter uses the correct formula, not a simple multiplier.</p>
      <h3>Accuracy</h3>
      <p>The tool uses standard international conversion factors. Answers are rounded to a sensible number of decimals, and you can see the exact factor under the answer.</p>
    `,
    howTo: [
      { name: 'Choose the unit type', text: 'Pick length, mass, temperature, area, volume, speed or time.' },
      { name: 'Pick “from” and “to” units', text: 'Select the unit you have and the unit you want.' },
      { name: 'Type the value', text: 'Enter the number. The answer updates as you type.' },
      { name: 'Check the factor', text: 'The tool shows the conversion factor or formula it used.' }
    ],
    faqs: [
      {
        q: 'How do I convert Celsius to Fahrenheit?',
        a: 'Multiply Celsius by 9, divide by 5, then add 32. Example: 100 °C = 100 × 9 ÷ 5 + 32 = 212 °F.'
      },
      {
        q: 'How many feet are in a metre?',
        a: 'One metre is 3.28084 feet. One foot is 0.3048 metres.'
      },
      {
        q: 'How do I convert km/h to m/s?',
        a: 'Divide by 3.6. Example: 72 km/h = 20 m/s. To go the other way, multiply by 3.6.'
      },
      {
        q: 'Which unit types are included?',
        a: 'Length, mass, temperature, area, volume, speed and time. Each has common metric, imperial and US units.'
      }
    ],
    related: ['scientific-calculator', 'percentage-calculator', 'average-calculator', 'fraction-calculator']
  },

  // ───────────────────────────── STUDY HELPERS ─────────────────────────────
  {
    slug: 'bise-photo-resizer',
    name: 'BISE Photo Resizer',
    category: 'study',
    icon: 'image',
    popular: true,
    tagline: 'Resize a photo to 130×130 px JPG for board forms.',
    seoTitle: 'BISE Photo Resizer – 130×130 JPG Photo for Board Forms',
    seoDescription:
      'Resize and compress your photo to 130×130 pixels JPG for BISE Punjab registration and admission forms. Free, works in your browser.',
    heroTitle: 'BISE Photo Resizer',
    heroAccent: 'Resize Your Photo for Board Registration Forms',
    intro:
      'Choose your photo and get a 130×130 pixel JPG with a small file size. The tool works fully in your browser, so your photo is never uploaded to a server.',
    quickQuestion: 'How do I resize my photo for a BISE form?',
    quickAnswer:
      'Choose your photo in the tool. It is cropped to a square and resized to 130×130 pixels. Adjust the quality slider until the file size is under 20 KB, then press Download JPG. Check your board form for the exact size it asks for.',
    aboutHtml: `
      <h2>How to use this tool for your board form</h2>
      <ol>
        <li>Take a clear, front-facing photo with a plain background.</li>
        <li>Choose the photo in the tool above.</li>
        <li>The tool makes a square crop from the centre of the photo and resizes it to 130×130 pixels.</li>
        <li>Lower the quality slider if the file is still above 20 KB.</li>
        <li>Press Download JPG and upload the downloaded file to your form.</li>
      </ol>
      <h3>Photo tips for BISE forms</h3>
      <ul>
        <li>Use a plain light background and good light on your face.</li>
        <li>Keep your face in the centre of the square. The tool crops the centre, so leave some space around your head in the original photo.</li>
        <li>Do not use a filter, another person's photo or a photo with text on it.</li>
        <li>Keep a copy of the original photo for other forms.</li>
      </ul>
      <h3>Check your board requirement</h3>
      <p>Board forms can ask for different photo sizes. The default in this tool is 130×130 pixels, JPG, under 20 KB, which is a common requirement. Always check your board's form or website. If your form asks for another size, use the custom width and height boxes.</p>
      <h3>Privacy</h3>
      <p>Your photo is processed on your own device with the browser canvas. It is not uploaded, stored or shared.</p>
    `,
    howTo: [
      { name: 'Choose your photo', text: 'Press Choose photo and pick a JPG, PNG or WebP image from your device.' },
      { name: 'Check the crop', text: 'The tool takes a square crop from the centre. Use the zoom and position sliders to adjust it.' },
      { name: 'Set size and quality', text: 'Keep 130 × 130 px for the common BISE size, or type a custom size. Move the quality slider to get under 20 KB.' },
      { name: 'Download', text: 'Press Download JPG. Your photo stays on your device the whole time.' }
    ],
    faqs: [
      {
        q: 'What size photo do BISE forms need?',
        a: 'Many Punjab board forms ask for a 130×130 pixel JPG under 20 KB. Requirements can change and can differ by board and form. Check your admission form or board website before you upload.'
      },
      {
        q: 'Is my photo uploaded to a server?',
        a: 'No. The resizing happens inside your browser. Your photo never leaves your device.'
      },
      {
        q: 'Why is my file still larger than 20 KB?',
        a: 'Move the quality slider to the left, or use a smaller custom size. A lower quality makes the file smaller. Check the file size shown under the preview.'
      },
      {
        q: 'Can I change the photo size to something else?',
        a: 'Yes. Type your own width and height in the custom size boxes. Keep the lock icon on to keep the photo square.'
      },
      {
        q: 'Can I use this for the BISE signature box too?',
        a: 'It is built for photos. For a signature, take a clear photo of your signature on white paper and crop it closely before you use the tool.'
      }
    ],
    related: ['word-counter', 'required-marks-calculator', 'exam-percentage-calculator', 'study-time-calculator']
  },
  {
    slug: 'word-counter',
    name: 'Word & Character Counter',
    category: 'study',
    icon: 'text',
    tagline: 'Words, characters, sentences, paragraphs and reading time.',
    seoTitle: 'Word & Character Counter – Words, Sentences & Reading Time',
    seoDescription:
      'Free word and character counter. Count words, characters, sentences, paragraphs and reading time for essays and English papers.',
    heroTitle: 'Word Counter',
    heroAccent: 'Words, Characters, Sentences and Reading Time',
    intro:
      'Type or paste your text. The tool counts words, characters, sentences and paragraphs as you type. It also shows reading time and the most used words.',
    quickQuestion: 'How do I count words in my essay?',
    quickAnswer:
      'Paste your essay in the box. The tool counts the words, characters, sentences and paragraphs, and shows the reading time. A word is a group of letters or numbers separated by a space.',
    aboutHtml: `
      <h2>What the word counter shows</h2>
      <ul>
        <li><strong>Words</strong> – groups of characters separated by spaces.</li>
        <li><strong>Characters</strong> – with spaces and without spaces.</li>
        <li><strong>Sentences</strong> – counted by full stops, question marks and exclamation marks.</li>
        <li><strong>Paragraphs</strong> – blocks of text separated by line breaks.</li>
        <li><strong>Reading time</strong> – based on about 200 words per minute (silent reading).</li>
        <li><strong>Speaking time</strong> – based on about 130 words per minute, for presentations.</li>
      </ul>
      <h3>Word limits in board exams</h3>
      <p>Many board questions ask for a short answer in 30–40 words, or a paragraph in 100–120 words. Type your answer here first and check the count before you write it in your answer sheet. This helps you practise the right length.</p>
      <h3>Most used words</h3>
      <p>The tool lists the words you use most often, ignoring common words like “the” and “and”. Check this list to avoid repeating the same word too much in your essay or application.</p>
    `,
    howTo: [
      { name: 'Type or paste your text', text: 'Write directly in the box or paste text from a document.' },
      { name: 'Read the counts', text: 'Words, characters, sentences and paragraphs update as you type.' },
      { name: 'Check reading time', text: 'See reading time and speaking time for your text.' },
      { name: 'Press Clear', text: 'Empty the box and start a new text.' }
    ],
    faqs: [
      {
        q: 'How does the tool count words?',
        a: 'It splits your text at spaces, line breaks and tabs, then counts the groups of letters or numbers. Punctuation alone is not counted as a word.'
      },
      {
        q: 'What is the difference between characters with and without spaces?',
        a: 'Characters with spaces includes the spaces between words. Characters without spaces counts only the letters, numbers and punctuation. Online forms often ask for characters without spaces.'
      },
      {
        q: 'How is reading time calculated?',
        a: 'Reading time uses about 200 words per minute for silent reading. Speaking time uses about 130 words per minute. Real time depends on the reader and the difficulty of the text.'
      },
      {
        q: 'Is my text saved or uploaded?',
        a: 'No. The counting happens in your browser. Your text is not sent to a server or saved.'
      }
    ],
    related: ['study-time-calculator', 'bise-photo-resizer', 'percentage-calculator', 'exam-percentage-calculator']
  },

  // ───────────────────────────── FINANCE ─────────────────────────────
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage & Amortization Calculator',
    category: 'finance',
    noindex: true,
    icon: 'calculator',
    tagline: 'Monthly payment, total interest and full amortization schedule.',
    seoTitle: 'Mortgage Calculator – Monthly Payment & Schedule',
    seoDescription: 'Free mortgage calculator. Enter loan amount, interest rate and term to get monthly payment, total interest and a full amortization schedule. No signup.',
    heroTitle: 'Mortgage & Amortization Calculator',
    heroAccent: 'Monthly Payment and Full Amortization Schedule',
    intro: 'Enter your loan amount, interest rate and loan term. The tool gives your monthly payment, total interest and a month-by-month amortization schedule.',
    quickQuestion: 'How do I calculate a monthly mortgage payment?',
    quickAnswer: 'Use the formula M = P × r(1+r)^n ÷ ((1+r)^n − 1), where P is the loan, r is the monthly rate and n is the number of payments. Example: a 3,000,000 loan at 12% for 20 years gives about 32,840 per month.',
    aboutHtml: '<h2>How mortgage math works</h2><p>The monthly payment stays the same each month. Early payments are mostly interest. Later payments are mostly principal. The amortization table shows this split for every month.</p><p><strong>Formula:</strong> M = P × r(1+r)^n ÷ ((1+r)^n − 1). P = principal, r = monthly interest rate, n = number of monthly payments.</p><p><strong>Example:</strong> Loan 3,000,000 at 12% per year for 20 years. Monthly rate = 1%, payments = 240. M = 3,000,000 × 0.01(1.01)^240 ÷ ((1.01)^240 − 1) ≈ 32,840 per month. Total paid ≈ 7,881,600. Total interest ≈ 4,881,600.</p><h3>Tips</h3><ul><li>A higher down payment lowers the principal and the monthly payment.</li><li>Extra payments toward principal cut total interest fast.</li><li>Compare at least three lenders before you sign.</li></ul>',
    howTo: [
      { name: 'Enter the loan amount', text: 'Type the amount you want to borrow.' },
      { name: 'Enter the interest rate', text: 'Type the annual interest rate in percent.' },
      { name: 'Enter the loan term', text: 'Type the number of years.' },
      { name: 'Read the result', text: 'See the monthly payment, total interest and the amortization table.' }
    ],
    faqs: [
      { q: 'What is an amortization schedule?', a: 'It is a table that shows every monthly payment split into principal and interest, plus the remaining balance after each payment.' },
      { q: 'Does a shorter term save money?', a: 'Yes. A shorter term means fewer payments and less total interest, but a higher monthly payment.' },
      { q: 'Can I add extra payments?', a: 'The base calculator uses the standard schedule. Extra payments reduce principal and total interest. Ask your bank for its prepayment rules.' },
      { q: 'Is this for home loans only?', a: 'No. It works for any fixed-rate loan: home, car, personal or business.' }
    ],
    related: ['auto-loan-calculator', 'compound-interest-calculator', 'percentage-calculator', 'salary-hourly-calculator']
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest & Savings Calculator',
    category: 'finance',
    noindex: true,
    icon: 'chart',
    tagline: 'Future value with regular deposits and compounding.',
    seoTitle: 'Compound Interest Calculator – Savings Growth Over Time',
    seoDescription: 'Free compound interest calculator. Add principal, rate, time and monthly deposits to see your future savings value and total interest earned.',
    heroTitle: 'Compound Interest & Savings Calculator',
    heroAccent: 'Grow Your Savings Over Time',
    intro: 'Enter your starting amount, interest rate, time and monthly deposit. See how your savings grow with compound interest.',
    quickQuestion: 'How does compound interest work?',
    quickAnswer: 'Compound interest is interest on interest. Formula: A = P(1 + r/n)^(nt) + PMT × (((1 + r/n)^(nt) − 1) ÷ (r/n)). Example: 100,000 at 10% for 10 years grows to about 259,374.',
    aboutHtml: '<h2>Compound interest formula</h2><p><strong>A = P(1 + r/n)^(nt)</strong> for a lump sum. Add regular deposits with: FV = PMT × (((1 + r/n)^(nt) − 1) ÷ (r/n)).</p><ul><li>P = principal, r = annual rate, n = compounding periods per year, t = years.</li><li>PMT = monthly deposit.</li></ul><h3>Example</h3><p>Start with 100,000 at 10% compounded monthly for 10 years: 100,000 × (1 + 0.10/12)^(120) ≈ 270,704. Add 5,000 per month and the total grows much more.</p><h3>Tip</h3><p>Start early. Time is the biggest factor in compound growth.</p>',
    howTo: [
      { name: 'Enter the principal', text: 'Type your starting amount.' },
      { name: 'Enter the rate and time', text: 'Type the annual rate in percent and the number of years.' },
      { name: 'Add monthly deposits', text: 'Type how much you add each month, or 0.' },
      { name: 'Read the result', text: 'See the future value, total deposits and interest earned.' }
    ],
    faqs: [
      { q: 'What is the difference between simple and compound interest?', a: 'Simple interest is on the principal only. Compound interest is on the principal plus the interest already earned, so it grows faster.' },
      { q: 'How often is interest compounded?', a: 'Common options are yearly, half-yearly, quarterly and monthly. Monthly compounding gives slightly more.' },
      { q: 'Can I use this for a loan?', a: 'For loans, use the mortgage or auto loan calculator. This tool is for savings and investments.' },
      { q: 'Is the result exact?', a: 'It is an estimate based on a fixed rate. Real returns vary.' }
    ],
    related: ['mortgage-calculator', 'auto-loan-calculator', 'percentage-calculator', 'salary-hourly-calculator']
  },
  {
    slug: 'auto-loan-calculator',
    name: 'Auto Loan & Monthly Payment Calculator',
    category: 'finance',
    noindex: true,
    icon: 'calculator',
    tagline: 'Car loan monthly payment, total cost and interest.',
    seoTitle: 'Auto Loan Calculator – Car Loan Monthly Payment',
    seoDescription: 'Free auto loan calculator. Enter car price, down payment, rate and term to get monthly payment, total cost and total interest.',
    heroTitle: 'Auto Loan & Monthly Payment Calculator',
    heroAccent: 'Car Loan Payment, Cost and Interest',
    intro: 'Enter the car price, down payment, interest rate and loan term. Get your monthly payment, total cost and total interest.',
    quickQuestion: 'How do I calculate a car loan payment?',
    quickAnswer: 'Use the same amortization formula as a mortgage: M = P × r(1+r)^n ÷ ((1+r)^n − 1). Example: a 2,000,000 car with 20% down, 12% rate and 5 years gives about 35,400 per month.',
    aboutHtml: '<h2>Auto loan basics</h2><p>A car loan is a fixed-rate amortized loan. Your monthly payment covers principal and interest. A bigger down payment lowers the principal and the monthly payment.</p><p><strong>Formula:</strong> M = P × r(1+r)^n ÷ ((1+r)^n − 1).</p><h3>Tips</h3><ul><li>Keep the loan term short to reduce total interest.</li><li>A down payment of 20% or more is a common rule.</li><li>Check the total cost, not just the monthly payment.</li></ul>',
    howTo: [
      { name: 'Enter the car price', text: 'Type the on-road price of the car.' },
      { name: 'Enter the down payment', text: 'Type the cash you pay upfront.' },
      { name: 'Enter rate and term', text: 'Type the annual rate and the number of years.' },
      { name: 'Read the result', text: 'See the monthly payment, total cost and total interest.' }
    ],
    faqs: [
      { q: 'Should I choose a longer loan term?', a: 'A longer term lowers the monthly payment but raises total interest. Pick the shortest term you can afford.' },
      { q: 'Does the down payment include taxes?', a: 'Enter the down payment you actually pay. Add taxes and fees to the car price if needed.' },
      { q: 'Is the interest rate fixed?', a: 'This calculator assumes a fixed rate. Ask your bank about variable rates.' },
      { q: 'Can I use it for a used car?', a: 'Yes. Enter the used car price and the loan terms.' }
    ],
    related: ['mortgage-calculator', 'compound-interest-calculator', 'percentage-calculator', 'profit-margin-calculator']
  },
  {
    slug: 'credit-card-payoff-calculator',
    name: 'Credit Card Payoff Calculator',
    category: 'finance',
    noindex: true,
    icon: 'target',
    tagline: 'Months to payoff and total interest for a credit card balance.',
    seoTitle: 'Credit Card Payoff Calculator – Months to Debt Free',
    seoDescription: 'Free credit card payoff calculator. Enter balance, APR and monthly payment to see months to payoff and total interest.',
    heroTitle: 'Credit Card Payoff Calculator',
    heroAccent: 'Months to Pay Off and Total Interest',
    intro: 'Enter your credit card balance, APR and monthly payment. See how many months it takes to pay off and how much interest you will pay.',
    quickQuestion: 'How long will it take to pay off my credit card?',
    quickAnswer: 'Divide the balance by your monthly payment for a rough estimate. The exact answer uses the APR. Example: 100,000 at 36% APR with 5,000 per month takes about 28 months and costs about 38,000 in interest.',
    aboutHtml: '<h2>How credit card payoff works</h2><p>Each month, interest is charged on the remaining balance. Your payment first covers interest, then principal. Paying only the minimum keeps you in debt for years.</p><p><strong>Tip:</strong> Paying even a little more than the minimum cuts months and interest a lot.</p>',
    howTo: [
      { name: 'Enter the balance', text: 'Type your current credit card balance.' },
      { name: 'Enter the APR', text: 'Type the annual percentage rate.' },
      { name: 'Enter the monthly payment', text: 'Type how much you pay each month.' },
      { name: 'Read the result', text: 'See months to payoff and total interest.' }
    ],
    faqs: [
      { q: 'What is APR?', a: 'APR is the annual percentage rate, the yearly cost of borrowing including interest.' },
      { q: 'Why does the minimum payment take so long?', a: 'The minimum is often 2% to 3% of the balance. Most of it covers interest, so principal drops slowly.' },
      { q: 'Can I set a target payoff date?', a: 'Yes. Lower the monthly payment to stretch time, or raise it to pay off faster. Try both.' },
      { q: 'Is my data saved?', a: 'No. The calculation runs in your browser.' }
    ],
    related: ['mortgage-calculator', 'compound-interest-calculator', 'percentage-calculator', 'profit-margin-calculator']
  },
  {
    slug: 'salary-hourly-calculator',
    name: 'Salary to Hourly Wage Calculator',
    category: 'finance',
    noindex: true,
    icon: 'clock',
    tagline: 'Convert annual salary to hourly, daily, weekly and monthly pay.',
    seoTitle: 'Salary to Hourly Wage Calculator – Annual to Hourly',
    seoDescription: 'Free salary to hourly calculator. Convert annual salary to hourly, daily, weekly and monthly pay using your hours per week.',
    heroTitle: 'Salary to Hourly Wage Calculator',
    heroAccent: 'Annual Salary to Hourly, Daily and Weekly Pay',
    intro: 'Enter your annual salary and hours per week. Get your hourly, daily, weekly and monthly pay.',
    quickQuestion: 'How do I convert salary to hourly wage?',
    quickAnswer: 'Hourly = annual salary ÷ (hours per week × 52). Example: 1,200,000 per year at 40 hours per week = 1,200,000 ÷ 2,080 = 577 per hour.',
    aboutHtml: '<h2>Salary conversion formulas</h2><ul><li>Hourly = annual ÷ (hours per week × 52)</li><li>Daily = hourly × hours per day</li><li>Weekly = hourly × hours per week</li><li>Monthly = annual ÷ 12</li></ul><p>Adjust hours per week and weeks per year to match your contract.</p>',
    howTo: [
      { name: 'Enter your annual salary', text: 'Type your yearly pay before tax.' },
      { name: 'Enter hours per week', text: 'Type your normal working hours per week.' },
      { name: 'Read the result', text: 'See hourly, daily, weekly and monthly pay.' }
    ],
    faqs: [
      { q: 'Is this before or after tax?', a: 'It uses the salary you enter. Enter your gross or net salary as needed.' },
      { q: 'How many weeks per year does it use?', a: 'It uses 52 weeks by default. You can adjust if you have unpaid leave.' },
      { q: 'Does it include overtime?', a: 'No. It is a base conversion. Add overtime separately.' },
      { q: 'Can I use it for freelance rates?', a: 'Yes. Enter your target annual income and hours to find the hourly rate you need.' }
    ],
    related: ['percentage-calculator', 'profit-margin-calculator', 'compound-interest-calculator', 'average-calculator']
  },
  {
    slug: 'percentage-tip-calculator',
    name: 'Percentage & Tip Calculator',
    category: 'finance',
    noindex: true,
    icon: 'percent',
    tagline: 'Tip, total bill and split per person.',
    seoTitle: 'Tip Calculator – Tip, Total and Split Per Person',
    seoDescription: 'Free tip calculator. Enter bill, tip percent and number of people to get tip amount, total and split per person.',
    heroTitle: 'Percentage & Tip Calculator',
    heroAccent: 'Tip, Total Bill and Split Per Person',
    intro: 'Enter the bill amount, tip percentage and number of people. Get the tip, total and amount per person.',
    quickQuestion: 'How do I calculate a tip?',
    quickAnswer: 'Tip = bill × tip percent ÷ 100. Total = bill + tip. Per person = total ÷ people. Example: bill 2,000, tip 10%, 4 people → tip 200, total 2,200, 550 each.',
    aboutHtml: '<h2>Tip calculation</h2><p>Tip = bill × percentage ÷ 100. Total = bill + tip. Per person = total ÷ number of people.</p><p>Common tip rates: 5%, 10%, 15% and 20%.</p>',
    howTo: [
      { name: 'Enter the bill', text: 'Type the bill amount.' },
      { name: 'Enter the tip percent', text: 'Type the tip percentage, or pick a common rate.' },
      { name: 'Enter the number of people', text: 'Type how many people share the bill.' },
      { name: 'Read the result', text: 'See tip, total and amount per person.' }
    ],
    faqs: [
      { q: 'What is a normal tip rate?', a: 'It depends on the country and service. Common rates are 5% to 20%.' },
      { q: 'Can I round the total?', a: 'Yes. The tool shows exact values. Round up if you want to tip a little more.' },
      { q: 'Does it include tax?', a: 'Enter the bill amount including or excluding tax as you prefer.' },
      { q: 'Is it free?', a: 'Yes. It runs in your browser.' }
    ],
    related: ['percentage-calculator', 'sales-tax-calculator', 'average-calculator', 'profit-margin-calculator']
  },
  {
    slug: 'sales-tax-calculator',
    name: 'Sales Tax & VAT Calculator',
    category: 'finance',
    noindex: true,
    icon: 'percent',
    tagline: 'Add or remove sales tax or VAT from a price.',
    seoTitle: 'Sales Tax Calculator – Add or Remove VAT',
    seoDescription: 'Free sales tax and VAT calculator. Add tax to a net price or remove tax from a gross price.',
    heroTitle: 'Sales Tax & VAT Calculator',
    heroAccent: 'Add or Remove Tax from a Price',
    intro: 'Enter a price and a tax rate. Add tax to a net price, or remove tax from a gross price to find the net amount.',
    quickQuestion: 'How do I add or remove sales tax?',
    quickAnswer: 'Gross = net × (1 + rate/100). Net = gross ÷ (1 + rate/100). Example: 1,000 plus 16% tax = 1,160. From 1,160 with 16% tax, the net is 1,000.',
    aboutHtml: '<h2>Sales tax formulas</h2><ul><li>Gross price = net price × (1 + rate/100)</li><li>Net price = gross price ÷ (1 + rate/100)</li><li>Tax amount = gross − net</li></ul><p>Use the first formula to add tax. Use the second to remove tax from a price that already includes it.</p>',
    howTo: [
      { name: 'Choose add or remove', text: 'Pick whether your price is net or gross.' },
      { name: 'Enter the price', text: 'Type the price amount.' },
      { name: 'Enter the tax rate', text: 'Type the tax or VAT rate in percent.' },
      { name: 'Read the result', text: 'See the net price, tax amount and gross price.' }
    ],
    faqs: [
      { q: 'What is the difference between sales tax and VAT?', a: 'Sales tax is charged at the final sale. VAT is charged at each stage of production. The math is the same for a single price.' },
      { q: 'How do I remove tax from a price?', a: 'Divide the gross price by (1 + rate/100). That gives the net price before tax.' },
      { q: 'Can I use it for GST?', a: 'Yes. Enter the GST rate and the price.' },
      { q: 'Is my data saved?', a: 'No. The calculation runs in your browser.' }
    ],
    related: ['percentage-tip-calculator', 'profit-margin-calculator', 'percentage-calculator', 'average-calculator']
  },
  {
    slug: 'profit-margin-calculator',
    name: 'Profit Margin & Markup Calculator',
    category: 'finance',
    noindex: true,
    icon: 'chart',
    tagline: 'Margin, markup, profit and selling price.',
    seoTitle: 'Profit Margin Calculator – Markup and Selling Price',
    seoDescription: 'Free profit margin calculator. Enter cost and selling price to get margin, markup and profit. Or enter cost and margin to get selling price.',
    heroTitle: 'Profit Margin & Markup Calculator',
    heroAccent: 'Margin, Markup, Profit and Selling Price',
    intro: 'Enter cost and selling price to get profit, margin and markup. Or enter cost and target margin to get the selling price.',
    quickQuestion: 'What is the difference between margin and markup?',
    quickAnswer: 'Margin = profit ÷ selling price × 100. Markup = profit ÷ cost × 100. Example: cost 100, sell 150 → profit 50, margin 33.3%, markup 50%.',
    aboutHtml: '<h2>Margin vs markup</h2><ul><li><strong>Profit</strong> = selling price − cost.</li><li><strong>Margin</strong> = profit ÷ selling price × 100.</li><li><strong>Markup</strong> = profit ÷ cost × 100.</li></ul><p>Margin is based on the selling price. Markup is based on the cost. Do not confuse the two.</p>',
    howTo: [
      { name: 'Choose a mode', text: 'Pick cost + selling price, or cost + target margin.' },
      { name: 'Enter the numbers', text: 'Type the cost and the selling price or margin.' },
      { name: 'Read the result', text: 'See profit, margin, markup and selling price.' }
    ],
    faqs: [
      { q: 'What is a good profit margin?', a: 'It varies by industry. Retail often runs 2% to 10%. Services often run 15% to 30%.' },
      { q: 'How do I price from a target margin?', a: 'Selling price = cost ÷ (1 − margin/100). The tool does this for you.' },
      { q: 'Is markup the same as margin?', a: 'No. Markup uses cost as the base. Margin uses selling price. They give different numbers.' },
      { q: 'Is my data saved?', a: 'No. The calculation runs in your browser.' }
    ],
    related: ['percentage-calculator', 'sales-tax-calculator', 'average-calculator', 'percentage-tip-calculator']
  },

  // ───────────────────────────── PDF ─────────────────────────────
  {
    slug: 'jpg-to-pdf',
    name: 'JPG to PDF Converter',
    category: 'pdf',
    icon: 'image',
    popular: true,
    tagline: 'Turn JPG or PNG images into a single PDF.',
    seoTitle: 'JPG to PDF Converter – Images to PDF Online',
    seoDescription: 'Free JPG to PDF converter. Convert one or more images into a single PDF file in your browser. No upload, no signup.',
    heroTitle: 'JPG to PDF Converter',
    heroAccent: 'Images to a Single PDF File',
    intro: 'Pick one or more JPG or PNG images. The tool builds a PDF with one page per image. Everything runs in your browser.',
    quickQuestion: 'How do I convert JPG to PDF?',
    quickAnswer: 'Pick your images, choose page size and order, then download the PDF. The conversion runs in your browser, so your images are not uploaded.',
    aboutHtml: '<h2>How it works</h2><p>The tool reads each image in your browser and places it on a PDF page using pdf-lib. You can choose page size (A4 or original image size) and reorder images.</p><h3>Privacy</h3><p>Your images never leave your device.</p>',
    howTo: [
      { name: 'Pick images', text: 'Choose one or more JPG or PNG files.' },
      { name: 'Choose page size', text: 'Pick A4 or fit to image.' },
      { name: 'Download the PDF', text: 'Press convert and save the PDF file.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No. The PDF is built in your browser.' },
      { q: 'Can I convert many images?', a: 'Yes. Add as many as you need. Each image becomes one page.' },
      { q: 'What image formats work?', a: 'JPG and PNG work best. Other formats may not be supported.' },
      { q: 'Is it free?', a: 'Yes. No signup and no watermark.' }
    ],
    related: ['pdf-to-jpg', 'merge-pdf', 'image-compressor', 'image-resizer']
  },
  {
    slug: 'pdf-to-jpg',
    name: 'PDF to JPG Converter',
    category: 'pdf',
    icon: 'image',
    tagline: 'Render PDF pages to JPG images.',
    seoTitle: 'PDF to JPG Converter – PDF Pages to Images',
    seoDescription: 'Free PDF to JPG converter. Render each page of a PDF as a JPG image in your browser.',
    heroTitle: 'PDF to JPG Converter',
    heroAccent: 'PDF Pages to JPG Images',
    intro: 'Pick a PDF file. The tool renders each page as a JPG image you can download.',
    quickQuestion: 'How do I convert PDF to JPG?',
    quickAnswer: 'Pick your PDF. The tool renders each page to an image. Download the images you need.',
    aboutHtml: '<h2>How it works</h2><p>The tool uses pdf.js to render each PDF page onto a canvas, then exports it as a JPG image.</p><h3>Privacy</h3><p>Your PDF never leaves your device.</p>',
    howTo: [
      { name: 'Pick a PDF', text: 'Choose a PDF file from your device.' },
      { name: 'Set the scale', text: 'Choose image quality or DPI.' },
      { name: 'Download images', text: 'Save the JPG files for the pages you need.' }
    ],
    faqs: [
      { q: 'Are my files uploaded?', a: 'No. Rendering happens in your browser.' },
      { q: 'Can I convert a large PDF?', a: 'Yes, but large files take longer and use more memory.' },
      { q: 'What quality can I choose?', a: 'You can pick a scale factor to control image size and quality.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['jpg-to-pdf', 'merge-pdf', 'image-compressor', 'image-resizer']
  },
  {
    slug: 'merge-pdf',
    name: 'Merge & Split PDF Tool',
    category: 'pdf',
    icon: 'text',
    tagline: 'Merge multiple PDFs or split one into pages.',
    seoTitle: 'Merge PDF – Combine or Split PDF Files Online',
    seoDescription: 'Free merge and split PDF tool. Combine multiple PDFs into one, or split a PDF into separate pages, in your browser.',
    heroTitle: 'Merge & Split PDF Tool',
    heroAccent: 'Combine or Split PDF Files',
    intro: 'Merge several PDFs into one file, or split a single PDF into separate pages. Everything runs in your browser.',
    quickQuestion: 'How do I merge or split a PDF?',
    quickAnswer: 'To merge, pick multiple PDFs and combine them in order. To split, pick a PDF and choose the pages to extract.',
    aboutHtml: '<h2>Merge and split</h2><p>Merging combines pages from multiple PDFs into one. Splitting extracts selected pages into new PDFs. The tool uses pdf-lib and runs locally.</p>',
    howTo: [
      { name: 'Choose merge or split', text: 'Pick the mode you need.' },
      { name: 'Pick your files', text: 'Choose one or more PDF files.' },
      { name: 'Download', text: 'Save the new PDF file.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No. Everything runs in your browser.' },
      { q: 'Can I reorder pages?', a: 'Yes, when merging you can reorder the files.' },
      { q: 'Can I split by page range?', a: 'Yes. Choose the pages or ranges to extract.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['jpg-to-pdf', 'pdf-to-jpg', 'pdf-compressor', 'image-resizer']
  },
  {
    slug: 'pdf-compressor',
    name: 'PDF Compressor',
    category: 'pdf',
    icon: 'image',
    tagline: 'Reduce PDF file size in your browser.',
    seoTitle: 'PDF Compressor – Reduce PDF File Size Online',
    seoDescription: 'Free PDF compressor. Reduce the size of a PDF file in your browser. No upload, no signup.',
    heroTitle: 'PDF Compressor',
    heroAccent: 'Reduce PDF File Size',
    intro: 'Pick a PDF file. The tool rebuilds it to reduce file size. Everything runs in your browser.',
    quickQuestion: 'How do I compress a PDF?',
    quickAnswer: 'Pick your PDF and press compress. The tool rebuilds the file and shows the new size. Results depend on the content.',
    aboutHtml: '<h2>How compression works</h2><p>The tool rebuilds the PDF with pdf-lib, removing duplicate objects and re-encoding where possible. Results vary by file. Scanned image PDFs may not shrink much.</p>',
    howTo: [
      { name: 'Pick a PDF', text: 'Choose a PDF file.' },
      { name: 'Compress', text: 'Press compress and wait.' },
      { name: 'Download', text: 'Save the smaller PDF.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No. Compression runs in your browser.' },
      { q: 'Will quality drop?', a: 'Text stays sharp. Image quality may change slightly.' },
      { q: 'Why did my file not shrink?', a: 'Some PDFs are already optimized. Scanned images take space that cannot be removed easily.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['merge-pdf', 'jpg-to-pdf', 'image-compressor', 'image-resizer']
  },

  // ───────────────────────────── IMAGE ─────────────────────────────
  {
    slug: 'heic-to-jpg',
    name: 'HEIC to JPG Converter',
    category: 'image',
    icon: 'image',
    tagline: 'Convert iPhone HEIC photos to JPG.',
    seoTitle: 'HEIC to JPG Converter – iPhone Photos to JPG',
    seoDescription: 'Free HEIC to JPG converter. Convert iPhone HEIC photos to JPG in your browser. No upload.',
    heroTitle: 'HEIC to JPG Converter',
    heroAccent: 'iPhone HEIC Photos to JPG',
    intro: 'Pick HEIC files from your iPhone. The tool converts them to JPG images in your browser.',
    quickQuestion: 'How do I convert HEIC to JPG?',
    quickAnswer: 'Pick your HEIC files and press convert. The tool converts them to JPG in your browser. No upload needed.',
    aboutHtml: '<h2>HEIC to JPG</h2><p>HEIC is the default photo format on iPhones. Many apps and websites prefer JPG. This tool converts HEIC to JPG locally.</p>',
    howTo: [
      { name: 'Pick HEIC files', text: 'Choose one or more HEIC files.' },
      { name: 'Convert', text: 'Press convert and wait.' },
      { name: 'Download', text: 'Save the JPG images.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No. Conversion runs in your browser.' },
      { q: 'Does it work on iPhone?', a: 'Yes, on a modern browser.' },
      { q: 'Can I convert many files?', a: 'Yes.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['webp-to-jpg', 'image-compressor', 'image-resizer', 'jpg-to-pdf']
  },
  {
    slug: 'webp-to-jpg',
    name: 'WebP to JPG and PNG Converter',
    category: 'image',
    icon: 'image',
    tagline: 'Convert WebP images to JPG or PNG.',
    seoTitle: 'WebP to JPG Converter – WebP to JPG or PNG',
    seoDescription: 'Free WebP to JPG and PNG converter. Convert WebP images to JPG or PNG in your browser.',
    heroTitle: 'WebP to JPG and PNG Converter',
    heroAccent: 'WebP Images to JPG or PNG',
    intro: 'Pick WebP images and convert them to JPG or PNG. Everything runs in your browser.',
    quickQuestion: 'How do I convert WebP to JPG?',
    quickAnswer: 'Pick your WebP files, choose JPG or PNG, and download the converted images.',
    aboutHtml: '<h2>WebP conversion</h2><p>WebP is a modern image format. Some older apps need JPG or PNG. This tool converts WebP locally using the canvas API.</p>',
    howTo: [
      { name: 'Pick WebP files', text: 'Choose one or more WebP images.' },
      { name: 'Choose output format', text: 'Pick JPG or PNG.' },
      { name: 'Download', text: 'Save the converted images.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I keep transparency?', a: 'PNG keeps transparency. JPG does not.' },
      { q: 'Can I convert many files?', a: 'Yes.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['heic-to-jpg', 'image-compressor', 'image-resizer', 'jpg-to-pdf']
  },
  {
    slug: 'image-compressor',
    name: 'Image Compressor',
    category: 'image',
    icon: 'image',
    popular: true,
    tagline: 'Reduce image file size without big quality loss.',
    seoTitle: 'Image Compressor – Reduce Image Size Online',
    seoDescription: 'Free image compressor. Reduce JPG, PNG and WebP file size in your browser. No upload.',
    heroTitle: 'Image Compressor',
    heroAccent: 'Reduce Image File Size',
    intro: 'Pick an image and choose a quality level. The tool compresses it in your browser and shows the new size.',
    quickQuestion: 'How do I compress an image?',
    quickAnswer: 'Pick your image, set the quality slider, and download the smaller file. Everything runs in your browser.',
    aboutHtml: '<h2>Image compression</h2><p>The tool re-encodes the image at a lower quality using the canvas API. You control the quality with a slider. PNG compression is limited because PNG is lossless.</p>',
    howTo: [
      { name: 'Pick an image', text: 'Choose a JPG, PNG or WebP file.' },
      { name: 'Set quality', text: 'Move the slider to choose quality.' },
      { name: 'Download', text: 'Save the compressed image.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Will quality drop?', a: 'Lower quality means smaller size and some quality loss. Find a balance.' },
      { q: 'Can I compress PNG?', a: 'Yes, but PNG is lossless so size changes are limited.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['image-resizer', 'heic-to-jpg', 'webp-to-jpg', 'jpg-to-pdf']
  },
  {
    slug: 'image-resizer',
    name: 'Image Resizer & Cropper',
    category: 'image',
    icon: 'ruler',
    tagline: 'Resize and crop images to exact pixels.',
    seoTitle: 'Image Resizer – Resize and Crop Images Online',
    seoDescription: 'Free image resizer and cropper. Resize images to exact pixels or percent in your browser.',
    heroTitle: 'Image Resizer & Cropper',
    heroAccent: 'Resize or Crop to Exact Pixels',
    intro: 'Pick an image, set the width and height, and download the resized image. Cropping is also supported.',
    quickQuestion: 'How do I resize an image?',
    quickAnswer: 'Pick your image, enter the new width and height, and download. Keep aspect ratio to avoid distortion.',
    aboutHtml: '<h2>Image resizing</h2><p>The tool uses the canvas API to resize images. You can set exact pixels or a percentage. Keep aspect ratio to avoid stretching.</p>',
    howTo: [
      { name: 'Pick an image', text: 'Choose an image file.' },
      { name: 'Set size', text: 'Enter width and height in pixels.' },
      { name: 'Download', text: 'Save the resized image.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I keep aspect ratio?', a: 'Yes. Tick the lock icon to keep proportions.' },
      { q: 'What formats can I export?', a: 'JPG and PNG.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['image-compressor', 'heic-to-jpg', 'webp-to-jpg', 'bise-photo-resizer']
  },

  // ───────────────────────────── CODE & DEV ─────────────────────────────
  {
    slug: 'qr-code-generator',
    name: 'QR Code Generator',
    category: 'code',
    icon: 'text',
    tagline: 'Generate a QR code for any text or URL.',
    seoTitle: 'QR Code Generator – Free Online QR Maker',
    seoDescription: 'Free QR code generator. Turn any text, URL, phone or email into a QR code. Download as PNG or SVG.',
    heroTitle: 'QR Code Generator',
    heroAccent: 'QR Codes for Text, URLs and More',
    intro: 'Type any text, URL, phone number or email. The tool generates a QR code you can download.',
    quickQuestion: 'How do I make a QR code?',
    quickAnswer: 'Type your text or URL and press generate. Download the QR code as a PNG image.',
    aboutHtml: '<h2>QR codes</h2><p>QR codes store text that any phone camera can read. Use them for links, contact info, Wi-Fi or plain text.</p>',
    howTo: [
      { name: 'Enter your content', text: 'Type the text or URL for the QR code.' },
      { name: 'Generate', text: 'Press generate to create the QR code.' },
      { name: 'Download', text: 'Save the QR code as an image.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Can I use it for Wi-Fi?', a: 'Yes. Enter the Wi-Fi text format: WIFI:T:WPA;S:name;P:password;;' },
      { q: 'Do QR codes expire?', a: 'No. A static QR code works as long as the content is valid.' },
      { q: 'Can I download as PNG?', a: 'Yes.' }
    ],
    related: ['barcode-generator', 'color-picker', 'uuid-generator', 'url-encoder']
  },
  {
    slug: 'barcode-generator',
    name: 'Barcode Generator',
    category: 'code',
    icon: 'text',
    tagline: 'Generate Code 128, EAN-13 and UPC barcodes.',
    seoTitle: 'Barcode Generator – Code 128, EAN-13, UPC',
    seoDescription: 'Free barcode generator. Create Code 128, EAN-13 and UPC barcodes online. Download as PNG or SVG.',
    heroTitle: 'Barcode Generator',
    heroAccent: 'Code 128, EAN-13 and UPC Barcodes',
    intro: 'Enter a number or text. Pick a barcode type. Download the barcode image.',
    quickQuestion: 'How do I make a barcode?',
    quickAnswer: 'Enter your data, choose the barcode type, and download the image.',
    aboutHtml: '<h2>Barcode types</h2><p>Code 128 is general purpose. EAN-13 is for retail products in Europe. UPC is common in North America.</p>',
    howTo: [
      { name: 'Enter data', text: 'Type the number or text for the barcode.' },
      { name: 'Choose type', text: 'Pick Code 128, EAN-13 or UPC.' },
      { name: 'Download', text: 'Save the barcode image.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Which type should I use?', a: 'Code 128 for general use. EAN-13 for retail in Pakistan and Europe.' },
      { q: 'Can I change the size?', a: 'Yes. Adjust width and height.' },
      { q: 'Is it scannable?', a: 'Yes, if printed clearly.' }
    ],
    related: ['qr-code-generator', 'uuid-generator', 'color-picker', 'base64-encoder']
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    category: 'code',
    icon: 'target',
    tagline: 'Strong random passwords with options.',
    seoTitle: 'Password Generator – Strong Random Passwords',
    seoDescription: 'Free password generator. Create strong random passwords with length, symbols and numbers. Runs in your browser.',
    heroTitle: 'Password Generator',
    heroAccent: 'Strong Random Passwords',
    intro: 'Choose length and character types. Generate strong random passwords instantly.',
    quickQuestion: 'How do I make a strong password?',
    quickAnswer: 'Use at least 12 characters with upper, lower, numbers and symbols. The tool generates them for you.',
    aboutHtml: '<h2>Password tips</h2><ul><li>Use at least 12 to 16 characters.</li><li>Mix upper and lower case, numbers and symbols.</li><li>Do not reuse passwords across sites.</li><li>Use a password manager.</li></ul>',
    howTo: [
      { name: 'Set length', text: 'Choose the password length.' },
      { name: 'Pick character types', text: 'Select upper, lower, numbers and symbols.' },
      { name: 'Generate', text: 'Press generate and copy the password.' }
    ],
    faqs: [
      { q: 'Is the password safe?', a: 'Yes. It is generated in your browser using secure randomness.' },
      { q: 'Is it saved anywhere?', a: 'No. Nothing is stored or sent.' },
      { q: 'Can I generate many at once?', a: 'Yes. Generate as many as you need.' },
      { q: 'What length is best?', a: '12 to 16 characters is a good minimum.' }
    ],
    related: ['uuid-generator', 'base64-encoder', 'regex-tester', 'color-picker']
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter and Validator',
    category: 'code',
    icon: 'text',
    tagline: 'Format, validate and minify JSON.',
    seoTitle: 'JSON Formatter – Format and Validate JSON',
    seoDescription: 'Free JSON formatter and validator. Beautify, minify and validate JSON in your browser.',
    heroTitle: 'JSON Formatter and Validator',
    heroAccent: 'Format, Validate and Minify JSON',
    intro: 'Paste your JSON. The tool formats it, validates it and shows errors with line numbers.',
    quickQuestion: 'How do I format JSON?',
    quickAnswer: 'Paste your JSON and press format. The tool indents it and checks for errors.',
    aboutHtml: '<h2>JSON formatting</h2><p>JSON is a data format used by APIs and config files. Formatting makes it readable. Validation catches missing commas, quotes and brackets.</p>',
    howTo: [
      { name: 'Paste JSON', text: 'Paste your JSON into the box.' },
      { name: 'Format or minify', text: 'Press format to beautify or minify to compress.' },
      { name: 'Check errors', text: 'Fix any error shown with a line number.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No. Processing runs in your browser.' },
      { q: 'Can it fix JSON?', a: 'It shows errors. You fix them and re-run.' },
      { q: 'What is minify?', a: 'Minify removes spaces to make the JSON smaller.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['base64-encoder', 'url-encoder', 'regex-tester', 'color-picker']
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder and Decoder',
    category: 'code',
    icon: 'text',
    tagline: 'Encode text to Base64 or decode it back.',
    seoTitle: 'Base64 Encoder and Decoder – Free Online',
    seoDescription: 'Free Base64 encoder and decoder. Convert text to Base64 and back in your browser.',
    heroTitle: 'Base64 Encoder and Decoder',
    heroAccent: 'Encode or Decode Base64',
    intro: 'Type text to encode it to Base64, or paste Base64 to decode it back to text.',
    quickQuestion: 'How do I encode or decode Base64?',
    quickAnswer: 'Paste your text and press encode. Paste Base64 and press decode.',
    aboutHtml: '<h2>Base64</h2><p>Base64 is a way to represent binary data as text. It is used in data URIs, emails and APIs.</p>',
    howTo: [
      { name: 'Choose mode', text: 'Pick encode or decode.' },
      { name: 'Paste content', text: 'Type or paste your text or Base64.' },
      { name: 'Convert', text: 'Press convert and copy the result.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Does it support Unicode?', a: 'Yes. It handles Unicode text safely.' },
      { q: 'Can I encode files?', a: 'This tool handles text. File encoding needs a different tool.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['url-encoder', 'json-formatter', 'uuid-generator', 'regex-tester']
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder and Decoder',
    category: 'code',
    icon: 'text',
    tagline: 'Encode or decode URL components.',
    seoTitle: 'URL Encoder and Decoder – Percent Encoding',
    seoDescription: 'Free URL encoder and decoder. Percent-encode or decode URL components in your browser.',
    heroTitle: 'URL Encoder and Decoder',
    heroAccent: 'Percent Encode or Decode URLs',
    intro: 'Paste a URL or text to encode it, or paste encoded text to decode it.',
    quickQuestion: 'How do I URL encode text?',
    quickAnswer: 'Paste your text and press encode. Spaces become %20 and special characters get percent-encoded.',
    aboutHtml: '<h2>URL encoding</h2><p>URLs cannot contain spaces or special characters. They are replaced with percent codes like %20 for space.</p>',
    howTo: [
      { name: 'Choose mode', text: 'Pick encode or decode.' },
      { name: 'Paste content', text: 'Type or paste your URL or text.' },
      { name: 'Convert', text: 'Press convert and copy the result.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'What is percent encoding?', a: 'It replaces unsafe characters with % followed by their hex code.' },
      { q: 'Does it encode the whole URL?', a: 'It encodes the component you paste. Use encodeURIComponent for query values.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['base64-encoder', 'json-formatter', 'regex-tester', 'color-picker']
  },
  {
    slug: 'color-picker',
    name: 'Color Picker and HEX to RGB Converter',
    category: 'code',
    icon: 'image',
    tagline: 'Pick a color and convert HEX, RGB and HSL.',
    seoTitle: 'Color Picker – HEX to RGB and HSL Converter',
    seoDescription: 'Free color picker. Convert between HEX, RGB and HSL and copy the values.',
    heroTitle: 'Color Picker and HEX to RGB Converter',
    heroAccent: 'HEX, RGB and HSL Conversion',
    intro: 'Pick a color with the color picker or type a HEX value. Get RGB and HSL values.',
    quickQuestion: 'How do I convert HEX to RGB?',
    quickAnswer: 'Type a HEX code like #ff5733. The tool shows the RGB and HSL values.',
    aboutHtml: '<h2>Color formats</h2><ul><li><strong>HEX</strong> is a six-digit code like #ff5733.</li><li><strong>RGB</strong> uses red, green and blue values 0 to 255.</li><li><strong>HSL</strong> uses hue, saturation and lightness.</li></ul>',
    howTo: [
      { name: 'Pick a color', text: 'Use the color picker or type a HEX code.' },
      { name: 'Read values', text: 'See RGB and HSL values.' },
      { name: 'Copy', text: 'Copy the format you need.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Can I enter RGB?', a: 'Yes. Type RGB values and get HEX and HSL.' },
      { q: 'Does it show contrast?', a: 'No. Use a contrast checker for accessibility.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['qr-code-generator', 'uuid-generator', 'base64-encoder', 'regex-tester']
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    category: 'code',
    icon: 'target',
    tagline: 'Generate random UUIDs (v4) instantly.',
    seoTitle: 'UUID Generator – Random UUID v4',
    seoDescription: 'Free UUID generator. Generate random UUID version 4 values in your browser.',
    heroTitle: 'UUID Generator',
    heroAccent: 'Random UUID Version 4',
    intro: 'Generate one or many random UUIDs (version 4). Copy them with one click.',
    quickQuestion: 'What is a UUID?',
    quickAnswer: 'A UUID is a 128-bit unique identifier. Version 4 is random. Example: 123e4567-e89b-12d3-a456-426614174000.',
    aboutHtml: '<h2>UUID</h2><p>UUIDs are used as unique IDs in databases and apps. Version 4 is randomly generated and almost never collides.</p>',
    howTo: [
      { name: 'Choose count', text: 'Pick how many UUIDs you need.' },
      { name: 'Generate', text: 'Press generate.' },
      { name: 'Copy', text: 'Copy the UUIDs you need.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Are they unique?', a: 'Version 4 UUIDs are random and collision is extremely unlikely.' },
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I generate many at once?', a: 'Yes.' }
    ],
    related: ['password-generator', 'qr-code-generator', 'base64-encoder', 'regex-tester']
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    category: 'code',
    icon: 'text',
    tagline: 'Test regular expressions with live matches.',
    seoTitle: 'Regex Tester – Test Regular Expressions Online',
    seoDescription: 'Free regex tester. Test regular expressions with live matches and capture groups in your browser.',
    heroTitle: 'Regex Tester',
    heroAccent: 'Test Regular Expressions Live',
    intro: 'Enter a regular expression and test text. See matches and capture groups highlighted.',
    quickQuestion: 'How do I test a regex?',
    quickAnswer: 'Type your pattern and flags, then paste test text. Matches are highlighted live.',
    aboutHtml: '<h2>Regular expressions</h2><p>Regex is a pattern language for searching text. Use flags like g for global, i for case-insensitive and m for multiline.</p>',
    howTo: [
      { name: 'Enter pattern', text: 'Type your regular expression.' },
      { name: 'Set flags', text: 'Choose g, i, m as needed.' },
      { name: 'Paste test text', text: 'Type or paste the text to test.' },
      { name: 'See matches', text: 'Matches are highlighted.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Which regex engine?', a: 'JavaScript regex, which most browsers use.' },
      { q: 'Can I see capture groups?', a: 'Yes. Capture groups are listed.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['json-formatter', 'base64-encoder', 'url-encoder', 'color-picker']
  },

  // ───────────────────────────── HEALTH ─────────────────────────────
  {
    slug: 'bmi-calculator',
    name: 'BMI Calculator',
    category: 'health',
    noindex: true,
    icon: 'stats',
    popular: true,
    tagline: 'Body mass index with category.',
    seoTitle: 'BMI Calculator – Body Mass Index',
    seoDescription: 'Free BMI calculator. Enter height and weight to get your body mass index and category.',
    heroTitle: 'BMI Calculator',
    heroAccent: 'Body Mass Index and Category',
    intro: 'Enter your height and weight. Get your BMI and the category (underweight, normal, overweight, obese).',
    quickQuestion: 'How is BMI calculated?',
    quickAnswer: 'BMI = weight (kg) ÷ height (m)^2. Example: 70 kg, 1.75 m → 70 ÷ 3.0625 = 22.9, which is normal.',
    aboutHtml: '<h2>BMI categories (WHO)</h2><ul><li>Underweight: below 18.5</li><li>Normal: 18.5 to 24.9</li><li>Overweight: 25 to 29.9</li><li>Obese: 30 and above</li></ul><p>BMI is a screening tool, not a diagnosis. Talk to a doctor for medical advice.</p>',
    howTo: [
      { name: 'Enter height', text: 'Type your height in cm or inches.' },
      { name: 'Enter weight', text: 'Type your weight in kg or lbs.' },
      { name: 'Read BMI', text: 'See your BMI and category.' }
    ],
    faqs: [
      { q: 'Is BMI accurate for everyone?', a: 'No. It does not account for muscle mass or body composition.' },
      { q: 'Can I use pounds and inches?', a: 'Yes. The tool supports both unit systems.' },
      { q: 'What is a healthy BMI?', a: '18.5 to 24.9 is considered normal for adults.' },
      { q: 'Is my data saved?', a: 'No.' }
    ],
    related: ['calorie-tdee-calculator', 'age-calculator', 'percentage-calculator', 'unit-converter']
  },
  {
    slug: 'calorie-tdee-calculator',
    name: 'Calorie & TDEE Calculator',
    category: 'health',
    noindex: true,
    icon: 'chart',
    tagline: 'Daily calorie needs and TDEE.',
    seoTitle: 'Calorie Calculator – TDEE and Daily Calories',
    seoDescription: 'Free calorie and TDEE calculator. Estimate your daily calorie needs using age, gender, height, weight and activity.',
    heroTitle: 'Calorie & TDEE Calculator',
    heroAccent: 'Daily Calorie Needs and TDEE',
    intro: 'Enter your age, gender, height, weight and activity level. Get your BMR and TDEE (total daily energy expenditure).',
    quickQuestion: 'How many calories do I need per day?',
    quickAnswer: 'TDEE = BMR × activity factor. BMR is estimated with the Mifflin-St Jeor equation. Example: a 25-year-old male, 175 cm, 70 kg, lightly active → about 2,300 kcal per day.',
    aboutHtml: '<h2>Calorie calculation</h2><p>BMR uses the Mifflin-St Jeor equation. TDEE = BMR × activity factor (1.2 to 1.9). Use TDEE as a guide for weight maintenance.</p><p>For weight loss, eat 300 to 500 kcal below TDEE. For gain, eat above it.</p>',
    howTo: [
      { name: 'Enter your details', text: 'Type age, gender, height and weight.' },
      { name: 'Pick activity level', text: 'Choose sedentary to very active.' },
      { name: 'Read TDEE', text: 'See BMR and daily calorie needs.' }
    ],
    faqs: [
      { q: 'What is TDEE?', a: 'Total Daily Energy Expenditure, the calories you burn in a day including activity.' },
      { q: 'Is it exact?', a: 'No. It is an estimate. Track your weight and adjust.' },
      { q: 'Can I lose weight with this?', a: 'Eat below your TDEE for weight loss. Consult a doctor for a plan.' },
      { q: 'Is my data saved?', a: 'No.' }
    ],
    related: ['bmi-calculator', 'pregnancy-due-date', 'age-calculator', 'percentage-calculator']
  },
  {
    slug: 'pregnancy-due-date',
    name: 'Pregnancy Due Date Calculator',
    category: 'health',
    noindex: true,
    icon: 'calendar',
    tagline: 'Estimated due date from last period.',
    seoTitle: 'Pregnancy Due Date Calculator – EDD from LMP',
    seoDescription: 'Free pregnancy due date calculator. Estimate your due date from the first day of your last period.',
    heroTitle: 'Pregnancy Due Date Calculator',
    heroAccent: 'Estimated Due Date from Last Period',
    intro: 'Enter the first day of your last menstrual period. Get your estimated due date and pregnancy milestones.',
    quickQuestion: 'How is the due date calculated?',
    quickAnswer: 'Due date = first day of last period + 280 days (40 weeks). This is Naegele\'s rule.',
    aboutHtml: '<h2>Naegele\'s rule</h2><p>Due date = LMP + 280 days. This assumes a 28-day cycle. Real due dates vary. An ultrasound is more accurate.</p><p>Always confirm with your doctor.</p>',
    howTo: [
      { name: 'Enter LMP', text: 'Pick the first day of your last period.' },
      { name: 'Read due date', text: 'See the estimated due date.' },
      { name: 'Check milestones', text: 'See trimester dates.' }
    ],
    faqs: [
      { q: 'Is it accurate?', a: 'It is an estimate. An ultrasound is more accurate.' },
      { q: 'What if my cycle is not 28 days?', a: 'The tool uses the standard 280 days. Adjust with your doctor.' },
      { q: 'Is my data saved?', a: 'No.' },
      { q: 'Should I see a doctor?', a: 'Yes. Always confirm dates with your healthcare provider.' }
    ],
    related: ['age-calculator', 'date-difference-calculator', 'calorie-tdee-calculator', 'bmi-calculator']
  },

  // ───────────────────────────── TEXT ─────────────────────────────
  {
    slug: 'case-converter',
    name: 'Case Converter',
    category: 'text',
    icon: 'text',
    tagline: 'Convert text to upper, lower, title and more.',
    seoTitle: 'Case Converter – Upper, Lower, Title Case',
    seoDescription: 'Free case converter. Convert text to uppercase, lowercase, title case, sentence case and more.',
    heroTitle: 'Case Converter',
    heroAccent: 'Upper, Lower, Title and Sentence Case',
    intro: 'Paste your text and pick a case. The tool converts it instantly.',
    quickQuestion: 'How do I change text case?',
    quickAnswer: 'Paste your text and choose upper, lower, title or sentence case.',
    aboutHtml: '<h2>Case types</h2><ul><li><strong>UPPER CASE</strong>: all letters capital.</li><li><strong>lower case</strong>: all letters small.</li><li><strong>Title Case</strong>: first letter of each word capital.</li><li><strong>Sentence case</strong>: first letter of each sentence capital.</li></ul>',
    howTo: [
      { name: 'Paste text', text: 'Type or paste your text.' },
      { name: 'Choose case', text: 'Pick upper, lower, title or sentence case.' },
      { name: 'Copy', text: 'Copy the converted text.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I convert many lines?', a: 'Yes.' },
      { q: 'Does it keep punctuation?', a: 'Yes.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['word-counter', 'text-diff-checker', 'lorem-ipsum-generator', 'base64-encoder']
  },
  {
    slug: 'text-diff-checker',
    name: 'Text Diff Checker',
    category: 'text',
    icon: 'text',
    tagline: 'Compare two texts and see differences.',
    seoTitle: 'Text Diff Checker – Compare Two Texts',
    seoDescription: 'Free text diff checker. Compare two texts and highlight added, removed and changed lines.',
    heroTitle: 'Text Diff Checker',
    heroAccent: 'Compare Two Texts Line by Line',
    intro: 'Paste the original text and the changed text. See the differences highlighted.',
    quickQuestion: 'How do I compare two texts?',
    quickAnswer: 'Paste both texts and press compare. Added, removed and changed lines are highlighted.',
    aboutHtml: '<h2>Text diff</h2><p>A diff shows what changed between two versions of text. Added lines are marked green, removed lines red.</p>',
    howTo: [
      { name: 'Paste original', text: 'Paste the original text.' },
      { name: 'Paste changed', text: 'Paste the changed text.' },
      { name: 'Compare', text: 'Press compare to see differences.' }
    ],
    faqs: [
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I compare code?', a: 'Yes. Paste any text or code.' },
      { q: 'Does it ignore case?', a: 'No. It compares exactly. Whitespace matters.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['case-converter', 'word-counter', 'lorem-ipsum-generator', 'json-formatter']
  },
  {
    slug: 'lorem-ipsum-generator',
    name: 'Lorem Ipsum Generator',
    category: 'text',
    icon: 'text',
    tagline: 'Generate placeholder Lorem Ipsum text.',
    seoTitle: 'Lorem Ipsum Generator – Placeholder Text',
    seoDescription: 'Free Lorem Ipsum generator. Generate placeholder text by paragraphs, sentences or words.',
    heroTitle: 'Lorem Ipsum Generator',
    heroAccent: 'Placeholder Text for Designs',
    intro: 'Choose how many paragraphs, sentences or words you need. Generate Lorem Ipsum placeholder text.',
    quickQuestion: 'What is Lorem Ipsum?',
    quickAnswer: 'Lorem Ipsum is placeholder text used in design and publishing. It has no meaning.',
    aboutHtml: '<h2>Lorem Ipsum</h2><p>Designers use Lorem Ipsum to fill space while the real text is being written. It keeps the focus on layout, not content.</p>',
    howTo: [
      { name: 'Choose type', text: 'Pick paragraphs, sentences or words.' },
      { name: 'Set count', text: 'Enter how many you need.' },
      { name: 'Generate', text: 'Press generate and copy the text.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Can I start with a specific sentence?', a: 'Yes. Tick the option to start with the classic Lorem Ipsum sentence.' },
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I copy the text?', a: 'Yes. Use the copy button.' }
    ],
    related: ['word-counter', 'case-converter', 'text-diff-checker', 'text-to-speech']
  },
  {
    slug: 'text-to-speech',
    name: 'Text to Speech Reader',
    category: 'text',
    icon: 'text',
    tagline: 'Read text aloud in your browser.',
    seoTitle: 'Text to Speech – Read Text Aloud Online',
    seoDescription: 'Free text to speech reader. Paste text and listen to it read aloud using your browser voices.',
    heroTitle: 'Text to Speech Reader',
    heroAccent: 'Read Text Aloud in Your Browser',
    intro: 'Paste your text, pick a voice and speed, and listen. Uses your browser built-in voices.',
    quickQuestion: 'How do I make my browser read text aloud?',
    quickAnswer: 'Paste your text, choose a voice and press play. The browser reads it aloud.',
    aboutHtml: '<h2>Text to speech</h2><p>This tool uses the Web Speech API built into modern browsers. Voice quality depends on your device and browser.</p>',
    howTo: [
      { name: 'Paste text', text: 'Type or paste the text to read.' },
      { name: 'Pick voice and speed', text: 'Choose a voice and adjust speed.' },
      { name: 'Play', text: 'Press play to listen.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Does it work offline?', a: 'Some voices need internet. Others work offline.' },
      { q: 'Can I download audio?', a: 'No. It plays in the browser only.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['word-counter', 'case-converter', 'lorem-ipsum-generator', 'text-diff-checker']
  },

  // ───────────────────────────── MEDIA ─────────────────────────────
  {
    slug: 'webcam-mic-tester',
    name: 'Online Webcam and Microphone Tester',
    category: 'media',
    noindex: true,
    icon: 'image',
    tagline: 'Test your webcam and microphone.',
    seoTitle: 'Webcam and Microphone Tester – Test Camera and Mic',
    seoDescription: 'Free online webcam and microphone tester. Check your camera and mic in your browser.',
    heroTitle: 'Online Webcam and Microphone Tester',
    heroAccent: 'Test Your Camera and Microphone',
    intro: 'Allow access to your camera and microphone. See yourself and the audio level. Nothing is recorded or uploaded.',
    quickQuestion: 'How do I test my webcam and mic?',
    quickAnswer: 'Press start and allow access. Your camera feed and audio level appear. Nothing is recorded.',
    aboutHtml: '<h2>Privacy</h2><p>The feed stays in your browser. Nothing is recorded or uploaded. Close the tab to stop access.</p>',
    howTo: [
      { name: 'Press start', text: 'Click start and allow camera and mic access.' },
      { name: 'Check video', text: 'See your camera feed.' },
      { name: 'Check audio', text: 'Speak and watch the audio meter.' }
    ],
    faqs: [
      { q: 'Is my video recorded?', a: 'No. Nothing is recorded or uploaded.' },
      { q: 'Does it work on mobile?', a: 'Yes, on supported browsers.' },
      { q: 'Why is access denied?', a: 'Check your browser permissions and that no other app is using the camera.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['screen-recorder', 'image-compressor', 'color-picker', 'qr-code-generator']
  },
  {
    slug: 'screen-recorder',
    name: 'Online Screen Recorder',
    category: 'media',
    noindex: true,
    icon: 'image',
    tagline: 'Record your screen in the browser.',
    seoTitle: 'Screen Recorder – Record Screen Online',
    seoDescription: 'Free online screen recorder. Record your screen, window or tab and download the video.',
    heroTitle: 'Online Screen Recorder',
    heroAccent: 'Record Your Screen in the Browser',
    intro: 'Pick what to record (screen, window or tab). Record and download the video. Everything runs in your browser.',
    quickQuestion: 'How do I record my screen?',
    quickAnswer: 'Press start, choose what to share, record, then stop and download the video.',
    aboutHtml: '<h2>Screen recording</h2><p>Uses the MediaRecorder API. The video is saved locally. Quality depends on your device.</p>',
    howTo: [
      { name: 'Press start', text: 'Click start and choose what to share.' },
      { name: 'Record', text: 'Record your actions.' },
      { name: 'Stop and download', text: 'Press stop and save the video.' }
    ],
    faqs: [
      { q: 'Is my video uploaded?', a: 'No. It is saved locally.' },
      { q: 'What format is the video?', a: 'Usually WebM. Convert if needed.' },
      { q: 'Does it record audio?', a: 'You can include tab or system audio if supported.' },
      { q: 'Is it free?', a: 'Yes.' }
    ],
    related: ['webcam-mic-tester', 'image-compressor', 'color-picker', 'qr-code-generator']
  },

  // ───────────────────────────── PRODUCTIVITY ─────────────────────────────
  {
    slug: 'pomodoro-timer',
    name: 'Pomodoro Timer and Online Stopwatch',
    category: 'productivity',
    icon: 'clock',
    popular: true,
    tagline: 'Pomodoro timer and stopwatch.',
    seoTitle: 'Pomodoro Timer – Online Stopwatch and Timer',
    seoDescription: 'Free Pomodoro timer and online stopwatch. Focus sessions with short breaks to keep your study on track.',
    heroTitle: 'Pomodoro Timer and Online Stopwatch',
    heroAccent: 'Focus Timer with Breaks',
    intro: 'Use the Pomodoro timer for focus sessions, or the stopwatch for timing tasks.',
    quickQuestion: 'What is the Pomodoro technique?',
    quickAnswer: 'Work 25 minutes, then take a 5-minute break. After 4 sessions, take a longer break.',
    aboutHtml: '<h2>Pomodoro technique</h2><p>25 minutes of focus, 5 minutes of break. Repeat. After 4 cycles, take a 15 to 30 minute break.</p>',
    howTo: [
      { name: 'Choose mode', text: 'Pick Pomodoro or stopwatch.' },
      { name: 'Start', text: 'Press start.' },
      { name: 'Track sessions', text: 'Count completed focus sessions.' }
    ],
    faqs: [
      { q: 'Can I change durations?', a: 'Yes. Set your own focus and break lengths.' },
      { q: 'Does it notify me?', a: 'Yes. A sound plays when a session ends.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Does it work offline?', a: 'Yes.' }
    ],
    related: ['typing-speed-test', 'random-number-spinner', 'study-time-calculator', 'age-calculator']
  },
  {
    slug: 'random-number-spinner',
    name: 'Random Number and Wheel Spinner',
    category: 'productivity',
    icon: 'target',
    tagline: 'Random numbers and a spinning wheel.',
    seoTitle: 'Random Number Generator – Wheel Spinner',
    seoDescription: 'Free random number generator and wheel spinner. Pick a random number or spin a wheel.',
    heroTitle: 'Random Number and Wheel Spinner',
    heroAccent: 'Random Picks and a Spinning Wheel',
    intro: 'Generate a random number in a range, or add options to a wheel and spin it.',
    quickQuestion: 'How do I pick a random number?',
    quickAnswer: 'Set a min and max and press generate. For the wheel, add options and spin.',
    aboutHtml: '<h2>Random picks</h2><p>Uses secure random numbers. Great for raffles, decisions and classroom activities.</p>',
    howTo: [
      { name: 'Choose mode', text: 'Pick random number or wheel.' },
      { name: 'Set range or options', text: 'Enter min and max, or add wheel options.' },
      { name: 'Spin or generate', text: 'Press generate or spin.' }
    ],
    faqs: [
      { q: 'Is it fair?', a: 'Yes. It uses secure random numbers.' },
      { q: 'Can I add many wheel options?', a: 'Yes.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['pomodoro-timer', 'typing-speed-test', 'password-generator', 'uuid-generator']
  },
  {
    slug: 'typing-speed-test',
    name: 'Typing Speed Test',
    category: 'productivity',
    icon: 'text',
    tagline: 'Measure your typing speed in WPM.',
    seoTitle: 'Typing Speed Test – Measure WPM',
    seoDescription: 'Free typing speed test. Measure your words per minute and accuracy for school and computer exams.',
    heroTitle: 'Typing Speed Test',
    heroAccent: 'Measure Your Typing Speed in WPM',
    intro: 'Type the given passage as fast and accurately as you can. Get your WPM and accuracy.',
    quickQuestion: 'How is typing speed measured?',
    quickAnswer: 'WPM = (characters typed ÷ 5) ÷ minutes. Accuracy = correct characters ÷ total × 100.',
    aboutHtml: '<h2>Typing speed</h2><p>WPM counts words as 5 characters. Accuracy is the percentage of correct keystrokes.</p>',
    howTo: [
      { name: 'Start typing', text: 'Begin typing the passage.' },
      { name: 'Finish', text: 'Complete the passage or let the timer end.' },
      { name: 'See results', text: 'Get WPM and accuracy.' }
    ],
    faqs: [
      { q: 'What is a good WPM?', a: '40 WPM is average. 60+ is good. 80+ is fast.' },
      { q: 'Does it correct errors?', a: 'No. Type the passage as given.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['pomodoro-timer', 'random-number-spinner', 'word-counter', 'case-converter']
  },
  {
    slug: 'internet-speed-test',
    name: 'Internet Speed Test',
    category: 'productivity',
    noindex: true,
    icon: 'chart',
    tagline: 'Test your download and upload speed.',
    seoTitle: 'Internet Speed Test – Download and Upload',
    seoDescription: 'Free internet speed test. Measure download, upload and ping in your browser.',
    heroTitle: 'Internet Speed Test',
    heroAccent: 'Download, Upload and Ping',
    intro: 'Press start to measure your download speed, upload speed and ping.',
    quickQuestion: 'How does a speed test work?',
    quickAnswer: 'It downloads and uploads small files and measures how long they take. Ping measures latency.',
    aboutHtml: '<h2>Speed test</h2><p>Results vary by server distance, network load and device. Run it a few times for a fair reading.</p>',
    howTo: [
      { name: 'Press start', text: 'Click start to begin the test.' },
      { name: 'Wait', text: 'The test runs download, upload and ping.' },
      { name: 'Read results', text: 'See download, upload and ping.' }
    ],
    faqs: [
      { q: 'Is it accurate?', a: 'It is an estimate. Results vary by server and network.' },
      { q: 'Does it use data?', a: 'Yes. It downloads and uploads test data.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Is my data uploaded?', a: 'Only test data is exchanged. No personal data.' }
    ],
    related: ['pomodoro-timer', 'typing-speed-test', 'random-number-spinner', 'webcam-mic-tester']
  },

  // ───────────────────────────── CONVERTERS (extra) ─────────────────────────────
  {
    slug: 'imperial-metric-converter',
    name: 'Imperial to Metric Unit Converter',
    category: 'convert',
    icon: 'ruler',
    tagline: 'Convert inches, feet, pounds, gallons and more.',
    seoTitle: 'Imperial to Metric Converter – Inches, Feet, Pounds',
    seoDescription: 'Free imperial to metric converter. Convert inches, feet, pounds, gallons, miles and Fahrenheit.',
    heroTitle: 'Imperial to Metric Unit Converter',
    heroAccent: 'Inches, Feet, Pounds, Gallons and Miles',
    intro: 'Convert between imperial and metric units for length, mass, volume and temperature.',
    quickQuestion: 'How do I convert inches to cm?',
    quickAnswer: '1 inch = 2.54 cm. Multiply inches by 2.54 to get centimetres.',
    aboutHtml: '<h2>Common conversions</h2><ul><li>1 inch = 2.54 cm</li><li>1 foot = 30.48 cm</li><li>1 mile = 1.609 km</li><li>1 pound = 0.4536 kg</li><li>1 gallon (US) = 3.785 L</li></ul>',
    howTo: [
      { name: 'Choose units', text: 'Pick the from and to units.' },
      { name: 'Enter value', text: 'Type the value to convert.' },
      { name: 'Read result', text: 'See the converted value.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Does it convert temperature?', a: 'Yes. Use the temperature converter for detailed work.' },
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I convert many units?', a: 'Yes. Pick any pair.' }
    ],
    related: ['unit-converter', 'temperature-converter', 'time-zone-converter', 'bmi-calculator']
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    category: 'convert',
    icon: 'ruler',
    tagline: 'Convert Celsius, Fahrenheit and Kelvin.',
    seoTitle: 'Temperature Converter – Celsius, Fahrenheit, Kelvin',
    seoDescription: 'Free temperature converter. Convert between Celsius, Fahrenheit and Kelvin.',
    heroTitle: 'Temperature Converter',
    heroAccent: 'Celsius, Fahrenheit and Kelvin',
    intro: 'Enter a temperature and convert between Celsius, Fahrenheit and Kelvin.',
    quickQuestion: 'How do I convert Celsius to Fahrenheit?',
    quickAnswer: 'F = C × 9/5 + 32. Example: 37 °C = 37 × 9/5 + 32 = 98.6 °F.',
    aboutHtml: '<h2>Temperature formulas</h2><ul><li>F = C × 9/5 + 32</li><li>C = (F − 32) × 5/9</li><li>K = C + 273.15</li></ul>',
    howTo: [
      { name: 'Enter temperature', text: 'Type the temperature value.' },
      { name: 'Choose units', text: 'Pick from and to units.' },
      { name: 'Read result', text: 'See the converted temperature.' }
    ],
    faqs: [
      { q: 'What is absolute zero?', a: '0 Kelvin, or −273.15 °C.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I convert many values?', a: 'Yes.' }
    ],
    related: ['imperial-metric-converter', 'unit-converter', 'time-zone-converter', 'bmi-calculator']
  },
  {
    slug: 'time-zone-converter',
    name: 'Time Zone Converter',
    category: 'convert',
    icon: 'clock',
    tagline: 'Convert time between time zones.',
    seoTitle: 'Time Zone Converter – Convert Time Between Zones',
    seoDescription: 'Free time zone converter. Convert a time from one time zone to another.',
    heroTitle: 'Time Zone Converter',
    heroAccent: 'Convert Time Between Time Zones',
    intro: 'Pick a time and two time zones. See the converted time.',
    quickQuestion: 'How do I convert time zones?',
    quickAnswer: 'Enter the time and pick the from and to time zones. The tool shows the converted time using your browser time zone data.',
    aboutHtml: '<h2>Time zones</h2><p>Time zones are based on UTC offsets. This tool uses your browser\'s built-in time zone database (Intl API).</p>',
    howTo: [
      { name: 'Enter time', text: 'Type the time to convert.' },
      { name: 'Pick zones', text: 'Choose from and to time zones.' },
      { name: 'Read result', text: 'See the converted time.' }
    ],
    faqs: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Does it handle DST?', a: 'Yes, where supported by your browser.' },
      { q: 'Is my data uploaded?', a: 'No.' },
      { q: 'Can I convert dates too?', a: 'Yes. Pick a date as well.' }
    ],
    related: ['date-difference-calculator', 'age-calculator', 'imperial-metric-converter', 'temperature-converter']
  },
  {
    slug: 'final-exam-grade-calculator',
    name: 'Final Exam Grade Calculator',
    category: 'exam',
    icon: 'target',
    tagline: 'What grade do you need on the final exam?',
    seoTitle: 'Final Exam Grade Calculator – What Do I Need on the Final?',
    seoDescription: 'Free final exam grade calculator. Enter current grade and weight to find the score you need on the final.',
    heroTitle: 'Final Exam Grade Calculator',
    heroAccent: 'What Grade Do You Need on the Final?',
    intro: 'Enter your current grade, the final exam weight and your target grade. See the score you need on the final.',
    quickQuestion: 'How do I calculate the grade I need on the final?',
    quickAnswer: 'Needed = (target − current × (1 − weight)) ÷ weight. Example: current 70%, final weight 40%, target 75% → needed = (75 − 70×0.6) ÷ 0.4 = 82.5%.',
    aboutHtml: '<h2>Formula</h2><p>Needed final score = (target grade − current grade × (1 − final weight)) ÷ final weight.</p><p>If the needed score is above 100%, the target is not possible.</p>',
    howTo: [
      { name: 'Enter current grade', text: 'Type your current grade in percent.' },
      { name: 'Enter final weight', text: 'Type the final exam weight in percent.' },
      { name: 'Enter target grade', text: 'Type the grade you want.' },
      { name: 'Read result', text: 'See the score needed on the final.' }
    ],
    faqs: [
      { q: 'What if I need more than 100%?', a: 'Then the target grade is not possible with this final exam.' },
      { q: 'Can I use points instead of percent?', a: 'Yes, as long as all values use the same scale.' },
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Is my data uploaded?', a: 'No.' }
    ],
    related: ['required-marks-calculator', 'exam-percentage-calculator', 'gpa-calculator', 'percentage-calculator']
  }
];

export const TOOL_MAP: Record<string, Tool> = Object.fromEntries(TOOLS.map((t) => [t.slug, t]));

export const POPULAR_TOOLS: Tool[] = TOOLS.filter((t) => t.popular);

export function getTool(slug: string): Tool | undefined {
  return TOOL_MAP[slug];
}

export function toolUrl(slug: string): string {
  return `/tools/${slug}/`;
}

export function toolsByCategory(category: ToolCategory): Tool[] {
  return TOOLS.filter((t) => t.category === category);
}

export function relatedTools(tool: Tool): Tool[] {
  return tool.related
    .map((slug) => TOOL_MAP[slug])
    .filter((t): t is Tool => Boolean(t));
}
