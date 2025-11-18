import { watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { selectedCategoryIds } from '../stores/sharedState';

// Normalize various possible inputs into a sorted array of unique numbers.
// Examples:
// undefined / ''      → []
// '1,2,3'             → [1, 2, 3]
// ['1', '2', '2']     → [1, 2]
// ['a', 1, '3']       → [1, 3]
function normalizeCats(input) {
  if (!input) return [];

  const arr = Array.isArray(input) ? input : String(input).split(',');

  return [
    ...new Set(arr.map((n) => Number(n)).filter((n) => !Number.isNaN(n))),
  ].sort((a, b) => a - b);
}

// Compare two arrays of category IDs by value (same length and same items in same order).
function sameCats(a, b) {
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }

  return true;
}

// Composable to keep category selection in sync between:
// - the global store (selectedCategoryIds)
// - the URL query parameter `selCats`
//
// Flow:
// 1) URL → Store: when ?selCats changes, update selectedCategoryIds
// 2) Store → URL: when selectedCategoryIds changes, update ?selCats
export function useCatsUrlSync() {
  const route = useRoute();
  const router = useRouter();

  // URL → Store sync
  watch(
    // Watch the `selCats` query parameter on the current route.
    () => route.query.selCats,
    (val) => {
      // Convert whatever is in the URL into a normalized array of numbers.
      const fromUrl = normalizeCats(val);

      // If selCats is present in the URL but normalizes to an empty array,
      // remove it completely from the query to keep the URL clean.
      if (val !== undefined && fromUrl.length === 0) {
        const q = { ...route.query };
        delete q.selCats;
        router.replace({ query: q });
      }

      // If the value from the URL differs from the current store state,
      // update the store.
      if (!sameCats(fromUrl, selectedCategoryIds.value)) {
        selectedCategoryIds.value = fromUrl;
      }
    },
    {
      // Run once immediately so the store is initialized from the URL on first load.
      immediate: true,
    }
  );

  // Store → URL sync
  watch(
    // Watch the reactive store of selected category IDs.
    selectedCategoryIds,
    (newVal) => {
      const cats = normalizeCats(newVal);

      // If there are no selected categories:
      // - and selCats exists in the URL, remove it.
      // - then exit early.
      if (cats.length === 0) {
        if (route.query.selCats !== undefined) {
          const q = { ...route.query };
          delete q.selCats;
          router.replace({ query: q });
        }
        return;
      }

      // Current state from the URL (normalized array).
      const current = normalizeCats(route.query.selCats);

      // If the URL already matches the store, do nothing to avoid redundant navigation.
      if (sameCats(cats, current)) return;

      // Otherwise, merge the new selCats into the existing query, and update the URL.
      const q = {
        ...route.query,
        selCats: cats.join(','), // E.g. [1,2,3] → "1,2,3".
      };
      router.replace({ query: q });
    },
    {
      // Deep watch so changes inside the array are detected (push, splice, etc.).
      deep: true,
    }
  );
}
