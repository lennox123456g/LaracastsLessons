
<script setup>
import { useFlash } from "@/composables/useFlash";
//import flash from "@/mixins/flash";

//export default {
//  mixins: [flash]
//}; //mixed in here


//export default{
//  methods: {
//    flash(message){
//      swal(message);
// //   }
 // }
//}

  let  {flash} = useFlash();
</script>
<template>
  <div >
    <p>
      <button @click="flash('Yay!, It works on the about page','info')">Click Me</button>
    </p>
  </div>
</template>


