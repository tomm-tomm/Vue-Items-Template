<script setup>
import { ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { searchText, useSharedSearch  } from '@/stores/sharedState'
import { useI18n } from '@/composables/useI18n'
import searchIconWhite from '@/assets/search-white.svg'

// Retrieve translation function and language toggle handler.
const { t, toggleLang } = useI18n()

// Access current route and router instance for working with URL query params.
const route = useRoute()
const router = useRouter()

// Props passed from the parent component (to control modal visibility).
defineProps({
  show: Boolean
})

// Declare emitted events to notify the parent component (here: request to close modal).
const emit = defineEmits(['close'])

// Shared search state: normalized search text and error, if text is too short.
const { cSearchText, minSearchLengthError } = useSharedSearch(route)

// Local search input bound to the modal field (separate from global search text).
const searchString = ref('')

// Local validation state for this modal's input (separate from global error).
const localTooShort = ref(false)
const MIN_LEN = 3

// Keep local input in sync with shared search text when modal opens / value changes.
watchEffect(() => {
  searchString.value = (cSearchText.value ?? '').toString()

  // Reset local validation error on (re)open or external change.
  localTooShort.value = false
})

async function handleSubmit() {
  // Normalize input by trimming leading/trailing whitespace.
  const str = searchString.value.trim()

  // If user entered something but it's shorter than allowed, show local error and stop.
  if (str.length > 0 && str.length < MIN_LEN) {
    localTooShort.value = true
    return
  }

  // Store validated search text in shared state.
  searchText.value = str

  // Ask parent to close the modal.
  emit('close')

  // Update URL query params with search text (or remove it if empty).
  router.push({
    query: {
      ...route.query,
      ...(str ? { searchStr: str } : {})
    }
  })
}
</script>

<template>
  <div v-if="show" class="grid items-center fixed inset-0 bg-[rgba(0,0,0,0.9)] text-white">
    <h2 class="text-xl font-medium text-center">
      {{ t.modalTitle }}
    </h2>

    <form @submit.prevent="handleSubmit" class="relative w-96 mx-auto mb-4">
      <input name="searchString"
            type="text"
            v-model="searchString"
            :placeholder="t.modalPlaceholder"
            class="w-full bg-black border border-gray-500 rounded-md p-4"
      />
      <button name="searchStringSubmit"
              type="submit"
              class="flex items-center absolute inset-y-0 right-2"
      >
        <img :src="searchIconWhite" alt="Search" class="w-6 h-6" />
      </button>
    </form>

    <div class="text-sm text-center">
      <div class="text-gray-500">
        {{ t.modalNote }}
      </div>
      <div v-if="localTooShort || minSearchLengthError" class="text-red-500">
        {{ t.modalError }}
      </div>
    </div>

    <div class="flex justify-end">
      <button
        @click="$emit('close')"
        class="mx-auto px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
      >
        {{ t.modalClose }}
      </button>
    </div>
  </div>
</template>
