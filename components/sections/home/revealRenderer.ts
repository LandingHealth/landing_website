// Draws the reveal panel's packed frame: the left half of the source left of the divider, the right half right of it.
export type RevealSource = HTMLVideoElement | HTMLImageElement;

export type RevealRenderer = {
  // Takes in a new source frame. The WebGL renderer copies it into its texture once; the 2D renderer keeps nothing.
  upload: (source: RevealSource) => void;
  // Draws the last frame with the divider at `divider` device pixels from the left edge.
  draw: (source: RevealSource, divider: number) => void;
  dispose: () => void;
};

// Each half of the packed source, in source pixels.
type Half = { width: number; height: number };

const vertexShader = `
attribute vec2 position;
varying vec2 point;
void main() {
  point = vec2(position.x * 0.5 + 0.5, 0.5 - position.y * 0.5);
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Pixel columns left of the divider sample the left half, the rest sample the right half.
// The sample stays half a texel inside its own half, so one half never bleeds into the other.
const fragmentShader = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D frame;
uniform float divider;
uniform float halfTexel;
varying vec2 point;
void main() {
  float right = step(divider, gl_FragCoord.x);
  float x = clamp(point.x * 0.5, halfTexel, 0.5 - halfTexel) + right * 0.5;
  gl_FragColor = texture2D(frame, vec2(x, point.y));
}`;

type Program = { texture: WebGLTexture; divider: WebGLUniformLocation; halfTexel: WebGLUniformLocation };

function compile(gl: WebGLRenderingContext): Program | null {
  const program = gl.createProgram();
  const parts: Array<[number, string]> = [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ];
  for (const [kind, text] of parts) {
    const shader = gl.createShader(kind);
    if (!shader) return null;
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const divider = gl.getUniformLocation(program, "divider");
  const halfTexel = gl.getUniformLocation(program, "halfTexel");
  if (!divider || !halfTexel) return null;
  return { texture, divider, halfTexel };
}

// One texture, filled once per decoded video frame. Moving the divider costs one uniform write and one draw call.
// Returns null when the browser gives no WebGL context, so the caller can use the 2D renderer instead.
export function createWebGLRenderer(canvas: HTMLCanvasElement, half: Half, onRestored: () => void): RevealRenderer | null {
  const gl = canvas.getContext("webgl", { antialias: false, depth: false, stencil: false });
  if (!gl) return null;
  let program = compile(gl);
  let filled = false;

  // A lost context keeps nothing. Drawing waits until the browser restores it and the caller uploads a frame again.
  const onLost = (event: Event) => {
    event.preventDefault();
    program = null;
    filled = false;
  };
  const onRestore = () => {
    program = compile(gl);
    onRestored();
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestore);

  return {
    upload(source) {
      if (!program) return;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.uniform1f(program.halfTexel, 0.5 / (half.width * 2));
      filled = true;
    },
    draw(_source, divider) {
      if (!program || !filled) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(program.divider, divider);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestore);
    },
  };
}

// The 2D path for browsers without WebGL: the raw half across the canvas, then the measured half clipped right of the divider.
export function create2DRenderer(canvas: HTMLCanvasElement, half: Half): RevealRenderer | null {
  const context = canvas.getContext("2d");
  if (!context) return null;
  return {
    upload() {},
    draw(source, divider) {
      const { width, height } = canvas;
      context.drawImage(source, 0, 0, half.width, half.height, 0, 0, width, height);
      if (divider >= width) return;
      context.save();
      context.beginPath();
      context.rect(divider, 0, width - divider, height);
      context.clip();
      context.drawImage(source, half.width, 0, half.width, half.height, 0, 0, width, height);
      context.restore();
    },
    dispose() {},
  };
}
