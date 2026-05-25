// ✅ Fixed AssignmentTags.js
export default {
    template: `
        <div class="flex gap-2">
            <button 
                @click="$emit('update:currentTag', tag)"
                v-for="tag in tags"
                class="border rounded px-1 py-1 text-xs" 
                :class="{
                    'border-blue-500 text-blue-500': tag === currentTag
                }"
            >{{ tag }}</button>
        </div>
    `,
    props: {
        initialTags: Array,  // receives a flat array of tag strings
        //modelValue: String //prop name when using v-model
        currentTag:String // i we wanted to call v-model currentTage 
    },
    computed: {
        tags() {
            //return  new Set(this.initialTags);
            //set of items, matches are the same

            return ['all', ...new Set(this.initialTags)]; // ✅ use initialTags, not this.assignments
        }
    }
}