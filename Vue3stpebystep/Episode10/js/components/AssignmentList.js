import Assignment from "./Assignment.js"
export default {//or template to work .,its needs a collection of assignments 
    components: { Assignment},

    template: ` 
    <section v-show="assignments.length" >
        <h2>{{ title}}
            <span>
                ({{assignments.length}})
            </span>
        </h2>
        

        <div class="flex gap-2">
            <button 
                @click="currentTag = tag"
                v-for="tag in tags"
                class=" border rounded px-1 py-1 text-xs " 
                :class="{
                    'border-blue-500 text-blue-500': tag === currentTag
                    }"

            >{{ tag}}</button>
        </div>

        <ul class="border border-gray-600 divide-y divide-gray-600 mt-6">
            <Assignment
                v-for="assignment in filteredAssignments" 
                :key="assignment.id"
                :assignment="assignment"
            > </Assignment>
        </ul>
    </section>`,
    props: {
        assignments: Array,
        title: String
    }, 
    data() {
        return{
            currentTag: 'all'
        };
    },
    computed: {
        filteredAssignments(){ //ilter down were thetag name is  currentTag
            if(this.currentTag === 'all'){
                return this.assignments;
            }
            return this.assignments.filter(a => a.tag === this. currentTag);
        },
        tags(){
            //return  this.assignments.map( a => a.tag); 
            //go to assignments and get me only the tags

            //return  new Set(this.assignments.map( a => a.tag));
            //set of itmes ,maths are the same 

            return  ['all',... new Set(this.assignments.map( a => a.tag))];
        }
    }
}