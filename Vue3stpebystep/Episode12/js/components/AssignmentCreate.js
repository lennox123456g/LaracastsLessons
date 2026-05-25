
export default {
    template: `
        <form @submit.prevent="add">
            <div class="border border-gray-600 text-black flex">
                <input v-model="newAssignment" placeholder="New assignment..." class="p-2 "/>
                <button type="submit" class="bg-white p-2 border-l">Add</button>
            </div>
        </form>
    `,
    //props: { //we need access to an Asignments Array
    //    assignments: Array
    //},
    data(){
        return {
            newAssignment: ''
        }
    },
    methods: {
        add(){ //child to parent by emitting an event
            this.$emit( 'add', this.newAssignment);
            this.newAssignment= '';
        }
    }
}