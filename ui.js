import { deck, points, addCard, removeCard } from "./script.js";
import { CARDS } from "./cards.js"

let pointsDisplay = document.getElementById("points")
let shopList = document.getElementById("shopList")
let deckList = document.getElementById("deckList")

pointsDisplay.innerText = points

shopList.addEventListener("click", (event) => {
    let button = event.target.closest("button").className
    let { name, type } = event.target.closest(".card").dataset

    if (button === "add") {
        addCard({ name, type })
        pointsDisplay.innerText = points
        renderDeckList()
    } else if (button === "remove") {
        removeCard({ name })
        pointsDisplay.innerText = points
        renderDeckList()
    }
})

deckList.addEventListener("click", event => {
    let button = event.target.closest("button").className
    let { name, type } = event.target.closest(".card").dataset

    if (button === "add") {
        addCard({ name, type })
        pointsDisplay.innerText = points
        renderDeckList()
    } else if (button === "remove") {
        removeCard({ name, type })
        pointsDisplay.innerText = points
        renderDeckList()
    }
})

function renderShopList() {
    shopList.innerHTML = CARDS.slice(0, 10).map(card => `
        <li class="card"
        data-name="${card.name}"
        data-type="${card.type}">
            <span>${card.name}</span>
            <span><button class="add">ADD</button>
            </span><span><button class="remove">REMOVER</button></span>
        </li>
        `
    ).join("")
}

function renderDeckList() {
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

renderShopList()
renderDeckList()
