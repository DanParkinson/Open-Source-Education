import { createTheme } from '@mui/material/styles'

// Colour scales: lightest (50) to darkest (900)
const green = {
    50: '#f3faf5',
    100: '#e6f4ea',
    200: '#cce9d5',
    300: '#a3d9b8',
    400: '#72c59a',
    500: '#4caf7d',
    600: '#3e8f67',
    700: '#2f6f51',
    800: '#21503b',
    900: '#153726',
}

const neutral = {
    50: '#f7f7f7',
    100: '#e5e5e5',
    200: '#d4d4d4',
    300: '#a3a3a3',
    400: '#737373',
    500: '#525252',
    600: '#3f3f3f',
    700: '#2b2b2b',
    800: '#1f1f1f',
    900: '#141414',
}

const iconSize = {
    small: 16,
    normal: 20,
    large: 28,
}

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            light: green[500],
            main: green[700],
            dark: green[800],
            contrastText: '#ffffff',
        },
        secondary: {
            light: neutral[700],
            main: neutral[900],
            dark: '#000000',
            contrastText: '#ffffff',
        },
        background: {
            default: '#f7f6f2',
            paper: '#ffffff',
        },
        text: {
            primary: neutral[900],
            secondary: neutral[500],
            disabled: neutral[300],
        },
        divider: neutral[200],
        grey: neutral,
        green,
        success: { main: '#16a34a' },
        warning: { main: '#d97706' },
        error: { main: '#dc2626' },
        info: { main: '#2563eb' },
    },
    shape: {
        borderRadius: 4,
        borderWidth: 2,
        highlightBarWidth: 4,
    },
    typography: {
        fontSize: 13,
        button: {
            textTransform: 'none',
        },
        // Text sizes (1rem = 16px)
        small: { fontSize: '0.75rem', lineHeight: 1.5 },   // 12px
        medium: { fontSize: '0.875rem', lineHeight: 1.5 }, // 14px
        large: { fontSize: '1rem', lineHeight: 1.5 },      // 16px
    },

    iconSize,
    components: {
        // Icons
        MuiSvgIcon: {
            styleOverrides: {
                root: {
                    variants: [
                        {
                            props: { fontSize: "medium" },
                            style: { fontSize: iconSize.normal },
                        },
                        {
                            props: { fontSize: "large" },
                            style: { fontSize: iconSize.large },
                        },
                    ],
                },
            },
        },

        // Ready-made style bundles, used with sx={[(theme) => theme.mixins.scrollbar, ...]}
        mixins: {
            // Thin scrollbar, invisible until the area is hovered or has keyboard focus inside it
            scrollbar: {
                // Chrome, Edge, Firefox
                scrollbarWidth: 'thin',
                scrollbarColor: 'transparent transparent',
                '&:hover, &:focus-within': {
                    scrollbarColor: `${neutral[300]} transparent`,
                },
                // Safari (uses its own older rules)
                '&::-webkit-scrollbar': { width: 8 },
                '&::-webkit-scrollbar-thumb': { backgroundColor: 'transparent', borderRadius: 999 },
                '&:hover::-webkit-scrollbar-thumb, &:focus-within::-webkit-scrollbar-thumb': {
                    backgroundColor: neutral[300],
                },
            },
        },

        // Text
        MuiTypography: {
            defaultProps: {
                variantMapping: {
                    small: 'p',
                    medium: 'p',
                    large: 'p',
                },
            },
        },
    },

})

export default theme
