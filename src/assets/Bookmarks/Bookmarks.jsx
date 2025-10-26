import Bookmark from "../../Bookmark/Bookmark";

const Bookmarks = ({bookmarks , HandleRemoveBookmark}) => {

    return (
        <div className="bg-gray-100 rounded-lg space-y-4 p-3 m-2 lg:w-1/3 lg:mt-10 p-2 lg:mx-30 mx-2 font-medium lg:text-base md:text-sm text-xs">
            <h4 className="text-center text-base">Book Mark Blogs: {bookmarks.length}</h4>
            <div>
                {
                    bookmarks.map(bookmark => <Bookmark key={bookmark.id}
                        HandleRemoveBookmark={HandleRemoveBookmark}
                         bookmark={bookmark}></Bookmark>)
                }
            </div>
        </div>
    );
};

export default Bookmarks;