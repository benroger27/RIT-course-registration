// Course data with meeting times and days
const courseData = {
  "courses": [
    {
      "id": "ACCT-110", "courseCode": "ACCT-110", "title": "Financial Accounting",
      "department": "Accounting", "credits": 3,
      "description": "An introduction to financial reporting for corporations. Topics include the accounting cycle, financial statements, revenue recognition, and analysis of financial performance.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 100,
      "meetingDays": "MWF", "startTime": "09:00", "endTime": "09:50", "room": "BUS-2110"
    },
    {
      "id": "ACCT-210", "courseCode": "ACCT-210", "title": "Managerial Accounting",
      "department": "Accounting", "credits": 3,
      "description": "Introduction to the use of accounting information by managers. Explores cost accounting, budgeting, performance evaluation, and strategic decision making.",
      "prerequisites": ["ACCT-110"], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "TR", "startTime": "11:00", "endTime": "12:15", "room": "BUS-2115"
    },
    {
      "id": "ACCT-305", "courseCode": "ACCT-305", "title": "The Accounting Profession",
      "department": "Accounting", "credits": 3,
      "description": "Examination of the accounting profession including ethics, professional standards, career paths, and contemporary issues facing accountants.",
      "prerequisites": ["ACCT-110"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "13:00", "endTime": "13:50", "room": "BUS-3210"
    },
    {
      "id": "ACCT-360", "courseCode": "ACCT-360", "title": "Intermediate Financial Accounting I",
      "department": "Accounting", "credits": 3,
      "description": "In-depth study of financial reporting standards, including revenue recognition, cash and receivables, inventory, and property, plant, and equipment.",
      "prerequisites": ["ACCT-210"], "terms": ["Fall"], "level": 300,
      "meetingDays": "TR", "startTime": "14:00", "endTime": "15:15", "room": "BUS-3215"
    },
    {
      "id": "ACCT-365", "courseCode": "ACCT-365", "title": "Intermediate Financial Accounting II",
      "department": "Accounting", "credits": 3,
      "description": "Continuation of ACCT-360 covering long-term liabilities, stockholders' equity, earnings per share, and statement of cash flows.",
      "prerequisites": ["ACCT-360"], "terms": ["Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "09:30", "endTime": "10:45", "room": "BUS-3220"
    },
    {
      "id": "ACCT-420", "courseCode": "ACCT-420", "title": "Personal and Small Business Taxation",
      "department": "Accounting", "credits": 3,
      "description": "Federal income taxation of individuals and small businesses including sole proprietorships, partnerships, and S corporations.",
      "prerequisites": ["ACCT-210"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "MWF", "startTime": "14:00", "endTime": "14:50", "room": "BUS-4110"
    },
    {
      "id": "ACCT-430", "courseCode": "ACCT-430", "title": "Cost Accounting",
      "department": "Accounting", "credits": 3,
      "description": "Advanced study of cost systems, cost behavior analysis, budgeting, variance analysis, and performance measurement.",
      "prerequisites": ["ACCT-210"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "TR", "startTime": "15:30", "endTime": "16:45", "room": "BUS-4115"
    },
    {
      "id": "MGMT-101", "courseCode": "MGMT-101", "title": "Business 1: Introduction to Business",
      "department": "Management", "credits": 3,
      "description": "Introduction to business communication, planning, and analysis. Develops foundational skills for business professionals.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 100,
      "meetingDays": "MWF", "startTime": "10:00", "endTime": "10:50", "room": "BUS-1105"
    },
    {
      "id": "MGMT-102", "courseCode": "MGMT-102", "title": "Business 2: Business Planning and Professional Development",
      "department": "Management", "credits": 3,
      "description": "Continuation of MGMT-101 focusing on business planning, professional development, and career readiness.",
      "prerequisites": ["MGMT-101"], "terms": ["Fall", "Spring"], "level": 100,
      "meetingDays": "TR", "startTime": "12:30", "endTime": "13:45", "room": "BUS-1110"
    },
    {
      "id": "MGMT-215", "courseCode": "MGMT-215", "title": "Organizational Behavior",
      "department": "Management", "credits": 3,
      "description": "Study of individual and group behavior in organizations. Topics include motivation, leadership, team dynamics, and organizational culture.",
      "prerequisites": [], "terms": ["Fall", "Spring", "Summer"], "level": 200,
      "meetingDays": "MWF", "startTime": "11:00", "endTime": "11:50", "room": "BUS-2205"
    },
    {
      "id": "MGMT-360", "courseCode": "MGMT-360", "title": "Digital Entrepreneurship",
      "department": "Management", "credits": 3,
      "description": "Explores entrepreneurship in the digital age, including business model innovation, lean startup methodologies, and digital venture creation.",
      "prerequisites": ["MGMT-101"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "14:00", "endTime": "15:15", "room": "BUS-3305"
    },
    {
      "id": "MGMT-560", "courseCode": "MGMT-560", "title": "Strategic Management",
      "department": "Management", "credits": 3,
      "description": "Capstone course integrating functional areas of business. Develops skills in strategic analysis, planning, and implementation.",
      "prerequisites": ["MGMT-215", "MKTG-230", "FINC-220"], "terms": ["Fall", "Spring"], "level": 500,
      "meetingDays": "W", "startTime": "18:00", "endTime": "20:45", "room": "BUS-5105"
    },
    {
      "id": "MGIS-130", "courseCode": "MGIS-130", "title": "Information Systems & Technology",
      "department": "Management Information Systems", "credits": 3,
      "description": "Introduction to management information systems including systems thinking, data management, business processes, and the role of technology in organizations.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 100,
      "meetingDays": "MWF", "startTime": "12:00", "endTime": "12:50", "room": "GOL-2560"
    },
    {
      "id": "MGIS-230", "courseCode": "MGIS-230", "title": "Database Design and Applications",
      "department": "Management Information Systems", "credits": 3,
      "description": "Introduction to database concepts, design, and SQL. Students learn to design, implement, and query relational databases.",
      "prerequisites": ["MGIS-130"], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "TR", "startTime": "09:30", "endTime": "10:45", "room": "GOL-2565"
    },
    {
      "id": "MGIS-340", "courseCode": "MGIS-340", "title": "Emerging Business Technologies",
      "department": "Management Information Systems", "credits": 3,
      "description": "Examination of cutting-edge technologies and their business applications including AI, blockchain, IoT, and cloud computing.",
      "prerequisites": ["MGIS-130"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "15:00", "endTime": "15:50", "room": "GOL-3560"
    },
    {
      "id": "MGIS-360", "courseCode": "MGIS-360", "title": "Building a Web Business",
      "department": "Management Information Systems", "credits": 3,
      "description": "Development of e-commerce and web-based business applications. Covers web technologies, online business models, and digital marketing.",
      "prerequisites": ["MGIS-130"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "11:00", "endTime": "12:15", "room": "GOL-3565"
    },
    {
      "id": "MGIS-425", "courseCode": "MGIS-425", "title": "Systems Analysis and Design",
      "department": "Management Information Systems", "credits": 3,
      "description": "Methods for analyzing business requirements and designing information systems. Covers SDLC, agile methodologies, and system modeling.",
      "prerequisites": ["MGIS-230"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "MW", "startTime": "17:00", "endTime": "18:15", "room": "GOL-4560"
    },
    {
      "id": "MKTG-230", "courseCode": "MKTG-230", "title": "Principles of Marketing",
      "department": "Marketing", "credits": 3,
      "description": "Introduction to marketing concepts including market research, consumer behavior, segmentation, targeting, positioning, and the marketing mix.",
      "prerequisites": [], "terms": ["Fall", "Spring", "Summer"], "level": 200,
      "meetingDays": "MWF", "startTime": "09:00", "endTime": "09:50", "room": "BUS-2310"
    },
    {
      "id": "MKTG-310", "courseCode": "MKTG-310", "title": "Marketing Research",
      "department": "Marketing", "credits": 3,
      "description": "Methods for gathering and analyzing marketing data. Covers research design, sampling, data collection, and statistical analysis.",
      "prerequisites": ["MKTG-230", "STAT-145"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "12:30", "endTime": "13:45", "room": "BUS-3310"
    },
    {
      "id": "MKTG-330", "courseCode": "MKTG-330", "title": "Global Marketing",
      "department": "Marketing", "credits": 3,
      "description": "Marketing strategies for international markets. Covers cultural differences, global market entry, and international marketing mix decisions.",
      "prerequisites": ["MKTG-230"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "10:00", "endTime": "10:50", "room": "BUS-3315"
    },
    {
      "id": "MKTG-360", "courseCode": "MKTG-360", "title": "Professional Selling",
      "department": "Marketing", "credits": 3,
      "description": "Development of consultative selling skills including prospecting, needs analysis, presentation techniques, and relationship management.",
      "prerequisites": ["MKTG-230"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "15:30", "endTime": "16:45", "room": "BUS-3320"
    },
    {
      "id": "MKTG-370", "courseCode": "MKTG-370", "title": "Advertising & Promotion Management",
      "department": "Marketing", "credits": 3,
      "description": "Integrated marketing communications including advertising, public relations, sales promotion, and direct marketing strategies.",
      "prerequisites": ["MKTG-230"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "13:00", "endTime": "13:50", "room": "BUS-3325"
    },
    {
      "id": "MKTG-410", "courseCode": "MKTG-410", "title": "Search Engine Marketing & Analytics",
      "department": "Marketing", "credits": 3,
      "description": "Digital marketing strategies focusing on SEO, SEM, web analytics, and data-driven marketing decision making.",
      "prerequisites": ["MKTG-230"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "TR", "startTime": "09:30", "endTime": "10:45", "room": "BUS-4310"
    },
    {
      "id": "MKTG-430", "courseCode": "MKTG-430", "title": "Social Media Marketing",
      "department": "Marketing", "credits": 3,
      "description": "Strategic use of social media platforms for marketing purposes. Covers content strategy, community management, and social media analytics.",
      "prerequisites": ["MKTG-230"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "MWF", "startTime": "14:00", "endTime": "14:50", "room": "BUS-4315"
    },
    {
      "id": "MKTG-489", "courseCode": "MKTG-489", "title": "Seminar in Marketing",
      "department": "Marketing", "credits": 3,
      "description": "Capstone course integrating marketing concepts through case analysis, strategic planning, and applied projects.",
      "prerequisites": ["MKTG-310", "MKTG-330"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "T", "startTime": "18:00", "endTime": "20:45", "room": "BUS-4320"
    },
    {
      "id": "FINC-220", "courseCode": "FINC-220", "title": "Corporate Finance",
      "department": "Finance", "credits": 3,
      "description": "Introduction to financial management including time value of money, capital budgeting, risk and return, and capital structure decisions.",
      "prerequisites": ["ACCT-110"], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "TR", "startTime": "11:00", "endTime": "12:15", "room": "BUS-2410"
    },
    {
      "id": "FINC-320", "courseCode": "FINC-320", "title": "Professional Financial Management",
      "department": "Finance", "credits": 3,
      "description": "Advanced financial management topics including working capital management, dividend policy, and corporate restructuring.",
      "prerequisites": ["FINC-220"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "11:00", "endTime": "11:50", "room": "BUS-3410"
    },
    {
      "id": "FINC-352", "courseCode": "FINC-352", "title": "Financial Management II",
      "department": "Finance", "credits": 3,
      "description": "Advanced corporate finance topics including mergers and acquisitions, international finance, and derivatives.",
      "prerequisites": ["FINC-220"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "14:00", "endTime": "15:15", "room": "BUS-3415"
    },
    {
      "id": "FINC-362", "courseCode": "FINC-362", "title": "Intermediate Investments",
      "department": "Finance", "credits": 3,
      "description": "Analysis of investment vehicles including stocks, bonds, and portfolios. Covers valuation, risk management, and portfolio theory.",
      "prerequisites": ["FINC-220"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "15:00", "endTime": "15:50", "room": "BUS-3420"
    },
    {
      "id": "FINC-460", "courseCode": "FINC-460", "title": "Financial Analysis and Modeling",
      "department": "Finance", "credits": 3,
      "description": "Development of financial models using Excel for valuation, forecasting, and decision analysis. Emphasis on practical applications.",
      "prerequisites": ["FINC-320"], "terms": ["Fall", "Spring"], "level": 400,
      "meetingDays": "TR", "startTime": "12:30", "endTime": "13:45", "room": "BUS-4410"
    },
    {
      "id": "HSPT-210", "courseCode": "HSPT-210", "title": "Introduction to Hospitality Management",
      "department": "Hospitality & Tourism", "credits": 3,
      "description": "Overview of the hospitality industry including lodging, food service, tourism, and event management sectors.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "MWF", "startTime": "10:00", "endTime": "10:50", "room": "BUS-2510"
    },
    {
      "id": "HSPT-320", "courseCode": "HSPT-320", "title": "Hotel Operations Management",
      "department": "Hospitality & Tourism", "credits": 3,
      "description": "Management of hotel operations including front office, housekeeping, food and beverage, and property management systems.",
      "prerequisites": ["HSPT-210"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "15:30", "endTime": "16:45", "room": "BUS-3510"
    },
    {
      "id": "HSPT-340", "courseCode": "HSPT-340", "title": "Event Planning and Management",
      "department": "Hospitality & Tourism", "credits": 3,
      "description": "Planning and execution of meetings, conferences, and special events. Covers budgeting, logistics, and vendor management.",
      "prerequisites": ["HSPT-210"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "MWF", "startTime": "13:00", "endTime": "13:50", "room": "BUS-3515"
    },
    {
      "id": "STAT-145", "courseCode": "STAT-145", "title": "Introduction to Statistics I",
      "department": "Statistics", "credits": 3,
      "description": "Descriptive statistics, probability, sampling distributions, confidence intervals, and hypothesis testing.",
      "prerequisites": [], "terms": ["Fall", "Spring", "Summer"], "level": 100,
      "meetingDays": "MWF", "startTime": "08:00", "endTime": "08:50", "room": "GOL-2650"
    },
    {
      "id": "STAT-146", "courseCode": "STAT-146", "title": "Introduction to Statistics II",
      "department": "Statistics", "credits": 3,
      "description": "Continuation of STAT-145 covering ANOVA, regression, chi-square tests, and nonparametric methods.",
      "prerequisites": ["STAT-145"], "terms": ["Fall", "Spring"], "level": 100,
      "meetingDays": "TR", "startTime": "08:00", "endTime": "09:15", "room": "GOL-2655"
    },
    {
      "id": "DECS-310", "courseCode": "DECS-310", "title": "Operations Management",
      "department": "Decision Sciences", "credits": 3,
      "description": "Management of operations and supply chains including process analysis, quality management, inventory control, and project management.",
      "prerequisites": ["STAT-145"], "terms": ["Fall", "Spring"], "level": 300,
      "meetingDays": "TR", "startTime": "12:30", "endTime": "13:45", "room": "BUS-3610"
    },
    {
      "id": "BANA-255", "courseCode": "BANA-255", "title": "Data Literacy, Analytics, and Decision Making",
      "department": "Business Analytics", "credits": 3,
      "description": "Introduction to data analysis for business decisions. Covers data visualization, descriptive analytics, and business intelligence tools.",
      "prerequisites": ["STAT-145"], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "MWF", "startTime": "14:00", "endTime": "14:50", "room": "GOL-2710"
    },
    {
      "id": "INTB-225", "courseCode": "INTB-225", "title": "Global Business Environment",
      "department": "International Business", "credits": 3,
      "description": "Analysis of the global business environment including economic, political, cultural, and legal factors affecting international operations.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "TR", "startTime": "14:00", "endTime": "15:15", "room": "BUS-2810"
    },
    {
      "id": "BLEG-250", "courseCode": "BLEG-250", "title": "Law, Business, and Society",
      "department": "Business Law", "credits": 3,
      "description": "Legal and regulatory environment of business including contracts, torts, employment law, and business ethics.",
      "prerequisites": [], "terms": ["Fall", "Spring"], "level": 200,
      "meetingDays": "MWF", "startTime": "11:00", "endTime": "11:50", "room": "BUS-2910"
    }
  ]
};

// Global variables
let allCourses = [];
let filteredCourses = [];
let mySchedule = [];
let selectedCourse = null;

// Time slots for calendar (8 AM to 9 PM)
const timeSlots = [
    "08:00", "09:00", "10:00", "11:00", "12:00", 
    "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"
];

const dayAbbreviations = {
    'M': 'Mon',
    'T': 'Tue',
    'W': 'Wed',
    'R': 'Thu',
    'F': 'Fri'
};

// Load courses when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadCourses();
    
    document.getElementById('finalizeBtn').addEventListener('click', showFinalSchedule);
});

// Load courses from embedded data
function loadCourses() {
    try {
        allCourses = courseData.courses;
        filteredCourses = [...allCourses];
        
        initializeFilters();
        displayCourses();
    } catch (error) {
        console.error('Error loading courses:', error);
        document.getElementById('courseList').innerHTML = 
            '<div class="empty-state">Error loading courses.</div>';
    }
}

// Initialize department filter buttons
function initializeFilters() {
    const departments = [...new Set(allCourses.map(course => course.department))].sort();
    const filterContainer = document.getElementById('filterButtons');
    
    const allButton = createFilterButton('All', true);
    allButton.addEventListener('click', () => filterByDepartment('All'));
    filterContainer.appendChild(allButton);
    
    departments.forEach(dept => {
        const button = createFilterButton(dept, false);
        button.addEventListener('click', () => filterByDepartment(dept));
        filterContainer.appendChild(button);
    });
}

// Create filter button element
function createFilterButton(text, isActive) {
    const button = document.createElement('button');
    button.className = `filter-btn ${isActive ? 'active' : ''}`;
    button.textContent = text;
    button.dataset.filter = text;
    return button;
}

// Filter courses by department
function filterByDepartment(department) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === department) {
            btn.classList.add('active');
        }
    });
    
    if (department === 'All') {
        filteredCourses = [...allCourses];
    } else {
        filteredCourses = allCourses.filter(course => course.department === department);
    }
    
    displayCourses();
}

// Display course list
function displayCourses() {
    const courseList = document.getElementById('courseList');
    
    if (filteredCourses.length === 0) {
        courseList.innerHTML = '<div class="empty-state">No courses found</div>';
        return;
    }
    
    courseList.innerHTML = '';
    
    filteredCourses.forEach(course => {
        const courseCard = createCourseCard(course);
        courseList.appendChild(courseCard);
    });
}

// Create course card element
function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.dataset.courseId = course.id;
    
    const timeDisplay = formatMeetingTime(course);
    
    card.innerHTML = `
        <div class="course-header">
            <span class="course-code">${course.courseCode}</span>
            <span class="course-credits">${course.credits} Credits</span>
        </div>
        <div class="course-title">${course.title}</div>
        <div class="course-meta">
            <span class="course-dept">${course.department}</span>
            <span class="course-time">${timeDisplay}</span>
        </div>
    `;
    
    card.addEventListener('click', () => showCourseDetails(course));
    
    return card;
}

// Format meeting time for display
function formatMeetingTime(course) {
    const start = formatTime(course.startTime);
    const end = formatTime(course.endTime);
    return `${course.meetingDays} ${start}-${end}`;
}

// Format time from 24-hour to 12-hour
function formatTime(time24) {
    const [hours, minutes] = time24.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour > 12 ? hour - 12 : (hour === 0 ? 12 : hour);
    return `${hour12}:${minutes}${ampm}`;
}

// Show course details
function showCourseDetails(course) {
    selectedCourse = course;
    
    document.querySelectorAll('.course-card').forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.courseId === course.id) {
            card.classList.add('selected');
        }
    });
    
    const detailsSection = document.getElementById('detailsSection');
    const isInSchedule = mySchedule.some(c => c.id === course.id);
    
    const prereqText = course.prerequisites.length > 0 
        ? course.prerequisites.join(', ') 
        : 'None';
    
    const timeDisplay = formatMeetingTime(course);
    
    detailsSection.innerHTML = `
        <h2 class="section-title">Course Details</h2>
        
        <div class="detail-group">
            <div class="detail-label">Course Code</div>
            <div class="detail-content">${course.courseCode}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Title</div>
            <div class="detail-content">${course.title}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Department</div>
            <div class="detail-content">${course.department}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Credits</div>
            <div class="detail-content">${course.credits} Credits</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Meeting Time</div>
            <div class="detail-content">${timeDisplay}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Room</div>
            <div class="detail-content">${course.room}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Description</div>
            <div class="detail-content">${course.description}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Prerequisites</div>
            <div class="detail-content">${prereqText}</div>
        </div>
        
        <div class="detail-group">
            <div class="detail-label">Terms Offered</div>
            <div class="detail-content">${course.terms.join(', ')}</div>
        </div>
        
        <button class="add-btn" onclick="addToSchedule('${course.id}')" ${isInSchedule ? 'disabled' : ''}>
            ${isInSchedule ? 'Already in Schedule' : 'Add to My Schedule'}
        </button>
    `;
}

// Check for time conflicts
function checkTimeConflicts(newCourse) {
    for (const course of mySchedule) {
        if (hasTimeConflict(course, newCourse)) {
            return course;
        }
    }
    return null;
}

// Determine if two courses have a time conflict
function hasTimeConflict(course1, course2) {
    // Check if they share any days
    const days1 = course1.meetingDays.split('');
    const days2 = course2.meetingDays.split('');
    const sharedDays = days1.some(day => days2.includes(day));
    
    if (!sharedDays) return false;
    
    // Check if times overlap
    const start1 = timeToMinutes(course1.startTime);
    const end1 = timeToMinutes(course1.endTime);
    const start2 = timeToMinutes(course2.startTime);
    const end2 = timeToMinutes(course2.endTime);
    
    return (start1 < end2 && start2 < end1);
}

// Convert time to minutes since midnight
function timeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
}

// Add course to schedule
function addToSchedule(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    
    if (!course) return;
    
    if (mySchedule.some(c => c.id === courseId)) {
        return;
    }
    
    // Check for conflicts
    const conflict = checkTimeConflicts(course);
    if (conflict) {
        if (!confirm(`This course conflicts with ${conflict.courseCode}. Add anyway?`)) {
            return;
        }
    }
    
    mySchedule.push(course);
    updateScheduleDisplay();
    updateCalendar();
    
    if (selectedCourse && selectedCourse.id === courseId) {
        showCourseDetails(selectedCourse);
    }
}

// Remove course from schedule
function removeFromSchedule(courseId) {
    mySchedule = mySchedule.filter(c => c.id !== courseId);
    updateScheduleDisplay();
    updateCalendar();
    
    if (selectedCourse && selectedCourse.id === courseId) {
        showCourseDetails(selectedCourse);
    }
}

// Update schedule display
function updateScheduleDisplay() {
    const scheduleList = document.getElementById('scheduleList');
    const totalCreditsDiv = document.getElementById('totalCredits');
    const creditCount = document.getElementById('creditCount');
    const finalizeBtn = document.getElementById('finalizeBtn');
    const conflictWarning = document.getElementById('conflictWarning');
    
    if (mySchedule.length === 0) {
        scheduleList.innerHTML = '<div class="empty-state">No courses added yet</div>';
        totalCreditsDiv.style.display = 'none';
        finalizeBtn.style.display = 'none';
        conflictWarning.classList.remove('show');
        return;
    }
    
    scheduleList.innerHTML = '';
    
    mySchedule.forEach(course => {
        const scheduleItem = createScheduleItem(course);
        scheduleList.appendChild(scheduleItem);
    });
    
    // Check for conflicts
    let hasConflicts = false;
    for (let i = 0; i < mySchedule.length; i++) {
        for (let j = i + 1; j < mySchedule.length; j++) {
            if (hasTimeConflict(mySchedule[i], mySchedule[j])) {
                hasConflicts = true;
                break;
            }
        }
        if (hasConflicts) break;
    }
    
    if (hasConflicts) {
        conflictWarning.classList.add('show');
    } else {
        conflictWarning.classList.remove('show');
    }
    
    const totalCredits = mySchedule.reduce((sum, course) => sum + course.credits, 0);
    creditCount.textContent = totalCredits;
    totalCreditsDiv.style.display = 'block';
    finalizeBtn.style.display = 'block';
}

// Create schedule item element
function createScheduleItem(course) {
    const item = document.createElement('div');
    item.className = 'schedule-item';
    
    const timeDisplay = formatMeetingTime(course);
    
    item.innerHTML = `
        <div class="schedule-info">
            <div class="schedule-code">${course.courseCode}</div>
            <div class="schedule-title">${course.title}</div>
            <div class="schedule-time">${timeDisplay} • ${course.room}</div>
        </div>
        <span class="schedule-credits">${course.credits} cr</span>
        <button class="remove-btn" onclick="removeFromSchedule('${course.id}')">Remove</button>
    `;
    
    return item;
}

// Update calendar view
function updateCalendar() {
    const calendarView = document.getElementById('calendarView');
    
    if (mySchedule.length === 0) {
        calendarView.innerHTML = '<div class="placeholder">Add courses to see your schedule</div>';
        return;
    }
    
    calendarView.innerHTML = '';
    const calendar = createCalendarGrid();
    calendarView.appendChild(calendar);
}

// Create calendar grid
function createCalendarGrid() {
    const grid = document.createElement('div');
    grid.className = 'calendar-grid';
    
    // Header row
    grid.appendChild(createCalendarHeader(''));
    ['M', 'T', 'W', 'R', 'F'].forEach(day => {
        grid.appendChild(createCalendarHeader(dayAbbreviations[day]));
    });
    
    // Time slot rows
    timeSlots.forEach(time => {
        grid.appendChild(createTimeLabel(time));
        
        ['M', 'T', 'W', 'R', 'F'].forEach(day => {
            const cell = createCalendarCell(day, time);
            grid.appendChild(cell);
        });
    });
    
    return grid;
}

// Create calendar header
function createCalendarHeader(text) {
    const header = document.createElement('div');
    header.className = 'calendar-header';
    header.textContent = text;
    return header;
}

// Create time label
function createTimeLabel(time) {
    const label = document.createElement('div');
    label.className = 'time-label';
    label.textContent = formatTime(time);
    return label;
}

// Create calendar cell
function createCalendarCell(day, timeSlot) {
    const cell = document.createElement('div');
    cell.className = 'calendar-cell';
    
    const coursesAtTime = mySchedule.filter(course => 
        course.meetingDays.includes(day) && 
        isTimeInRange(timeSlot, course.startTime, course.endTime)
    );
    
    coursesAtTime.forEach(course => {
        const event = document.createElement('div');
        event.className = 'calendar-event';
        event.textContent = course.courseCode;
        event.title = `${course.title}\n${course.room}`;
        cell.appendChild(event);
    });
    
    return cell;
}

// Check if a time slot is within a course's time range
function isTimeInRange(timeSlot, startTime, endTime) {
    const slot = timeToMinutes(timeSlot);
    const start = timeToMinutes(startTime);
    const end = timeToMinutes(endTime);
    
    return slot >= start && slot < end;
}

// Show final schedule modal
function showFinalSchedule() {
    const modal = document.getElementById('finalScheduleModal');
    const summary = document.getElementById('finalSummary');
    const calendar = document.getElementById('finalCalendar');
    const courseList = document.getElementById('finalCourseList');
    
    // Generate summary
    const totalCredits = mySchedule.reduce((sum, course) => sum + course.credits, 0);
    const courseCount = mySchedule.length;
    const departments = [...new Set(mySchedule.map(c => c.department))];
    
    summary.innerHTML = `
        <div class="summary-row">
            <span>Total Courses:</span>
            <span>${courseCount}</span>
        </div>
        <div class="summary-row">
            <span>Departments:</span>
            <span>${departments.length}</span>
        </div>
        <div class="summary-row">
            <span>Total Credits:</span>
            <span>${totalCredits}</span>
        </div>
    `;
    
    // Generate calendar
    calendar.innerHTML = '';
    calendar.appendChild(createCalendarGrid());
    
    // Generate course list
    courseList.innerHTML = '';
    mySchedule.sort((a, b) => {
        const dayOrder = {'M': 1, 'T': 2, 'W': 3, 'R': 4, 'F': 5};
        const dayA = Math.min(...a.meetingDays.split('').map(d => dayOrder[d] || 6));
        const dayB = Math.min(...b.meetingDays.split('').map(d => dayOrder[d] || 6));
        if (dayA !== dayB) return dayA - dayB;
        return timeToMinutes(a.startTime) - timeToMinutes(b.startTime);
    }).forEach(course => {
        const item = document.createElement('div');
        item.className = 'schedule-item';
        item.style.marginBottom = '10px';
        
        const timeDisplay = formatMeetingTime(course);
        
        item.innerHTML = `
            <div class="schedule-info">
                <div class="schedule-code">${course.courseCode}</div>
                <div class="schedule-title">${course.title}</div>
                <div class="schedule-time">${timeDisplay} • ${course.room}</div>
            </div>
            <span class="schedule-credits">${course.credits} cr</span>
        `;
        
        courseList.appendChild(item);
    });
    
    modal.classList.add('show');
}

// Close final schedule modal
function closeFinalSchedule() {
    const modal = document.getElementById('finalScheduleModal');
    modal.classList.remove('show');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('finalScheduleModal');
    if (event.target === modal) {
        closeFinalSchedule();
    }
}