<script setup>
import CategoriesList from '@/components/Items/CategoriesList.vue';

// Props coming from the parent.
defineProps({
  isItemDetail: Boolean
})
</script>

<template>
  <CategoriesList v-if="!isItemDetail" />
  <div class="text-gray-900 dark:text-gray-100">
    Some random stuff<br>
    ...
  </div>
</template>
