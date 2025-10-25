import { useSelector } from "react-redux";
import Lesson from "./components/lesson";
import Item from "./components/item";
import { getLastLessonItem } from "./selectors/lessonItemsSelectors";

export default function App() {
  const item = useSelector(getLastLessonItem);

  return (
    <div className="m-8 p-8 border-2">
      <Lesson />
      { item && <Item /> }
    </div>
  );
}
