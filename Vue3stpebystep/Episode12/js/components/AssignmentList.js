import Assignment from "./Assignment.js"
import AssignmentTags from "./AssignmentTags.js";
import Panel from "./Panel.js";


export default {//or template to work .,its needs a collection of assignments 
    components: { Assignment, AssignmentTags, Panel},

    template: ` 
    <Panel v-show="assignments.length" class="w-60 " >
       <div class="flex justify-between items-start">
            <h2 class="font-bold mb-2">{{ title}}
                <span>
                    ({{assignments.length}})
                </span>
            </h2>
            <button v-show="canToggle" @click="$emit('toggle')">&times;</button>
       </div>

        <assignment-tags
            v-model:currentTag="currentTag"
            :initial-tags="assignments.map(a => a.tag)"

        ></assignment-tags>

        <ul class="border border-gray-600 divide-y divide-gray-600 mt-6">
            <Assignment
                v-for="assignment in filteredAssignments" 
                :key="assignment.id"
                :assignment="assignment"
            > </Assignment>
        </ul>
        <slot></slot>

    </Panel>`,
    props: {
        assignments: Array,
        title: String,
        canToggle: { type: Boolean, default: false}
    }, 
    data() {
        return{
            currentTag: 'all',

        };
    },
    computed: {
        filteredAssignments(){ //ilter down were thetag name is  currentTag
            if(this.currentTag === 'all'){
                return this.assignments;
            }
            return this.assignments.filter(a => a.tag === this. currentTag);
        },
    }  
    //v-slot:footer instad of this one can use the pound sign # #footer
}

//tested this ater slot 
//<template v-slot:footer>
//    My footer Goes here 
//</template>