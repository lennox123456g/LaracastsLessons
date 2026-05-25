<script setup>
import { useFlash } from "@/composables/useFlash";
  //If using mixins
  //import flash from "@/mixins/flash";

  //export default {
  //  mixins: [flash]
  //}; //mixed in here

  //Using composables
  //import { useFlash } from "@/composables/useFlash";

  //export default {
  //  setup(){
  //    const { flash } = useFlash();
  //    return {flash };
   // }
  //};

  let  {flash} = useFlash();

</script>

<template>
  <main>
    <p>
      <button @click="flash('Test It waorks')">Click Me</button>
    </p>
  </main>
</template>