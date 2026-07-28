import { CARDS } from "./cards.js"

const MAX_COPIES = 3
const META_POINTS = [0, 2, 6, 14]
const COST_POINTS = [0, 1, 3, 7]
const AUX_POINTS = 2
const INITIAL_POINTS = 10
const DEFAULT_NAME = "deck_list"
let points = INITIAL_POINTS
let deck = []

function saveDeckList() {
    localStorage.setItem(DEFAULT_NAME, JSON.stringify(deck))
}

function loadDeckList() {
    let deckList = localStorage.getItem(DEFAULT_NAME)
    return deckList ? JSON.parse(deckList) : []
}

function addCard(card) {
    let cardFound = deck.find(element => element.name === card.name)
    if (cardFound?.quantity === MAX_COPIES) return
    if (cardFound) { cardFound.quantity++ } 
    else { deck.push({ ...card, quantity: 1 }) }
    syncPoints()
    saveDeckList()
}

function removeCard(card) {
    let cardFound = deck.find(element => element.name === card.name)
    if (!cardFound) return
    if (cardFound.quantity === 1) { deck.splice(deck.indexOf(cardFound), 1) }
    else { cardFound.quantity-- }
    syncPoints()
    saveDeckList()
}

function syncPoints() {
    points = INITIAL_POINTS
    for (let card of deck) {
        switch (card.type) {
            case "aux":
                points += AUX_POINTS
                break
            case "cost":
                points -= COST_POINTS[card.quantity]
                break
            case "meta":
                points -= META_POINTS[card.quantity]
                break
        }
    }
}

addCard(CARDS[1])
addCard(CARDS[1])
addCard(CARDS[60])
removeCard(CARDS[60])
removeCard(CARDS[60])
addCard(CARDS[100])
addCard(CARDS[100])
addCard(CARDS[100])
addCard(CARDS[100])
addCard(CARDS[1])

syncPoints()

console.log(`DECKLIST = `, deck)
console.log(points)

for (let card of deck) {
    console.log(`carta: ${card.name} / ${card.type} / ${card.quantity}`)
}
