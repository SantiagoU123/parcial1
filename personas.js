// Variables para el carousel de equipo
let currentMember = 0;
let textSizeLevel = 0;
let currentTextColor = 0;

// Datos de los miembros del equipo - AQUÍ PUEDES CAMBIAR TODO
const teamMembers = [
    {
        name: "Juan Pérez",
        title: "Desarrollador Frontend",
        description: "Especialista en React y Vue.js con 5 años de experiencia en desarrollo web.",
        photo: "empleado1.jpg", // Agrega tu imagen aquí
        facebook: "https://facebook.com/juanperez",
        twitter: "https://twitter.com/juanperez",
        linkedin: "https://linkedin.com/in/juanperez"
    },
    {
        name: "María García", 
        title: "Diseñadora UX/UI",
        description: "Experta en diseño de interfaces intuitivas y experiencia de usuario.",
        photo: "empleada2.jpg", // Agrega tu imagen aquí
        facebook: "https://facebook.com/mariagarcia",
        twitter: "https://twitter.com/mariagarcia", 
        linkedin: "https://linkedin.com/in/mariagarcia"
    },
    {
        name: "Carlos López",
        title: "Backend Developer", 
        description: "Desarrollador especializado en Node.js y bases de datos relacionales.",
        photo: "empleado3.jpg", // Agrega tu imagen aquí
        facebook: "https://facebook.com/carloslopez",
        twitter: "https://twitter.com/carloslopez",
        linkedin: "https://linkedin.com/in/carloslopez"
    }
];

// Función para mostrar diferentes secciones del menú About
function showSection(section) {
    // Ocultar todas las secciones
    document.getElementById('mision-section').style.display = 'none';
    document.getElementById('vision-section').style.display = 'none';
    document.getElementById('equipo-section').style.display = 'none';
    
    // Mostrar la sección seleccionada
    document.getElementById(section + '-section').style.display = 'block';
}

// Función para cambiar el tamaño del texto
function changeTextSize() {
    const textElements = document.querySelectorAll('.mission-section p');
    const sizes = ['14px', '16px', '18px', '20px'];
    
    textSizeLevel = (textSizeLevel + 1) % sizes.length;
    
    textElements.forEach(element => {
        element.style.fontSize = sizes[textSizeLevel];
    });
}

// Función para cambiar el color del texto
function changeTextColor() {
    const textElements = document.querySelectorAll('.mission-section p');
    const colors = ['#666', '#333', '#007bff', '#28a745', '#dc3545'];
    
    currentTextColor = (currentTextColor + 1) % colors.length;
    
    textElements.forEach(element => {
        element.style.color = colors[currentTextColor];
    });
}

// Función para mostrar el siguiente miembro del equipo
function nextMember() {
    currentMember = (currentMember + 1) % teamMembers.length;
    updateMemberDisplay();
}

// Función para mostrar el miembro anterior del equipo
function prevMember() {
    currentMember = (currentMember - 1 + teamMembers.length) % teamMembers.length;
    updateMemberDisplay();
}

// Función para mostrar un miembro específico
function showMember(index) {
    currentMember = index;
    updateMemberDisplay();
}

// Función para actualizar la visualización del miembro del equipo
function updateMemberDisplay() {
    const member = teamMembers[currentMember];
    
    // Actualizar contenido
    document.getElementById('member-name').textContent = member.name;
    document.getElementById('member-title').textContent = member.title;
    document.getElementById('member-description').textContent = member.description;
    
    // Actualizar foto del empleado
    const memberPhoto = document.querySelector('.member-photo');
    if (member.photo) {
        memberPhoto.style.backgroundImage = `url(${member.photo})`;
        memberPhoto.style.backgroundSize = 'cover';
        memberPhoto.style.backgroundPosition = 'center';
    }
    
    // Actualizar enlaces de redes sociales
    const facebookLink = document.querySelector('.social-icon.facebook');
    const twitterLink = document.querySelector('.social-icon.twitter');
    const linkedinLink = document.querySelector('.social-icon.linkedin');
    
    facebookLink.href = member.facebook || '#';
    twitterLink.href = member.twitter || '#';
    linkedinLink.href = member.linkedin || '#';
    
    // Actualizar indicadores
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        if (index === currentMember) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar la sección de misión por defecto
    showSection('mision');
    
    // Inicializar el display del equipo
    updateMemberDisplay();
});