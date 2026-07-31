const DEFAULT_NAME = "deck_list"

export function saveDeckList(deck) {
    localStorage.setItem(DEFAULT_NAME, JSON.stringify(deck))
}

export function loadDeckList() {
    let deckList = localStorage.getItem(DEFAULT_NAME)
    return deckList ? JSON.parse(deckList) : []
}
