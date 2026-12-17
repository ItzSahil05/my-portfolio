
import './style.css'
import * as THREE from 'three'

// Find the HTML element for our 3D scene
const container = document.getElementById('sphere-container')

// Create scene
const scene = new THREE.Scene()

// Create camera
const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
)

camera.position.z = 4

// Create renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true
})

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
)

renderer.setSize(
  container.clientWidth,
  container.clientHeight
)

container.appendChild(renderer.domElement)

// Create sphere
const geometry = new THREE.SphereGeometry(
  1,
  64,
  64
)

const material = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.9,
  roughness: 0.3
})

const sphere = new THREE.Mesh(
  geometry,
  material
)

scene.add(sphere)

// Wireframe detail
const wireGeometry = new THREE.SphereGeometry(
  1.015,
  24,
  16
)

const wireMaterial = new THREE.MeshBasicMaterial({
  color: 0x888888,
  wireframe: true,
  transparent: true,
  opacity: 0.2
})

const wireSphere = new THREE.Mesh(
  wireGeometry,
  wireMaterial
)

sphere.add(wireSphere)

// Lighting
const ambientLight = new THREE.AmbientLight(
  0xffffff,
  1.2
)

scene.add(ambientLight)

const mainLight = new THREE.PointLight(
  0xffffff,
  50
)

mainLight.position.set(3, 3, 4)
scene.add(mainLight)

const secondLight = new THREE.PointLight(
  0x888888,
  30
)

secondLight.position.set(-3, -2, -3)
scene.add(secondLight)

// =================================
// FLOATING PARTICLE BACKGROUND
// =================================

const particleCount = 350

const particleGeometry = new THREE.BufferGeometry()

const particlePositions = new Float32Array(
  particleCount * 3
)

for (let i = 0; i < particleCount; i++) {
  const i3 = i * 3

  particlePositions[i3] = (Math.random() - 0.5) * 12
  particlePositions[i3 + 1] = (Math.random() - 0.5) * 8
  // Keep every particle behind the sphere
  particlePositions[i3 + 2] = -Math.random() * 3 - 2
}

particleGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(particlePositions, 3)
)

const particleMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.025,
  transparent: true,
  opacity: 0.65,
  sizeAttenuation: true,
  depthWrite: false
})

const particles = new THREE.Points(
  particleGeometry,
  particleMaterial
)

// Keep particles behind the sphere
particles.position.z = -2
particles.renderOrder = -1

scene.add(particles)


// Mouse interaction
// Mouse interaction (desktop only)
let mouseX = 0
let mouseY = 0

const isDesktop = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
).matches

if (isDesktop) {
  window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2
  })
}

// Animation
const timer = new THREE.Timer()

// =================================
// OPTIMIZED THREE.JS ANIMATION
// =================================

let elapsedTime = 0
let previousFrameTime = 0
let animationFrameId = null

let isPageVisible = !document.hidden
let isHeroVisible = true

function animate(timestamp) {
  animationFrameId = null

  if (!isPageVisible || !isHeroVisible) return

  // Limit large time jumps between frames
  const deltaTime = previousFrameTime
    ? Math.min((timestamp - previousFrameTime) / 1000, 0.05)
    : 0

  previousFrameTime = timestamp
  elapsedTime += deltaTime

  // Particle rotation
  particles.rotation.z = elapsedTime * 0.015

  // Continuous sphere rotation
  sphere.rotation.y = elapsedTime * 0.35 + mouseX * 0.15
  sphere.rotation.x = elapsedTime * 0.15 + mouseY * 0.15

  // Floating animation
  const floatingY = Math.sin(elapsedTime) * 0.08

  // Desktop cursor interaction
  if (isDesktop) {
    const targetX = mouseX * 0.65
    const targetY = -mouseY * 0.4

    sphere.position.x = THREE.MathUtils.lerp(
      sphere.position.x,
      targetX,
      0.05
    )

    sphere.position.y = THREE.MathUtils.lerp(
      sphere.position.y,
      targetY + floatingY,
      0.05
    )
  } else {
    // Preserve existing mobile behavior
    sphere.position.y = floatingY
  }

  renderer.render(scene, camera)

  animationFrameId = requestAnimationFrame(animate)
}

// Start animation only when needed
function startAnimation() {
  if (
    animationFrameId !== null ||
    !isPageVisible ||
    !isHeroVisible
  ) return

  previousFrameTime = 0
  animationFrameId = requestAnimationFrame(animate)
}

// Stop animation when not needed
function stopAnimation() {
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId)
    animationFrameId = null
  }

  previousFrameTime = 0
}

// Pause when browser tab is inactive
document.addEventListener('visibilitychange', () => {
  isPageVisible = !document.hidden

  if (isPageVisible) {
    startAnimation()
  } else {
    stopAnimation()
  }
})

// Detect whether the hero is visible
const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      isHeroVisible = entry.isIntersecting

      if (isHeroVisible) {
        startAnimation()
      } else {
        stopAnimation()
      }
    })
  },
  {
    threshold: 0
  }
)

heroObserver.observe(container)

// Initial animation
startAnimation()


// =================================
// OPTIMIZED RESPONSIVE RESIZING
// =================================

let previousWidth = 0
let previousHeight = 0

function resizeScene() {
  const width = container.clientWidth
  const height = container.clientHeight

  if (!width || !height) return

  // Avoid unnecessary renderer updates
  if (width === previousWidth && height === previousHeight) {
    return
  }

  previousWidth = width
  previousHeight = height

  camera.aspect = width / height
  camera.updateProjectionMatrix()

  renderer.setSize(width, height)
}

const resizeObserver = new ResizeObserver(resizeScene)

resizeObserver.observe(container)

// Set initial dimensions
resizeScene()


// =================================
// PHASE 5: ADVANCED INTERACTIONS
// =================================

// 1. Scroll reveal animations

const revealElements = document.querySelectorAll(
  '.content-section > *, .skill-card, .project-card'
)

revealElements.forEach((element, index) => {
  element.classList.add('reveal')

  if (element.classList.contains('skill-card') ||
    element.classList.contains('project-card')) {
    element.style.setProperty(
      '--delay',
      `${(index % 4) * 100}ms`
    )
  }
})


const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Show animation when element enters viewport
        entry.target.classList.add('visible')
      } else {
        // Reset animation when element leaves viewport
        entry.target.classList.remove('visible')
      }
    })
  },
  {
    threshold: 0.15
  }
)


revealElements.forEach((element) => {
  revealObserver.observe(element)
})


// 2. Scroll progress bar

const progressBar = document.createElement('div')

progressBar.className = 'scroll-progress'
document.body.appendChild(progressBar)

function updateScrollProgress() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight

  const progress = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0

  progressBar.style.width = `${progress}%`
}

window.addEventListener('scroll', updateScrollProgress)
window.addEventListener('resize', updateScrollProgress)

updateScrollProgress()

// 2.1 Navbar scroll state

const navbar = document.querySelector('.navbar')

function updateNavbar() {
  if (!navbar) return

  navbar.classList.toggle(
    'navbar-scrolled',
    window.scrollY > 50
  )
}

window.addEventListener('scroll', updateNavbar)
updateNavbar()

// 3. Active navigation

const navLinks = document.querySelectorAll('.nav-links a')

// Get only sections that have matching navbar links
const sections = document.querySelectorAll(
  'main section[id]'
)

const navSectionIds = Array.from(navLinks).map((link) =>
  link.getAttribute('href').replace('#', '')
)

const navSections = Array.from(sections).filter((section) =>
  navSectionIds.includes(section.id)
)

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          )
        })
      }
    })
  },
  {
    rootMargin: '-35% 0px -55% 0px'
  }
)

navSections.forEach((section) => {
  sectionObserver.observe(section)
})

// ==================================
// PHASE 5.3 - INFINITE CODE TYPING
// ==================================

const typingCode = document.getElementById('typing-code')
const codeFilename = document.getElementById('code-filename')

const codeExamples = [
  {
    filename: 'javascript.js',
    code: `const developer = {
  name: "Sahil",
  passion: "Building ideas",
  creativity: Infinity
};

function createSomething() {
  return "Let's build!";
}`
  },
  {
    filename: 'python.py',
    code: `class Developer:
    def __init__(self):
        self.name = "Sahil"
        self.learning = True

    def build(self):
        return "New ideas!"

developer = Developer()`
  },
  {
    filename: 'index.html',
    code: `<main class="portfolio">
  <h1>Hello, I'm Sahil</h1>

  <p>
    Building creative experiences
    with code and imagination.
  </p>

  <a href="#projects">
    Explore My Work
  </a>
</main>`
  }
]

let currentExample = 0
let currentCharacter = 0
let deletingCode = false
let typingTimer = null
let codeSectionVisible = false

const typingSpeed = 45
const deletingSpeed = 20
const pauseAfterTyping = 1600

function typeCode() {
  if (!codeSectionVisible || !typingCode) return

  const example = codeExamples[currentExample]

  if (deletingCode) {
    currentCharacter--

    typingCode.textContent =
      example.code.substring(0, currentCharacter)

    if (currentCharacter <= 0) {
      deletingCode = false

      currentExample =
        (currentExample + 1) % codeExamples.length

      codeFilename.textContent =
        codeExamples[currentExample].filename

      typingTimer = setTimeout(typeCode, 400)
      return
    }

    typingTimer = setTimeout(typeCode, deletingSpeed)
    return
  }

  currentCharacter++

  typingCode.textContent =
    example.code.substring(0, currentCharacter)

  if (currentCharacter >= example.code.length) {
    deletingCode = true
    typingTimer = setTimeout(typeCode, pauseAfterTyping)
    return
  }

  typingTimer = setTimeout(typeCode, typingSpeed)
}

const codeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      codeSectionVisible = entry.isIntersecting

      clearTimeout(typingTimer)

      if (codeSectionVisible) {
        typeCode()
      }
    })
  },
  {
    threshold: 0.2
  }
)

const codeSection = document.getElementById('code')

if (codeSection) {
  if (window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches) {
    typingCode.textContent = codeExamples[0].code
  } else {
    codeObserver.observe(codeSection)
  }
}

/* SKILLS SECTION BORDER ACTIVATION */

const skillsSection = document.getElementById('skills')

if (skillsSection) {
  const skillsBorderObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        skillsSection.classList.toggle(
          'skills-active',
          entry.isIntersecting
        )
      })
    },
    {
      threshold: 0.15
    }
  )

  skillsBorderObserver.observe(skillsSection)
}

// =================================
// PHASE 8.3 — PRELOADER ANIMATION
// =================================

const preloader = document.getElementById('preloader')
const loaderPercentage = document.getElementById('loader-percentage')
const loaderProgress = document.getElementById('loader-progress')
const loaderStatus = document.getElementById('loader-status-text')

if (preloader && loaderPercentage && loaderProgress && loaderStatus) {

  let progress = 0

  const loadingMessages = [
    { value: 0, text: 'SYSTEM INITIALIZING...' },
    { value: 20, text: 'LOADING INTERFACE...' },
    { value: 45, text: 'PREPARING VISUAL ENGINE...' },
    { value: 70, text: 'INITIALIZING 3D ENVIRONMENT...' },
    { value: 90, text: 'FINALIZING EXPERIENCE...' },
    { value: 100, text: 'SYSTEM READY.' }
  ]

  const loadingInterval = setInterval(() => {

    // Increase loading percentage
    progress += Math.floor(Math.random() * 3) + 1

    if (progress >= 100) {
      progress = 100
      clearInterval(loadingInterval)
    }

    // Update percentage
    loaderPercentage.textContent =
      String(progress).padStart(2, '0')

    // Update progress bar
    loaderProgress.style.width = `${progress}%`

    // Update system messages
    const currentMessage = [...loadingMessages]
      .reverse()
      .find(message => progress >= message.value)

    if (currentMessage) {
      loaderStatus.textContent = currentMessage.text
    }

    // Finish loading
    if (progress === 100) {
      setTimeout(() => {
        preloader.classList.add('preloader-hidden')
      }, 500)
    }

  }, 35)

}
