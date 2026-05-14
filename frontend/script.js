const API_URL = "http://localhost:5000/api/posts";

let editPostId = null;


// FETCH POSTS
async function fetchPosts() {

    const response = await fetch(API_URL);

    const posts = await response.json();

    const postsDiv = document.getElementById("posts");

    postsDiv.innerHTML = "";

    posts.forEach(post => {

        postsDiv.innerHTML += `
            <div class="post">

                <h2>${post.title}</h2>

                <p>${post.content}</p>

                <button onclick="editPost(
                    '${post._id}',
                    '${post.title}',
                    '${post.content}'
                )">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deletePost('${post._id}')">
                    Delete
                </button>

            </div>
        `;
    });
}


// CREATE OR UPDATE POST
async function createPost() {

    const title = document.getElementById("title").value;

    const content = document.getElementById("content").value;

    if (!title || !content) {

        alert("Please fill all fields");

        return;
    }


    // UPDATE POST
    if (editPostId) {

        await fetch(`${API_URL}/${editPostId}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                content
            })

        });

        editPostId = null;

    }

    // CREATE POST
    else {

        await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                content
            })

        });

    }

    document.getElementById("title").value = "";

    document.getElementById("content").value = "";

    fetchPosts();
}


// EDIT POST
function editPost(id, title, content) {

    document.getElementById("title").value = title;

    document.getElementById("content").value = content;

    editPostId = id;
}


// DELETE POST
async function deletePost(id) {

    await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    fetchPosts();
}


fetchPosts();