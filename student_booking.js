const monthYearElement = document.getElementById('monthYear');
const datesElement = document.getElementById('dates');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentDate = new Date();

const availableDates= {"2026-06-15": "slots1.html", "2026-06-16": "slots2.html"};

const updateCalendar = () => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const firstDay = new Date(currentYear, currentMonth, 1);
    const firstDayIndex = firstDay.getDay();

    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const lastDayIndex = lastDay.getDay();
    const totalDays = lastDay.getDate();
   
    const monthYearString = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    monthYearElement.textContent = monthYearString;
    
    let datesHTML = '';

    for(let i = firstDayIndex; i > 0; i--) {
        const prevDate = new Date(currentYear, currentMonth, 0-i+1);
        datesHTML += `<div class="date inactive disabled">${prevDate.getDate()}</div>`;
    }


    for(let i = 1; i <= totalDays; i++) {
        const date = new Date(currentYear, currentMonth, i);
        const activeClass = date.toDateString() === new Date().toDateString() ? 'active' : '';
        //Formats the date to match the format in availableDates array
        const tempMonth = (currentMonth + 1) < 10 ? `0${currentMonth + 1}` : currentMonth + 1;
        const tempDay = i < 10 ? `0${i}` : i;
        const dateString = `${currentYear}-${tempMonth}-${tempDay}`;
        if (dateString in availableDates) {
            datesHTML += `<div class="date ${activeClass} available" data-page="${availableDates[dateString]}" data-year="${currentYear}" data-month="${currentMonth}" data-date="${i}">${i}</div>`;
        } else {
            datesHTML += `<div class="date ${activeClass} disabled">${i}</div>`;
        }
    }
    for(let i =1; i<=7 - lastDayIndex; i++) {
       const nextDate = new Date(currentYear, currentMonth + 1, i);
       datesHTML += `<div class="date inactive disabled">${nextDate.getDate()}</div>`;
   }

    datesElement.innerHTML = datesHTML;
}
prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCalendar();
})
nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCalendar();
})

datesElement.addEventListener('click', (e) => {
    const selectedDate = e.target.closest('.date');
    if (selectedDate && selectedDate.classList.contains('available')) {
        if (selectedDate && selectedDate.classList.contains('available')) {
        // Read the custom HTML page destination assigned during the rendering process
        const targetPage = selectedDate.dataset.page;
        
        // Redirect to that specific page!
        window.location.href = targetPage;
    }
    }
})
updateCalendar();


