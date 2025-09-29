function showSchedule(course) {
    document.querySelectorAll('.schedule').forEach(schedule => {
        schedule.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    document.getElementById(course).classList.add('active');
    event.target.classList.add('active');
}