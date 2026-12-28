import { state } from './consts'

export default function chamberTotal(index) { return state.parties.reduce((total, party) => total + (party.seats[index] || 0), 0) }