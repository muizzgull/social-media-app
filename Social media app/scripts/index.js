const username = localStorage.getItem('username');

if (!username) {
  window.location.href = './sign-in.html';
}

const profilePic = localStorage.getItem('profile-pic');

let postData = JSON.parse(localStorage.getItem('posts')) || [{
  id: 1,
  userImage: 'images/sunset.jpg',
  username: 'muizz_gull',
  postImage: 'images/sunset.jpg',
  description: 'A beautiful sunset scene'
},
{
  id: 2,
  userImage: 'images/sunset.jpg',
  username: 'muizz_gull',
  postImage: 'images/sunset-2.jpg',
  description: 'A beautiful sunset scene'
}];

let id = 2;

let savedPosts = JSON.parse(localStorage.getItem('saved-posts')) || [];
let likedPosts = JSON.parse(localStorage.getItem('like-posts')) || [];
let isLiked = false;

function renderPosts() {
  let postHTML = '';

  postData.forEach((post) => {
    let isSaved = false;
    for (let i = 0; i < savedPosts.length; i++) {
      if (savedPosts[i].id === post.id) {
        isSaved = true;
        break;
      }
    }

    
    for(let i = 0; i<savedPosts.length; i++) {
      if(savedPosts[i].id === post.id) {
        isLiked = true;
        break;
      }
    }

    postHTML += `
      <div class="post mt-10 bg-slate-300 min-h-130 w-96 rounded-2xl">
        <div class="user-data flex items-center font-bold">
          <img class="cursor-pointer border-4 border-solid border-gray-400 w-14 h-14 m-2 rounded-full object-cover" src="${post.userImage}">
          <p class="username">${post.username}</p> <!-- Use post.username -->
        </div>

        <div class="post-image flex justify-center ">
          <img class="h-96 w-80 rounded-sm object-cover" src="${post.postImage}">
        </div>

        <div class="utility-container flex mt-2 justify-between px-7">    
                
          <div class="like-container flex-shrink-0 cursor-pointer">
          ${isLiked ? `
            <img class="like-icon-filled hidden" src="images/like-filled.png" data-id="${post.id}">
            ` : `
            <img class="like-icon" src="images/like.png" data-id="${post.id}">
            `}
          </div>

          <div class="description-container flex justify-center flex-col">
            <p class="description max-w-64 break-words">${post.description}</p>
          </div>

          <div class="save-container flex-shrink-0 cursor-pointer">
          ${isSaved ? `
            <img class="save-icon-filled" src="images/save-filled.png" data-id="${post.id}">
            ` : `
            <img class="save-icon" src="images/save.png" data-id="${post.id}">
            `}
          </div>
        </div>
      </div>
    `;
  });

  document.querySelector('.posts-container').innerHTML = postHTML;
  eventListeners();
}

renderPosts();

function eventListeners() {
document.querySelectorAll('.like-container').forEach((container) => {
  container.addEventListener('click', () => {
    const notLike = container.querySelector('.like-icon');
    const liked = container.querySelector('.like-icon-filled');
    if(isLiked) {
    notLike.classList.add('hidden');
    liked.classList.remove('hidden');
    } else {
    notLike.classList.remove('hidden');
    liked.classList.add('hidden');
    }
  });
});
}

document.querySelectorAll('.save-container').forEach((container) => {
  container.addEventListener('click', () => {
    const notSave = container.querySelector('.save-icon');
    const saved = container.querySelector('.save-icon-filled');
    notSave.classList.toggle('hidden');
    saved.classList.toggle('hidden');
  });
});


// if(document.querySelector('.save-icon-filled').classList.contains('hidden')) {
//   document.querySelector('.save-icon').classList.remove();
// }

// if(document.querySelector('.save-icon').classList.contains('hidden')) {
//   document.querySelector('.save-icon-filled').classList.remove();
// }



if (localStorage.getItem('post-visibility') === 'true') {
  document.querySelector('.for-hidden').classList.remove('hidden');
}

document.querySelector('form').addEventListener('submit', (e) => {
  e.preventDefault();

  const postPic = document.querySelector('.post-pic').files[0];
  const description = document.querySelector('.description').value;

  const readerPostPic = new FileReader();


  readerPostPic.addEventListener('load', (e2) => {
    const postPicUrl = e2.target.result;

    postData.unshift({
      id: id += 1,
      userImage: profilePic,
      username: username, // Use the stored username
      postImage: postPicUrl,
      description: description,
    });

    localStorage.setItem('posts', JSON.stringify(postData));

    renderPosts();
    document.querySelector('form').reset(); // Reset the form

  });
  readerPostPic.readAsDataURL(postPic);

  if (!postPic) {
    alert('Please select both Profile picture and post picture');
    document.querySelector('.for-hidden').classList.remove('hidden');
    return;
  }


  document.querySelector('.for-hidden').classList.add('hidden');

});

document.querySelector('.add-post-btn').addEventListener('click', () => {
  document.querySelector('.for-hidden').classList.remove('hidden');
  localStorage.setItem('post-visibility', 'true');
});


let matchingSaved;
const saveIcons = document.querySelectorAll('.save-icon');
const saveIconsFilled = document.querySelectorAll('.save-icon-filled');

saveIcons.forEach((saveIcon) => {
  saveIcon.addEventListener('click', () => {

    const saveId = parseInt(saveIcon.dataset.id);

    postData.forEach((post) => {
      if (post.id === saveId) {
        matchingSaved = post;
        savedPosts.push(matchingSaved);
        localStorage.setItem('saved-posts', JSON.stringify(savedPosts));
        console.log(savedPosts);
      }
    })
    renderPosts();
  });
})

saveIconsFilled.forEach((saveIcon) => {
  saveIcon.addEventListener('click', () => {

    const saveId = parseInt(saveIcon.dataset.id);

    savedPosts.forEach((savedPost, index) => {
      if (saveId === savedPost.id) {
        savedPosts.splice(index, 1);
        localStorage.setItem('saved-posts', JSON.stringify(savedPosts));
      }
      console.log(savedPosts);
    })
    renderPosts();

  });
})


// For Like
let matchingLiked;
const likeIcons = document.querySelectorAll('.like-icon');
const likeIconsFilled = document.querySelectorAll('.like-icon-filled');

likeIcons.forEach((likeIcon) => {
  likeIcon.addEventListener('click', () => {

    const likeId = parseInt(likeIcon.dataset.id);

    postData.forEach((post) => {
      if (post.id === likeId) {
        matchingLiked = post;
        likedPosts.push(matchingLiked);
        localStorage.setItem('liked-posts', JSON.stringify(likedPosts));
        console.log(likedPosts);
      }
    })
    renderPosts();
  });
})

likeIconsFilled.forEach((likeIcon) => {
  likeIcon.addEventListener('click', () => {

    const likeId = parseInt(likeIcon.dataset.id);

    likedPosts.forEach((likedPost, index) => {
      if (likeId === likedPost.id) {
        likedPosts.splice(index, 1);
        localStorage.setItem('liked-posts', JSON.stringify(likedPosts));
      }
      console.log(likedPosts);
    })
    renderPosts();

  });
})




const discardButton = document.querySelector('.discard-btn');

discardButton.addEventListener('click', () => {
  document.querySelector('.for-hidden').classList.add('hidden');
  localStorage.setItem('post-visibility', 'false');
})