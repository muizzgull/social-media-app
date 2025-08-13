const button = document.querySelector('button');
const userNameInput = document.querySelector('.user-name-input');
const passwordInput = document.querySelector('.password-input');
const codeInput = document.querySelector('.code-input');


button.addEventListener('click', () => {

  const storedUserName = localStorage.getItem('username') || '';
  let storedPassword = localStorage.getItem('password') || '';
  const storedCode = localStorage.getItem('code') || '';

  if (!userNameInput.value || userNameInput.value !== storedUserName) {
    document.querySelector('.error-username').classList.add('error-username-shown');
    return;
  } 
    if (userNameInput.value) {
    document.querySelector('.error-username').classList.remove('error-username-shown');
  } 

    if (passwordInput.value.length < 8) {
    document.querySelector('.password-error').classList.add('password-error-shown');
    return;

  } else {
    storedPassword = passwordInput.value
    document.querySelector('.password-error').classList.remove('password-error-shown');
  }

  if(!codeInput.value) {
    document.querySelector('.error-code').classList.add('error-code-shown');
    document.querySelector('.code-digits-error').classList.remove('code-digits-error-shown');
    return;
  }

    if(codeInput.value) {
    document.querySelector('.error-code').classList.remove('error-code-shown');
  }

  if(codeInput.value.length < 6 || codeInput.value.length > 6) {
    document.querySelector('.code-digits-error').classList.add('code-digits-error-shown');
    return;
  } else {
     document.querySelector('.code-digits-error').classList.remove('code-digits-error-shown');
  }

  localStorage.setItem('password', storedPassword);


  alert('Now you will be directed to Sign In page.\nEnter Your new details there correctly.');

  window.location.href = './sign-in.html';
});