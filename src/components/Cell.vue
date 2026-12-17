<template>
  <td :class="icon"></td>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps(['cell']);

const icon = computed(() => {
  return props.cell.isClicked ? props.cell.value : '';
});


</script>

<style scoped>
.circle::after {
  content: "◯";
  color: rgba(255, 115, 50, 0.6);
}

.cross::after {
  content: "✕";
  color: rgba(50, 115, 255, 0.6);
}
</style>