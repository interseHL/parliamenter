import loadState from './loadState.js'

var STORAGE_KEY = "parliamenter-state"

var defaults = { chambers: [{ name: "Upper House", seats: 100 }, { name: "Lower House", seats: 100 }], parties: [], government: [] }

var state = loadState()
var activeChamber = 0

export { STORAGE_KEY, defaults, state, activeChamber }