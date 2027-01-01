const params = new URLSearchParams(window.location.search)
const postId = params.get("id")
// console.log(postId)
const postTitle = document.getElementById("postTitle")
const postBody = document.getElementById("postBody")
const postTags = document.getElementById("postTags")
const authorName = document.getElementById("authorName")
const authorImage = document.getElementById("authorImage")
const likesCount = document.getElementById("likesCount")
const likeBtn = document.getElementById("likeBtn")
const viewsCount = document.getElementById("viewsCount")
const commentsContainer = document.getElementById("commentsContainer")
const commentForm = document.getElementById("commentForm")
const commentInput = document.getElementById("commentInput")
const editBtn = document.getElementById("editBtn")
const deleteBtn = document.getElementById("deleteBtn")
const deleteModal = document.getElementById("deleteModal")
const confirmDelete = document.getElementById("confirmDelete")
const cancelDelete = document.getElementById("cancelDelete")
const getPostById=async ()=>{
    try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}`,{
    method:"GET",
            headers :{
            "Accept":"application/json"  
        }
})
const post = await response.json()
return post
    } catch (error) {
        
    }
}
const getUsers= async () =>{
    try {
        const response = await fetch("https://dummyjson.com/users?limit=208",{
        method :"GET",
        headers :{
            "Accept":"application/json"  
        }
    })
    let json = await response.json()
        return json.users
    }
    catch (error) {
        console.log(error)
    }
}
const getComments = async () => {
    try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}/comments`,{
            method :"GET",
            headers :{
                "Accept":"application/json" 
            }
        })
        const data = await response.json()
        return data.comments
    } catch (error) {
        console.log(error)
    }
}
getPostById()
getUsers()
const read=async ()=>{
    const post=await getPostById()
    const users= await getUsers()
    let isLiked = false
    const user=users.find(user => user.id===post.userId)
    // console.log(post)
    // console.log(user)
    
    postTitle.textContent = post.title
    postBody.textContent = post.body
    postTags.innerHTML = ""
    post.tags.forEach(tag => {
        postTags.innerHTML += `<span class="tag">${tag}</span>`
    })
    likesCount.textContent = post.reactions.likes
    likeBtn.addEventListener("click", () => {
        let currentLikes = parseInt(likesCount.textContent)
        if (isLiked === false) {
            currentLikes++
            isLiked = true
            likeBtn.classList.add("active")
        } else {
            currentLikes--
            isLiked = false
            likeBtn.classList.remove("active")
        }
        likesCount.textContent = currentLikes
    })
    viewsCount.textContent = post.views

    authorName.textContent = `${user.firstName} ${user.lastName}`
    authorImage.src = user.image
    function viewComments(comments) {
    commentsContainer.innerHTML = ""
    comments.forEach(comment => {
        commentsContainer.innerHTML +=` 
            <div class="comment">
                <h4>${comment.user.fullName}</h4>
                <p>${comment.body}</p>
            </div>`
    })
    }
    const comments = await getComments()
    viewComments(comments)
}
read()
commentForm.addEventListener("submit", (event) => {
    event.preventDefault()
    const commentText = commentInput.value
    if (commentText !== "") {
        commentsContainer.innerHTML +=` 
            <div class="comment">
                <h4>You</h4>
                <p>${commentText}</p>
            </div>`
        commentInput.value = ""
        commentInput.placeholder = "Write your comment..."
    }
})

editBtn.addEventListener("click", () => {
    window.location.assign (`edit-post.html?id=${postId}`)
})

deleteBtn.addEventListener("click", () => {
    deleteModal.style.display = "flex"
})

cancelDelete.addEventListener("click", () => {
    deleteModal.style.display = "none"
})

const deletePost = async () => {
    try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: "DELETE",
            headers:{
                "Accept":"application/json"
            }
        })
        const data = await response.json()
        console.log(data)
        window.location.replace("posts.html") 
    } catch (error) {
        console.log(error)
    }
}
confirmDelete.addEventListener("click", deletePost)
