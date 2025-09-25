import { blogPosts } from "./data.js";

const blogSection = document.getElementById('blog-section')
const recentBlogs = document.getElementById('recent-blogs')
const viewMoreBtn = document.getElementById('view-more')
const aboutRecentBlogs = document.getElementById('recent-blogs-about')


let visibleCount = 6

function createPostHtml(post){
  return `
        <div class="blog" id="blog">
            <img src="${post.image}" alt="">
            <p class="blog-date">${post.date}</p>
            <h2>${post.title}</h2>
            <p>${post.preview}</p>
          </div>
      `
}

function renderBlogList(){
  if (!blogSection) return

  const htmlPost = blogPosts
    .slice(0, visibleCount)
    .map(createPostHtml)
    .join('')

  if (viewMoreBtn){
    viewMoreBtn.style.display = visibleCount < blogPosts.length ? 'block' : 'none'
  }

  blogSection.innerHTML = htmlPost
}

function renderRecentBlogs(){
  if (!recentBlogs) return

  const htmlRecent = blogPosts
    .slice(0, 3)
    .map(createPostHtml)
    .join('')

  recentBlogs.innerHTML = htmlRecent
}

function renderAboutRecentBlogs(){
  if (!aboutRecentBlogs) return

  const htmlRecent = blogPosts
    .slice(0, 3)
    .map(createPostHtml)
    .join('')

  aboutRecentBlogs.innerHTML = htmlRecent
}



if (viewMoreBtn){
  viewMoreBtn.addEventListener('click', function(){
    visibleCount += 3;
    renderBlogList()
  })
}

renderBlogList()
renderRecentBlogs()
renderAboutRecentBlogs()

