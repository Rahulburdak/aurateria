import React, { useEffect, useState } from 'react';
import '../../css/blogsmain.css';
import { useBlogContext } from '../../context/blogContext';
import Loader from '../loader/Loader';
import { useNavigate } from 'react-router-dom';

const Blogsmain = () => {
  const { blogs, loadBlogs } = useBlogContext();
  const [loader, setLoader] = useState(true);
  const [data, setData] = useState([]);
  const baseUrl = process.env.REACT_APP_BLOG_BACKEND_BASE_URL;
  const navigate = useNavigate()

  useEffect(() => {
    if (blogs && blogs.length > 0) {
      setData(blogs);
      setLoader(false);
    }
  }, [blogs]);

  const loadMoreBlogs = async () => {
    const prevLength = blogs?.length || 0;
    setLoader(1)
    const newBlogs = await loadBlogs(); 
    setLoader(0)
    setTimeout(() => {
    //   const newBlogs = blogs?.slice(prevLength) || [];
      if (newBlogs.length > 0) {
        setData((prev) => [...data, ...newBlogs]);
      }
    }, 500);
  };

  const handleBlogView = (id)=>{
    navigate(`/view/${id}`)
  }

  if (loader) return <Loader />;

  return (
    <section id="blogs_main_container">
      <div className="blogs-wrapper">
        {data.map((blog) => (
          <div className="card-blogs" key={blog.id} onClick={()=>handleBlogView(blog.id)}>
            <figure>
              <img src={`${baseUrl}/storage/${blog.image}`} alt={blog.title} />
            </figure>
            <h3>{blog.title}</h3>
            <p>{blog.sub_title}</p>
            <button className="btn">
              Read more <span>&rarr;</span>
            </button>
          </div>
        ))}
      </div>

      <div className="blogs-explore-btn">
        <button className="btn" onClick={loadMoreBlogs}>
          Load more <span>&rarr;</span>
        </button>
      </div>
    </section>
  );
};

export default Blogsmain;
