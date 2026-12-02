<script setup lang="ts">
import * as THREE from "three";
import { onUnmounted } from "vue";
import { useLoop } from "@tresjs/core";

// ─── Grid config ───────────────────────────────────────────────────────────────
const countX = 220;
const countZ = 120;

// ─── Particle positions (flat grid, Y animated in vertex shader) ────────────────
const positions = new Float32Array(countX * countZ * 3);
let i = 0;
for (let z = 0; z < countZ; z++) {
	for (let x = 0; x < countX; x++) {
		positions[i++] = (x / (countX - 1) - 0.5) * 20; // X: wider spread
		positions[i++] = 0; // Y: driven by shader
		positions[i++] = (z / (countZ - 1) - 0.5) * 12; // Z: depth
	}
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

// ─── Shader material ───────────────────────────────────────────────────────────
const uniforms = {
	uTime: { value: 0 },
};
const material = new THREE.ShaderMaterial({
	uniforms,

	vertexShader: /* glsl */ `
    uniform float uTime;

    varying float vHeight;

    float wave(vec3 p) {
      // wide arch cresting near z = -1.5
      float arch = 1.8 * exp(-0.12 * (p.z + 1.5) * (p.z + 1.5))
                  - 0.6 * p.x * p.x * 0.045;

      // rolling ripples
      float ripple =
        sin(p.x * 0.55 + uTime * 0.65) * 0.55 +
        cos(p.z * 0.80 - uTime * 0.42) * 0.28 +
        sin(p.x * 0.22 + p.z * 0.45 + uTime * 0.90) * 0.18 +
        sin(p.x * 1.20 - p.z * 0.60 + uTime * 1.30) * 0.09;

      return arch + ripple * 0.65;
    }

    void main() {
      vec3 p = position;
      p.y = wave(p);

      vHeight = p.y;

      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position  = projectionMatrix * mv;
      gl_PointSize = clamp(14.0 * (7.0 / -mv.z), 0.8, 14.0);
    }
  `,

	fragmentShader: /* glsl */ `
    varying float vHeight;

    void main() {
      vec2  uv = gl_PointCoord - 0.5;
      float d  = length(uv);
      if (d > 0.5) discard;

      float glow = exp(-d * 11.0);

      float t = smoothstep(-0.4, 2.2, vHeight);

	vec3 col0 = vec3(0.08, 0.015, 0.18);   // deep violet
	vec3 col1 = vec3(0.28, 0.06, 0.62);    // rich purple
	vec3 col2 = vec3(0.62, 0.22, 1.00);    // vivid violet
	vec3 col3 = vec3(0.88, 0.72, 1.00);    // soft lavender

      vec3 color;
      if (t < 0.33)
        color = mix(col0, col1, t / 0.33);
      else if (t < 0.66)
        color = mix(col1, col2, (t - 0.33) / 0.33);
      else
        color = mix(col2, col3, (t - 0.66) / 0.34);

      color += col3 * pow(glow, 3.0) * 0.6;

      float alpha = glow * mix(0.55, 1.0, t);
      gl_FragColor = vec4(color, alpha);
    }
  `,

	transparent: true,
	depthWrite: false,
	blending: THREE.AdditiveBlending,
});

const particles = new THREE.Points(geometry, material);

// ─── Ridge glow line ──────────────────────────────────────────────────────────
const ridgeSegments = 300;
const ridgePositions = new Float32Array((ridgeSegments + 1) * 3);

function buildRidge(t = 0) {
	for (let s = 0; s <= ridgeSegments; s++) {
		const x = (s / ridgeSegments - 0.5) * 20;
		const z = -1.5;
		const arch =
			1.8 * Math.exp(-0.12 * (z + 1.5) ** 2) - 0.6 * x * x * 0.045;
		const rip =
			Math.sin(x * 0.55 + t * 0.65) * 0.55 +
			Math.cos(z * 0.8 - t * 0.42) * 0.28 +
			Math.sin(x * 0.22 + z * 0.45 + t * 0.9) * 0.18 +
			Math.sin(x * 1.2 - z * 0.6 + t * 1.3) * 0.09;
		ridgePositions[s * 3 + 0] = x;
		ridgePositions[s * 3 + 1] = arch + rip * 0.65 + 0.04;
		ridgePositions[s * 3 + 2] = z;
	}
}

buildRidge(0);

// Stack 5 layers of lines to fake line thickness via additive bloom
const ridgeGroup = new THREE.Group();
for (let layer = 0; layer < 5; layer++) {
	const geo = new THREE.BufferGeometry();
	const pos = ridgePositions.slice();
	for (let s = 0; s <= ridgeSegments; s++) {
		const yIndex = s * 3 + 1;
		pos[yIndex] = (pos[yIndex] ?? 0) + layer * 0.012;
	}
	geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
	const mat = new THREE.LineBasicMaterial({
		color: 0x8b4dff,
		transparent: true,
		opacity: 0.9 - layer * 0.15,
		blending: THREE.AdditiveBlending,
		depthWrite: false,
	});
	ridgeGroup.add(new THREE.Line(geo, mat));
}

// ─── Combined scene object ─────────────────────────────────────────────────────
const scene = new THREE.Group();
scene.add(particles);
scene.add(ridgeGroup);

// ─── Animation loop ───────────────────────────────────────────────────────────
const { onBeforeRender } = useLoop();

onBeforeRender(({ elapsed }) => {
	uniforms.uTime.value = elapsed;

	buildRidge(elapsed);

	ridgeGroup.children.forEach((child, layer) => {
		if (!(child instanceof THREE.Line)) return;
		const line = child;
		const position = line.geometry.attributes.position;
		for (let s = 0; s <= ridgeSegments; s++) {
			position.setXYZ(
				s,
				ridgePositions[s * 3 + 0],
				(ridgePositions[s * 3 + 1] ?? 0) + layer * 0.012,
				ridgePositions[s * 3 + 2],
			);
		}
		position.needsUpdate = true;
	});
});

onUnmounted(() => {
	geometry.dispose();
	material.dispose();
	ridgeGroup.children.forEach((c) => {
		if (!(c instanceof THREE.Line)) return;
		c.geometry.dispose();
		if (Array.isArray(c.material)) {
			c.material.forEach((mat) => mat.dispose());
		} else {
			c.material.dispose();
		}
	});
});
</script>

<template>
	<primitive :object="scene" />
</template>
