import { STORAGE_KEY, state } from './consts.js'

export default function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }