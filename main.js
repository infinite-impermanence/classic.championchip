import { initEvents } from "./ui/events.js"
import { points } from "./state/deck.js"
import { renderDeckList, updatePointsDisplay } from "./ui/render.js"
import { deck } from "./state/deck.js"

initEvents()
renderDeckList(deck)
updatePointsDisplay(points)
