function changeLightColor(light, color, duration) {
  return new Promise((resolve, reject) => {
    try {
      swapClass(light, `dark${color}`, color)
      setTimeout(() => {
        swapClass(light, color, `dark${color}`)
        resolve()
      }, duration)
    } catch (err) {
      reject(err)
    }
  })
}

const swapClass = (elem, remClass, addClass) => {
  elem.classList.remove(remClass)
  elem.classList.add(addClass)
}

export { changeLightColor }