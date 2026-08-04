export const MAX_COPIES = 3
export const META_POINTS = [0, 2, 6, 14]
export const COST_POINTS = [0, 1, 3, 7]
const META_PLUS_POINTS = [0, 5, 15, 35]
const INCENTIVE_POINTS = 2
export const INITIAL_POINTS = 10

export function calculatePoints(deck) {
    let points = INITIAL_POINTS
    for (let card of deck) {
        switch (card.type) {
            case "incentive": points += INCENTIVE_POINTS; break
            case "cost": points -= COST_POINTS[card.quantity]; break
            case "meta": points -= META_POINTS[card.quantity]; break
            case "meta-plus": points -= META_PLUS_POINTS[card.quantity]; break
        }
    }
    return points
}
