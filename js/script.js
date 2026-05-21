const cells = document.querySelectorAll('.cell')
const statusEl = document.getElementById('status')
const resetBtn = document.getElementById('reset')
const modePlayerBtn = document.getElementById('mode-player')
const modeBotBtn = document.getElementById('mode-bot')

let board = Array(9).fill('')
let current = 'x'
let gameOver = false
let vsBot = false

const wins = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function modeLabel() {
  return vsBot ? 'игрок vs бот' : 'игрок vs игрок'
}

function updateStatus(text) {
  statusEl.textContent = text || `режим: ${modeLabel()}, ход: ${current}`
}

function checkWinner() {
  for (const [a, b, c] of wins) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

function finishIfNeeded() {
  const winner = checkWinner()
  if (winner) {
    updateStatus(`режим: ${modeLabel()}, победил: ${winner}`)
    gameOver = true
    return true
  }

  if (board.every(Boolean)) {
    updateStatus(`режим: ${modeLabel()}, ничья`)
    gameOver = true
    return true
  }

  return false
}

function putMark(i, mark) {
  board[i] = mark
  cells[i].textContent = mark
  cells[i].classList.remove('x', 'o')
  cells[i].classList.add(mark)
}

function botMove() {
  if (gameOver || current !== 'o') return

  const empty = board
    .map((v, i) => (v ? -1 : i))
    .filter((i) => i !== -1)

  if (!empty.length) return

  const pick = empty[Math.floor(Math.random() * empty.length)]
  putMark(pick, 'o')

  if (finishIfNeeded()) return

  current = 'x'
  updateStatus()
}

function handleClick(e) {
  const i = Number(e.target.dataset.i)
  if (gameOver || board[i]) return
  if (vsBot && current === 'o') return

  putMark(i, current)

  if (finishIfNeeded()) return

  current = current === 'x' ? 'o' : 'x'
  updateStatus()

  if (vsBot && current === 'o') {
    setTimeout(botMove, 250)
  }
}

function resetGame() {
  board = Array(9).fill('')
  current = 'x'
  gameOver = false
  cells.forEach((cell) => {
    cell.textContent = ''
    cell.classList.remove('x', 'o')
  })
  updateStatus()
}

function setMode(botMode) {
  vsBot = botMode
  modePlayerBtn.classList.toggle('active', !vsBot)
  modeBotBtn.classList.toggle('active', vsBot)
  resetGame()
}

cells.forEach((cell) => cell.addEventListener('click', handleClick))
resetBtn.addEventListener('click', resetGame)
modePlayerBtn.addEventListener('click', () => setMode(false))
modeBotBtn.addEventListener('click', () => setMode(true))

updateStatus()
