<script setup lang="ts">
import TelemetryParticles from './TelemetryParticles.vue'
</script>

<template>
	<div class="telemetry-wave">
		<ClientOnly>
			<TresCanvas
				clear-color="#050200"
				:alpha="false"
				:antialias="true"
				:dpr="[1, 1.5]"
			>
				<!--
					Camera: low & close, looking up slightly toward the ridge.
					Position [x, y, z] – we sit below the crest and push back a bit.
					look-at targets just above the arch peak.
				-->
				<TresPerspectiveCamera
					:position="[0, 2.2, 6.5]"
					:look-at="[0, 1.4, -2]"
					:fov="52"
				/>

				<!-- Animated particle terrain + ridge glow -->
				<TelemetryParticles />
			</TresCanvas>
		</ClientOnly>
	</div>
</template>

<style scoped>
.telemetry-wave {
	width: 100%;
	height: 420px;
	overflow: hidden;
	background: #050200;
}
</style>
