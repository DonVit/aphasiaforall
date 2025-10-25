import { useDispatch, useSelector } from 'react-redux'
import { start,end } from '../slices/lessonSlice'
import { isLessonStarted } from '../selectors/lessonSelectors'
import TimeCounter from './timeConter'

const Lesson: React.FC  = () => {
  const dispatch = useDispatch()
  const lessonStarted = useSelector(isLessonStarted)
  const buttonCaption = lessonStarted ? 'End': 'Start'
  const buttonOnClick = lessonStarted ? end : start 
  return (
    <div className='flex items-center'>
      <button className="p-1 m-1 border-1 bg-purple-200 border-purple-400 text-purple-600 hover:border-transparent hover:bg-purple-600 hover:text-white active:bg-purple-700 rounded-lg"  onClick={() => dispatch(buttonOnClick())}>{buttonCaption}</button>
      {lessonStarted && <TimeCounter />}
    </div>
  )
}

export default Lesson
