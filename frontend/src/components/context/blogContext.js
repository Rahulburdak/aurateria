const { createContext, useState, useEffect, useContext } = require("react");
import axios from 'axios'

const BlogContext = createContext()

export function BlogProvider({children}){
    const [ blogs , setBlogs] = useState()
    const baseUrl = process.env.REACT_APP_BLOG_BACKEND_BASE_URL
    const blogApi = process.env.REACT_APP_BLOG_API
    const loadBlogs = async ()=>{
        const url = baseUrl+blogApi
        try {
            //console.log('function called');
            
            const response = await axios.post(url, { user_id: null },
        {
          withCredentials: true,
        })
        //console.log(response);
        
        setBlogs(response.data.data);
        return response.data.data
        
        } catch (error) {
            alert('Some error occured please back after some time.')
            //console.log(error);
            
        }
    }

    useEffect(()=>{
        loadBlogs()        
    }, [])

    return(
        <BlogContext.Provider value={{blogs , loadBlogs}}>
            {children}
        </BlogContext.Provider>
    )


}

export function useBlogContext(){
    return useContext(BlogContext)
}