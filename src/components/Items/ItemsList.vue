<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router'
import { selectedCategoryIds, searchText, useSharedSearch } from '@/stores/sharedState'
import { useI18n } from '@/composables/useI18n'
import { useCatsUrlSync } from '@/composables/useCatsUrlSync'
import Item from '@/components/Items/Item.vue'
import items from '@/data/items.json'

// Retrieve translation function, language toggle handler, and the currently active language.
const { t, toggleLang, currentLang } = useI18n()

// Access current route and router instance for working with URL query params.
const route = useRoute()
const router = useRouter()

// Keep the URL query (?selCats=...) and the selectedCategoryIds store in sync.
useCatsUrlSync()

// Shared search state: normalized search text and error, if text is too short.
const { cSearchText, minSearchLengthError } = useSharedSearch(route)

// Computed list of items filtered by the currently selected categories and search text.
const filteredItems = computed(() => {
  // Array of selected category IDs (comes from category checkboxes via v-model).
  const activeCats = selectedCategoryIds.value;

  // If no categories are selected, return all items.
  // Otherwise, return only items whose categoryId is included in the selected categories.
  // activeCats are numbers; we cast category.id to Number to be safe.
  let itemList = activeCats.length === 0
    ? items
    : items.filter(i => activeCats.includes(i.category.id))

  // Filter items by the search text.
  if (!cSearchText.value) return itemList

  // Filter items by localized name and description.
  return itemList.filter(i => {
    const name = (i.name?.[currentLang.value] ?? '').toLowerCase()
    const desc = (i.description?.[currentLang.value] ?? '').toLowerCase()

    // Match if search text is contained in name or description.
    return name.includes(cSearchText.value) || desc.includes(cSearchText.value)
  })
})

// Keep search text in sync with the `searchStr` query param in the URL.
watch(
  () => route.query.searchStr,
  (val) => {
    // Ignore if query param is not present.
    if (val === undefined) return

    const s = String(val).trim()

    // Remove empty search string from URL.
    if (s === '') {
      const q = { ...route.query }
      delete q.searchStr
      router.replace({ query: q })

      // Normalize value in URL (trimmed) if it differs from the original.
    } else if (s !== val) {
        router.replace({ query: {
          ...route.query,
          searchStr: s
        }
      })
    }
  },
  { immediate: true }
)

// Clear search state and remove search query param from URL.
function clearSearch() {
  // Reset shared search text.
  searchText.value = ''

  // Remove `searchStr` from query params.
  router.push({
    query: {
      ...route.query,
      searchStr: undefined
    }
  })
}

// Initial number of items to show when the component loads.
const showDefault = 3;

// Reactive number of currently visible items (cannot exceed total items).
const itemsNo = ref(Math.min(filteredItems.value.length, showDefault));

// How many items to add each time the "See More Items" button is clicked.
const step = 1;

// Increase the number of visible items by the step value.
function showMoreItems() {
  itemsNo.value += step;
}

// Slice the list of filtered items to only return the currently visible ones.
const slicedItems = computed(() => {
  return filteredItems.value.slice(0, itemsNo.value)
})

// Set back to default after filter change (category or search text).
// Whenever the filtered list changes, reset the number of visible items
// so the user sees the default amount again for the new result set.
watch(filteredItems, () => {
  itemsNo.value = Math.min(filteredItems.value.length, showDefault)
})
</script>

<template>
  <h2 class="mb-4 font-medium text-lg">
    {{ t.itemsList }}
  </h2>

  <!-- Show current search text chip with a clear ("✕") button if there is an active search. -->
  <h3 v-if="cSearchText" class="mt-8 mb-10">
    <span class="w-fit bg-green-100 dark:bg-gray-400 dark:text-gray-900 px-4 py-2 rounded-sm">
      {{ t.searchedStringText }}: <span class="font-medium">"{{ cSearchText }}"</span>
      <button
        @click="clearSearch"
        class="ml-2 text-gray-500 hover:text-black"
        :aria-label="t.emptySearchText"
      >
        ✕
      </button>
    </span>
  </h3>

  <!-- Show validation error when the search text is too short. -->
  <div v-if="minSearchLengthError" class="mb-8 text-red-500">
    {{ t.modalError }}
  </div>

   <!-- Show "no results" message when there are no items to show and no validation error. -->
  <div v-if="!itemsNo && !minSearchLengthError" class="mb-8 text-orange-500">
    {{ t.noSearchResults }}
  </div>

  <!-- Render each visible item only if there are items to show
       and there is no minimum search-length error.
       'slicedItems' contains only the portion of items currently displayed
       (based on pagination / "show more" logic). -->
  <div>
    <Item v-if="itemsNo && !minSearchLengthError"
          v-for="item in slicedItems"
          :key="item.id"
          :id="Number(item.id)"
          :name="item.name[currentLang]"
          :categoryId="item.category.id"
          :description="item.description[currentLang]"
    />
  </div>

  <!-- Show the button only if there are more items to reveal. -->
  <button v-if="itemsNo && !minSearchLengthError && (filteredItems.length > itemsNo)"
          class="inline-flex items-center justify-center px-6 py-3 border bg-emerald-100 text-emerald-900
              border-emerald-200 hover:bg-emerald-200 active:bg-emerald-300
                font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400
              dark:bg-emerald-900/20 dark:active:bg-emerald-800/40 dark:hover:bg-emerald-800/30 dark:border-emerald-800
               dark:text-emerald-200 dark:focus:ring-offset-gray-900 rounded-md transition"
          @click="showMoreItems">
          {{ t.seeMoreItems }}
  </button>
</template>
