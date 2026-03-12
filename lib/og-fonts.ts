const cache = new Map<string, Promise<ArrayBuffer>>()

export function getPlayfairDisplay700(): Promise<ArrayBuffer> {
  const key = "Playfair Display:700:latin:ttf"
  const existing = cache.get(key)
  if (existing) return existing

  const promise = fetch("https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf", {
    cache: "force-cache",
  }).then((res) => res.arrayBuffer())

  cache.set(key, promise)
  return promise
}
