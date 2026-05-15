import './style.css'
import { connect, focusRandom, setState, simulatePath, clearPath } from './api.js'

const STATES = ['split', 'single', 'overview', 'disperse']

document.querySelector('#app').innerHTML = `
  <div class="controls">
    <button id="focus-random" class="ctrl-btn" type="button">Focus random</button>
    <button id="simulate-path" class="ctrl-btn" type="button">Simulate path</button>
    <button id="clear-path" class="ctrl-btn" type="button">Clear paths</button>
    ${STATES.map(s => `<button class="ctrl-btn" data-state="${s}" type="button">${s}</button>`).join('')}
  </div>
`

document.querySelector('#focus-random').addEventListener('click', () => {
  focusRandom()
})

document.querySelector('#simulate-path').addEventListener('click', () => {
  simulatePath(10)
})

document.querySelector('#clear-path').addEventListener('click', () => {
  clearPath()
})

document.querySelectorAll('.ctrl-btn[data-state]').forEach(btn => {
  btn.addEventListener('click', () => {
    setState(btn.dataset.state)
  })
})

connect()
