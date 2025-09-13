
let currentMember = 0;
let textSizeLevel = 0;
let currentTextColor = 0;

const teamMembers = [
    {
        name: "Juan Pérez",
        title: "Desarrollador Frontend",
        description: "Cuenta con 5 años de experiencia en desarrollo web."
    },
    {
        name: "María García",
        title: "Diseñadora UX/UI",
        description: "Experta en diseño de interfaces intuitivas y experiencia de usuario."
    },
    {
        name: "Carlos López",
        title: "Backend Developer",
        description: "Desarrollador especializado en Node.js y bases de datos relacionales."
    }
];


function showSection(section) {
    document.getElementById('mision-section').style.display = 'none';
    document.getElementById('vision-section').style.display = 'none';
    document.getElementById('equipo-section').style.display = 'none';
    document.getElementById(section + '-section').style.display = 'block';
}


function changeTextSize() {
    const textElements = document.querySelectorAll('.mission-section p');
    const sizes = ['14px', '16px', '18px', '20px'];
    
    textSizeLevel = (textSizeLevel + 1) % sizes.length;
    
    textElements.forEach(element => {
        element.style.fontSize = sizes[textSizeLevel];
    });
}
function changeTextColor() {
    const textElements = document.querySelectorAll('.mission-section p');
    const colors = ['#666', '#333', '#007bff', '#28a745', '#dc3545'];
    
    currentTextColor = (currentTextColor + 1) % colors.length;
    
    textElements.forEach(element => {
        element.style.color = colors[currentTextColor];
    });
}

function nextMember() {
    currentMember = (currentMember + 1) % teamMembers.length;
    updateMemberDisplay();
}

function prevMember() {
    currentMember = (currentMember - 1 + teamMembers.length) % teamMembers.length;
    updateMemberDisplay();
}

function showMember(index) {
    currentMember = index;
    updateMemberDisplay();
}

function updateMemberDisplay() {
    const member = teamMembers[currentMember];
    

    document.getElementById('member-name').textContent = member.name;
    document.getElementById('member-title').textContent = member.title;
    document.getElementById('member-description').textContent = member.description;
    

    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentMember) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}


document.addEventListener('DOMContentLoaded', function() {
    showSection('mision');
    updateMemberDisplay();
});