<script src="js/admin.js"></script>
document.getElementById('loginBtn').addEventListener('click', () => {
  const usuario = document.getElementById('usuario').value.trim();
  const password = document.getElementById('password').value.trim();

  if (!usuario || !password) {
    alert('Por favor, complete todos los campos.');
    return;
  }
  console.log('Usuario:', usuario);
  console.log('Contraseña:', password);
  alert('Datos enviados a la consola (F12).');
});

document.getElementById('signupBtn').addEventListener('click', () => {
  window.location.href = 'pagina3.html';
});

document.getElementById('cancelBtn').addEventListener('click', () => {
  window.location.href = 'pagina1.html';
});
