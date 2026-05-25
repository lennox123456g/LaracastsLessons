<script setup>
import { ref } from 'vue';
import TheWelcome from '../components/TheWelcome.vue'

//import {ref} from "vue";
//setup is  acompiler mcro that makes code easier to create
//when you add setup at script level , you dont have to register a component ater importing ,
//its magically available on importation

let message = ref("Hello, World!");

setTimeout(() =>{
  message.value = "I have Been Changed"
}, 2000);

let doSomething = () =>{
  alert("doing it now");
}

//export default {
//components: {TheWelcome},

//  setup(){
 //   let message = ref("Hello, World!");
//
//    setTimeout(() =>{
 //     message.value = "I have Been Changed"
 //   }, 2000);

 //   return {
      // message,
 //   };
 // },
//}  what isthe issue here 

</script>

<template>
  <main>
    <TheWelcome />

    <p>{{ message }}</p>

    <p>
      <input type="text" v-model="message">
    </p>

    <button @click="doSomething">Click Me</button>
  </main>
</template>