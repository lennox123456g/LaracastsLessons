import Assignment from "./Assignment.js"
export default {//or template to work .,its needs a collection of assignments 
    components: { Assignment},

    template: ` 
    <section v-show="assignments.length" >
        <h2>{{ title}}</h2>
        
        <ul class="border border-gray-600 divide-y divide-white ">
            <Assignment
                v-for="assignment in assignments" 
                :key="assignment.id"
                :assignment="assignment"
            > </Assignment>
        </ul>
    </section>`,
    props: {
        assignments: Array,
        title: String
    }
}