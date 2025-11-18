<script setup>
import { computed } from 'vue'
import { selectedCategoryIds } from '@/stores/sharedState'
import items from '@/data/items.json'

// Props coming from the parent (CategoriesList.vue).
const props = defineProps ({
  catId: Number,
  name: String
})

// All items that belong to this specific category.
const catItems = computed(() => {
  return items.filter(i => Number(i.category.id) === props.catId)
})

// Number of items in this category.
const catItemsNo = computed(() => {
  return catItems.value.length
})
</script>

<template>
  <!-- Single category row with checkbox bound via v-model to selectedCategoryIds (shared store) -->
  <label class="block sm:inline-flex sm:items-center cursor-pointer">
    <input :name="name"
          type="checkbox"
          :value="catId"
          v-model="selectedCategoryIds"
          class="mr-2">
          {{ name }} [{{ catItemsNo }}]
  </label>
</template>
