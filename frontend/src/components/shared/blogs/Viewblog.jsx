 import React, { useState ,useEffect} from 'react';
import '../../css/viewblog.css';
import '../../css/view.css';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../loader/Loader';
import Navbar from '../Navbar';
import Footer from '../Footer/Footer';
const Viewblog = () => { 
 
 const [postData , setPostData] = useState({})
 const {id} = useParams()
 const [loading , setLOading] = useState(1)
 const navigate = useNavigate()

 const baseUrl = process.env.REACT_APP_BLOG_BACKEND_BASE_URL;

 
 
const baseURL = process.env.REACT_APP_API_BASE_URL;
const copyCode = (code) => {
  if (!navigator.clipboard) {
    console.error("Clipboard API not available");
    return;
  }
 
  navigator.clipboard.writeText(code)
    .then(() => {
      setNotify({
        active: true,
        message: "Code Copied!",
        color: "success_light",
      });
 
      setTimeout(() => {
        setNotify({ active: false, message: "", color: "" });
      }, 2000);
    })
    .catch((err) => console.error("Failed to copy text:", err));
};
 
      // Add copy buttons to code blocks after rendering
      useEffect(() => {
        const codeBlocks = document.querySelectorAll(".preview-description  pre ");
   
        codeBlocks.forEach((codeBlock) => {
          if (codeBlock.parentElement.querySelector(".copy-button")) return;
   
          const copyButton = document.createElement("button");        
         
          copyButton.innerText = "Copy";
          copyButton.className = "copy-button";
          copyButton.onclick = () => {
            copyCode(codeBlock.innerText);
            copyButton.innerText = "Copied";
            if (!copyButton.classList.contains("copied-button")) {
              copyButton.classList.add("copied-button");
            }
          };
   
          codeBlock.style.position = "relative";
          codeBlock.appendChild(copyButton);
        });
      }, []);

      useEffect(()=>{
      getPostData()
      } , [id])

      const getPostData = async()=>{
        const url = baseUrl+'/api/user/post/details'

        try {
            const response = await axios.post(url , { post_id : id })
            setPostData(response.data)
            ////console.log(response.data);
            
            setLOading(0)
                        
        } catch (error) {
                    navigate('/')
        }
      }
if(loading) return <Loader/>
  return (
    <>
      <section>
        <Navbar/>
          <article id='view_post_main'>
        <aside className='ads'>
            {/* this is the add section */}
        </aside>
        <main className="preview-content-inner">
        <main >
     <section className='view-page-profile' >
       

     </section>
     
     <h1>{postData?.post.title || "Post Title"}</h1>
     <h2>{postData?.post.sub_title || "Post Subtitle"}</h2>
     {postData?.post.image && (
       <img  
      //  src=
                  src={
              postData?.post.image.startsWith("http")
                ? postData?.post.image
                : `${baseURL}/storage/${postData?.post.image}`
            }
       
      //  {baseURL+'/storage/'+postData?.post.image}
        alt="Preview" className="preview-image" />
     )}
    </main>
     <div
       className="preview-description"
       dangerouslySetInnerHTML={{
         __html: postData?.post.description || "<p>Post content preview...</p>",
       }}
     />
        </main>
        <aside className='ads'>
            {/* this is the add section */}
        </aside>
 
       
    </article>

    <Footer/>
      </section>
 
 
    </>
  )
}
 
export default Viewblog;
 