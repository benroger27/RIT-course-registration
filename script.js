// Global variables
let allCourses = [];
let filteredCourses = [];
let mySchedule = [];
let selectedCourse = null;

// Load courses when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadCourses();
});

// Load courses from JSON file
async function loadCourses() {
    try {
        const response = await fetch('rit_courses.json');
        const data = await response.json();
        allCourses = data.courses; // Courses are in a 'courses' array
        filteredCourses = [...allCourses];
        
        initializeFilters();
        displayCourses();
    } catch (error) {
        console.error('Error loading courses:', error);
        document.getElementById('courseList').innerHTML = 
            '<div class="empty-state">Error loading courses. Please make sure rit_courses.json is in the same directory.</div>';
    }
}

// Initialize department filter buttons
function initializeFilters() {
    const departments = [...new Set(allCourses.map(course => course.department))].sort();
    const filterContainer = document.getElementById('filterButtons');
    
    // Add "All" button
    const allButton = createFilterButton('All', true);
    allButton.addEventListener('click', () => filterByDepartment('All'));
    filterContainer.appendChild(allButton);
    
    // Add department buttons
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
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === department) {
            btn.classList.add('active');
        }
    });
    
    // Filter courses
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
    
    card.innerHTML = `
        <div class="course-header">
            <span class="course-code">${course.courseCode}</span>
            <span class="course-credits">${course.credits} Credits</span>
        </div>
        <div class="course-title">${course.title}</div>
        <div class="course-dept">${course.department}</div>
    `;
    
    card.addEventListener('click', () => showCourseDetails(course));
    
    return card;
}

// Show course details
function showCourseDetails(course) {
    selectedCourse = course;
    
    // Update selected state
    document.querySelectorAll('.course-card').forEach(card => {
        card.classList.remove('selected');
        if (card.dataset.courseId === course.id) {
            card.classList.add('selected');
        }
    });
    
    const detailsSection = document.getElementById('detailsSection');
    const isInSchedule = mySchedule.some(c => c.id === course.id);
    
    // Format prerequisites
    const prereqText = course.prerequisites.length > 0 
        ? course.prerequisites.join(', ') 
        : 'None';
    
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

// Add course to schedule
function addToSchedule(courseId) {
    const course = allCourses.find(c => c.id === courseId);
    
    if (!course) return;
    
    // Check if already in schedule
    if (mySchedule.some(c => c.id === courseId)) {
        return;
    }
    
    mySchedule.push(course);
    updateScheduleDisplay();
    
    // Update the details view to show the button is disabled
    if (selectedCourse && selectedCourse.id === courseId) {
        showCourseDetails(selectedCourse);
    }
}

// Remove course from schedule
function removeFromSchedule(courseId) {
    mySchedule = mySchedule.filter(c => c.id !== courseId);
    updateScheduleDisplay();
    
    // Update the details view if this course is currently selected
    if (selectedCourse && selectedCourse.id === courseId) {
        showCourseDetails(selectedCourse);
    }
}

// Update schedule display
function updateScheduleDisplay() {
    const scheduleList = document.getElementById('scheduleList');
    const totalCreditsDiv = document.getElementById('totalCredits');
    const creditCount = document.getElementById('creditCount');
    
    if (mySchedule.length === 0) {
        scheduleList.innerHTML = '<div class="empty-state">No courses added yet</div>';
        totalCreditsDiv.style.display = 'none';
        return;
    }
    
    scheduleList.innerHTML = '';
    
    mySchedule.forEach(course => {
        const scheduleItem = createScheduleItem(course);
        scheduleList.appendChild(scheduleItem);
    });
    
    // Calculate and display total credits
    const totalCredits = mySchedule.reduce((sum, course) => sum + course.credits, 0);
    creditCount.textContent = totalCredits;
    totalCreditsDiv.style.display = 'block';
}

// Create schedule item element
function createScheduleItem(course) {
    const item = document.createElement('div');
    item.className = 'schedule-item';
    
    item.innerHTML = `
        <div class="schedule-info">
            <div class="schedule-code">${course.courseCode}</div>
            <div class="schedule-title">${course.title}</div>
        </div>
        <span class="schedule-credits">${course.credits} cr</span>
        <button class="remove-btn" onclick="removeFromSchedule('${course.id}')">Remove</button>
    `;
    
    return item;
}