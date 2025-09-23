import { blogPosts } from "./data.js";

const blogSection = document.getElementById('blog-section')



function getBlogPosts(){
  let htmlPost = blogPosts.map(function(post){
    `
        <div class="blog" id="blog">
            <img src="${post.image}" alt="">
            <p class="blog-date">${post.date}</p>
            <h2>${post.title}</h2>
            <p>${post.preview}</p>
          </div>
      `
  })
  return htmlPost
}

console.log(typeof getBlogPosts())

function renderBlog(){
  return blog.innerHTML 
}

renderBlog()



