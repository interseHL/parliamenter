import { state } from './consts.js'
import escapeHTML from './escape-html.js'
import render from './render.js'
import saveState from './save-state.js'

export default function renderGovernmentOnly()
{
  var container = document.querySelector("#government-parties")
  if (!container) return

  container.innerHTML = state.parties.map((party) => `
    <label>
      <input
        type="checkbox"
        data-government-party="${escapeHTML(party.id)}"
        ${state.government.includes(party.id) ? "checked" : ""}
      >
      <span style="color:${party.color}">${escapeHTML(party.name)}</span>
    </label>
  `).join("")

  container.querySelectorAll("[data-government-party]").forEach((checkbox) =>
  {
    checkbox.addEventListener("change", () =>
    {
      var id = checkbox.dataset.governmentParty
      state.government = checkbox.checked ? [...new Set([...state.government, id])] : state.government.filter((partyId) => partyId !== id)
      saveState()
      render()
    })
  })
}