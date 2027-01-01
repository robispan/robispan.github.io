/* Tap once per beat. The rate comes from the time between the first and last tap, so it does not
   depend on starting a timer exactly on a beat. */
(function () {
  'use strict'

  var MAX_TAPS = 16 // the last 15 gaps
  var MIN_TAPS = 5
  var RESTART_AFTER_MS = 3000 // a longer pause starts a new count
  var tap = document.getElementById('tap')
  var reset = document.getElementById('reset')
  var value = document.getElementById('value')
  var status = document.getElementById('status')
  var taps = []
  var START = 'Find your pulse, then tap the button on every beat.'

  function clear() {
    taps = []
    value.textContent = '--'
    status.textContent = START
  }

  function onTap(event) {
    var now = event.timeStamp
    if (taps.length && now - taps[taps.length - 1] > RESTART_AFTER_MS) taps = []
    taps.push(now)
    if (taps.length > MAX_TAPS) taps.shift()

    if (taps.length < MIN_TAPS) {
      value.textContent = '--'
      status.textContent = 'Keep tapping. ' + (MIN_TAPS - taps.length) + ' more to see a number.'
      return
    }
    value.textContent = String(Math.round((60000 * (taps.length - 1)) / (now - taps[0])))
    status.textContent =
      taps.length < MAX_TAPS
        ? 'Keep going. The number settles as you add beats.'
        : 'This is your pulse over your last 15 beats.'
  }

  tap.addEventListener('pointerdown', function (event) {
    if (event.button === 0) onTap(event)
  })
  tap.addEventListener('keydown', function (event) {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
      event.preventDefault()
      onTap(event)
    }
  })
  reset.addEventListener('click', clear)
})()
