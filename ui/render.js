import { shopList, deckList, pointsDisplay } from "./dom.js"
import { CARDS } from "../data/cards.js"

function renderShopList(cards) {
    cards = cards || CARDS
    shopList.innerHTML = cards.map(card => `
        <li class="card"
        data-name="${card.name}"
        data-type="${card.type}">
            <span>${card.name}</span>
            <span>${card.type}</span>
            <span><button class="add">ADD</button>
            </span><span><button class="remove">REMOVER</button></span>
        </li>
        `
    ).join("")
}

function renderDeckList(deck) {
    deckList.innerHTML = deck.map(card => `
    <li class="card"
    data-name="${card.name}"
    data-type="${card.type}"
        <span>${card.name}</span>
        <span><button class="add">ADD</button></span>
        <span><button class="remove">REMOVER</button></span>
        <span>x${card.quantity}</span>
    </li>
    `
    ).join("")
}

function updatePointsDisplay(points) {
    pointsDisplay.innerText = points
}

export { renderShopList, renderDeckList, updatePointsDisplay }
