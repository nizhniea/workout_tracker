
const startWorkoutButton = document.getElementById('Start-workout');
const viewWorkoutsButton = document.getElementById('View-workouts');
const routineButton = document.getElementById('routine');
const generatorButton = document.getElementById('Generator');
const historyButton = document.getElementById('History');

const homePage = document.getElementById('home-page');
const workoutPage = document.getElementById('workout-page');



function showPage(pageId) {
    const pages = document.querySelectorAll('.page');

    pages.forEach(function(page) {
        page.style.display = 'none';
    });

    document.getElementById(pageId).style.display = 'block';
}


const backButton = document.getElementById('back-button');

backButton.addEventListener('click', function() {
    showPage('home-page');
});

startWorkoutButton.addEventListener('click', function() {
    showPage('workout-page');
});

viewWorkoutsButton.addEventListener('click', function() {
    showPage('view-workouts-page');
});

routineButton.addEventListener('click', function(){
    showPage('routine-page');
});

generatorButton.addEventListener('click', function(){
    showPage('generator-page');
});

historyButton.addEventListener('click', function() {
    showPage('history-page');
});


