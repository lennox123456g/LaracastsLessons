import { ref, watch } from "vue";

export function useStorage(key, val = null) {
    //let storedVal = localStorage.getItem(key);
    let storedVal = read();

    if (storedVal) { //setting default value
        val = ref(storedVal);
    } else {
        val = ref(val)
    }

    watch(val, () => { //watch value, once it changes, store it to localStorage
        write()
    })

    function read(){
        return JSON.parse(localStorage.getItem(key));
    }

    function write() { //if empty, remove from localStorage, else save it
        if (val.value === '') {
            localStorage.removeItem(key)
        } else {
            localStorage.setItem(key,   JSON.stringify(val.value))
        }
    }

    return val; //return anything we receive
}