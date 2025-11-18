<script setup>
import { computed, watch } from 'vue'
import { useI18n } from '@/composables/useI18n'
import items from '@/data/items.json'
import categories from '@/data/categories.json'

// Retrieve translation function, and the currently active language.
const { t, currentLang } = useI18n()

// Define an "item" event that this component can emit to its parent.
const emit = defineEmits(['item'])

// Props passed from the parent.
const props = defineProps({
  slug: [String, Number],
  lang: String
})

// Computed property: find the item that matches the slug prop.
const item = computed(() => {
  // Normalize slug to string for comparison.
  const id = String(props.slug)

  // Find the item in the imported items array.
  const found = items.find(i => String(i.id) === id)

  // If found, map it to a simplified object.
  // If not found, return null.
  return found
    ? {
        id: found.id,
        name: found.name[currentLang.value],
        categoryId: found.category.id,
        description: found.description[currentLang.value],
      }
    : null
})

// Whenever "item" changes, emit it to the parent (including on initial mount).
watch(item, (val) => {
    emit('item', val)
  },
  { immediate: true }
)

// Find the category object for the current item.
const category = computed(() => {
  return categories.find(c => Number(c.id) === item.value.categoryId )
})

// Return the localized category name (or empty string if not found).
const catName = computed(() => {
  if (!category.value) return ''

  return category.value.name[currentLang.value] || ''
})
</script>

<template>
  <!-- If the item exists, render the item detail -->
  <div v-if="item">
    <div class="w-full max-w-[800px] overflow-hidden">
      <img src="https://placehold.co/800x300/cccccc/888888.png"
           alt="Hero"
           class="w-full h-full object-cover"
      />
    </div>

    <!-- Main content card for the item -->
    <div class="w-full max-w-[800px] px-4 bg-white dark:bg-gray-800 border-t border-r border-l border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 shadow-top-sm">
      <div class="w-fit mt-6 px-2 py-1 bg-green-600 hover:bg-green-700 text-white dark:text-gray-900 text-xs font-medium rounded-sm">
        {{ catName }}
      </div>

      <h2 class="mt-4 font-medium text-gray-900 dark:text-gray-100 text-lg">
        <RouterLink
          :to="{
            name: 'item',
            params: {
              lang: currentLang,
              slug: item.id
            }
          }"
          class="hover:underline"
        >
          {{ item.name }}
        </RouterLink>
      </h2>

      <div class="mt-4 text-gray-800 dark:text-gray-200">
        {{ item.description }}
      </div>
    </div>
  </div>

  <!-- Fallback UI if the item is not found -->
  <div v-else>
    <div class="w-[800px] p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 shadow-sm">
      <p class="text-md text-gray-800">
        {{ t.itemNotFound }}
      </p>
    </div>
  </div>
</template>
