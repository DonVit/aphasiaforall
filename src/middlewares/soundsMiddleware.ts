import createSoundsMiddleware from 'redux-sounds'
import { words } from '../utils'

const sounds = Object.keys(words).reduce((a,v)=>({...a, [v]:`${import.meta.env.BASE_URL}/sounds/${v}.mp3`}),{})
const soundsMiddleware = createSoundsMiddleware(sounds)

export default soundsMiddleware