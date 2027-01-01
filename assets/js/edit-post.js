const params = new URLSearchParams(window.location.search)
const postId = params.get("id")
const titleInput = document.getElementById("title")
const bodyInput = document.getElementById("body")
const userSelect = document.getElementById("userId")

const previewTitle = document.getElementById("previewTitle")
const previewBody = document.getElementById("previewBody")
const previewAuthor = document.getElementById("previewAuthor")

const editPostForm = document.getElementById("editPostForm")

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
        return  json.users
    }
    catch (error) {
        console.log(error)
    }
}
const OldPost= async () => {
    const post = await getPostById()
    const users = await getUsers()
    titleInput.value = post.title
    bodyInput.value = post.body
    users.forEach(user => {
        userSelect.innerHTML += `
            <option value="${user.id}">
                ${user.firstName} ${user.lastName}
            </option>`
    })
    userSelect.value = post.userId
    const selectedUser = users.find(user => user.id === post.userId)
    previewTitle.textContent = post.title
    previewBody.textContent = post.body
    previewAuthor.textContent =`Author: ${selectedUser.firstName} ${selectedUser.lastName}`

    titleInput.addEventListener("input", () => {
        previewTitle.textContent = titleInput.value
    })

    bodyInput.addEventListener("input", () => {
        previewBody.textContent = bodyInput.value
    })

    userSelect.addEventListener("change", () => {
        const selectedUser = users.find(user =>
            user.id == userSelect.value
        )
        previewAuthor.textContent =
            `Author: ${selectedUser.firstName} ${selectedUser.lastName}`
    })
}
OldPost()

const updatePost = async () => {
    try {
        const newPost = {
            title: titleInput.value,
            body: bodyInput.value,
            userId: parseInt(userSelect.value)
        }
        const response = await fetch(`https://dummyjson.com/posts/${postId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Accept":"application/json"
            },
            body: JSON.stringify(newPost)
        });

        const data = await response.json()
        console.log(data)
        window.location.replace(`post.html?id=${postId}`)

    } catch (error) {
        console.log(error)
    }
}
editPostForm.addEventListener("submit", (event) => {
    event.preventDefault()
    updatePost()
})