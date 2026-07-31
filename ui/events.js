import { shopList, deckList, searchButton } from "./dom.js"
import { addCard, removeCard, deck, points } from "../state/deck.js"
import { renderShopList, renderDeckList, updatePointsDisplay } from "./render.js"
import { search } from "./search.js"

export function initEvents() {
    shopList.addEventListener("click", handleAddRemoveButton)
    deckList.addEventListener("click", handleAddRemoveButton)
    searchButton.addEventListener("click", () => renderShopList(search()))
}

function handleAddRemoveButton(event) {
    let button = event.target.closest("button")
    if (button === null) return
    let { name, type } = event.target.closest(".card").dataset
    if (button.className === "add") addCard({ name, type })
    else if (button.className === "remove") removeCard({ name })
    updatePointsDisplay(points)
    renderDeckList(deck)
}
