const postsContainer=document.getElementById("postsContainer")
const tagsFilter = document.getElementById("tagsFilter")
const searchInput = document.getElementById("searchInput")
const sliderContent = document.getElementById("sliderContent")

const getPosts= async () =>{
    try {
        const response = await fetch("https://dummyjson.com/posts",{
        method :"GET",
        headers :{
            "Accept":"application/json"  
        }
    })
    let json = await response.json()
        return json
    }
    catch (error) {
        console.log(error)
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
        return json
    }
    catch (error) {
        console.log(error)
    }
}
let allPosts=[]
let selectedTag="All"
let searchNow=""
const read =async ()=>{
    try {
        const postsData= await getPosts()
        const posts=postsData.posts
        allPosts=posts
        const usersData= await getUsers()
        const users=usersData.users
        
        const sortedPosts = [...allPosts].sort((a, b) => {
            return b.reactions.likes - a.reactions.likes
        })
        const topFivePosts = sortedPosts.slice(0, 5)
        // console.log(topFivePosts)

        function Slider() {
            sliderContent.innerHTML = ""
            topFivePosts.forEach(post => {
                const user = users.find(user => user.id === post.userId)
                const shortBody = post.body.slice(0, 250) + "..."
                sliderContent.innerHTML +=` 
                    <div class="slide">
                        <div class="post-card">
                            <h3>${post.title}</h3>
                            <p>${shortBody}</p>
                            <div class="post-info-slider">
                                    <p>Likes: ${post.reactions.likes}</p>
                                    <p>Views: ${post.views}</p>
                            </div>
                            <div class="author">
                                <img src="${user.image}" alt="${user.firstName}">
                                <span>${user.firstName} ${user.lastName}</span>
                            </div>
                        </div>
                    </div>`
    
            })
            const slide=sliderContent.querySelector(".slide")
            slide.style.display = "block"
            const slides = sliderContent.querySelectorAll(".slide")
            const nextBtn = document.getElementById("nextBtn")
            const prevBtn = document.getElementById("prevBtn")
            const sliderDots = document.getElementById("sliderDots")
            const dots = sliderDots.querySelectorAll(".dot")
            console.log(slides,nextBtn,prevBtn)
            let currentSlide = 0             

            function showSlide() {
                sliderContent.style.transform = `translateX(-${currentSlide * 100}%)`
                dots.forEach((dot, index) => {
                    if (index === currentSlide) {
                        dot.classList.add("active")
                    } else {
                        dot.classList.remove("active")
                    }
                })
            }
            showSlide()
            nextBtn.addEventListener("click", () => {
                if (currentSlide < slides.length - 1) {
                    currentSlide++
                } else {
                    currentSlide = 0
                }
                showSlide()
            })

            prevBtn.addEventListener("click", () => {
                if (currentSlide > 0) {
                    currentSlide--
                } else {
                    currentSlide = slides.length - 1
                }
                showSlide()
            })
            dots.forEach((dot, index) => {
                dot.addEventListener("click", () => {
                    currentSlide = index
                    showSlide()
                })
            })
            let sliderInterval = setInterval(() => {
                nextBtn.click()
            }, 3500)
            const featuredSlider = document.getElementById("featuredSlider")
            featuredSlider.addEventListener("mouseenter", () => {
                clearInterval(sliderInterval)
            })
            featuredSlider.addEventListener("mouseleave", () => {
                sliderInterval = setInterval(() => {
                    nextBtn.click()
                }, 3000)
            })
        }
        Slider()
        
        function getTags() {
            const tags = []
            allPosts.forEach(post => {
                tags.push(...post.tags)
            })
            const uniqueTags = [...new Set(tags)]
            return uniqueTags;
        }
        function TagButtons() {
            const uniqueTags = getTags()
            let buttonsHTML = `<button class="tag-btn active" data-tag="all">All</button>`
            uniqueTags.forEach(tag => {
                buttonsHTML += 
                    `<button class="tag-btn" data-tag="${tag}">${tag}</button>`
            })
            tagsFilter.innerHTML = buttonsHTML
        }
        function veiwPosts(posts) {
            postsContainer.innerHTML = ""
            posts.forEach(post => {
                const user = users.find(user => user.id === post.userId)
                const shortBody = post.body.slice(0, 100) + "..."
                const tagsHTML = post.tags.map(tag => {
                    return `<span class="tag">${tag}</span>`
                }).join("")
                const postCard =`
                    <div class="post-card">
                        <h3>${post.title}</h3>
                        <p>${shortBody}</p>
                        <div class="post-tags">${tagsHTML}</div>
                        <div class="post-info">
                            <p>Likes: ${post.reactions.likes}</p>
                            <p>Views: ${post.views}</p>
                        </div>
                        <div class="author">
                            <img src="${user.image}" alt="${user.firstName}">
                            <span>${user.firstName} ${user.lastName}</span>
                        </div>
                        <a onclick="location.href='post.html?id=${post.id}'" class="details-btn">View Details</a>
                    </div>`
                postsContainer.innerHTML += postCard
            })
        }
        function filterPosts() {
            const filteredPosts = allPosts.filter(post => {
                const user = users.find(user => user.id === post.userId)
                const fullName = `${user.firstName} ${user.lastName}`.toLowerCase()
                const matchesTag = selectedTag === "all" || post.tags.includes(selectedTag)
                const matchesSearch =
                    post.title.toLowerCase().includes(searchNow) || fullName.includes(searchNow)
                return matchesTag && matchesSearch
            })
            veiwPosts(filteredPosts)
        }
        TagButtons()
        tagsFilter.addEventListener("click", (event) => {
            const clickTag = event.target.dataset.tag
            selectedTag=clickTag
            // console.log(selectedTag)
            const buttons = document.querySelectorAll(" #tagsFilter button")
            buttons.forEach(button => {
                button.classList.remove("active")
            })
            event.target.classList.add("active")
            filterPosts()
            })
        searchInput.addEventListener("input",()=>{
            searchNow=searchInput.value.toLowerCase()
            filterPosts()
        })
        veiwPosts(allPosts)
    } catch (error) {
        console.log(error)
    }
}
read()
