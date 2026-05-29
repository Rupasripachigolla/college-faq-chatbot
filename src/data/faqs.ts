export type Category =
  | "Admissions"
  | "Courses"
  | "Fee Structure"
  | "Examinations"
  | "Academic Procedures"
  | "Library"
  | "Hostel"
  | "Placements"
  | "Facilities"
  | "Contact";

export interface FAQ {
  id: string;
  category: Category;
  question: string;
  answer: string;
  question_te?: string;
  answer_te?: string;
}

export const SEED_FAQS: FAQ[] = [
  // Admissions (12)
  { id: "a1", category: "Admissions", question: "How can I apply for admission?", answer: "Visit the official admissions portal, fill the online application, upload required documents, and pay the application fee.", question_te: "ప్రవేశం కోసం ఎలా దరఖాస్తు చేయాలి?", answer_te: "అధికారిక ప్రవేశ పోర్టల్‌లో ఆన్‌లైన్ దరఖాస్తు పూరించి, పత్రాలను అప్‌లోడ్ చేసి, ఫీజు చెల్లించండి." },
  { id: "a2", category: "Admissions", question: "What are the eligibility criteria for B.Tech?", answer: "10+2 with Physics, Chemistry, Mathematics and a valid EAMCET / JEE Main rank." },
  { id: "a3", category: "Admissions", question: "When does admission start?", answer: "Admissions usually open in June and close by August. Exact dates are announced on the website." },
  { id: "a4", category: "Admissions", question: "What documents are required for admission?", answer: "10th & 12th marksheets, transfer certificate, conduct certificate, Aadhaar, caste/income certificates (if applicable), passport size photos." },
  { id: "a5", category: "Admissions", question: "Is there a management quota?", answer: "Yes, a limited number of management quota seats are available. Contact the admissions office for details." },
  { id: "a6", category: "Admissions", question: "Do you accept lateral entry?", answer: "Yes, lateral entry into 2nd year B.Tech is offered to diploma holders through ECET." },
  { id: "a7", category: "Admissions", question: "Is there an entrance test conducted by the college?", answer: "No separate test. Admission is based on EAMCET / JEE Main / ECET / ICET ranks." },
  { id: "a8", category: "Admissions", question: "How can NRI students apply?", answer: "NRI applicants can apply through the NRI quota portal with passport, visa and academic transcripts." },
  { id: "a9", category: "Admissions", question: "What is the application fee?", answer: "The application fee is ₹500 for general and ₹250 for SC/ST candidates." },
  { id: "a10", category: "Admissions", question: "How do I check my admission status?", answer: "Log in to the admissions portal with your application number to check status in real time." },
  { id: "a11", category: "Admissions", question: "Can I change my branch after admission?", answer: "Branch change is permitted at the end of the first year based on CGPA and seat availability." },
  { id: "a12", category: "Admissions", question: "Is there a spot admission round?", answer: "Yes, spot admissions are conducted for vacant seats after the final counselling round." },

  // Courses (10)
  { id: "c1", category: "Courses", question: "What courses are offered?", answer: "We offer B.Tech, M.Tech, MBA, MCA and Ph.D programs across 8 departments." },
  { id: "c2", category: "Courses", question: "Which engineering branches are available?", answer: "CSE, ECE, EEE, Mechanical, Civil, AI & ML, Data Science, and IoT." },
  { id: "c3", category: "Courses", question: "Is there a course on Artificial Intelligence?", answer: "Yes, a dedicated B.Tech in AI & Machine Learning is offered with 60 seats." },
  { id: "c4", category: "Courses", question: "What is the duration of B.Tech?", answer: "B.Tech is a 4-year (8 semester) full-time program." },
  { id: "c5", category: "Courses", question: "Do you offer part-time programs?", answer: "Yes, part-time M.Tech programs are available for working professionals on weekends." },
  { id: "c6", category: "Courses", question: "What is the medium of instruction?", answer: "English is the medium of instruction for all programs." },
  { id: "c7", category: "Courses", question: "Are online courses offered?", answer: "Selected certification courses are offered online via the LMS portal." },
  { id: "c8", category: "Courses", question: "Do you offer MBA?", answer: "Yes, a 2-year full-time MBA with specializations in Finance, Marketing, HR, and Analytics." },
  { id: "c9", category: "Courses", question: "Is there a Ph.D program?", answer: "Yes, Ph.D is offered in all major departments under JNTU affiliation." },
  { id: "c10", category: "Courses", question: "Are internships part of the curriculum?", answer: "Yes, a mandatory 6-month internship is included in the final year." },

  // Fee Structure (10)
  { id: "f1", category: "Fee Structure", question: "What is the B.Tech fee per year?", answer: "₹95,000 per year for convener quota; ₹1,80,000 for management quota." },
  { id: "f2", category: "Fee Structure", question: "What is the M.Tech fee?", answer: "₹70,000 per year for M.Tech across all specializations." },
  { id: "f3", category: "Fee Structure", question: "How can I pay the fee?", answer: "Fees can be paid online via the student portal using UPI, net banking, or credit/debit card." },
  { id: "f4", category: "Fee Structure", question: "Is there a fee concession?", answer: "Yes, government fee reimbursement is available for eligible SC/ST/BC/EBC students." },
  { id: "f5", category: "Fee Structure", question: "Are there scholarships?", answer: "Merit scholarships up to 100% tuition are awarded to top-ranking students each semester." },
  { id: "f6", category: "Fee Structure", question: "What is the MBA fee?", answer: "₹85,000 per year for MBA program." },
  { id: "f7", category: "Fee Structure", question: "Is there an installment option?", answer: "Yes, fees can be paid in two installments per academic year." },
  { id: "f8", category: "Fee Structure", question: "What is the refund policy?", answer: "Refunds follow AICTE norms. Cancellation before course start gets a full refund minus ₹1000 processing fee." },
  { id: "f9", category: "Fee Structure", question: "Is hostel fee included in tuition?", answer: "No, hostel and mess fees are separate from tuition fees." },
  { id: "f10", category: "Fee Structure", question: "Are there exam fees?", answer: "Yes, semester exam fees of ₹1500 are charged by the affiliating university." },

  // Examinations (10)
  { id: "e1", category: "Examinations", question: "When are semester exams held?", answer: "End-semester exams are held in November/December and April/May." },
  { id: "e2", category: "Examinations", question: "How do I check my results?", answer: "Results are published on the university website and the student portal." },
  { id: "e3", category: "Examinations", question: "What is the passing criteria?", answer: "Minimum 40% in internal + external and 50% aggregate per subject." },
  { id: "e4", category: "Examinations", question: "How do I apply for revaluation?", answer: "Submit a revaluation request through the exam portal within 7 days of result publication." },
  { id: "e5", category: "Examinations", question: "What is the attendance requirement?", answer: "75% attendance is mandatory to appear for end-semester exams." },
  { id: "e6", category: "Examinations", question: "Are supplementary exams conducted?", answer: "Yes, supplementary exams are held within 4 weeks of regular result declaration." },
  { id: "e7", category: "Examinations", question: "How is internal assessment calculated?", answer: "30 marks from two mid exams + 10 marks from assignments and attendance." },
  { id: "e8", category: "Examinations", question: "Can I get a transcript?", answer: "Yes, official transcripts can be requested from the examination branch with a ₹500 fee." },
  { id: "e9", category: "Examinations", question: "When is the academic calendar published?", answer: "The academic calendar is released before the start of each academic year on the website." },
  { id: "e10", category: "Examinations", question: "What is the grading system?", answer: "A 10-point CGPA system as per JNTU regulations." },

  // Academic Procedures (10)
  { id: "p1", category: "Academic Procedures", question: "How do I get a bonafide certificate?", answer: "Apply via the student portal; the certificate is issued within 2 working days." },
  { id: "p2", category: "Academic Procedures", question: "What is the procedure for course registration?", answer: "Log in to the academic portal at the start of each semester and select your electives." },
  { id: "p3", category: "Academic Procedures", question: "How do I apply for leave?", answer: "Submit a leave application through the mentor and HOD for approval." },
  { id: "p4", category: "Academic Procedures", question: "How can I get a duplicate ID card?", answer: "Apply at the administrative office with a ₹100 fee and a passport photo." },
  { id: "p5", category: "Academic Procedures", question: "What is the migration certificate process?", answer: "Apply through the exam branch after course completion; issued within 15 days." },
  { id: "p6", category: "Academic Procedures", question: "How to get a transfer certificate?", answer: "Submit a TC request along with a no-dues clearance form to the principal's office." },
  { id: "p7", category: "Academic Procedures", question: "Can I take a semester break?", answer: "Yes, with HOD and principal approval. Maximum 2 semester break allowed." },
  { id: "p8", category: "Academic Procedures", question: "What is the elective change policy?", answer: "Electives can be changed within the first 7 days of the semester." },
  { id: "p9", category: "Academic Procedures", question: "How are mentors assigned?", answer: "Each student is assigned a faculty mentor at the start of the program." },
  { id: "p10", category: "Academic Procedures", question: "How do I access course materials?", answer: "All course materials are uploaded to the LMS portal accessible via student login." },

  // Library (10)
  { id: "l1", category: "Library", question: "What are the library timings?", answer: "Library is open from 8 AM to 9 PM on weekdays and 9 AM to 5 PM on weekends." },
  { id: "l2", category: "Library", question: "How many books can I borrow?", answer: "Undergraduates can borrow 4 books and postgraduates 6 books at a time." },
  { id: "l3", category: "Library", question: "What is the borrowing duration?", answer: "Books can be borrowed for 14 days and renewed once if not reserved." },
  { id: "l4", category: "Library", question: "Is there a digital library?", answer: "Yes, access to IEEE, Springer, Elsevier and DELNET is provided via the digital library." },
  { id: "l5", category: "Library", question: "What is the fine for late return?", answer: "₹2 per day per book after the due date." },
  { id: "l6", category: "Library", question: "Can alumni use the library?", answer: "Yes, alumni can register and use the library with a nominal annual fee." },
  { id: "l7", category: "Library", question: "Is Wi-Fi available in the library?", answer: "Yes, high-speed Wi-Fi is available across the library." },
  { id: "l8", category: "Library", question: "How do I reserve a book?", answer: "Log in to the library portal and click 'Reserve' next to the book." },
  { id: "l9", category: "Library", question: "Are there discussion rooms?", answer: "Yes, 4 group discussion rooms are available on prior booking." },
  { id: "l10", category: "Library", question: "Can I access e-books from home?", answer: "Yes, remote access via institutional login is available for all e-resources." },

  // Hostel (10)
  { id: "h1", category: "Hostel", question: "Is hostel accommodation available?", answer: "Yes, separate hostels for boys and girls with capacity of 1500+ students." },
  { id: "h2", category: "Hostel", question: "What is the hostel fee?", answer: "Hostel + mess fee is ₹85,000 per year for AC and ₹65,000 for non-AC rooms." },
  { id: "h3", category: "Hostel", question: "What facilities are in the hostel?", answer: "24x7 security, Wi-Fi, laundry, gym, recreation rooms, and hot water." },
  { id: "h4", category: "Hostel", question: "Is mess vegetarian or non-vegetarian?", answer: "Both vegetarian and non-vegetarian options are served daily." },
  { id: "h5", category: "Hostel", question: "What are the hostel timings?", answer: "Hostel gates close at 9:30 PM for undergraduates and 10:30 PM for postgraduates." },
  { id: "h6", category: "Hostel", question: "Can parents visit the hostel?", answer: "Yes, parents can visit during 10 AM – 6 PM with prior intimation to the warden." },
  { id: "h7", category: "Hostel", question: "How do I apply for a hostel room?", answer: "Apply through the student portal after admission confirmation." },
  { id: "h8", category: "Hostel", question: "Is medical assistance available?", answer: "Yes, an on-campus health center with a doctor and 24x7 ambulance is available." },
  { id: "h9", category: "Hostel", question: "Are AC rooms available?", answer: "Yes, AC rooms are available on a first-come, first-served basis." },
  { id: "h10", category: "Hostel", question: "Is there a hostel for international students?", answer: "Yes, a dedicated international hostel block with modern amenities is available." },

  // Placements (10)
  { id: "pl1", category: "Placements", question: "What is the placement record?", answer: "92% placement record in 2024 with 250+ companies visiting campus." },
  { id: "pl2", category: "Placements", question: "What is the highest package offered?", answer: "Highest package is ₹52 LPA offered by a top tech MNC." },
  { id: "pl3", category: "Placements", question: "What is the average package?", answer: "Average package is ₹6.5 LPA across all branches." },
  { id: "pl4", category: "Placements", question: "Which companies visit campus?", answer: "Microsoft, Amazon, Google, Infosys, TCS, Wipro, Cognizant, Accenture, and more." },
  { id: "pl5", category: "Placements", question: "Is there a training program?", answer: "Yes, dedicated aptitude, coding and soft-skills training from 2nd year onwards." },
  { id: "pl6", category: "Placements", question: "When do placements start?", answer: "Campus placements begin in August of the final year." },
  { id: "pl7", category: "Placements", question: "Are internships offered with stipend?", answer: "Yes, most companies offer paid internships ranging from ₹15,000 to ₹80,000 per month." },
  { id: "pl8", category: "Placements", question: "Is there a placement cell?", answer: "Yes, a dedicated Training & Placement Cell coordinates all recruitment activities." },
  { id: "pl9", category: "Placements", question: "Are off-campus drives supported?", answer: "Yes, the placement cell shares off-campus opportunities and provides referrals." },
  { id: "pl10", category: "Placements", question: "Can I do higher studies after B.Tech?", answer: "Yes, dedicated GRE/GATE/CAT coaching is available for higher studies aspirants." },

  // Facilities (10)
  { id: "fa1", category: "Facilities", question: "Is Wi-Fi available on campus?", answer: "Yes, the entire campus is covered with 1 Gbps high-speed Wi-Fi." },
  { id: "fa2", category: "Facilities", question: "Are sports facilities available?", answer: "Cricket, football, basketball, volleyball courts, indoor sports and a gym are available." },
  { id: "fa3", category: "Facilities", question: "Is transport provided?", answer: "Yes, college buses run on 25+ routes across the city." },
  { id: "fa4", category: "Facilities", question: "Is there a canteen?", answer: "Yes, multiple canteens and food courts serve breakfast, lunch and snacks." },
  { id: "fa5", category: "Facilities", question: "Is there an ATM on campus?", answer: "Yes, SBI and HDFC ATMs are available on campus." },
  { id: "fa6", category: "Facilities", question: "Are there research labs?", answer: "30+ research labs including AI, IoT, Robotics, and Cybersecurity labs." },
  { id: "fa7", category: "Facilities", question: "Is there a stationery shop?", answer: "Yes, a stationery and printing shop is available on campus." },
  { id: "fa8", category: "Facilities", question: "Are there clubs and societies?", answer: "20+ student clubs including coding, robotics, music, dance, and literary clubs." },
  { id: "fa9", category: "Facilities", question: "Is there an auditorium?", answer: "Yes, a 1500-seat AC auditorium and two seminar halls are available." },
  { id: "fa10", category: "Facilities", question: "Is the campus disabled-friendly?", answer: "Yes, ramps, elevators and accessible restrooms are provided throughout the campus." },

  // Contact (10)
  { id: "co1", category: "Contact", question: "What is the college address?", answer: "ABC Engineering College, NH-44, Hyderabad, Telangana – 500075." },
  { id: "co2", category: "Contact", question: "What is the admissions contact number?", answer: "Admissions: +91 98765 43210 (9 AM – 6 PM, Mon–Sat)." },
  { id: "co3", category: "Contact", question: "What is the official email?", answer: "Email: info@abccollege.edu.in" },
  { id: "co4", category: "Contact", question: "How can I contact the principal?", answer: "Principal's office: +91 98765 43200, principal@abccollege.edu.in" },
  { id: "co5", category: "Contact", question: "Where is the placement cell located?", answer: "Block B, Ground Floor. Email: placements@abccollege.edu.in" },
  { id: "co6", category: "Contact", question: "How do I reach the campus?", answer: "Campus is 12 km from Secunderabad station. College buses and metro are available." },
  { id: "co7", category: "Contact", question: "Is there a helpline for parents?", answer: "Yes, parents helpline: +91 98765 43222 available 24x7." },
  { id: "co8", category: "Contact", question: "What are the office hours?", answer: "Administrative office: 9 AM – 5 PM, Monday to Saturday." },
  { id: "co9", category: "Contact", question: "How to contact hostel warden?", answer: "Boys hostel: +91 98765 43230 | Girls hostel: +91 98765 43231" },
  { id: "co10", category: "Contact", question: "Social media handles?", answer: "Follow us on Instagram, LinkedIn, YouTube and Twitter @ABCCollege." },
];

export const CATEGORIES: Category[] = [
  "Admissions", "Courses", "Fee Structure", "Examinations",
  "Academic Procedures", "Library", "Hostel", "Placements",
  "Facilities", "Contact",
];
