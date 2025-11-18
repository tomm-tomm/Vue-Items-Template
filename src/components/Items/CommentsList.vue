<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '@/composables/useI18n'
import Comment from '@/components/Items/Comment.vue'
import commentsJson from '@/data/comments.json'

const { t, toggleLang, currentLang } = useI18n()

const route = useRoute()

// All comments loaded from sessionStorage.
const commentsStorage = ref([])

// Controls whether the "Add a comment" form is visible.
const showNewCommentForm = ref(false)

// Form fields for author name and comment text.
const nameAuthor = ref('')
const newComment = ref('')

// Error flag when saving a comment into storage (null = not checked yet).
const commentStoreError = ref(null)

// Error flag when form fields are empty.
const commentEmptyError = ref(null)

// Load comments from sessionStorage.
// - If something is stored, try to parse JSON.
// - If JSON parsing fails or nothing is there, fall back to an empty array.
function loadComments () {
  const stored = sessionStorage.getItem('comments')

  if (stored) {
    try {
      commentsStorage.value = stored
        ? JSON.parse(stored)
        : []
    } catch {
      commentsStorage.value = []
    }
  }
}

// Load comments after the component is mounted in the DOM.
onMounted(loadComments)

// Filter the comments.
// true → comments source = sessionStorage('comments').
// false → comments source = comments.json.
const useStorage = true

// Expose a filtered list of comments.
const filteredComments = computed(() => {
  // Choose the source of comments: from storage or from a static JSON list.
  const source = useStorage ? commentsStorage.value : commentsJson

  // Keep comments that match the current route item id and active language.
  return source.filter(i =>
    i.item_id === Number(route.params.slug) &&
    i.language === currentLang.value
  )
})

// Show the "Add comment" form.
// Also reset any previous storage error.
function showCommentForm() {
  showNewCommentForm.value = true
  commentStoreError.value = null
}

// Add a new comment to storage.
function addComment() {
  const name = nameAuthor.value.trim()
  const text = newComment.value.trim()

  // Validation: both fields must be non-empty.
  commentEmptyError.value = !name || !text
  if (commentEmptyError.value) return

  // Work with a shallow copy of the existing comments.
  const list = [...commentsStorage.value]

  // Add the new comment.
  list.push({
    // Prefer crypto.randomUUID if available; fall back to Date.now().
    id: crypto?.randomUUID?.() ?? Date.now(),
    name: nameAuthor.value,
    text: newComment.value,
    createdAt: new Date().toISOString(),
    item_id: Number(route.params.slug),
    language: currentLang.value
  })

  // Save comments back to sessionStorage.
  sessionStorage.setItem('comments', JSON.stringify(list))

  // Update the reactive list.
  commentsStorage.value = list

  // Verify that the data has been stored correctly.
  dataStoreControl('comments')
}

// Verify that the data was stored correctly in sessionStorage.
function dataStoreControl(item) {
  try {
    const parsed = JSON.parse(sessionStorage.getItem('comments') || '[]')

    // Get the last comment in the stored list.
    const last = parsed.at(-1)

    // Check if the last stored comment matches current form values.
    if (
      last &&
      last.text === newComment.value &&
      last.name === nameAuthor.value
    ) {
      // Reset form and show success message.
      nameAuthor.value = ''
      newComment.value = ''
      commentStoreError.value = false
      showNewCommentForm.value = false
    } else {
      // Something went wrong while saving.
      commentStoreError.value = true
    }
  } catch {
    // JSON parse or storage access failed.
    commentStoreError.value = true
  }
}

watch(currentLang, () => {
})
</script>

<template>
  <div class="w-full max-w-[800px] pt-12 px-4 pb-8 bg-white dark:bg-gray-800 border-r border-l border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-b-sm shadow-bottom-sm">
    <div class="border-t border-gray-200 dark:border-gray-700"></div>

    <h2 class="mt-10 mb-4 font-medium text-md">
      {{ t.commentsList }} ({{ filteredComments.length }})
    </h2>

    <!-- Render each comment item. -->
    <Comment v-for="comment in filteredComments"
            :key="comment.id"
            :text="comment.text"
            :name="comment.name"
    />

    <!-- Message about saving comment success or error. -->
    <div v-if="commentStoreError !== null">
      <div v-if="commentStoreError"
            class="mt-12 text-red-500 text-sm">
        {{ t.commentStoreError }}
      </div>
      <div v-else class="mt-12 text-green-500 text-sm">
        {{ t.commentStoreSuccess }}
      </div>
    </div>

    <!-- Message when required fields are empty. -->
    <div v-if="commentEmptyError"
          class="mt-12 text-red-500 text-sm">
      {{ t.commentEmptyError }}
    </div>

    <!-- Form for adding a new comment. -->
    <div v-if="showNewCommentForm">
      <h3 class="mt-12">
        {{ t.addComment }}
      </h3>

      <form class="w-full mt-6 p-4 border border-gray-200 dark:border-gray-700 rounded-sm"
            @submit.prevent="addComment">
        <label for="nameAuthor" class="text-sm">
          {{ t.newCommentName }}
        </label>
        <input id="nameAuthor"
              v-model="nameAuthor"
              type="text"
              class="w-full my-2 p-4 bg-gray-100 dark:bg-gray-900 border-gray-700 dark:border-gray-300 text-sm rounded-sm"
        >

        <label for="newComment" class="text-sm">
          {{ t.newCommentText }}
        </label>
        <textarea id="newComment"
                  v-model="newComment"
                  class="w-full my-2 p-4 bg-gray-100 dark:bg-gray-900 border-gray-700 dark:border-gray-300 text-sm rounded-sm"

        >
        </textarea>

        <button class="md:w-auto sm:w-full mt-2 inline-flex items-center justify-center px-6 py-3 border bg-emerald-100 text-emerald-900
                border-emerald-200 hover:bg-emerald-200 active:bg-emerald-300
                  font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400
                dark:bg-emerald-900/20 dark:active:bg-emerald-800/40 dark:hover:bg-emerald-800/30 dark:border-emerald-800
                dark:text-emerald-200 dark:focus:ring-offset-gray-900 text-md rounded-md transition"
        >
          {{ t.newCommentSubmit }}
        </button>
      </form>
    </div>

    <!-- Submit button to post comment. -->
    <button v-if="!showNewCommentForm"
            class="md:w-auto sm:w-full mt-8 inline-flex items-center justify-center px-6 py-3 border bg-emerald-100 text-emerald-900
              border-emerald-200 hover:bg-emerald-200 active:bg-emerald-300
                font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400
              dark:bg-emerald-900/20 dark:active:bg-emerald-800/40 dark:hover:bg-emerald-800/30 dark:border-emerald-800
              dark:text-emerald-200 dark:focus:ring-offset-gray-900 rounded-md transition"
            @click="showCommentForm"
    >
      {{ t.addComment }}
    </button>
  </div>
</template>
