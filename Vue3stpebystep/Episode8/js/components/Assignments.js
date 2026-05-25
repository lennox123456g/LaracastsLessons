import AssignmentList from "./AssignmentList.js"

export default {
    components: { AssignmentList },
    template: `
        <section class="space-y-4">
            <assignmentList :assignments="filters.InProgress" title="In progress"></assignmentList>
            <assignmentList :assignments="filters.completed" title="Completed"></assignmentList>

            <form @submit.prevent="add">
                <div class="border border-gray-600 text-black">
                    <input v-model="newAssignment" placeholder="New assignment..." class="p-2 "/>
                    <button type="submit" class="bg-white p-2 border-l">Add</button>
                </div>
            </form>
        </section>
    `,

    data() {
        return {
            assignments: [
                { name: 'Finish project', complete: false, id: 1 },
                { name: 'Read Chapter 4', complete: false, id: 2 },
                { name: 'Turn in Homework', complete: false, id: 3 },
            ],
            newAssignment: ''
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
        add() {
            //alert('Hi there')
            this.assignments.push({
                name: this.newAssignment,
                complete: false,  // ✅ Fixed: was "completed"
                id: this.assignments.length + 1
            });

            this.newAssignment = '';
        }
    },
}