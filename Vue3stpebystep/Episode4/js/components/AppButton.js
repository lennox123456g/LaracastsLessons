export default { //Java script module  //ex[oprts objects ]
    template: 
        `<button class="bg-gray-400 hover:bg-gray-400 border rounded px-5 py-2 disabled:cursor-not-allowed" :disabled="processing">
            <slot></slot>
        </button>` //we could even do a slot here 
    ,
    mounted() {
        alert('hello')
    },
    data (){
        return {
            processing: true
        }
    }
}