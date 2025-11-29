// Q5 - College Timetable Viewer using Fetch + Dynamic Rendering

const API_URL = 'http://localhost:3005/timetable';

async function loadTimetable(day) {
  const timetableArea = document.getElementById('timetableArea');
  
  // Show skeletons while loading
  timetableArea.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';

  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    
    // Find the day's timetable entry
    const dayTimetable = data.find(entry => entry.day === day);

    if (!dayTimetable || dayTimetable.classes.length === 0) {
      timetableArea.innerHTML = '<p class="no-classes">No classes today.</p>';
      return;
    }

    // Render classes
    let html = '';
    dayTimetable.classes.forEach(cls => {
      html += `
        <div class="class-item">
          <div class="class-time">${cls.time}</div>
          <div class="class-info">
            <div class="class-subject">${cls.subject}</div>
            <div class="class-faculty">Faculty: ${cls.faculty}</div>
          </div>
        </div>
      `;
    });

    timetableArea.innerHTML = html;
  } catch (error) {
    console.error('Error loading timetable:', error);
    timetableArea.innerHTML = '<p class="no-classes">Error loading timetable. Please try again.</p>';
  }
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
  // Load Monday by default
  loadTimetable('Monday');

  // Handle day selection change
  document.getElementById('daySelect').addEventListener('change', function () {
    loadTimetable(this.value);
  });
});
