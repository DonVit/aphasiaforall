import { useDispatch, useSelector } from "react-redux";
import { addItem, playItem } from "../slices/lessonItemsSlice";
import { getLastLessonItem } from "../selectors/lessonItemsSelectors";

const Item: React.FC = () => {
  const dispatch = useDispatch();
  const lastLessonItem = useSelector(getLastLessonItem);
  const next = (lastLessonItem?.playCount || 0) > 0
  return (
    <div className="flex items-center">
      <p className="p-1 text-purple-600 font-bold">Item number: {lastLessonItem?.id}</p>

      <button
        className="p-1 m-1 border-1 bg-purple-200 border-purple-400 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 rounded-lg"
        onClick={() => dispatch(playItem({ id: lastLessonItem?.id || 0 }))}
      >
        Play
      </button>
      { next &&
      <button
        className="p-1 m-1 border-1 bg-purple-200 border-purple-400 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 rounded-lg"
        onClick={() => dispatch(addItem())}
      >
        Next
      </button>
}
    </div>
  );
};

export default Item;
