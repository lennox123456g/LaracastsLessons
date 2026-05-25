
export default { //or template to work .,its needs a collection of assignments 
    template: ` 
    <li>
        <label >
            {{ assignment.name}}
            <input type="checkbox" v-model="assignment.complete">
        </label>
    </li>`,
    props: {
        assignment: Object,
    }
}