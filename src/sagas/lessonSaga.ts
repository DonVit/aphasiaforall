import { takeEvery, put, select } from "redux-saga/effects";
import { end, start } from "../slices/lessonSlice";
import { addItem, playItem, removeItems } from "../slices/lessonItemsSlice";
import { playWord } from "../actions";
import { getLastLessonItem } from "../selectors/lessonItemsSelectors";

function* handleLessonStart() {
  yield put(addItem());
}

function* handleLessonEnd() {
  yield put(removeItems());
}

function* handlePlatItem() {
  const { wordId } = yield select(getLastLessonItem);
  yield put(playWord(wordId.toString()));
}

export default function* counterSaga() {
  yield takeEvery(start.type, handleLessonStart);
  yield takeEvery(end.type, handleLessonEnd);
  yield takeEvery(playItem.type, handlePlatItem);
}
