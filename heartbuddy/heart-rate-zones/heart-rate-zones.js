/* Same formula and zone edges as the app: Tanaka 2001 (208 - 0.7 x age), zones from 64, 77 and 94%. */
(function () {
  'use strict'

  var age = document.getElementById('age')
  var max = document.getElementById('max')
  var cells = ['z1', 'z2', 'z3', 'z4'].map(function (id) {
    return document.getElementById(id)
  })

  function render() {
    var years = Number(age.value)
    if (!age.value || years < 18 || years > 100) {
      max.textContent = 'Enter an age from 18 to 100.'
      cells.forEach(function (cell) {
        cell.textContent = '--'
      })
      return
    }
    var top = 208 - 0.7 * years
    var starts = [0.64, 0.77, 0.94].map(function (share) {
      return Math.round(top * share)
    })
    max.textContent = 'Estimated maximum: ' + Math.round(top) + ' BPM'
    cells[0].textContent = 'under ' + starts[0]
    cells[1].textContent = starts[0] + '–' + (starts[1] - 1)
    cells[2].textContent = starts[1] + '–' + (starts[2] - 1)
    cells[3].textContent = starts[2] + ' and up'
  }

  age.addEventListener('input', render)
  render()
})()
