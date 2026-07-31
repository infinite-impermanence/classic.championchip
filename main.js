import { initEvents } from "./ui/events.js"
import { renderDeckList } from "./ui/render.js"
import { deck } from "./state/deck.js"

initEvents()
renderDeckList(deck)
