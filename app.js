var cl = console.log;

const blogForm = document.getElementById('blogForm')
const titleControl = document.getElementById('title')
const contentControl = document.getElementById('content')
const blogContainer = document.getElementById('blogContainer')

let blogsArr = [
    {
        title:'Promise (es-6)',
        content:'Promises are introduced in es6 2015'
    },
    {
        title:'Async Await (es-7)',
        content:'Promises are interoduced in es7 2016'
    }
]


const snackBar = (msg,icon)=>{
    Swal.fire({  
        title:msg,
        icon:icon,
        timer:1000
    })
}

    const onBlogAdd = eve =>{
        eve.preventDefault()
    
        let blogObj = {
            title:titleControl.value,
            content:contentControl.value
        }
            cl(blogObj)
            creatBlog(blogObj)
    }
    const creatBlog = blogObj =>{
        setTimeout(()=>{
            let err = Math.random() >= 0.2 ? false : true;
            if(!err){
                blogsArr.unshift(blogObj)
                fetchBlog()
            }else{
                snackBar(`Something went wrong while fetching blog`, 'error')
            }
        },1000)
    }  
        
        const fetchBlog = () =>{
        setTimeout(()=>{
            let err = Math.random() >= 0.2 ? false : true;
            if(!err){
               let data = blogsArr
                templating(data)
            }else{
                snackBar(`Something went wrong while fetching blog`, 'error')
            }
        },1000)
    }  

    const templating = arr =>{
        let result = ''

        arr.forEach(blog => {
            result += `<div class="col-md-4 mb-4">
                 <div class="card">
                <div class="card-header">
                    <h3 class="m-0">${blog.title}</h3>
                </div>
                    <div class="card-body">
                        <p class="m-0">
                            ${blog.content}
                        </p>
                    </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button class="btn btn-sm btn-outline-primary">Edit</button>
                            <button class="btn btn-sm btn-outline-danger">Remove</button>
                        </div>
            </div>
                </div>`
        })
        blogContainer.innerHTML = result
    }
        templating(blogsArr)

        blogForm.addEventListener('submit',onBlogAdd)
        