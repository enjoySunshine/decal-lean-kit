const Module = require("module")
const path = require("path")

const root = path.resolve(__dirname, "..")
const mapped = {
  "@jscad/modeling": path.join(root, "packages/modeling"),
  "@jscad/array-utils": path.join(root, "packages/utils/array-utils"),
  "@jscad/io-utils": path.join(root, "packages/io/io-utils"),
  saxes: path.join(root, "script/node_modules/saxes")
}
const resolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, isMain, options) {
  if (Object.prototype.hasOwnProperty.call(mapped, request)) {
    return resolveFilename.call(this, mapped[request], parent, isMain, options)
  }
  return resolveFilename.call(this, request, parent, isMain, options)
}

const deserializer = require("../packages/io/svg-deserializer/src/index.js")
const modeling = require("../packages/modeling")

const read = (name, svg) => {
  const loaded = deserializer.deserialize({ output: "geometry", target: "geom2", addMetadata: false }, svg)
  const shape = Array.isArray(loaded) ? loaded[0] : loaded
  const area = modeling.measurements.measureArea(shape)
  const box = modeling.measurements.measureBoundingBox(shape)
  console.log(name, area, JSON.stringify(box))
}

read("正片", `<svg><rect x="0" y="0" width="10" height="4"/></svg>`)
read("平移", `<svg><rect x="0" y="0" width="10" height="4" transform="translate(5 2)"/></svg>`)
read("放大", `<svg><rect x="0" y="0" width="10" height="4" transform="scale(2)"/></svg>`)
read("斜切", `<svg><rect x="0" y="0" width="10" height="4" transform="skewX(45)"/></svg>`)
read("竖斜", `<svg><rect x="0" y="0" width="10" height="4" transform="skewY(45)"/></svg>`)
read("矩阵", `<svg><rect x="0" y="0" width="10" height="4" transform="matrix(1 0.5 0 1 0 0)"/></svg>`)
