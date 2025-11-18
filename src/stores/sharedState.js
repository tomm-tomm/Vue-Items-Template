import { ref, computed } from 'vue'

// IDs of the currently selected categories (shared across components).
export const selectedCategoryIds = ref([])

// Raw search text input shared across components.
export const searchText = ref('')

export function useSharedSearch(route) {
  // Resolved search text, coming from the URL query first, then from local state.
  const cSearchText = computed(() => {
    // Search text from the URL query param.
    const urlSearch = (route.query.searchStr ?? '').toString().trim().toLowerCase()

    // Search text from shared local state (e.g. modal input).
    const storeSearch = (searchText.value ?? '').trim().toLowerCase()

    // Prefer the URL value; fall back to the locally stored value.
    return urlSearch || storeSearch
  })

  // Minimum number of characters required for a valid search text.
  const minSearchStringLength = 3

  // True when the search text is non-empty but shorter than the minimum length.
  const minSearchLengthError = computed(() => {
    const len = (cSearchText.value ?? '').length

    return len > 0 && len < minSearchStringLength
  })

  // Expose the resolved search text and its validation state.
  return {
    cSearchText,
    minSearchLengthError
  }
}
