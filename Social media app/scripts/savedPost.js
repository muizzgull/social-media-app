let savedPosts = JSON.parse(localStorage.getItem('saved-posts')) || [];
console.log(savedPosts);

function renderSaved() {
let savedPostsHTML = '';
savedPosts.forEach((savedPost) => {
  savedPostsHTML += `
    <div class="image-container w-72">
      <img class="rounded-lg h-96 w-72 object-cover" src="${savedPost.postImage}">
      <div class="flex justify-center">
        <p class="break-words max-w-72">${savedPost.description}</p>
      </div>
      <div class="save-container flex justify-end -my-2 cursor-pointer" data-id="${savedPost.id}">
        <img src="images/save-filled.png">
      </div>
    </div>
  `;
});
document.querySelector('.saved-grid').innerHTML = savedPostsHTML;

const saveIcons = document.querySelectorAll('.save-container');


saveIcons.forEach((saveIcon) => {
  saveIcon.addEventListener('click', () => {

    const saveId = parseInt(saveIcon.dataset.id);

    savedPosts.forEach((savedPost, index) => {
      if(saveId === savedPost.id) {
        savedPosts.splice(index, 1);
        localStorage.setItem('saved-posts', JSON.stringify(savedPosts));
        renderSaved();
        console.log(savedPosts);
      }
    })
  });
})
}
renderSaved();


