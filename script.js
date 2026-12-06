
// Sample blog posts
const samplePosts = [
    {
        title: "Welcome to My Blog",
        content: "This is my first blog post."
    },
    {
        title: "Learning JavaScript",
        content: "Today I learned about DOM manipulation and event listeners."
    },
    {
        title: "Web Development Tips",
        content: "Always write clean and maintainable code."
    }
]

// Create a blog post
const createPost = (title, content) => {

    // Select the blog post container
    const postContainer = document.getElementById("blog-posts-container")

    // Create the main post container
    const post = document.createElement("div")
    post.classList.add("blog-post")

    // Create title
    const postTitle = document.createElement("h2")
    postTitle.textContent = title

    // Create edit title button
    const editTitleBtn = document.createElement("button")
    editTitleBtn.textContent = "Edit Title"

    editTitleBtn.addEventListener("click", () => {
        const newTitle = prompt("Enter a new title:", postTitle.textContent)

        if (newTitle) {
            postTitle.textContent = newTitle
        }
    })

    // Create content
    const postContent = document.createElement("p")
    postContent.textContent = content

    // Create edit content button
    const editContentBtn = document.createElement("button")
    editContentBtn.textContent = "Edit Content"

    editContentBtn.addEventListener("click", () => {
        const newContent = prompt("Enter new content:", postContent.textContent)

        if (newContent) {
            postContent.textContent = newContent
        }
    })

    // Create delete post button
    const deletePostBtn = document.createElement("button")
    deletePostBtn.textContent = "Delete Post"

    deletePostBtn.addEventListener("click", () => {
        post.remove()
    })

    // Add elements to the post
    post.appendChild(postTitle)
    post.appendChild(editTitleBtn)
    post.appendChild(postContent)
    post.appendChild(editContentBtn)
    post.appendChild(deletePostBtn)

    // Add the post to the main container
    postContainer.appendChild(post)
}

// Display sample posts
samplePosts.forEach((post) => {
    createPost(post.title, post.content)
})

// Add a new blog post
const addPostBtn = document.getElementById("add-post-btn")

addPostBtn.addEventListener("click", () => {
    const title = prompt("Enter blog title:")
    const content = prompt("Enter blog content:")

    if (title && content) {
        createPost(title, content)
    }
})
