<script setup>
import TemplateHeader from '@/components/Layouts/TemplateHeader.vue'
import TemplateSidebar from '@/components/Layouts/TemplateSidebar.vue';
import TemplateFooter from '@/components/Layouts/TemplateFooter.vue';
</script>

<template>
  <TemplateHeader />

  <div class="content w-full pt-8 pb-32 bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-gray-100">
    <div class="max-w-7xl mx-auto flex flex-col sm:flex-row gap-8">
      <aside class="w-full sm:w-64 p-4">
        <TemplateSidebar :is-item-detail="$route.name === 'item'" />
      </aside>

      <main class="flex-1 p-4">
        <RouterView />
      </main>
    </div>
  </div>

  <TemplateFooter />
</template>
