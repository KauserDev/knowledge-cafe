import { MdOutlineDeleteForever } from "react-icons/md";

const Bookmark = ({bookmark , HandleRemoveBookmark}) => {
        const {id , title} = bookmark;

    return (
        <div className="flex justify-between items-center gap-2  bg-white rounded-lg space-y-2 p-2 m-2">
            <h4 className="text-xs font-medium">{title}</h4>
            <button onClick={() => HandleRemoveBookmark(id)} className="text-red-500"><MdOutlineDeleteForever /></button>
        </div>
    );
};

export default Bookmark;