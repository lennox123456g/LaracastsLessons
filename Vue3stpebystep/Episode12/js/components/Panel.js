export default {
    template: `
        <div :class="{
            'p-4 w-60 border rounded-lg': true,
            'bg-white border-gray-300 text-black': theme === 'light',
            'bg-gray-700 border-gray-600 text-white': theme === 'dark'
        }">
            <h2 v-if="$slots.heading" class="font-bold mb-2">
                <slot name="heading"/>
            </h2>

            <slot/>
            
            <footer v-if="$slots.footer" class="border-gray-600 border-t mt-4 pt-4 text-sm">
                <slot name="footer"></slot>
            </footer>
        </div>
    `,
    props: {
        heading: String,
        theme: { type: String, default: 'dark' }
    }
    // {{}} mustache syntax
    // v-text="heading"
    // v-if="$slots.footer" means show this only if the footer is provided
}