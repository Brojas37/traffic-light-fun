const sequence = [
  { color: "green", duration: 5000 },
  { color: "yellow", duration: 2500 },
  { color: "red", duration: 5000 },
]

let signalSpeed = "normal"
let lightIsActive = false

import {changeLightColor} from "./changeLight.js"

// Run the traffic light sequence in a loop, awaiting each color change
async function runTrafficLightSequence() {
  try {
    while (lightIsActive) {
      for (const step of sequence) {
        if (!lightIsActive) {
          break
        }
        const lightElem = document.querySelector(`#${step.color}`)
        if (!lightElem) {
          continue
        }
        if (signalSpeed === "fast") {
          await changeLightColor(lightElem, step.color, step.duration / 2)
          continue
        }
        await changeLightColor(lightElem, step.color, step.duration)
      }
    }
  } catch (err) {
    console.log(err.message || err)
  }
}

document.querySelectorAll("button").forEach((elem) => {
  elem.addEventListener("click", (event) => {
    if (event.target.id === "stopBtn") {
      lightIsActive = false
    } else if (lightIsActive === false) {
      lightIsActive = true
      runTrafficLightSequence()
    }
  })
})

document.querySelectorAll("input[name='traffic']").forEach((radioBtn) => {
  radioBtn.addEventListener("change", (event) => {
    signalSpeed = event.target.id
  })
})
