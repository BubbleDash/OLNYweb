const music = document.querySelector('#music')
const toggle = document.querySelector('#music-toggle')
const status = document.querySelector('#music-status')

music.controls = false
toggle.hidden = false
music.volume = 0.4
music.addEventListener('play', () => {
  toggle.textContent = '暂停背景音乐'
  toggle.setAttribute('aria-pressed', 'true')
  status.textContent = ''
})
music.addEventListener('pause', () => {
  toggle.textContent = '播放背景音乐'
  toggle.setAttribute('aria-pressed', 'false')
})

async function playMusic() {
  try {
    await music.play()
  } catch (error) {
    if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
      status.textContent = '背景音乐暂时无法播放。'
    }
  }
}

toggle.addEventListener('click', () => {
  if (music.paused) {
    playMusic()
  } else {
    music.pause()
  }
})
playMusic()

const viewer = document.querySelector('#viewer')
const photo = document.querySelector('#view-photo')
const original = document.querySelector('#original')
const position = document.querySelector('#position')
const photos = [...document.querySelectorAll('.photo')]
let current = 0

function showPhoto(index) {
  current = (index + photos.length) % photos.length
  const link = photos[current]
  const description = link.querySelector('img').alt
  photo.src = link.href
  photo.alt = description
  original.href = link.href
  position.textContent = `${current + 1} / ${photos.length}`
}

photos.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (typeof viewer.showModal !== 'function') return
    event.preventDefault()
    showPhoto(index)
    viewer.showModal()
  })
})
document.querySelector('#close-viewer').addEventListener('click', () => viewer.close())
document.querySelector('#previous').addEventListener('click', () => showPhoto(current - 1))
document.querySelector('#next').addEventListener('click', () => showPhoto(current + 1))
viewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1)
  if (event.key === 'ArrowRight') showPhoto(current + 1)
})
