import { shopList, deckList, pointsDisplay } from "./dom.js"
import { CARDS } from "../data/cards.js"

export function renderShopList(cards) {
    cards = cards || CARDS
    shopList.innerHTML = cards.slice(0, 10).map(card => `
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

export function renderDeckList(deck) {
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

export function updatePointsDisplay(points) {
    pointsDisplay.innerText = points
}
