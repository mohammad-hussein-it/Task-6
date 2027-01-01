const titleInput = document.getElementById("title")
const bodyInput = document.getElementById("body")
// console.log(titleInput,bodyInput)
const previewTitle = document.getElementById("previewTitle")
const previewBody = document.getElementById("previewBody")
// console.log(previewTitle,previewBody)
const bodyCounter = document.getElementById("bodyCounter")
const userSelect = document.getElementById("userId")
const previewAuthor = document.getElementById("previewAuthor")
const addPostForm = document.getElementById("addPostForm")

titleInput.addEventListener("input", () => {
    previewTitle.textContent = titleInput.value
})
bodyInput.addEventListener("input", () => {
    bodyCounter.textContent = bodyInput.value.length + " characters"
    previewBody.textContent = bodyInput.value
})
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
const selectUsers= async () =>{
    const users=await getUsers()
    users.forEach(user => {
        userSelect.innerHTML+=`
        <option value="${user.id}">${user.firstName} ${user.lastName}</option>`
    })
}
selectUsers()
userSelect.addEventListener("change", () => {
    const selectedUser = userSelect.options[userSelect.selectedIndex]
    previewAuthor.textContent = "Author: " + selectedUser.textContent
})
const createPost = async (event) => {
    try {
        event.preventDefault();
        const newPost = {
            title: titleInput.value,
            body: bodyInput.value,
            userId: parseInt(userSelect.value)
        }
        const response = await fetch("https://dummyjson.com/posts/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept":"application/json"
            },
            body: JSON.stringify(newPost)
        })
        const data = await response.json()
        console.log(data)
        window.location.replace("posts.html")
    } catch (error) {
        console.log(error)
    }
}
addPostForm.addEventListener("submit",createPost)