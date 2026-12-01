/// <reference types="@valenced/themes-api" />

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('kilk', {
            name: 'sealtheme',
            description: 'theme where 🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭.',
        });

        const colors = {
            dark: {
                BACKGROUND_BASE_LOWEST: '#101820',
                BACKGROUND_BASE_LOWER: '#14212B',
                BACKGROUND_BASE: '#1B2B36',
                TEXT_DEFAULT: '#E3F1F5',
                TEXT_MUTED: '#A7BEC8',
                TEXT_LINK: '#8DD9F5',
            },
            darker: {
                BACKGROUND_BASE_LOWEST: '#0B1218',
                BACKGROUND_BASE_LOWER: '#101B24',
                BACKGROUND_BASE: '#172630',
                TEXT_DEFAULT: '#E3F1F5',
                TEXT_MUTED: '#A7BEC8',
                TEXT_LINK: '#8DD9F5',
            },
            midnight: {
                BACKGROUND_BASE_LOWEST: '#070D12',
                BACKGROUND_BASE_LOWER: '#0D171F',
                BACKGROUND_BASE: '#14232D',
                TEXT_DEFAULT: '#E3F1F5',
                TEXT_MUTED: '#9CB6C2',
                TEXT_LINK: '#8DD9F5',
            },
            light: {
                BACKGROUND_BASE_LOWEST: '#EDF6F8',
                BACKGROUND_BASE_LOWER: '#E2EEF2',
                BACKGROUND_BASE: '#D5E7EC',
                TEXT_DEFAULT: '#18303D',
                TEXT_MUTED: '#526D79',
                TEXT_LINK: '#167FA8',
            },
        };

        themes.registerTheme('sealife', 'ice-floe', {
            name: 'Ice Floe',
            getColors: () => ({
                semantic: colors,
                raw: {
                    BRAND_500: '#63BFE3',
                },
            }),
            background: {
                path: 'assets/backgrounds/ice-floe.png',
                opacity: 0.92,
                blur: 0,
                dimming: 0.62,
            },
        });

        themes.registerTheme('sealife', 'deep-current', {
            name: 'Deep Current',
            getColors: () => ({
                semantic: {
                    dark: {
                        ...colors.dark,
                        BACKGROUND_BASE_LOWEST: '#080F16',
                        BACKGROUND_BASE_LOWER: '#0D1922',
                        BACKGROUND_BASE: '#142530',
                    },
                    darker: {
                        ...colors.darker,
                        BACKGROUND_BASE_LOWEST: '#060C12',
                        BACKGROUND_BASE_LOWER: '#0B151E',
                        BACKGROUND_BASE: '#111F29',
                    },
                    midnight: {
                        ...colors.midnight,
                        BACKGROUND_BASE_LOWEST: '#04090E',
                        BACKGROUND_BASE_LOWER: '#09131B',
                        BACKGROUND_BASE: '#101D27',
                    },
                    light: colors.light,
                },
                raw: {
                    BRAND_500: '#63BFE3',
                },
            }),
            background: {
                path: 'assets/backgrounds/deep-current.png',
                opacity: 0.88,
                blur: 2,
                dimming: 0.72,
            },
        });

        themes.registerTheme('sealife', 'snow-drift', {
            name: 'Snow Drift',
            getColors: () => ({
                semantic: {
                    dark: colors.dark,
                    darker: colors.darker,
                    midnight: colors.midnight,
                    light: {
                        ...colors.light,
                        BACKGROUND_BASE_LOWEST: '#F5FBFC',
                        BACKGROUND_BASE_LOWER: '#EAF5F8',
                        BACKGROUND_BASE: '#DCECF1',
                    },
                },
                raw: {
                    BRAND_500: '#3A9FC7',
                },
            }),
            background: {
                path: 'assets/seal-clap_1796049360581.gif',
                opacity: 0.78,
                blur: 1,
                dimming: 0.48,
            },
        });
    },
});
