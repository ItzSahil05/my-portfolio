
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

// Remove any old Three.js canvas
container.querySelectorAll('canvas').forEach((canvas) => {
  canvas.remove()
})

// Add the current renderer
container.appendChild(renderer.domElement)



// Lighting
const ambientLight = new THREE.AmbientLight(
  0xffffff,
  1.2
)

scene.add(ambientLight)

// Detect desktop devices
const isDesktop = window.innerWidth >= 1025

// =================================
// MOBILE / TABLET SPHERE
// =================================

const sphere = new THREE.Group()

const sphereGeometry = new THREE.SphereGeometry(1, 64, 64)

const sphereMaterial = new THREE.MeshStandardMaterial({
  color: 0xffffff,
  metalness: 0.9,
  roughness: 0.3
})

const sphereMesh = new THREE.Mesh(
  sphereGeometry,
  sphereMaterial
)

sphere.add(sphereMesh)

// Wireframe sphere
const wireGeometry = new THREE.SphereGeometry(1.015, 24, 16)

const wireMaterial = new THREE.MeshBasicMaterial({
  color: 0x888888,
  wireframe: true,
  transparent: true,
  opacity: 0.2
})

const wireSphere = new THREE.Mesh(wireGeometry, wireMaterial)

sphere.add(wireSphere)

// =================================
// DESKTOP HOLOGRAPHIC CUBE
// =================================

const cube = new THREE.Group()

const cubeGeometry = new THREE.BoxGeometry(1.65, 1.65, 1.65)


const cubeMaterial = new THREE.MeshPhysicalMaterial({
  color: 0x071b19,
  metalness: 0.85,
  roughness: 0.2,
  transparent: true,
  opacity: 0.25,
  transmission: 0.35,
  thickness: 0.8,
  side: THREE.FrontSide,
  depthWrite: false
})


const cubeMesh = new THREE.Mesh(
  cubeGeometry,
  cubeMaterial
)

cube.add(cubeMesh)

// Cube edges
const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry)


const edgeMaterial = new THREE.LineBasicMaterial({
  color: 0x36ffb3,
  transparent: true,
  opacity: 0.7
})


const cubeEdges = new THREE.LineSegments(
  edgeGeometry,
  edgeMaterial
)

cube.add(cubeEdges)

// =================================
// CUBE FACE LABELS
// =================================



function createFaceLabel(title, subtitle, options = {}) {

  const canvas = document.createElement('canvas')

  canvas.width = 1024
  canvas.height = 512

  const context = canvas.getContext('2d')

  context.clearRect(0, 0, canvas.width, canvas.height)

  // Developer interface background

  // Dark cyber interface background
  const backgroundGradient = context.createLinearGradient(
    0, 0, 1024, 512
  )

  backgroundGradient.addColorStop(
    0,
    'rgba(2, 11, 10, 0.96)'
  )

  backgroundGradient.addColorStop(
    0.5,
    'rgba(6, 25, 22, 0.94)'
  )

  backgroundGradient.addColorStop(
    1,
    'rgba(2, 8, 9, 0.96)'
  )

  context.fillStyle = backgroundGradient
  context.fillRect(0, 0, 1024, 512)

  // Technical grid
  context.strokeStyle = 'rgba(54, 255, 179, 0.09)'
  context.lineWidth = 1

  for (let x = 0; x <= 1024; x += 40) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x, 512)
    context.stroke()
  }

  for (let y = 0; y <= 512; y += 40) {
    context.beginPath()
    context.moveTo(0, y)
    context.lineTo(1024, y)
    context.stroke()
  }

  // Decorative digital code columns
  const codeSymbols = [
    '01', '10', '11', '00',
    '{ }', '</>', '0x', '&&'
  ]

  context.font = '17px monospace'
  context.fillStyle = 'rgba(54, 255, 179, 0.22)'

  for (let column = 0; column < 17; column++) {

    const x = 25 + column * 60

    for (let row = 0; row < 9; row++) {

      const y = 105 + row * 43

      const symbol = codeSymbols[
        (column + row) % codeSymbols.length
      ]

      context.fillText(symbol, x, y)

    }
  }

  // Horizontal scanning lines
  context.fillStyle = 'rgba(54, 255, 179, 0.035)'

  for (let y = 0; y < 512; y += 5) {
    context.fillRect(0, y, 1024, 1)
  }

  // Neon technical border
  context.strokeStyle = 'rgba(54, 255, 179, 0.8)'
  context.lineWidth = 3
  context.strokeRect(12, 12, 1000, 488)

  // Corner details
  context.lineWidth = 6

  const corners = [
    [12, 12, 45, 0, 0, 45],
    [1012, 12, -45, 0, 0, 45],
    [12, 500, 45, 0, 0, -45],
    [1012, 500, -45, 0, 0, -45]
  ]

  corners.forEach(([x, y, dx, , , dy]) => {
    context.beginPath()
    context.moveTo(x + dx, y)
    context.lineTo(x, y)
    context.lineTo(x, y + dy)
    context.stroke()
  })


  // Subtle technical grid
  context.strokeStyle = 'rgba(158, 187, 212, 0.08)'
  context.lineWidth = 1

  for (let x = 0; x <= 1024; x += 40) {
    context.beginPath()
    context.moveTo(x, 0)
    context.lineTo(x, 512)
    context.stroke()
  }

  for (let y = 0; y <= 512; y += 40) {
    context.beginPath()
    context.moveTo(0, y)
    context.lineTo(1024, y)
    context.stroke()
  }

  // Outer technical border
  context.strokeStyle = 'rgba(158, 187, 212, 0.65)'
  context.lineWidth = 3
  context.strokeRect(12, 12, 1000, 488)

  // Top terminal bar
  context.fillStyle = 'rgba(158, 187, 212, 0.12)'
  context.fillRect(12, 12, 1000, 65)

  // Terminal dots
  const dotColors = ['#ff6b6b', '#f5c451', '#65d69a']

  dotColors.forEach((color, index) => {
    context.beginPath()
    context.arc(45 + index * 30, 44, 7, 0, Math.PI * 2)
    context.fillStyle = color
    context.fill()
  })

  // Project identifier
  context.textAlign = 'right'
  context.textBaseline = 'middle'
  context.font = '500 21px monospace'
  context.fillStyle = '#9ebbd4'

  context.fillText(
    subtitle.replace('PROJECT ', 'PROJECT_'),
    975,
    44
  )

  // Main heading
  context.textAlign = 'left'
  context.font = options.small
    ? '700 43px monospace'
    : '700 52px monospace'

  context.fillStyle = '#ffffff'
  context.shadowColor = '#8ebbdc'
  context.shadowBlur = 12

  context.fillText(
    title,
    55,
    145
  )

  context.shadowBlur = 0

  // Divider
  context.strokeStyle = 'rgba(158, 187, 212, 0.4)'
  context.beginPath()
  context.moveTo(55, 185)
  context.lineTo(970, 185)
  context.stroke()

  // Developer-style code snippets
  const codeSamples = {
    'INKWELL BLOG': [
      'const blog = {',
      '  frontend: "HTML / CSS / JS",',
      '  database: "Supabase",',
      '  authentication: true',
      '}'
    ],

    'SEATTRACK': [
      'public class SeatTrack {',
      '  private int seats;',
      '  public void book() {',
      '    // Register workshop',
      '  }',
      '}'
    ],

    'STUDENT MANAGEMENT': [
      'class Student:',
      '    def __init__(self):',
      '        self.db = "SQLite"',
      '    def manage(self):',
      '        return "Students"'
    ],

    '3D PORTFOLIO': [
      'const scene = new THREE.Scene()',
      'const camera = new THREE.PerspectiveCamera()',
      'const cube = new THREE.Mesh()',
      'scene.add(cube)',
      'renderer.render(scene, camera)'
    ],

    'RESUME': [
      'const developer = {',
      '  role: "MCA Student",',
      '  skills: ["Python", "Java"],',
      '  document: "resume.pdf"',
      '}'
    ],

    'HI! 👋': [
      'function hello() {',
      '  const passion = "Coding"',
      '  const learning = true',
      '  return "Lets connect!"',
      '}'
    ]
  }

  const lines = codeSamples[title] || [
    'const developer = true;',
    'console.log("Hello World");'
  ]

  // Code line numbers
  context.font = '22px monospace'
  context.textAlign = 'left'

  lines.forEach((line, index) => {

    const y = 235 + index * 48

    context.fillStyle = '#64788c'
    context.fillText(
      String(index + 1).padStart(2, '0'),
      55,
      y
    )

    context.fillStyle = index % 2 === 0
      ? '#9ebbd4'
      : '#d8e5ef'

    context.fillText(line, 105, y)

  })

  // Bottom status
  context.font = '18px monospace'
  context.fillStyle = '#65d69a'

  context.fillText(
    '● SYSTEM ONLINE',
    55,
    475
  )

  context.textAlign = 'right'
  context.fillStyle = '#8299ad'

  context.fillText(
    'SAHIL.DEV',
    970,
    475
  )

  const texture = new THREE.CanvasTexture(canvas)

  texture.colorSpace = THREE.SRGBColorSpace

  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.FrontSide,
    depthWrite: false
  })

  const geometry = new THREE.PlaneGeometry(1.35, 0.675)

  const label = new THREE.Mesh(geometry, material)

  label.renderOrder = 2

  label.userData.label = title

  return label
}


// =================================
// POSITION SIX CUBE LABELS
// =================================


const cubeLabels = [
  {
    text: 'INKWELL BLOG',
    subtitle: 'PROJECT 01',
    action: 'project-inkwell',
    position: [0, 0, 0.84],
    rotation: [0, 0, 0]
  },
  {
    text: 'SEATTRACK',
    subtitle: 'PROJECT 02',
    action: 'project-seattrack',
    position: [0, 0, -0.84],
    rotation: [0, Math.PI, 0]
  },
  {
    text: 'STUDENT MANAGEMENT',
    subtitle: 'PROJECT 03',
    action: 'project-student',
    position: [0.84, 0, 0],
    rotation: [0, Math.PI / 2, 0],
    small: true
  },
  {
    text: '3D PORTFOLIO',
    subtitle: 'PROJECT 04',
    action: 'project-portfolio',
    position: [-0.84, 0, 0],
    rotation: [0, -Math.PI / 2, 0]
  },
  {
    text: 'RESUME',
    subtitle: 'OPEN MY RESUME',
    action: 'resume',
    position: [0, 0.84, 0],
    rotation: [-Math.PI / 2, 0, 0]
  },
  {
    text: 'HI! 👋',
    subtitle: 'ABOUT ME',
    action: 'about',
    position: [0, -0.84, 0],
    rotation: [Math.PI / 2, 0, 0]
  }
]

// =================================
// MATRIX CODE RAIN ON CUBE FACES
// =================================

const matrixRainFaces = []

const matrixChars =
  "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/"

cubeLabels.forEach((item) => {

  const canvas = document.createElement('canvas')

  canvas.width = 256
  canvas.height = 256

  const context = canvas.getContext('2d')

  const fontSize = 12
  const columnWidth = 16

  const columns = Math.floor(canvas.width / columnWidth)

  const drops = Array.from(
    { length: columns },
    () => Math.random() * -30
  )

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace

  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  })

  const geometry = new THREE.PlaneGeometry(1.62, 1.62)

  const matrixPlane = new THREE.Mesh(
    geometry,
    material
  )

  // Position slightly behind the project label
  matrixPlane.position.set(
    item.position[0] * 0.95,
    item.position[1] * 0.95,
    item.position[2] * 0.95
  )

  matrixPlane.rotation.set(...item.rotation)

  matrixPlane.renderOrder = 0

  cube.add(matrixPlane)

  matrixRainFaces.push({
    context,
    canvas,
    texture,
    drops,
    columns,
    fontSize,
    columnWidth,
    lastUpdate: 0
  })

})

const cubeLabelMeshes = []

cubeLabels.forEach((item) => {
  const label = createFaceLabel(
    item.text,
    item.subtitle,
    { small: item.small }
  )

  label.position.set(...item.position)
  label.rotation.set(...item.rotation)

  label.userData.label = item.text
  label.userData.action = item.action

  cube.add(label)
  cubeLabelMeshes.push(label)
  cube.scale.setScalar(0.80)
})



// Add the correct object
if (isDesktop) {
  scene.add(cube)
} else {
  scene.add(sphere)
}
console.log('Device:', isDesktop ? 'Desktop - Cube' : 'Mobile - Sphere')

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
// =================================
// DESKTOP CUBE INTERACTION
// =================================

let mouseX = 0
let mouseY = 0

let isDragging = false
let isCubeHovered = false

let previousPointerX = 0
let previousPointerY = 0

let rotationVelocityX = 0
let rotationVelocityY = 0

const rotationDamping = 0.92
const rotationSensitivity = 0.005

const pointer = new THREE.Vector2()

const raycaster = new THREE.Raycaster()

const rotationAxis = new THREE.Vector3()
const rotationQuaternion = new THREE.Quaternion()

if (isDesktop) {

  const canvas = renderer.domElement

  let pointerStartX = 0
  let pointerStartY = 0
  let hasDragged = false

  canvas.style.cursor = 'grab'
  canvas.style.touchAction = 'none'

  // Start dragging
  canvas.addEventListener('pointerdown', (event) => {

    isDragging = true
    hasDragged = false

    previousPointerX = event.clientX
    previousPointerY = event.clientY

    pointerStartX = event.clientX
    pointerStartY = event.clientY

    rotationVelocityX = 0
    rotationVelocityY = 0

    canvas.style.cursor = 'grabbing'

    canvas.setPointerCapture(event.pointerId)

  })

  // Rotate cube while dragging
  canvas.addEventListener('pointermove', (event) => {

    if (!isDragging) return

    const totalMovement = Math.hypot(
      event.clientX - pointerStartX,
      event.clientY - pointerStartY
    )

    if (totalMovement > 6) {
      hasDragged = true
    }

    const deltaX = event.clientX - previousPointerX
    const deltaY = event.clientY - previousPointerY

    previousPointerX = event.clientX
    previousPointerY = event.clientY

    rotationVelocityY = deltaX * rotationSensitivity * 1.15
    rotationVelocityX = deltaY * rotationSensitivity * 1.15

    // Vertical rotation
    rotationAxis.set(1, 0, 0)

    rotationQuaternion.setFromAxisAngle(
      rotationAxis,
      rotationVelocityX
    )

    cube.quaternion.premultiply(rotationQuaternion)

    // Horizontal rotation
    rotationAxis.set(0, 1, 0)

    rotationQuaternion.setFromAxisAngle(
      rotationAxis,
      rotationVelocityY
    )

    cube.quaternion.premultiply(rotationQuaternion)

  })


  // =================================
  // INTERACTIVE NEON HOVER GLOW
  // =================================

  let hoveredLabel = null

  canvas.addEventListener('pointermove', (event) => {

    if (isDragging) return

    const rect = canvas.getBoundingClientRect()

    pointer.x = (
      (event.clientX - rect.left) / rect.width
    ) * 2 - 1

    pointer.y = -(
      (event.clientY - rect.top) / rect.height
    ) * 2 + 1

    raycaster.setFromCamera(pointer, camera)

    const intersects = raycaster.intersectObjects(
      cubeLabelMeshes,
      false
    )

    // Reset previous hover
    if (hoveredLabel) {
      hoveredLabel.material.color.set(0xffffff)
      hoveredLabel = null
    }

    if (intersects.length > 0) {
      isCubeHovered = true

      hoveredLabel = intersects[0].object

      // Highlight the project label
      hoveredLabel.material.color.set(0xc0ffe0)

      // Brighten cube edges
      edgeMaterial.color.set(0x9affc9)
      edgeMaterial.opacity = 1

      canvas.style.cursor = 'pointer'

    } else {

      // Restore normal cube appearance
      isCubeHovered = false
      edgeMaterial.color.set(0x36ffb3)
      edgeMaterial.opacity = 0.7

      canvas.style.cursor = 'grab'

    }

  })

  // Reset effects when pointer leaves
  canvas.addEventListener('pointerleave', () => {

    // Reset hover state
    isCubeHovered = false

    if (hoveredLabel) {
      hoveredLabel.material.color.set(0xffffff)
      hoveredLabel = null
    }

    edgeMaterial.color.set(0x36ffb3)
    edgeMaterial.opacity = 0.7

    if (!isDragging) {
      canvas.style.cursor = 'grab'
    }

  })



  // Handle click or drag release
  function stopDragging(event) {

    if (!isDragging) return

    isDragging = false
    canvas.style.cursor = 'grab'

    // Ignore clicks if the user dragged the cube
    if (hasDragged) return

    const rect = canvas.getBoundingClientRect()

    pointer.x = (
      (event.clientX - rect.left) / rect.width
    ) * 2 - 1

    pointer.y = -(
      (event.clientY - rect.top) / rect.height
    ) * 2 + 1

    raycaster.setFromCamera(pointer, camera)

    const intersects = raycaster.intersectObjects(
      cubeLabelMeshes,
      false
    )

    if (intersects.length === 0) return

    const action = intersects[0].object.userData.action

    // Subtle click feedback
    const clickedLabel = intersects[0].object

    clickedLabel.scale.set(0.96, 0.96, 1)

    setTimeout(() => {
      clickedLabel.scale.set(1, 1, 1)
    }, 130)


    switch (action) {

      case 'resume': {
        const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`
        window.open(resumeUrl, '_blank')
        break
      }

      case 'about':
        document.getElementById('about')?.scrollIntoView({
          behavior: 'smooth'
        })
        break

      case 'project-inkwell':
      case 'project-seattrack':
      case 'project-student':
      case 'project-portfolio': {

        const target = document.getElementById(action)

        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        } else {
          document.getElementById('projects')?.scrollIntoView({
            behavior: 'smooth'
          })
        }

        break
      }

    }

  }

  // These listeners must remain inside if (isDesktop)
  canvas.addEventListener('pointerup', stopDragging)
  canvas.addEventListener('pointercancel', stopDragging)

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

  // Animate Matrix code rain

  // Optimized Matrix code rain
  if (isDesktop) {

    // Gentle breathing neon effect
    if (isCubeHovered) {
      edgeMaterial.opacity = 1
    } else {
      edgeMaterial.opacity =
        0.55 + Math.sin(elapsedTime * 2) * 0.15
    }


    matrixRainFaces.forEach((face) => {

      // Update approximately 12 times per second
      if (timestamp - face.lastUpdate < 80) return

      face.lastUpdate = timestamp

      const {
        context,
        canvas,
        texture,
        drops,
        columns,
        fontSize,
        columnWidth
      } = face

      // Fading trails
      context.fillStyle = 'rgba(0, 8, 5, 0.18)'
      context.fillRect(0, 0, canvas.width, canvas.height)

      context.font = `${fontSize}px monospace`
      context.textBaseline = 'top'

      for (let i = 0; i < columns; i++) {

        const character = matrixChars[
          Math.floor(Math.random() * matrixChars.length)
        ]

        const x = i * columnWidth
        const y = drops[i] * fontSize

        context.fillStyle = Math.random() > 0.94
          ? '#c0ffd8'
          : '#36ff8b'

        context.fillText(character, x, y)

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        } else {
          drops[i] += 0.8
        }

      }

      // Upload texture only after updating the canvas
      texture.needsUpdate = true

    })

  }



  // Continuous sphere rotation

  const floatingY = Math.sin(elapsedTime) * 0.08

  if (isDesktop) {

    // Smooth rotation momentum
    if (!isDragging) {

      // Apply momentum
      cube.rotateY(rotationVelocityY)
      cube.rotateX(rotationVelocityX)

      // Gradually reduce momentum
      rotationVelocityX *= rotationDamping
      rotationVelocityY *= rotationDamping

      // Stop tiny movements
      if (Math.abs(rotationVelocityX) < 0.0001) {
        rotationVelocityX = 0
      }

      if (Math.abs(rotationVelocityY) < 0.0001) {
        rotationVelocityY = 0
      }

      // Gentle idle rotation
      if (
        rotationVelocityX === 0 &&
        rotationVelocityY === 0
      ) {
        cube.rotateY(0.002)
        cube.rotateX(0.001)
      }

    }

    // Keep cube fixed at the centre
    cube.position.set(0, 0, 0)

  } else {

    // Original mobile sphere animation
    sphere.rotation.y = elapsedTime * 0.35
    sphere.rotation.x = elapsedTime * 0.15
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
