var width = window.innerWidth
var height = window.innerHeight
let isDrawing = false

let mode = 'nothing'

let logging = document.getElementById('log')

logging.innerText = isDrawing

var layer = new Konva.Layer()

// if (sessionStorage.getItem('project')) {
//   let data = sessionStorage.getItem('project')
//   var stage = JSON.parse(data)
//   var file = sessionStorage.getItem('projectname')
//   const filename = document.getElementById(filename)
//   filename.innerText = file
// } else {
//   var stage = new Konva.Stage({
//     container: 'container',
//     width: width,
//     height: height,
//     draggable: true,
//   })

//   stage.add(layer)

//   // Generate grid of dots
//   var gridSpacing = 40
//   var gridRange = 2000
//   for (var x = -gridRange; x <= gridRange; x += gridSpacing) {
//     for (var y = -gridRange; y <= gridRange; y += gridSpacing) {
//       layer.add(
//         new Konva.Circle({
//           x: x,
//           y: y,
//           radius: 1,
//           fill: '#ccc',
//           listening: false,
//         }),
//       )
//     }
//   }
// }
const file = getCurrentFile()
if (!file) window.location.href = 'gallery.html'
document.getElementById('filename').innerText = file.name
var stage = new Konva.Stage({
  container: 'container',
  width: width,
  height: height,
  draggable: true,
})
const gridLayer = new Konva.Layer({ listening: false })
stage.add(gridLayer)
var gridSpacing = 40
var gridRange = 2000
for (var x = -gridRange; x <= gridRange; x += gridSpacing) {
  for (var y = -gridRange; y <= gridRange; y += gridSpacing) {
    gridLayer.add(
      new Konva.Circle({
        x: x,
        y: y,
        radius: 1,
        fill: '#ccc',
        listening: false,
      }),
    )
  }
}
var layer = file.content ? Konva.Node.create(file.content) : new Konva.Layer()
stage.add(layer)

function goback() {
  saveProject()
  sessionStorage.removeItem('project')
  window.location.href = 'gallery.html'
}

function getSvgPathFromStroke(stroke) {
  if (!stroke.length) return ''
  if (!isDrawing) return
  const d = stroke.reduce(
    (acc, [x0, y0], i, arr) => {
      const [x1, y1] = arr[(i + 1) % arr.length]
      acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2)
      return acc
    },
    ['M', ...stroke[0], 'Q'],
  )
  d.push('Z')
  return d.join(' ')
}
// Scatter colorful shapes across the space
// var shapeDefs = [
//   {
//     type: 'rect',
//     x: 80,
//     y: 60,
//     width: 120,
//     height: 80,
//     fill: '#FF6B6B',
//     rotation: 5,
//   },
//   { type: 'circle', x: 350, y: 120, radius: 50, fill: '#4ECDC4' },
//   {
//     type: 'rect',
//     x: 600,
//     y: -80,
//     width: 90,
//     height: 90,
//     fill: '#45B7D1',
//     rotation: -10,
//   },
//   {
//     type: 'star',
//     x: -150,
//     y: 250,
//     numPoints: 5,
//     innerRadius: 20,
//     outerRadius: 45,
//     fill: '#FFE66D',
//   },
//   { type: 'circle', x: -400, y: -200, radius: 65, fill: '#DDA0DD' },
//   {
//     type: 'rect',
//     x: 200,
//     y: -350,
//     width: 140,
//     height: 60,
//     fill: '#98D8C8',
//     rotation: 15,
//   },
//   {
//     type: 'star',
//     x: 500,
//     y: 300,
//     numPoints: 6,
//     innerRadius: 25,
//     outerRadius: 55,
//     fill: '#F7DC6F',
//   },
//   { type: 'circle', x: -300, y: 450, radius: 40, fill: '#82E0AA' },
//   {
//     type: 'rect',
//     x: -550,
//     y: 100,
//     width: 100,
//     height: 100,
//     fill: '#F1948A',
//     rotation: -20,
//   },
//   {
//     type: 'star',
//     x: 750,
//     y: -250,
//     numPoints: 5,
//     innerRadius: 30,
//     outerRadius: 60,
//     fill: '#AED6F1',
//   },
//   { type: 'circle', x: 100, y: 550, radius: 55, fill: '#D2B4DE' },
//   {
//     type: 'rect',
//     x: -100,
//     y: -500,
//     width: 110,
//     height: 70,
//     fill: '#A3E4D7',
//     rotation: 8,
//   },
// ]

// shapeDefs.forEach(function (d) {
//   var shape
//   if (d.type === 'rect') {
//     shape = new Konva.Rect({
//       x: d.x,
//       y: d.y,
//       width: d.width,
//       height: d.height,
//       fill: d.fill,
//       cornerRadius: 8,
//       rotation: d.rotation || 0,
//       draggable: true,
//       shadowColor: 'rgba(0,0,0,0.15)',
//       shadowBlur: 10,
//       shadowOffsetY: 4,
//     })
//   } else if (d.type === 'circle') {
//     shape = new Konva.Circle({
//       x: d.x,
//       y: d.y,
//       radius: d.radius,
//       fill: d.fill,
//       draggable: true,
//       shadowColor: 'rgba(0,0,0,0.15)',
//       shadowBlur: 10,
//       shadowOffsetY: 4,
//     })
//   } else {
//     shape = new Konva.Star({
//       x: d.x,
//       y: d.y,
//       numPoints: d.numPoints,
//       innerRadius: d.innerRadius,
//       outerRadius: d.outerRadius,
//       fill: d.fill,
//       draggable: true,
//       shadowColor: 'rgba(0,0,0,0.15)',
//       shadowBlur: 10,
//       shadowOffsetY: 4,
//     })
//   }
//   layer.add(shape)
// })

// Zoom relative to pointer
var scaleBy = 1.05
stage.on('wheel', function (e) {
  e.evt.preventDefault()
  var oldScale = stage.scaleX()
  var pointer = stage.getPointerPosition()
  var mousePointTo = {
    x: (pointer.x - stage.x()) / oldScale,
    y: (pointer.y - stage.y()) / oldScale,
  }
  var direction = e.evt.deltaY > 0 ? -1 : 1
  if (e.evt.ctrlKey) {
    direction = -direction
  }
  var newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy
  newScale = Math.max(0.1, Math.min(10, newScale))
  stage.scale({ x: newScale, y: newScale })
  var newPos = {
    x: pointer.x - mousePointTo.x * newScale,
    y: pointer.y - mousePointTo.y * newScale,
  }
  stage.position(newPos)
})

function drawing() {
  isDrawing = !isDrawing
  stage.draggable(!isDrawing)
  console.log(isDrawing)
  logging.innerText = isDrawing
}

function addtext() {
  const textNode = new Konva.Text({
    text: 'Some text here',
    x: 50,
    y: 80,
    fontSize: 20,
    draggable: true,
    width: 200,
  })

  layer.add(textNode)

  const tr = new Konva.Transformer({
    nodes: [textNode],
    enabledAnchors: ['middle-left', 'middle-right'],
    boundBoxFunc: function (oldBox, newBox) {
      newBox.width = Math.max(30, newBox.width)
      return newBox
    },
  })

  textNode.on('transform', function () {
    textNode.setAttrs({
      width: textNode.width() * textNode.scaleX(),
      scaleX: 1,
    })
  })

  layer.add(tr)

  textNode.on('dblclick dbltap', () => {
    textNode.hide()
    tr.hide()

    const textPosition = textNode.absolutePosition()
    const stageBox = stage.container().getBoundingClientRect()

    const areaPosition = {
      x: stageBox.left + textPosition.x,
      y: stageBox.top + textPosition.y,
    }

    const textarea = document.createElement('textarea')
    document.body.appendChild(textarea)

    textarea.value = textNode.text()
    textarea.style.position = 'absolute'
    textarea.style.top = areaPosition.y + 'px'
    textarea.style.left = areaPosition.x + 'px'
    textarea.style.width = textNode.width() - textNode.padding() * 2 + 'px'
    textarea.style.height =
      textNode.height() - textNode.padding() * 2 + 5 + 'px'
    textarea.style.fontSize = textNode.fontSize() + 'px'
    textarea.style.border = 'none'
    textarea.style.padding = '0px'
    textarea.style.margin = '0px'
    textarea.style.overflow = 'hidden'
    textarea.style.background = 'none'
    textarea.style.outline = 'none'
    textarea.style.resize = 'none'
    textarea.style.lineHeight = textNode.lineHeight().toString()
    textarea.style.fontFamily = textNode.fontFamily()
    textarea.style.transformOrigin = 'left top'
    textarea.style.textAlign = textNode.align()
    textarea.style.color = textNode.fill().toString()

    const rotation = textNode.rotation()
    let transform = ''
    if (rotation) {
      transform += 'rotateZ(' + rotation + 'deg)'
    }
    transform += 'translateY(-' + 2 + 'px)'
    textarea.style.transform = transform

    textarea.style.height = 'auto'
    textarea.style.height = textarea.scrollHeight + 3 + 'px'

    textarea.focus()

    function removeTextarea() {
      textarea.parentNode.removeChild(textarea)
      window.removeEventListener('click', handleOutsideClick)
      window.removeEventListener('touchstart', handleOutsideClick)
      textNode.show()
      tr.show()
      tr.forceUpdate()
    }

    function setTextareaWidth(newWidth = 0) {
      if (!newWidth) {
        newWidth = textNode.placeholder.length * textNode.fontSize()
      }
      textarea.style.width = newWidth + 'px'
    }

    textarea.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        textNode.text(textarea.value)
        removeTextarea()
      }
      if (e.key === 'Escape') {
        removeTextarea()
      }
    })

    textarea.addEventListener('keydown', function () {
      const scale = textNode.getAbsoluteScale().x
      setTextareaWidth(textNode.width() * scale)
      textarea.style.height = 'auto'
      textarea.style.height = textarea.scrollHeight + textNode.fontSize() + 'px'
    })

    function handleOutsideClick(e) {
      if (e.target !== textarea) {
        textNode.text(textarea.value)
        removeTextarea()
      }
    }
    setTimeout(() => {
      window.addEventListener('click', handleOutsideClick)
    })
  })
}

// stage.on('pointermove', (e) => {
//   if (!isDrawing) return
//   e.evt.preventDefault()

//   const pos = stage.getPointerPosition()
//   // Default to 0.5 for standard mouse inputs where pressure is 0 or 0.5
//   const pressure = e.evt.pointerType === 'mouse' ? 0.5 : e.evt.pressure

//   currentPoints.push([pos.x, pos.y, pressure])
//   updateStroke()
// })

//////////////////this is great
// stage.on('mousedown', function (e) {
//   // isDrawing = true
//   if (!isDrawing) {
//     return
//   }
//   const pos = stage.getPointerPosition()
//   lastLine = new Konva.Line({
//     stroke: 'blue',
//     strokeWidth: 5,
//     globalCompositeOperation: true,
//     // round cap for smoother lines
//     lineCap: 'round',
//     lineJoin: 'round',
//     // add point twice, so we have some drawings even on a simple click
//     points: [pos.x, pos.y, pos.x, pos.y],
//   })
//   layer.add(lastLine)
// })

// stage.on('mouseup', function () {
//   isDrawing = false
// })

// // and core function - drawing
// stage.on('mousemove', function (e) {
//   if (!isDrawing) {
//     return
//   }

//   // prevent scrolling on touch devices
//   e.evt.preventDefault()

//   const pos = stage.getPointerPosition()
//   const newPoints = lastLine.points().concat([pos.x, pos.y])
//   lastLine.points(newPoints)
// })
////great ends here

let currentPoints = []
let currentPath = null

// Stroke styling options
const strokeOptions = {
  size: 8,
  thinning: 0.5,
  smoothing: 0.5,
  streamline: 0.5,
  simulatePressure: true, // Set to false if using a real stylus/Apple Pencil
}

stage.on('pointerdown', (e) => {
  if (!isDrawing) return
  stage.draggable = false
  const pos = stage.getPointerPosition()
  // Capture [x, y, pressure]
  currentPoints = [[pos.x, pos.y, e.evt.pressure || 0.5]]

  currentPath = new Konva.Path({
    fill: '#1a1a1a',
    data: '',
  })
  layer.add(currentPath)
})

stage.on('pointermove', (e) => {
  if (!isDrawing) return

  const pos = stage.getPointerPosition()
  currentPoints.push([pos.x, pos.y, e.evt.pressure || 0.5])

  // Generate smooth outline and update Konva.Path
  const outlinePoints = getStroke(currentPoints, strokeOptions)
  const pathData = getSvgPathFromStroke(outlinePoints)
  currentPath.data(pathData)
})

stage.on('pointerup', () => {
  isDrawing = false
  currentPoints = []
  // Optional: Cache the finished path as a bitmap for massive performance gains
  if (currentPath) {
    currentPath.cache()
  }
})

function exportPng() {
  // const stage = stageRef.current
  // const transformers = stage.find('Transformer')
  // transformers.forEach((t) => t.hide())
  let dataUrl
  try {
    dataUrl = stage.toDataURL({ pixelRatio: 2 })
  } finally {
    // transformers.forEach((t) => t.show())
    stage.batchDraw()
  }
  const link = document.createElement('a')
  link.download = 'design.png'
  link.href = dataUrl
  link.click()
}

function addIMG() {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'

  // 2. Listen for the user selecting a file
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const objectUrl = URL.createObjectURL(file)
    const img = new Image()

    img.onload = () => {
      const konvaImage = new Konva.Image({
        x: 50,
        y: 50,
        image: img,
        draggable: true,
      })

      layer.add(konvaImage)
      URL.revokeObjectURL(objectUrl)
    }

    img.src = objectUrl
  }
  console.log('wiee')
  input.click()
}

function addRect() {
  // shape = new Konva.Rect({
  //   x: d.x,
  //   y: d.y,
  //   width: d.width,
  //   height: d.height,
  //   fill: d.fill,
  //   cornerRadius: 8,
  //   rotation: d.rotation || 0,
  //   draggable: true,
  //   shadowColor: 'rgba(0,0,0,0.15)',
  //   shadowBlur: 10,
  //   shadowOffsetY: 4,
  // })

  const Rect = new Konva.Rect({
    x: stage.width() / 2,
    y: stage.height() / 2,
    width: 120,
    height: 80,
    draggable: true,
    fill: 'none',
    stroke: 'black',
    strokeWidth: 4,
  })

  const tr = new Konva.Transformer({
    nodes: [Rect],
    // enabledAnchors: ['middle-left', 'middle-right'],
    boundBoxFunc: function (oldBox, newBox) {
      newBox.width = Math.max(30, newBox.width)
      return newBox
    },
  })
  layer.add(Rect)
  layer.add(tr)
}

function addCircle() {
  const circle = new Konva.Circle({
    x: stage.width() / 2,
    y: stage.height() / 2,
    draggable: true,
    radius: 70,
    fill: 'red',
    stroke: 'black',
    strokeWidth: 4,
  })

  const tr = new Konva.Transformer({
    nodes: [circle],
    // enabledAnchors: ['middle-left', 'middle-right'],
    boundBoxFunc: function (oldBox, newBox) {
      newBox.width = Math.max(30, newBox.width)
      return newBox
    },
  })

  // circle.on('transform', function () {
  //   textNode.setAttrs({
  //     width: textNode.width() * textNode.scaleX(),
  //     scaleX: 1,
  //   })
  // })

  layer.add(circle)
  layer.add(tr)
}

// function saveProject() {
//   const copy = layer.clone()
//   copy.find('Transformer').forEach((t) => t.destroy())
//   updateCurrentFile({ content: copy.toJSON() })
//   copy.destroy()
// }

function saveProject() {
  const copy = layer.clone()
  copy.find('Transformer').forEach((t) => t.destroy())
  updateCurrentFile({ content: copy.toJSON() })
  copy.destroy()
}

document.addEventListener('resize', () => {
  stage.width = innerWidth
  stage.height = innerHeight
})
window.addEventListener('beforeunload', saveProject)
