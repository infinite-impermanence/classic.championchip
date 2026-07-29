import { deck, points, addCard, removeCard } from "./script.js";
import { CARDS } from "./cards.js"

let pointsDisplay = document.getElementById("points")
let shopList = document.getElementById("shopList")
let deckList = document.getElementById("deckList")

shopList.addEventListener("click", event => {
    handleAddRemoveButton(event)
})

deckList.addEventListener("click", event => {
    handleAddRemoveButton(event) 
})

function handleAddRemoveButton(event) {
    let button = event.target.closest("button")

    if (button === null) return

    let buttonClass = button.className
    let { name, type } = event.target.closest(".card").dataset

    if (buttonClass === "add") {
        addCard({ name, type })
    } else if (buttonClass === "remove") {
        removeCard({ name })
    }

    updatePointsDisplay()
    renderDeckList()
}

function updatePointsDisplay() {
    pointsDisplay.innerText = points
}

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
