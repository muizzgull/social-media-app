const button = document.querySelector('button');
const userNameInput = document.querySelector('.user-name-input');
const passwordInput = document.querySelector('.password-input');

button.addEventListener('click', () => {

  const storedUserName = localStorage.getItem('username') || '';
  const storedPassword = localStorage.getItem('password') || '';

  if (userNameInput.value !== storedUserName || passwordInput.value !== storedPassword) {
    document.querySelector('.error').classList.add('error-shown');

  } else {
    window.location.href = './index.html';
  }
});