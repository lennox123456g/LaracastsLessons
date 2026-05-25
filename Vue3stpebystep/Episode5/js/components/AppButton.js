export default { //Java script module  //ex[oprts objects ]
    template: 
        `<button :class= "{
            'border rounded px-5 py-2 disabled:cursor-not-allowed': true,
            'bg-blue-400 hover:bg-gray-400': type  === 'primary',
            'bg-purple-400 hover:bg-gray-400': type  === 'secondary',
            'bg-gray-400 hover:bg-gray-400': type  === 'muted',
            'is-loading': processing
        }"
        :disabled="processing">
            <slot></slot>
        </button>` //we could even do a slot here 
    ,
    props: {
        type: {
            type: String,
            default: 'primary'
        },
        processing: {
            type: Boolean,
            default: false

        }
    },
    
}
//class Binings, youc an use ans array , a string or an object