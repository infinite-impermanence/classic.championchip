import { deck, points, addCard, removeCard } from "./script.js";
import { CARDS } from "./cards.js"

let pointsDisplay = document.getElementById("points")
let shopList = document.getElementById("shopList")
let deckList = document.getElementById("deckList")
let searchInput = document.getElementById("searchInput")
let searchButton = document.getElementById("searchButton")

let auxCheckBox = document.getElementById("aux")
let costCheckBox = document.getElementById("cost")
let metaCheckBox = document.getElementById("meta")

shopList.addEventListener("click", event => {
    handleAddRemoveButton(event)
})

deckList.addEventListener("click", event => {
    handleAddRemoveButton(event)
})

searchButton.addEventListener("click", search)

function search() {
    let activeFilters = []
    if (auxCheckBox.checked) activeFilters.push("aux")
    if (costCheckBox.checked) activeFilters.push("cost")
    if (metaCheckBox.checked) activeFilters.push("meta")

    let inputText = searchInput.value.toLocaleLowerCase()

    let cardsFound = CARDS.filter(card => {
        let matchesName = card.name.toLocaleLowerCase().includes(inputText)
        let matchesType = activeFilters.length === 0 || activeFilters.includes(card.type)
        console.log(matchesName, matchesType)
        return matchesName && matchesType
    })

    renderShopList(cardsFound)
}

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

function renderShopList(cards) {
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

renderDeckList()
