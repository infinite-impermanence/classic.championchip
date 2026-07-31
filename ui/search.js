import { CARDS } from "../data/cards.js"
import { searchInput, auxCheckBox, costCheckBox, metaCheckBox } from "./dom.js"

export function search() {
    let activeFilters = []
    if (auxCheckBox.checked) activeFilters.push("aux")
    if (costCheckBox.checked) activeFilters.push("cost")
    if (metaCheckBox.checked) activeFilters.push("meta")

    let inputText = searchInput.value.toLocaleLowerCase()

    return CARDS.filter(card => {
        let matchesName = card.name.toLocaleLowerCase().includes(inputText)
        let matchesType = activeFilters.length === 0 || activeFilters.includes(card.type)
        return matchesName && matchesType
    })
}
