<script setup>
// Props received from the parent component (CoomentsList.vue).
defineProps ({
  text: String,
  name: String
})
</script>

<template>
  <div class="w-full mt-6 p-4 bg-gray-100 dark:bg-gray-900 border-gray-700 dark:border-gray-300 text-sm rounded-sm">
    <div class="text-gray-900 dark:text-gray-100 font-medium">
      {{ name }}
    </div>
    <div class="mt-2 text-gray-700 dark:text-gray-300">
      {{ text }}
    </div>
  </div>
</template>
