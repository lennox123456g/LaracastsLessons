<script setup>
    import Quiz from "@/components/Quiz/Quiz.vue"
    import {ref} from "vue";

    let comment = ref('test value');
</script>//provide and inject key is use to avoid deep drilling
//any children of quiz can use it 

<template>
  <main>
      <Quiz :quiz="{ name: 'My First Quiz', questions: [] }">
  </main>
</template>