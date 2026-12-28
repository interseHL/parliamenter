import { state } from './consts.js'

export default function governmentSeats(index) { return state.parties.filter((party) => state.government.includes(party.id)).reduce((total, party) => total + (party.seats[index] || 0), 0) }