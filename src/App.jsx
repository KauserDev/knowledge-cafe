import { useState } from "react"
import Bookmarks from "./assets/Bookmarks/Bookmarks"
import Blogs from "./Blogs/Blogs"
import Headers from "./Headers/Headers"


function App() {
      const [bookmarks, setBookmarks] = useState([]);
      

      const HandelBookMarks = blog => {
        const isExist = bookmarks.find(bookmark => bookmark.id === blog.id);
        if(isExist){
          alert('You already book mark this item !')
          return;
        }
          const newBookmarks = [...bookmarks , blog];
          setBookmarks(newBookmarks);
      }

      const HandleRemoveBookmark = id => {
          const remainingBookmarks = bookmarks.filter(bookmark => bookmark.id !== id);
          setBookmarks(remainingBookmarks);
      }

  return (
    <>
      
      <Headers></Headers>
      <div className="lg:flex">
        <Blogs HandelBookMarks={HandelBookMarks}></Blogs>
        <Bookmarks bookmarks={bookmarks}
        HandleRemoveBookmark={HandleRemoveBookmark}
        ></Bookmarks>
      </div>
      
           
    </>
  )
}

export default App
