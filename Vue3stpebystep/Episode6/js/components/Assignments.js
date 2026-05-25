import AssignmentList from "./AssignmentList.js"
export default {
    components: { AssignmentList},
    template: `
        <section class="space-y-4">
            <assignmentList :assignments="filters.InProgress" title="In progress"></assignmentList>
            <assignmentList :assignments="filters.completed" title="Completed"></assignmentList>
        </section>
    `,
    
    data(){
        return {
            assignments: [
            { name: 'Finish project', complete: false, id: 1},
            { name: 'Read Chapter 4', complete: false, id: 2},
            { name: 'Turn in Homework', complete: false, id: 3},
        ]
        } // closes return object
    },      // closes data()
    computed: {
        filters(){
            return {
                InProgress: this.assignments.filter(a => !a.complete),
                completed: this.assignments.filter(a => a.complete)

            };
        }  
    },
}