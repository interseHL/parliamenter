import bindEvents from './bind-events.js'
import chamberTotal from './chamber-total.js'
import { state, activeChamber } from './consts.js'
import escapeHTML from './escape-html.js'
import governmentSeats from './government-seat.js'

export default function render()
{
  var root = document.querySelector("#root")
  if (!root) return

  var chamber = state.chambers[activeChamber]
  var assigned = chamberTotal(activeChamber)
  var majority = Math.floor(chamber.seats / 2) + 1
  var governmentPartyCount = state.parties.filter((party) =>
    state.government.includes(party.id)
  ).length

  root.innerHTML = `
    <main>
      <h1>Parliamenter</h1>

      <section aria-labelledby="chambers-heading">
        <h2 id="chambers-heading">Chambers</h2>
        <label>
          Number of chambers
          <select id="chamber-count">
            <option value="1" ${state.chambers.length === 1 ? "selected" : ""}>One</option>
            <option value="2" ${state.chambers.length === 2 ? "selected" : ""}>Two</option>
          </select>
        </label>
        <div id="chamber-settings">
          ${state.chambers.map((item, index) => `
            <label>
              ${escapeHTML(item.name)} seats
              <input
                type="number"
                min="1"
                step="1"
                data-chamber-seats="${index}"
                value="${item.seats}"
              >
            </label>
          `).join("")}
        </div>
      </section>

      <section aria-labelledby="parties-heading">
        <h2 id="parties-heading">Parties</h2>
        <button type="button" id="add-party">Add party</button>
        <div id="chamber-tabs">
          ${state.chambers.map((item, index) => `
            <button
              type="button"
              data-select-chamber="${index}"
              aria-pressed="${activeChamber === index}"
            >${escapeHTML(item.name)}</button>
          `).join("")}
        </div>
        <p>
          ${escapeHTML(chamber.name)}:
          ${assigned} of ${chamber.seats} seats assigned.
          ${chamber.seats - assigned} unassigned.
          Majority: ${majority}.
        </p>
        <div id="party-list">
          ${state.parties.length ? state.parties.map((party, index) => `
            <article data-party-id="${escapeHTML(party.id)}">
              <label>
                Party name
                <input type="text" data-party-name value="${escapeHTML(party.name)}">
              </label>
              <label>
                Color
                <input type="color" data-party-color value="${party.color}">
              </label>
              <label>
                ${escapeHTML(chamber.name)} seats
                <input
                  type="number"
                  min="0"
                  step="1"
                  data-party-seats
                  value="${party.seats[activeChamber] || 0}"
                >
              </label>
              <button type="button" data-move="-1" ${index === 0 ? "disabled" : ""}>Move up</button>
              <button type="button" data-move="1" ${index === state.parties.length - 1 ? "disabled" : ""}>Move down</button>
              <button type="button" data-delete-party>Delete party</button>
            </article>
          `).join("") : "<p>No parties yet.</p>"}
        </div>
      </section>

      <section aria-labelledby="government-heading">
        <h2 id="government-heading">Government</h2>
        <p>Select the parties that form the government.</p>
        <div id="government-parties">
          ${state.parties.length ? state.parties.map((party) => `
            <label>
              <input
                type="checkbox"
                data-government-party="${escapeHTML(party.id)}"
                ${state.government.includes(party.id) ? "checked" : ""}
              >
              <span style="color:${party.color}">${escapeHTML(party.name)}</span>
            </label>
          `).join("") : "<p>Create a party to form a government.</p>"}
        </div>
        <div id="government-status">
          ${governmentPartyCount ? state.chambers.map((item, index) =>
  {
    var seats = governmentSeats(index)
    var required = Math.floor(item.seats / 2) + 1
    return `<p>${escapeHTML(item.name)}: ${seats} of ${item.seats} seats. ${seats >= required ? "Majority reached." : `Short of a majority by ${required - seats}.`
      }</p>`
  }).join("") : "<p>No government formed.</p>"}
        </div>
      </section>
    </main>
  `

  bindEvents()
}