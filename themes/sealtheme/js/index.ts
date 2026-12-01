/// <reference types="@valenced/themes-api" />

export default plugin({
    preInit({ themes }) {
        themes.registerGroup('seals', {
            name: 'sealtheme',
            description: 'theme where 🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭🦭.',
        });

        // Discord semantic tokens are what most React Native UI components read.
        // Define them for every base so the theme does not only recolor a few panels.
        const dark = {
            BACKGROUND_BASE_LOWEST: '#101820',
            BACKGROUND_BASE_LOWER: '#14212B',
            BACKGROUND_BASE: '#1B2B36',
            BACKGROUND_SURFACE: '#203541',
            BACKGROUND_SURFACE_HIGH: '#294351',
            BACKGROUND_SURFACE_HIGHEST: '#345363',
            BACKGROUND_MODIFIER_HOVER: '#8DD9F51A',
            BACKGROUND_MODIFIER_ACTIVE: '#8DD9F52B',
            BACKGROUND_MODIFIER_SELECTED: '#63BFE333',
            BACKGROUND_MODIFIER_ACCENT: '#63BFE326',
            TEXT_DEFAULT: '#E3F1F5',
            TEXT_STRONG: '#F2FAFC',
            TEXT_SUBTLE: '#C0D5DD',
            TEXT_MUTED: '#A7BEC8',
            TEXT_LINK: '#8DD9F5',
            TEXT_BRAND: '#8DD9F5',
            TEXT_POSITIVE: '#78D6B0',
            TEXT_WARNING: '#EBCB83',
            TEXT_DANGER: '#F08D98',
            INTERACTIVE_NORMAL: '#B7CDD6',
            INTERACTIVE_HOVER: '#E3F1F5',
            INTERACTIVE_ACTIVE: '#FFFFFF',
            INTERACTIVE_MUTED: '#68818D',
            BORDER_STRONG: '#456170',
            BORDER_SUBTLE: '#344D5B',
            BORDER_FAINT: '#293F4C',
            ICON_DEFAULT: '#C6DCE4',
            ICON_MUTED: '#91AAB5',
            ICON_SUBTLE: '#718B97',
            ICON_LINK: '#8DD9F5',
        };

        const darker = {
            ...dark,
            BACKGROUND_BASE_LOWEST: '#0B1218',
            BACKGROUND_BASE_LOWER: '#101B24',
            BACKGROUND_BASE: '#172630',
            BACKGROUND_SURFACE: '#1B303C',
            BACKGROUND_SURFACE_HIGH: '#243B48',
            BACKGROUND_SURFACE_HIGHEST: '#2D4856',
            BACKGROUND_MODIFIER_HOVER: '#8DD9F518',
            BACKGROUND_MODIFIER_ACTIVE: '#8DD9F528',
            BACKGROUND_MODIFIER_SELECTED: '#63BFE32E',
            BACKGROUND_MODIFIER_ACCENT: '#63BFE322',
            BORDER_STRONG: '#3D5968',
            BORDER_SUBTLE: '#2D4654',
            BORDER_FAINT: '#223844',
        };

        const midnight = {
            ...dark,
            BACKGROUND_BASE_LOWEST: '#070D12',
            BACKGROUND_BASE_LOWER: '#0D171F',
            BACKGROUND_BASE: '#14232D',
            BACKGROUND_SURFACE: '#182C37',
            BACKGROUND_SURFACE_HIGH: '#203744',
            BACKGROUND_SURFACE_HIGHEST: '#294553',
            BACKGROUND_MODIFIER_HOVER: '#8DD9F516',
            BACKGROUND_MODIFIER_ACTIVE: '#8DD9F526',
            BACKGROUND_MODIFIER_SELECTED: '#63BFE32B',
            BACKGROUND_MODIFIER_ACCENT: '#63BFE320',
            TEXT_MUTED: '#9CB6C2',
            BORDER_STRONG: '#385362',
            BORDER_SUBTLE: '#293F4C',
            BORDER_FAINT: '#1D323E',
        };

        const light = {
            BACKGROUND_BASE_LOWEST: '#EDF6F8',
            BACKGROUND_BASE_LOWER: '#E2EEF2',
            BACKGROUND_BASE: '#D5E7EC',
            BACKGROUND_SURFACE: '#F5FAFB',
            BACKGROUND_SURFACE_HIGH: '#FFFFFF',
            BACKGROUND_SURFACE_HIGHEST: '#FFFFFF',
            BACKGROUND_MODIFIER_HOVER: '#167FA814',
            BACKGROUND_MODIFIER_ACTIVE: '#167FA826',
            BACKGROUND_MODIFIER_SELECTED: '#3A9FC724',
            BACKGROUND_MODIFIER_ACCENT: '#3A9FC71C',
            TEXT_DEFAULT: '#18303D',
            TEXT_STRONG: '#102630',
            TEXT_SUBTLE: '#385461',
            TEXT_MUTED: '#526D79',
            TEXT_LINK: '#167FA8',
            TEXT_BRAND: '#167FA8',
            TEXT_POSITIVE: '#187B5C',
            TEXT_WARNING: '#8A641B',
            TEXT_DANGER: '#B43F50',
            INTERACTIVE_NORMAL: '#526D79',
            INTERACTIVE_HOVER: '#294956',
            INTERACTIVE_ACTIVE: '#18303D',
            INTERACTIVE_MUTED: '#91A8B1',
            BORDER_STRONG: '#9AB7C1',
            BORDER_SUBTLE: '#B8CFD6',
            BORDER_FAINT: '#C9DDE2',
            ICON_DEFAULT: '#385461',
            ICON_MUTED: '#66818C',
            ICON_SUBTLE: '#8AA2AB',
            ICON_LINK: '#167FA8',
        };

        const baseColors = {
            dark,
            darker,
            midnight,
            light,
        };

        const raw = {
            BRAND_500: '#63BFE3',
        };

        themes.registerTheme('seals', 'ice-floe', {
            name: 'Ice Floe',
            getColors: () => ({ semantic: baseColors, raw }),
            background: {
                path: 'assets/seal-clap_1796049360581.gif',
                opacity: 0.92,
                blur: 0,
                dimming: 0.62,
            },
        });

        themes.registerTheme('seals', 'deep-current', {
            name: 'Deep Current',
            getColors: () => ({
                semantic: {
                    dark: {
                        ...dark,
                        BACKGROUND_BASE_LOWEST: '#080F16',
                        BACKGROUND_BASE_LOWER: '#0D1922',
                        BACKGROUND_BASE: '#142530',
                        BACKGROUND_SURFACE: '#192E3A',
                        BACKGROUND_SURFACE_HIGH: '#213B49',
                        BACKGROUND_SURFACE_HIGHEST: '#2B4857',
                    },
                    darker: {
                        ...darker,
                        BACKGROUND_BASE_LOWEST: '#060C12',
                        BACKGROUND_BASE_LOWER: '#0B151E',
                        BACKGROUND_BASE: '#111F29',
                        BACKGROUND_SURFACE: '#162A35',
                        BACKGROUND_SURFACE_HIGH: '#1E3643',
                        BACKGROUND_SURFACE_HIGHEST: '#274351',
                    },
                    midnight: {
                        ...midnight,
                        BACKGROUND_BASE_LOWEST: '#04090E',
                        BACKGROUND_BASE_LOWER: '#09131B',
                        BACKGROUND_BASE: '#101D27',
                        BACKGROUND_SURFACE: '#142733',
                        BACKGROUND_SURFACE_HIGH: '#1C3340',
                        BACKGROUND_SURFACE_HIGHEST: '#25404D',
                    },
                    light,
                },
                raw,
            }),
            background: {
                path: 'assets/seal-clap_1796049360581.gif',
                opacity: 0.88,
                blur: 2,
                dimming: 0.72,
            },
        });

        themes.registerTheme('seals', 'snow-drift', {
            name: 'Snow Drift',
            getColors: () => ({
                semantic: {
                    dark,
                    darker,
                    midnight,
                    light: {
                        ...light,
                        BACKGROUND_BASE_LOWEST: '#F5FBFC',
                        BACKGROUND_BASE_LOWER: '#EAF5F8',
                        BACKGROUND_BASE: '#DCECF1',
                        BACKGROUND_SURFACE: '#FAFDFE',
                        BACKGROUND_SURFACE_HIGH: '#FFFFFF',
                        BACKGROUND_SURFACE_HIGHEST: '#FFFFFF',
                    },
                },
                raw: { BRAND_500: '#3A9FC7' },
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
