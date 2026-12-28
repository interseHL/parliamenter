import { STORAGE_KEY, defaults } from './consts.js'

export default function loadState()
{
  try
  {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved || !Array.isArray(saved.chambers) || !Array.isArray(saved.parties)) { return structuredClone(defaults) }

    return { chambers: saved.chambers.slice(0, 2).map((chamber, index) => ({ name: chamber.name || `Chamber ${index + 1}`, seats: Math.max(1, Number(chamber.seats) || 1) })), parties: saved.parties.map((party) => ({ id: String(party.id || crypto.randomUUID()), name: String(party.name || "New party"), color: /^#[0-9a-f]{6}$/i.test(party.color) ? party.color : "#4169e1", seats: Array.isArray(party.seats) ? [Number(party.seats[0]) || 0, Number(party.seats[1]) || 0] : [0, 0] })), government: Array.isArray(saved.government) ? saved.government : [] }
  }

  catch { return structuredClone(defaults) }
}