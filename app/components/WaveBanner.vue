<script setup lang="ts">
/**
 * Live animated "data wave" banner (canvas, no dependencies).
 * - Uses your theme's `--primary` color and follows theme changes.
 * - Pauses when off-screen, when the tab is hidden, or for reduced motion.
 * - Optional `data`: the glowing crest follows your numbers (telemetry).
 *
 * Place it inside a sized, positioned parent:
 *   <div class="relative h-64 w-full">
 *     <WaveBanner class="absolute inset-0" :data="weeklyCommits" />
 *   </div>
 */
const props = withDefaults(
	defineProps<{
		/** Optional numbers (e.g. commits per week). Auto-normalised. */
		data?: number[]
		/** Animation speed multiplier. */
		speed?: number
	}>(),
	{ speed: 1 },
)

const root = useTemplateRef<HTMLDivElement>('root')
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')

const ROWS = 34
let ctx: CanvasRenderingContext2D | null = null
let cw = 0
let ch = 0
let time = 0
let color = '#ff8a24'
let series: number[] | null = null
let observer: MutationObserver | null = null

// ---------- data (optional telemetry) ----------
function prepare() {
	const d = props.data
	if (!d || d.length < 2) {
		series = null
	}
	else {
		const min = Math.min(...d)
		const span = Math.max(...d) - min || 1
		series = d.map(v => ((v - min) / span) * 2 - 1) // -1..1
	}
	draw()
}

function sample(u: number): number {
	if (!series) return 0
	const p = Math.min(1, Math.max(0, u)) * (series.length - 1)
	const i = Math.floor(p)
	const f = p - i
	const a = series[i] ?? 0
	const b = series[Math.min(i + 1, series.length - 1)] ?? 0
	return a + (b - a) * (f * f * (3 - 2 * f)) // smoothstep
}

// ---------- wave maths ----------
function elevation(x: number, t: number, u: number): number {
	const live
		= Math.sin(x * 3.1 + 0.6 + t * 1.1 + time * 0.35)
		+ 0.45 * Math.sin(x * 6.3 + 1.7 - t * 2 - time * 0.5)
		+ 0.2 * Math.sin(x * 11 + 0.3 + t * 3 + time * 0.8)
	return series ? sample(u) * 1.1 + live * 0.15 : live
}

function pos(x: number, t: number): [number, number] {
	const spread = 0.78 + 0.62 * t
	const u = 0.5 + (x - 0.5) * spread
	const amp = ch * 0.185 * (1 - 0.72 * t)
	const y0 = ch * (0.36 + 0.58 * t ** 1.45)
	return [u * cw, y0 - amp * elevation(x, t, u)]
}

// ---------- drawing ----------
function draw() {
	if (!ctx || !cw || !ch) return
	ctx.clearRect(0, 0, cw, ch)
	const scale = Math.min(1, Math.max(0.6, cw / 1920))
	const cols = Math.round(Math.min(210, Math.max(70, cw / 9)))

	// dots: one path + one fill per row
	ctx.fillStyle = color
	for (let r = 0; r < ROWS; r++) {
		const t = r / (ROWS - 1)
		const rad = (1 + 2.9 * t ** 1.15) * scale
		let alpha = (1 - t) ** 1.25 + 0.1
		if (t > 0.6) alpha *= Math.max(0.18, 1 - (t - 0.6) * 1.8)
		ctx.globalAlpha = Math.min(1, alpha)
		ctx.beginPath()
		for (let c = 0; c < cols; c++) {
			const x = -0.3 + (1.6 * c) / (cols - 1)
			const [sx, sy] = pos(x, t)
			if (sx < -4 || sx > cw + 4) continue
			ctx.moveTo(sx + rad, sy)
			ctx.arc(sx, sy, rad, 0, Math.PI * 2)
		}
		ctx.fill()
	}

	// crest line: layered strokes fake a glow without costly blur
	const path = new Path2D()
	const steps = 160
	for (let i = 0; i <= steps; i++) {
		const [sx, sy] = pos(-0.15 + (1.3 * i) / steps, 0)
		if (i === 0) path.moveTo(sx, sy)
		else path.lineTo(sx, sy)
	}
	ctx.lineJoin = 'round'
	ctx.lineCap = 'round'
	ctx.strokeStyle = color
	for (const [w, a] of [[18, 0.07], [10, 0.14], [5, 0.35], [2.6, 1]] as const) {
		ctx.globalAlpha = a
		ctx.lineWidth = w * scale
		ctx.stroke(path)
	}
	ctx.globalAlpha = 0.7
	ctx.strokeStyle = '#fff'
	ctx.lineWidth = 1.2 * scale
	ctx.stroke(path)
	ctx.globalAlpha = 1
}

// ---------- setup ----------
function readColor() {
	if (!root.value) return
	const v = getComputedStyle(root.value).getPropertyValue('--primary').trim()
	if (!v) return
	// older shadcn themes store bare HSL parts like "24 95% 53%"
	color = /^[\d.]+(deg)?\s+[\d.]+%\s+[\d.]+%/.test(v) ? `hsl(${v})` : v
	draw()
}

function resize() {
	const el = root.value
	const c = canvas.value
	if (!el || !c) return
	const dpr = Math.min(window.devicePixelRatio || 1, 2)
	cw = el.clientWidth
	ch = el.clientHeight
	c.width = Math.round(cw * dpr)
	c.height = Math.round(ch * dpr)
	ctx = c.getContext('2d')
	ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
	draw()
}

const mounted = ref(false)
const reduced = usePreferredReducedMotion()
const visible = useElementVisibility(root)
const tabVisibility = useDocumentVisibility()

const { pause, resume } = useRafFn(
	({ delta }) => {
		time += (delta / 1000) * props.speed
		draw()
	},
	{ immediate: false },
)

watchEffect(() => {
	const animate
		= mounted.value
		&& visible.value
		&& tabVisibility.value === 'visible'
		&& reduced.value !== 'reduce'
	if (animate) resume()
	else pause()
})

useResizeObserver(root, resize)
watch(() => props.data, prepare)

onMounted(() => {
	mounted.value = true
	readColor()
	resize()
	prepare()
	// re-read the color when the theme class / data-theme attribute changes
	observer = new MutationObserver(readColor)
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['class', 'data-theme', 'style'],
	})
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
	<div ref="root" class="wave-root" aria-hidden="true">
		<canvas ref="canvas" class="block size-full" />
	</div>
</template>

<style scoped>
.wave-root {
	position: relative;
	width: 100%;
	height: 100%;
	overflow: hidden;
	/* blends the bottom of the banner into the page background */
	mask-image: linear-gradient(to bottom, #000 55%, transparent 100%);
}
</style>