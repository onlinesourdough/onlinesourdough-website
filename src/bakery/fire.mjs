// Both hearths use the same bed of coals. Cooler gaps between flames
// reveal the warm brick at the back, even at the dimmest point of a flicker.
export const fireColors = ['#7a3018','#963816','#b84e1c','#de7027','#f59b43','#ffd080','#fff4d2']
export function fireLevel(f, flicker, height, side) {
  const warmth = (1 - height) * (1 - side * side)
  const base = .045 + .21 * warmth
  const heat = Math.max(0, f * flicker * 1.15)
  return Math.min(.999, base + (1 - base) * heat)
}
