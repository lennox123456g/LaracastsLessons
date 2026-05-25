import AssignmentList from "./AssignmentList.js";
import AssignmentCreate from "./AssignmentCreate.js";

export default {
    components: { AssignmentList, AssignmentCreate },
    template: `
        <section class="flex gap-8">
            <assignmentList :assignments="filters.InProgress" title="In progress">
                <assignmentCreate @add="add"></assignmentCreate>
            </assignmentList>
            
            <assignmentList 
                v-if="showCompleted"
                :assignments="filters.completed" 
                title="Completed" 
                can-toggle
                @toggle="showCompleted = !showCompleted">
            </assignmentList>
        </section>
    `,

    data() {
        return {
            assignments: [], // Lifecycle Hooks
            showCompleted: true // ✅ Changed to true so completed assignments are visible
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
    
    created() { // Hook testing 

        //alert('Created')

        // Ajax request 
        // axios or fetch which returns a promise
        fetch('http://localhost:3001/assignments')        // ✅ port 3001
            .then(response => response.json())            // ✅ parameter and usage match
            .then(assignments => {
                //console.log(assignments); //console.log(data); //when you have my data , console.log it
                this.assignments = assignments; // we assign them to the assignments data property
            });
    },
    
    methods: {             // ✅ Fixed: was "method"
        add(name) {
            //alert('Hi there')
            this.assignments.push({
                name: name,                          // ✅ Fixed: name is a plain string, not an object
                complete: false,                     // ✅ Fixed: was "completed"
                id: this.assignments.length + 1,     // ✅ Fixed: was name.assignments.length
                tag: 'general'                       // ✅ Added: tag property for filtering
            });

            // parents communicate to children by sending props
            // children communicates back to parent by emitting events 
        }
    }
}
// npx json-server db.json -p 3001
// npx serve
// npx json-server db.json -p 3001