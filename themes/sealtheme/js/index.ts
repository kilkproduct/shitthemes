
/// <reference types="@valenced/themes-api" />

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('kilk', {
            name: "sealtheme",
            description: 'by kilk and 🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭',
        })

        themes.registerTheme('kilk', 'sealtheme', {
            name: 'sealtheme',

            getColors: () => ({
                semantic: {
                    dark: {
                        BACKGROUND_BASE_LOWEST: '#101820',
                        TEXT_DEFAULT: '#E5F5FA',
                        TEXT_LINK: '#8CCDE0',
                    },
                    darker: {
                        BACKGROUND_BASE_LOWEST: '#101820',
                        TEXT_DEFAULT: '#E5F5FA',
                        TEXT_LINK: '#8CCDE0',
                    },
                    midnight: {
                        BACKGROUND_BASE_LOWEST: '#101820',
                        TEXT_DEFAULT: '#E5F5FA',
                        TEXT_LINK: '#8CCDE0',
                    },
                },

                raw: {
                    BRAND_500: '#8CCDE0',
                },
            }),

            background: {
                path: 'https://media1.tenor.com/m/NRVHnuQBT-EAAAAd/seal-clap.gif',
                opacity: 0.35,
                blur: 0,
                dimming: 0.15,
            },
        })
    },
})
