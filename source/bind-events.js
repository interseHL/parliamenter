import chamberTotal from './chamber-total.js'
import { state, activeChamber } from './consts.js'
import render from './render.js'
import renderGovernmentOnly from './render-government-only.js'
import saveState from './save-state.js'

export default function bindEvents()
{
  document.querySelector("#chamber-count").addEventListener("change", (event) =>
  {
    var count = Number(event.target.value)
    if (count === 1)
    {
      state.chambers = state.chambers.slice(0, 1)
      state.parties.forEach((party) =>
      {
        party.seats[1] = 0
      })
      activeChamber = 0
    }

    else if (state.chambers.length === 1)
    {
      state.chambers.push({ name: "Lower House", seats: 60 })
    }

    saveState()
    render()
  })

  document.querySelectorAll("[data-chamber-seats]").forEach((input) =>
  {
    input.addEventListener("change", () =>
    {
      var index = Number(input.dataset.chamberSeats)
      var value = Math.max(1, Math.floor(Number(input.value) || 1))
      var otherAssigned = chamberTotal(index) - (state.parties[0]?.seats[index] || 0)
      state.chambers[index].seats = Math.max(value, chamberTotal(index))
      input.value = state.chambers[index].seats
      saveState()
      render()
    })
  })

  document.querySelector("#add-party").addEventListener("click", () =>
  {
    state.parties.push({
      id: crypto.randomUUID(),
      name: "New party",
      color: "#4169e1",
      seats: [0, 0]
    })
    saveState()
    render()
    var lastName = document.querySelector("#party-list article:last-child [data-party-name]")
    lastName?.focus()
    lastName?.select()
  })

  document.querySelectorAll("[data-select-chamber]").forEach((button) =>
  {
    button.addEventListener("click", () =>
    {
      activeChamber = Number(button.dataset.selectChamber)
      render()
    })
  })

  document.querySelectorAll("#party-list article").forEach((article) =>
  {
    var party = state.parties.find((item) => item.id === article.dataset.partyId)
    if (!party) return

    article.querySelector("[data-party-name]").addEventListener("input", (event) =>
    {
      party.name = event.target.value
      saveState()
      renderGovernmentOnly()
    })

    article.querySelector("[data-party-color]").addEventListener("input", (event) =>
    {
      party.color = event.target.value
      saveState()
      render()
    })

    article.querySelector("[data-party-seats]").addEventListener("change", (event) =>
    {
      var requested = Math.max(0, Math.floor(Number(event.target.value) || 0))
      var available = state.chambers[activeChamber].seats -
        (chamberTotal(activeChamber) - (party.seats[activeChamber] || 0))
      party.seats[activeChamber] = Math.min(requested, available)
      saveState()
      render()
    })

    article.querySelector("[data-delete-party]").addEventListener("click", () =>
    {
      state.parties = state.parties.filter((item) => item.id !== party.id)
      state.government = state.government.filter((id) => id !== party.id)
      saveState()
      render()
    })

    article.querySelectorAll("[data-move]").forEach((button) =>
    {
      button.addEventListener("click", () =>
      {
        var index = state.parties.findIndex((item) => item.id === party.id)
        var destination = index + Number(button.dataset.move)
        if (destination < 0 || destination >= state.parties.length) return;

        [state.parties[index], state.parties[destination]] =
          [state.parties[destination], state.parties[index]]
        saveState()
        render()
      })
    })
  })

  document.querySelectorAll("[data-government-party]").forEach((checkbox) =>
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