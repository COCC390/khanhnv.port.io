export function observeImageReadiness(images, onReady) {
  let isCurrent = true

  Promise.allSettled(images.map((image) => image.decode())).then(() => {
    if (isCurrent) onReady()
  })

  return () => {
    isCurrent = false
  }
}
