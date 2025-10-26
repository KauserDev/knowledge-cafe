import { FaRegBookmark } from "react-icons/fa";

const Blog = ({blog , HandelBookMarks}) => {
    const {image_cover, author, author_img, post_date, reading_time, title, hashtags} = blog;

    return (
        
        <div className="space-y-4 mb-15">
                <img className="w-full rounded-md" src={image_cover} alt="" />
                <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                        <img className="lg:w-10 md:w-9 w-8" src={author_img} alt="" />
                        <div>
                            <h6 className="lg:text-base text-sm">{author}</h6>
                            <p className="lg:text-sm text-xs font-light text-gray-500">{post_date}</p>
                        </div>
                    </div>
                    <div className="flex gap-1">
                        <p className="lg:text-base text-sm font-normal text-gray-500">{reading_time}</p>
                        <button onClick={() => HandelBookMarks(blog)} className="text-gray-600"><FaRegBookmark /></button>
                        
                    </div>
                </div>
                <h4 className="lg:text-xl text-lg font-medium">{title}</h4>
                <p className="lg:text-sm text-xs font-light text-gray-500">{hashtags}</p>
        </div>
        
    );
};

export default Blog;