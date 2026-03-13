// Select the comments container and add-comment button
const comments = document.getElementById('comments');
const addBtn = document.getElementById('add-comment');
let commentCount = 2;

// Event delegation: handle Like and Dislike button clicks
comments.addEventListener('click', function(event) {
  const likeBtn = event.target.closest('.like-btn');
  const dislikeBtn = event.target.closest('.dislike-btn');

  if (likeBtn) {
    const countSpan = likeBtn.querySelector('.like-count');
    countSpan.textContent = parseInt(countSpan.textContent) + 1;
  }

  if (dislikeBtn) {
    const countSpan = dislikeBtn.querySelector('.dislike-count');
    countSpan.textContent = parseInt(countSpan.textContent) + 1;
  }
});

// Dynamically add new comments
addBtn.addEventListener('click', function() {
  commentCount++;
  const newComment = document.createElement('div');
  newComment.classList.add('comment');
  newComment.innerHTML = `
    <p>Comment ${commentCount}</p>
    <button class="like-btn">Like (<span class="like-count">0</span>)</button>
    <button class="dislike-btn">Dislike (<span class="dislike-count">0</span>)</button>
  `;
  comments.appendChild(newComment);
});