<script setup>
import { ref } from 'vue'
import ItemSingle from '@/components/Items/ItemSingle.vue'
import CommentsList from '@/components/Items/CommentsList.vue'

const item = ref(null)

const props = defineProps({
  slug: [String, Number],
  lang: String
})
</script>

<template>
  <ItemSingle :slug="props.slug" :lang="props.lang" @item="item = $event" />
  <CommentsList v-if="item" :slug="props.slug" :lang="props.lang" />
</template>
