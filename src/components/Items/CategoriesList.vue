<script setup>
import { useI18n } from '@/composables/useI18n'
import { useCatsUrlSync } from '@/composables/useCatsUrlSync'
import Category from '@/components/Items/Category.vue';
import categories from '@/data/categories.json'

const { t, toggleLang, currentLang } = useI18n()

// Keep the URL query (?selCats=...) and the selectedCategoryIds store in sync.
useCatsUrlSync()
</script>

<template>
  <h2 class="mb-4 font-medium text-lg">
    {{ t.catList }}
  </h2>

  <div class="mb-8">
    <Category v-for="cat in categories"
              :key="cat.id"
              :catId="Number(cat.id)"
              :name="cat.name[currentLang]"
    />
  </div>
</template>
