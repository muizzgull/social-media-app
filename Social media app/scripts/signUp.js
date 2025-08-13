export const details = {
  userName: localStorage.getItem('username') || '',
  password: localStorage.getItem('password') || '',
  code: localStorage.getItem('code') || '',
};



const button = document.querySelector('button');
const userNameInput = document.querySelector('.user-name-input');
const passwordInput = document.querySelector('.password-input');
const codeInput = document.querySelector('.code-input');

button.addEventListener('click', () => {

  if (userNameInput.value.length < 3) {
    document.querySelector('.username-error').classList.add('username-error-shown');
    return;

  } else {
    document.querySelector('.username-error').classList.remove('username-error-shown');
  }

  if (passwordInput.value.length < 8) {
    document.querySelector('.password-error').classList.add('password-error-shown');
    return;

  } else {
    document.querySelector('.password-error').classList.remove('password-error-shown');
  }

  if (codeInput.value.length < 6 || codeInput.value.length > 6) {
    document.querySelector('.code-error').classList.add('code-error-shown');
    return;

  } else {
    document.querySelector('.code-error').classList.remove('code-error-shown');
  }


  details.userName = userNameInput.value;
  details.password = passwordInput.value;
  details.code = codeInput.value;

  localStorage.setItem('username', details.userName);
  localStorage.setItem('password', details.password)
  localStorage.setItem('code', details.code);

  document.querySelector('.sign-in-page-link').classList.add('sign-in-page-link-shown');
  document.querySelector('.account-created-msg').classList.add('account-created-msg-shown');

  userNameInput.value = '';
  passwordInput.value = '';
  codeInput.value = '';
});

const learnCode = document.querySelector('.learn-text');
const hideText = document.querySelector('.hide-text');


learnCode.addEventListener('click', (e) => {
  e.preventDefault();

  document.querySelector('.learn-container').classList.add('learn-container-dissapeared');
  document.querySelector('.learn-code').classList.add('learn-code-shown');
  document.querySelector('.hide-text').classList.add('hide-text-shown');
  hideText.classList.remove('hide-text-dissapeared');

});


hideText.addEventListener('click', () => {
  hideText.classList.add('hide-text-dissapeared');
  document.querySelector('.learn-container').classList.remove('learn-container-dissapeared');
  document.querySelector('.learn-code').classList.remove('learn-code-shown');

});


const profilePicInput = document.querySelector('.profile-pic');
const imageContainer = document.querySelector('.profile-image-container');

let profilePicUrl = localStorage.getItem('profile-pic');

if (profilePicUrl) {
  imageContainer
    .innerHTML = `
          <img class="profile-image" src="${profilePicUrl}">
          `;
}

profilePicInput.addEventListener('change', (e) => {
  const profilePic = e.target.files[0];

  if (profilePic) {
    const readerProfilePic = new FileReader();

    readerProfilePic.addEventListener('load', (e) => {
      profilePicUrl = e.target.result;

      localStorage.setItem('profile-pic', profilePicUrl);
    });

    readerProfilePic.readAsDataURL(profilePic);
  }
});



