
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



const addSetButton = document.querySelector('.add-set');
const setsContainer = document.querySelector('.sets');

const addExerciseButton = document.querySelector('.add-exercise');
const exercisesContainer = document.querySelector('.exercises');

//add set function-creates new set w/reps & weight inputs +appends it to the sets container.

function addSet(setsContainer) {

    const newSet = document.createElement('div');
    newSet.className = 'set';

    const repsInput = document.createElement('input');
    repsInput.type = 'number';
    repsInput.placeholder = 'Reps';
    repsInput.min = '1';

    const weightInput = document.createElement('input');
    weightInput.type = 'number';
    weightInput.placeholder = 'Weight';
    weightInput.min = '0';

    newSet.appendChild(repsInput);
    newSet.appendChild(weightInput);

    setsContainer.appendChild(newSet);

    const removeSetbutton= document.createElement('button');
    removeSetbutton.textContent = 'X';
    removeSetbutton.className = 'remove-set';
    newSet.appendChild(removeSetbutton);

    removeSetbutton.addEventListener('click', function() {
        newSet.remove();
});
}



//add exercise function-creates new exercise w/name input, sets container, and add set button +appends to the exercises container.

function addExercise() {

    const newExercise = document.createElement('div');
    newExercise.className = 'exercise';

    const exerciseName = document.createElement('input');
    exerciseName.type = 'text';
    exerciseName.placeholder = 'Exercise name';

    const newSetsContainer = document.createElement('div');
    newSetsContainer.className = 'sets';

    const newAddSetButton = document.createElement('button');
    newAddSetButton.className = 'add-set';
    newAddSetButton.textContent = '+ Add Set';

    newExercise.appendChild(exerciseName);
    newExercise.appendChild(newSetsContainer);
    newExercise.appendChild(newAddSetButton);

    exercisesContainer.appendChild(newExercise);

    addSet(newSetsContainer);

    newAddSetButton.addEventListener('click', function() {
        addSet(newSetsContainer);
    });
}


//The event listeners for buttons on the homepage

addSetButton.addEventListener('click', function() {
    addSet(setsContainer);
});

addExerciseButton.addEventListener('click', function() {
    addExercise();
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


