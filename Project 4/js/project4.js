document.addEventListener('DOMContentLoaded', () => {
    /* PART 1: SETUP VARIABLES
    --------------------------------------------------
    */
    
    // TODO: Get the elements from the DOM and store them in variables. Include the following elements:
    // - introduction
    // - editIntroButton
    // - projectList
    // - skillList
    // - addSkillButton
    // - newSkillInput
    // - skillLevelInput
    // - contactForm
    // - themeToggleButton
    // - body

const introduction = document.getElementById("introduction");
const editIntroButton = document.getElementById("edit-intro");
const projectList = document.getElementById("project-list");
const skillList = document.getElementById("skill-list");
const addSkillButton = document.getElementById("add-skill");
const newSkillInput = document.getElementById("new-skill");
const skillLevelInput = document.getElementById("skill-level");
const contactForm = document.getElementById("contact-form");
const themeToggleButton = document.getElementById("theme-toggle");
const body = document.body;

    /* PART 2: IMPLEMENT DYNAMIC PROJECTS AND SKILLS
    --------------------------------------------------
    */

    const projects = [
        // TODO: Add projects here by defining objects with title, description, and link properties
        // Example: { title: 'Project 1', description: 'Description of project 1', link: '#'}
{
        title: 'JavaScript Selectors',
        description: 'A webpage that uses JavaScript to change text, select elements, and toggle content.',
        link: 'https://wdde395-umgc-eorozco9.azurewebsites.net/WDDE395/Project1/index.html',
	category: 'dom'
    },
{
        title: 'Form Validation',
        description: 'A registration form that uses JavaScript to check user input before submission.',
        link: 'https://wdde395-umgc-eorozco9.azurewebsites.net/Project2/index.html',
	 category: 'forms'
    },
{
        title: 'Ticket Purchasing',
        description: 'An event ticket purchasing page that calculates prices and includes a countdown timer.',
        link: 'https://wdde395-umgc-eorozco9.azurewebsites.net/Project3/event_registration.html',
	 category: 'events'
    }	    
];

    const skills = [
        // TODO: Add skills here by defining objects with name and level properties
	{ name: 'HTML', level: 75 },
    { name: 'CSS', level: 65 },
    { name: 'JavaScript', level: 40 },
    { name: 'Web Design', level: 70 }
];

    function displayProjects() {
        projectList.innerHTML = '';
const selectedCategory = document.getElementById('project-filter').value;
        projects.forEach(project => {
 if (selectedCategory === 'all' || project.category === selectedCategory) {
            // TODO: Create a new div element assigned to a new variable called projectCard and assign a className of 'project-card'. Set innerHTML to display the project title, description, and link
            // Example: projectCard.innerHTML = `<h3>${project.title}</h3> ...`
 const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <a href="${project.link}">View Project</a>
        `;
            projectList.appendChild(projectCard);
	}
     });
}

// Update projects whenever the dropdown selection changes
document.getElementById('project-filter').addEventListener('change', () => {
    displayProjects();
});

    function displaySkills() {
        skillList.innerHTML = '';
        skills.forEach(skill => {
            // TODO: Create a new li element assigned to a new variable called skillItem. Set innerHTML to display the skill name and level
           const skillItem = document.createElement('li');
        skillItem.innerHTML = `
            <span>${skill.name} (${skill.level}%)</span>
            <div class="skill-bar">
                <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
            </div>
        `; 
            skillList.appendChild(skillItem);
        });
    }

    /* PART 3: IMPLEMENT INTRO TEXT EDITING
    --------------------------------------------------
    */

    editIntroButton.addEventListener('click', () => {
            // TODO: Prompt the user to enter a new introduction and update the introduction element with the new text

    const newIntro = prompt('Enter your new introduction:', introduction.textContent);

    if (newIntro !== null && newIntro.trim() !== '') {
        introduction.textContent = newIntro;
        localStorage.setItem('introduction', newIntro);
    }
});

// Load the saved introduction when the page opens
const savedIntro = localStorage.getItem('introduction');

if (savedIntro !== null) {
    introduction.textContent = savedIntro;
}
    /* PART 4: IMPLEMENT SKILLS DISPLAY AND CONTACT FORM FUNCTIONALITY
    --------------------------------------------------
    */

    addSkillButton.addEventListener('click', () => {
        const newSkill = newSkillInput.value.trim();
        const skillLevel = parseInt(skillLevelInput.value, 10);
        if (newSkill && skillLevel >= 0 && skillLevel <= 100) {
            // TODO: 
            //   1. Add the new skill to the skills array and display the updated list of skills. 
            //   2. Clear the input fields after adding the skill
skills.push({ name: newSkill, level: skillLevel });
        displaySkills();

        newSkillInput.value = '';
        skillLevelInput.value = '';

        } else {
            // TODO: Display an alert if the skill name is empty or the skill level is not between 0 and 100
	alert('Please enter a skill name and a level between 0 and 100.');
        }
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
         // Get the information entered into the contact form
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Check that all fields have been completed
    if (name === '' || email === '' || message === '') {
        alert('Please fill out all the fields.');
    } else {

        // Send the information to a mock server
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Submission failed');
            }
            return response.json();
        })
        .then(data => {
            alert('Your message was submitted successfully!');
            contactForm.reset();
        })
        .catch(error => {
            alert('There was a problem submitting your message.');
        });
    }
});

    /* PART 5: IMPLEMENT THEME TOGGLE
    --------------------------------------------------
    */

    themeToggleButton.addEventListener('click', () => {
        // TODO: Toggle the dark-mode class on the body and save the theme preference to local storage

 body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }

 });

    // Do not edit any code below this line
    function applySavedTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            body.classList.add('dark-mode');
        }
    }

    applySavedTheme();
    displayProjects();
    displaySkills();
});
