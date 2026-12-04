<template>
  <div
    ref="container"
    class="glsl-banner-container"
  >
    <canvas ref="canvasEl"></canvas>
    <div class="banner-content">
      <slot></slot>
    </div>
    <v-wave />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import VWave from './VWave.vue';

const props = withDefaults(
  defineProps<{
    speed?: number;
    /** 控制内容层背景深度 */
    overlayOpacity?: number;
  }>(),
  {
    speed: 1.0,
    overlayOpacity: 0.5
  }
);

type UniformLocations = Record<
  'res' | 'time' | 'speed',
  WebGLUniformLocation | null
>;

const container = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);
let gl: WebGLRenderingContext | null = null;
let program: WebGLProgram | null = null;
let animationFrame = 0;
let uniforms: UniformLocations = { res: null, time: null, speed: null };
let start = performance.now();
let mediaQuery: MediaQueryList | undefined;

// --- 着色器源码 ---
const vertSrc = `
  attribute vec2 pos;
  void main() { gl_Position = vec4(pos, 0.0, 1.0); }
`;

const fragSrc = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_speed;
  void main() {
    vec2 FC = gl_FragCoord.xy;
    float t = u_time * u_speed;
    vec2 r = u_res;
    vec2 p = (FC * 2.0 - r) / r.y;
    float aspect = r.x / r.y;

    // 主视觉中心：桌面端右移让出左侧标题区，竖屏自动回中
    float shiftX = clamp(0.55 * aspect - 0.35, 0.0, 1.5) * smoothstep(0.8, 1.4, aspect);
    vec2 center = vec2(shiftX, 0.08);

    vec3 c = vec3(0.0);
    for (float i = 0.0; i < 42.0; i++) {
      float a = i / 1.5 + t * 0.5;
      vec2 q = p - center;
      q.x = q.x + sin(q.y * 19.0 + t * 2.0 + i) * 29.0 * smoothstep(0.0, -2.0, q.y);
      float d = length(q - vec2(cos(a), sin(a)) * (0.4 * smoothstep(0.0, 0.5, -q.y)));
      c = c + vec3(0.34, 0.30, 0.24) * (0.015 / d);
    }
    vec3 col = c * c + 0.05;

    // 左侧文字区轻微压暗，保证标题可读性
    col *= 1.0 - 0.25 * smoothstep(0.5, -1.1, p.x);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// --- WebGL 逻辑 ---
const initGL = () => {
  const canvas = canvasEl.value;
  if (!canvas) return;
  const context = canvas.getContext('webgl');
  if (!context) return;
  gl = context;

  const compile = (src: string, type: number): WebGLShader => {
    const shader = gl!.createShader(type);
    if (!shader) throw new Error('无法创建 WebGL shader');
    gl!.shaderSource(shader, src);
    gl!.compileShader(shader);
    return shader;
  };

  const vs = compile(vertSrc, gl.VERTEX_SHADER);
  const fs = compile(fragSrc, gl.FRAGMENT_SHADER);
  const created = gl.createProgram();
  if (!created) return;
  program = created;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  uniforms = {
    res: gl.getUniformLocation(program, 'u_res'),
    time: gl.getUniformLocation(program, 'u_time'),
    speed: gl.getUniformLocation(program, 'u_speed')
  };
};

const resize = () => {
  const canvas = canvasEl.value;
  const containerEl = container.value;
  if (!canvas || !containerEl || !gl) return;
  const dpr = window.devicePixelRatio || 1;
  const { width, height } = containerEl.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  gl.viewport(0, 0, canvas.width, canvas.height);
};

const draw = () => {
  const canvas = canvasEl.value;
  if (!gl || !canvas) return;
  const now = performance.now();
  const t = (now - start) * 0.001;

  gl.uniform2f(uniforms.res, canvas.width, canvas.height);
  gl.uniform1f(uniforms.time, t);
  gl.uniform1f(uniforms.speed, props.speed);

  gl.drawArrays(gl.TRIANGLES, 0, 3);
  animationFrame = requestAnimationFrame(draw);
};

// 减少动态偏好：只渲染一帧静态画面
const renderStatic = () => {
  const canvas = canvasEl.value;
  if (!gl || !canvas) return;
  cancelAnimationFrame(animationFrame);
  gl.uniform2f(uniforms.res, canvas.width, canvas.height);
  gl.uniform1f(uniforms.time, 12.0);
  gl.uniform1f(uniforms.speed, props.speed);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
};

const handleMotionPreference = () => {
  if (mediaQuery?.matches) {
    renderStatic();
  } else {
    cancelAnimationFrame(animationFrame);
    start = performance.now();
    draw();
  }
};

onMounted(() => {
  initGL();
  if (!gl) return;
  resize();
  window.addEventListener('resize', resize);
  mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener?.('change', handleMotionPreference);
  handleMotionPreference();
});

onUnmounted(() => {
  window.removeEventListener('resize', resize);
  mediaQuery?.removeEventListener?.('change', handleMotionPreference);
  cancelAnimationFrame(animationFrame);
});
</script>

<style scoped>
.glsl-banner-container {
  position: relative;
  width: 100%;
  height: 60vh; /* Banner 默认高度 */
  min-height: 400px;
  overflow: hidden;
  background: #000;
}

canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.banner-content {
  position: relative;
  z-index: 10;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 允许内容区域有轻微的渐变遮罩，提高文字可读性 */
  background: radial-gradient(circle, transparent 20%, rgba(0, 0, 0, 0.3) 100%);
}
</style>
