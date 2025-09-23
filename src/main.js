import { blogPosts } from "./data.js";

const blogSection = document.getElementById('blog-section')
const viewMoreBtn = document.getElementById('view-more')

let visibleCount = 6

function renderBlog(){
  const htmlPost = blogPosts.slice(0, visibleCount).map(function(post){
    return `
        <div class="blog" id="blog">
            <img src="${post.image}" alt="">
            <p class="blog-date">${post.date}</p>
            <h2>${post.title}</h2>
            <p>${post.preview}</p>
          </div>
      `
  }).join('')

  viewMoreBtn.style.display = visibleCount < blogPosts.length ? 'block' : 'none'

  blogSection.innerHTML = htmlPost
}

viewMoreBtn.addEventListener('click', function(){
  visibleCount += 3;
  renderBlog()
})

renderBlog()



