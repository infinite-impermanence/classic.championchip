import { CARDS } from "../data/cards.js"
import { searchInput, incentiveCheckBox, costCheckBox, metaCheckBox, pageSize } from "./dom.js"

export function search() {
    let activeFilters = []
    if (incentiveCheckBox.checked) activeFilters.push("incentive")
    if (costCheckBox.checked) activeFilters.push("cost")
    if (metaCheckBox.checked) activeFilters.push("meta")

    let inputText = searchInput.value.toLocaleLowerCase()

    return CARDS.filter(card => {
        let matchesName = card.name.toLocaleLowerCase().includes(inputText)
        let matchesType = activeFilters.length === 0 || activeFilters.includes(card.type)
        return matchesName && matchesType
    }).slice(0, pageSize.value)
}
