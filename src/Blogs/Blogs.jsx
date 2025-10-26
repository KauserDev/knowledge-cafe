import { useEffect, useState } from "react";
import Blog from "../Blog/Blog";


const Blogs = ({HandelBookMarks}) => {
    const [blogs , setBlogs] = useState([]);

    useEffect(() => {
        fetch('blogs.json')
        .then(res => res.json())
        .then(data => setBlogs(data))
    }, [])

    return (
        <div className="lg:w-2/3  mt-2 p-2 lg:mx-30 mx-2 font-medium lg:text-base md:text-sm text-xs">
            <h5>Blogs: {blogs.length}</h5>
            
            {
                blogs.map(blog => <Blog key={blogs.id}
                    HandelBookMarks={HandelBookMarks}
                    blog={blog}></Blog>)
            }
        </div>
    );
};

export default Blogs;