import { calculatePoints } from "./scoring.js"
import { saveDeckList, loadDeckList } from "./storage.js"
import { MAX_COPIES } from "./scoring.js"

let deck = loadDeckList()
let points = calculatePoints(deck)

function addCard(card) {
    let cardFound = deck.find(element => element.name === card.name)
    if (cardFound?.quantity === MAX_COPIES) return
    if (cardFound) { cardFound.quantity++ }
    else { deck.push({ ...card, quantity: 1 }) }
    sync()
}

function removeCard(card) {
    let cardFound = deck.find(element => element.name === card.name)
    if (!cardFound) return
    if (cardFound.quantity === 1) { deck.splice(deck.indexOf(cardFound), 1) }
    else { cardFound.quantity-- }
    sync()
}

function sync() {
    points = calculatePoints(deck)
    saveDeckList(deck)
}

export { deck, points, addCard, removeCard }
