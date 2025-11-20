// P90X3 Classic Schedule
const scheduleData = [
    // Block 1
    ["Total Synergistics", "Agility X", "The Challenge", "X3 Yoga", "CVX", "The Warrior", "Dynamix"], // Week 1
    ["Total Synergistics", "Agility X", "The Challenge", "X3 Yoga", "CVX", "The Warrior", "Dynamix"], // Week 2
    ["Total Synergistics", "Agility X", "The Challenge", "X3 Yoga", "CVX", "The Warrior", "Dynamix"], // Week 3
    ["Isometrix", "Dynamix", "Accelerator", "Pilates X", "CVX", "X3 Yoga", "Dynamix"], // Week 4 (Transition)
    
    // Block 2
    ["Eccentric Upper", "Triometrics", "Eccentric Lower", "X3 Yoga", "MMX", "Incinerator", "Dynamix"], // Week 5
    ["Eccentric Upper", "Triometrics", "Eccentric Lower", "X3 Yoga", "MMX", "Incinerator", "Dynamix"], // Week 6
    ["Eccentric Upper", "Triometrics", "Eccentric Lower", "X3 Yoga", "MMX", "Incinerator", "Dynamix"], // Week 7
    ["Isometrix", "Dynamix", "Accelerator", "Pilates X", "CVX", "X3 Yoga", "Dynamix"], // Week 8 (Transition)
    
    // Block 3
    ["Decelerator", "Agility X", "The Challenge", "X3 Yoga", "Triometrics", "Total Synergistics", "Dynamix"], // Week 9
    ["Decelerator", "Agility X", "The Challenge", "X3 Yoga", "Triometrics", "Total Synergistics", "Dynamix"], // Week 10
    ["Decelerator", "Agility X", "The Challenge", "X3 Yoga", "Triometrics", "Total Synergistics", "Dynamix"], // Week 11
    ["Decelerator", "Agility X", "The Challenge", "X3 Yoga", "Triometrics", "Total Synergistics", "Dynamix"], // Week 12
    
    // Victory Week
    ["Isometrix", "Accelerator", "Pilates X", "X3 Yoga", "Decelerator", "Final Exam", "Dynamix"] // Week 13
];

const container = document.getElementById('schedule-container');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const STORAGE_KEY = 'p90x3_classic_progress';

// Load saved state
let completedWorkouts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

function renderSchedule() {
    container.innerHTML = '';
    let dayCounter = 1;

    scheduleData.forEach((week, weekIndex) => {
        // Create Week Header
        const weekHeader = document.createElement('div');
        weekHeader.className = 'week-header';
        weekHeader.textContent = `Week ${weekIndex + 1}`;
        container.appendChild(weekHeader);

        // Create Day Cards
        week.forEach((workout) => {
            const id = `day-${dayCounter}`;
            const isDone = completedWorkouts[id] || false;

            const card = document.createElement('div');
            card.className = `day-card ${isDone ? 'completed' : ''}`;
            card.onclick = () => toggleWorkout(id, card);

            card.innerHTML = `
                <div class="day-info">
                    <span>Day ${dayCounter}</span>
                    <h3>${workout}</h3>
                </div>
                <div class="checkbox"></div>
            `;

            container.appendChild(card);
            dayCounter++;
        });
    });
    updateProgress();
}

function toggleWorkout(id, cardElement) {
    // Toggle state
    if (completedWorkouts[id]) {
        delete completedWorkouts[id];
        cardElement.classList.remove('completed');
    } else {
        completedWorkouts[id] = true;
        cardElement.classList.add('completed');
    }
    
    // Save and Update
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedWorkouts));
    updateProgress();
}

function updateProgress() {
    const totalDays = 91; // 13 weeks * 7
    const completedCount = Object.keys(completedWorkouts).length;
    const percentage = Math.round((completedCount / totalDays) * 100);
    
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Complete (${completedCount}/${totalDays})`;
}

function resetProgress() {
    if(confirm("Are you sure you want to reset your entire schedule?")) {
        localStorage.removeItem(STORAGE_KEY);
        completedWorkouts = {};
        renderSchedule();
    }
}

// Initialize
renderSchedule();