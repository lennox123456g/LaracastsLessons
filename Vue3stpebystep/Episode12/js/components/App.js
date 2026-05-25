import Assignments from "./Assignments.js"
import Panel from "./Panel.js"
export default {
    components: { //we register a vue componenet using the componesnts key word , otehrwise it wont work
        Assignments,
        Panel
    },
    template: `
        <div class="grid gap-6">
            <Assignments></Assignments>

            <panel>
                This is my default content
            </panel>

            <panel>
                <template v-slot:heading>
                    Hi there 
                </template>

                This is my default content
            </panel>

            <panel>
                <template v-slot:heading>
                    Hi there 
                </template>

                This is my default content

                <template v-slot:footer>
                    Click here to learn more
                </template>
            </panel>

            <panel theme="light">
                <template v-slot:heading>
                    Hi there 
                </template>

                This is my default content

                <template v-slot:footer>
                    Click here to learn more
                </template>
            </panel>
        </div>
    `,

}