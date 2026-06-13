function selectSlot(teacher, time){
    const dateElement = document.getElementById('appointment-date');
   const date = dateElement ? dateElement.innerText.trim() : 'Tuesday, June 16, 2026';
    const url = `slots2_information.html?teacher=${encodeURIComponent(teacher)}&date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}`;
    localStorage.setItem('pendingSlot', JSON.stringify({teacher, time, date})); //saves the details and converts the object into a readable string
    window.location.href = url;
}

function submitButton(){
    const pendingSlot = localStorage.getItem('pendingSlot');
    if (pendingSlot){
        let bookedSlots = JSON.parse(localStorage.getItem('bookedSlots')) || [];
        let slotData = JSON.parse(pendingSlot);

        const paragraphs = document.querySelectorAll('.paragraph');
        const studentNumber = paragraphs[0] ? paragraphs[0].innerText.trim() : 'N/A';
        const comment = paragraphs[1] ? paragraphs[1].innerText.trim() : 'N/A';

        const reasonElem = document.getElementById('reason');
        const reason = reasonElem ? reasonElem.value: 'N/A';

        slotData.studentNumber = studentNumber;
        slotData.reason = reason;
        slotData.comment = comment;

        bookedSlots.push(slotData);
        localStorage.setItem('bookedSlots', JSON.stringify(bookedSlots));
        localStorage.removeItem('pendingSlot');
    }
    if(typeof saveToFile =="function"){
        saveToFile();
    }

    window.location.href = 'slot_submitted.html';
}

window.onload = function(){ //Only runs when the page is fully loaded
    if(document.getElementById('info-teacher')){
        const urlParams = new URLSearchParams(window.location.search);
        const teacher = urlParams.get('teacher');
        const date = urlParams.get('date');
        const time = urlParams.get('time');

        if (teacher) document.getElementById('info-teacher').innerText = teacher;
        if (date) document.getElementById('info-date').innerText = date;
        if (time) document.getElementById('info-time').innerText = time;
    }
    if (document.getElementById('appointment-date')){
        disable_Submitted_Buttons();
    }

    if(document.getElementById('appointment-list')){
        ViewAppointment();
    }
}

function disable_Submitted_Buttons(){
    const bookedSlots = JSON.parse(localStorage.getItem('bookedSlots')) || [];
    const buttons = document.querySelectorAll(".slot-button");

    const dateElement = document.getElementById('appointment-date');
    const currentPageDate = dateElement ? dateElement.innerText.trim() : '';

    buttons.forEach(button =>{
        const onclickAttr = button.getAttribute('onclick') || '';
        bookedSlots.forEach(slot => {
            if(onclickAttr.includes(slot.teacher) && onclickAttr.includes(slot.time) && currentPageDate ===slot.date.trim()){
                button.disabled = true;
                button.style.backgroundColor = "#535353";
                button.style.color = "#fff";
                button.style.cursor='not-allowed';
            }
        })
        
    });
}

function ViewAppointment(){
    const container = document.getElementById('appointment-list');
    const bookedSlots = JSON.parse(localStorage.getItem('bookedSlots')) || [];

    if (bookedSlots.length == 0) {
        container.innerHTML = "<p style='color: grey;'> No apppoinments booked yet. </p>";
        return; 
    }

    let content = "<table border='1' style='width:100%; border-collapse: collapse; text-align: left;'>"
    content += "<tr style='background-color: #9f9f9f;'>";
     content += "<th style = 'padding: 6px 4px;'> Date</th>";
    content += "<th style = 'padding: 6px 4px;'> Time</th> ";
    content += "<th style = 'padding: 6px 4px;'> Counselor</th> ";
    content += "<th style = 'padding: 6px 4px;'> Student #</th> ";
    content += "<th style = 'padding: 6px 4px;'> Reason</th> ";
    content += "<th style = 'padding: 6px 4px;'> Comment</th>";
    content += "<th style = 'padding: 6px 4px;'> Cancel</th></tr>";


    bookedSlots.forEach((slot, index) => {
        
        content += `<tr> 
        <td style = 'padding: 4px'><strong> ${slot.date}</strong></td>
        <td style = 'padding: 4px'> ${slot.time}</td>
        <td style = 'padding: 4px'> ${slot.teacher}</td>
        <td style = 'padding: 4px'> ${slot.studentNumber || 'N/A'}</td>
        <td style = 'padding: 4px'> ${slot.reason || 'N/A'}</td>
        <td style = 'padding: 4px; font-style:italic; max-width: 250px; word-wrap: break-word;'> ${slot.comment || 'No Comments'}</td>
        <td style='padding: 10px;'>
            <button onclick="cancelAppointment(${index})" style="background-color: #E53E3E; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold; font-size: 12px;">
                Cancel
            </button>
        </td>
        </tr>`;
    });
    content += "</table>";
    container.innerHTML = content;
}

function cancelAppointment(index){
    if(confirm("Are you sure you want to cancel this appointment?")){
        let bookedSlots = JSON.parse(localStorage.getItem('bookedSlots')) || [];
        bookedSlots.splice(index, 1);
        localStorage.setItem('bookedSlots', JSON.stringify(bookedSlots));
        ViewAppointment();
    }
}