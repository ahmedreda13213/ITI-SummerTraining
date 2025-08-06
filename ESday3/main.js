
// fetch('user.json')
//   .then(response => response.json())
//   .then(users => {
//     const userTabs = document.getElementById('userTabs');
//     users.forEach(user => {
//       const btn = document.createElement('button');
//       btn.className = 'tab';
//       btn.textContent = user.name;
//       btn.onclick = () => getPostsByUser(user.id, user.name);
//       userTabs.appendChild(btn);
//     });
//   })
//   .catch(error => {
//     console.error( error);
//   });


// async function getPostsByUser(userId, userName) {
//   const postList = document.getElementById('postList');
//   postList.innerHTML = `<h2>Posts by ${userName}</h2><p>Loading...</p>`;

//   try {
//     const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
//     const posts = await response.json();

//     posts.sort((a, b) => a.title.localeCompare(b.title));

//     postList.innerHTML = `<h2>Posts by ${userName}</h2>`;
//     const postsGrid = document.createElement('div');
//     postsGrid.className = 'posts';

//     posts.forEach(post => {
//       const div = document.createElement('div');
//       div.className = 'post';
//       div.setAttribute('data-id', post.id);

//       const title = document.createElement('h3');
//       title.textContent = post.title;

//       const body = document.createElement('p');
//       body.textContent = post.body;

//       div.appendChild(title);
//       div.appendChild(body);
//       postsGrid.appendChild(div);
//     });

//     postList.appendChild(postsGrid);

//   } catch (error) {
//     postList.innerHTML = `<p>error</p>`;
//     console.error(error);
//   }
// }


 let currentUserId = null;

   async function loadUsers() {
     try {
     const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to load users');

        const users = await res.json();
        const tabContainer = document.getElementById('userTabs');
        tabContainer.innerHTML = '';

     users.forEach(user => {
     const btn = document.createElement('button');
       btn.className = 'tab';
         btn.textContent = user.name;
       btn.dataset.userId = user.id;

       btn.onclick = () => {
                        
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
             });
                        
                      
         btn.classList.add('active');
                        
             loadPosts(user.id);
                    };

       tabContainer.appendChild(btn);
        });
       } catch (err) {
       console.error('Error loading users:', err);
       const tabContainer = document.getElementById('userTabs');
        tabContainer.innerHTML = '<div class="placeholder">Error loading users</div>';
         }
        }

        async function loadPosts(userId) {
            try {
     currentUserId = userId;
     const postContainer = document.getElementById('postContainer');
     const postsGrid = document.getElementById('posts');
     postContainer.innerHTML = '';
    postsGrid.innerHTML = '<div class="placeholder">Loading posts...</div>';

     const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
      if (!res.ok) throw new Error('Failed to load posts');

        const posts = await res.json();
        postsGrid.innerHTML = '';

         if (posts.length === 0) {
          postsGrid.innerHTML = '<div class="placeholder">No posts found for this user</div>';
         return;
        }

       posts.forEach((post, index) => {
       const postCard = document.createElement('div');
     postCard.className = 'post-card';
     postCard.innerHTML = `
    <div class="post-number">${index + 1}</div>
       <h3 class="post-title">${post.title}</h3>
     <p class="post-content">${post.body}</p>
       `;
    postsGrid.appendChild(postCard);
     });
            } catch (err) {
     console.error('Error loading posts:', err);
     const postsGrid = document.getElementById('posts');
    postsGrid.innerHTML = '<div class="placeholder">Error loading posts</div>';
        }
        }

       
        loadUsers();
