import Assignment from "./Assignment.js"
import AssignmentTags from "./AssignmentTags.js";

export default {//or template to work .,its needs a collection of assignments 
    components: { Assignment, AssignmentTags},

    template: ` 
    <section v-show="assignments.length" >
        <h2>{{ title}}
            <span>
                ({{assignments.length}})
            </span>
        </h2>
        <assignment-tags
            :initial-tags="assignments.map(a => a.tag)"
            @change="currentTag = $event"
        ></assignment-tags>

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
    }
}