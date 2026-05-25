import AssignmentList from "./AssignmentList.js";
import AssignmentCreate from "./AssignmentCreate.js";

export default {
    components: { AssignmentList, AssignmentCreate },
    template: `
        <section class="space-y-4">
            <assignmentList :assignments="filters.InProgress" title="In progress"></assignmentList>
            <assignmentList :assignments="filters.completed" title="Completed"></assignmentList>

            
            <assignmentCreate @add="add"></assignmentCreate>

        </section>
    `,

    data() {
        return {
            assignments: [
                { name: 'Finish project', complete: false, id: 1, tag: 'Math' },
                { name: 'Read Chapter 4', complete: false, id: 2, tag: 'science'},
                { name: 'Turn in Homework', complete: false, id: 3, tag: 'Math' },
            ],
        }
    },

    computed: {
        filters() {
            return {
                InProgress: this.assignments.filter(a => !a.complete),
                completed: this.assignments.filter(a => a.complete)
            };
        }
    },
    methods: {             // ✅ Fixed: was "method"
        add(name) {
            //alert('Hi there')
            this.assignments.push({
                name: name,                          // ✅ Fixed: name is a plain string, not an object
                complete: false,                     // ✅ Fixed: was "completed"
                id: this.assignments.length + 1      // ✅ Fixed: was name.assignments.length
            });

            //parents communicate to children by sending props
            //children communicates back to parent by emitting events 

        }
    }
}