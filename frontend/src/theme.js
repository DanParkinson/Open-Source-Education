/**
 * The app's theme: colours (light and dark), sizes, text styles and MUI defaults.
 *
 * Colours:
 *     - Always use a role name in components (action.hover, divider), never a
 *       shade (green.200) or a hex value.
 *     - Hover and keyboard focus: action.hover. Selected, ticked or chosen: action.selected.
 *     - Rule order in sx: hover first, selected after (later rules win).
 *     - In a theme callback use theme.vars.palette (switches with the mode),
 *       not theme.palette (light only).
 *
 * Light and dark:
 *     - colorSchemes.light and .dark use the same role names.
 *     - Dark = light's shades mirrored (50 ↔ 900, 100 ↔ 800 …); the sidebar keeps its light values.
 *     - Every colour is a CSS variable; <html> gets the class "light" or "dark".
 *     - MUI follows the computer's setting until the sidebar button is used, then saves the choice.
 *     - Try a mode in DevTools: change the class on <html>.
 *
 * Keyboard focus:
 *     - Every button (MuiButtonBase): green outline 2px outside, plus the action.hover fill.
 *     - Focus ripple is off (disableFocusRipple), the outline shows focus.
 *     - Clipped edges (tabs, full-width sidebar items): outlineOffset: -borderWidth draws it inside.
 *     - Inputs aren't buttons: give them their own outline or border on &.Mui-focused.
 *     - Dark sidebar: outline in sidebar.active.
 *
 * Accessibility:
 *     - Contrast: 4.5:1 for small text, 3:1 for icons and outlines (checked 2026-12-29).
 *     - Placeholders: light opacity 0.7 (MUI's 0.42 was too faint).
 *     - Reduced motion: MuiCssBaseline makes transitions and animations instant.
 *
 * Sizes:
 *     - In sx: (theme) => theme.shape.borderWidth. In plain JS: import theme from ".../theme".
 *     - borderRadius: 1 = 4px (a multiple of shape.borderRadius); 0 = square.
 *     - iconSize: small 16, normal 20 (default), large 28.
 *     - Text: <Typography variant="small" | "medium" | "large">; headings keep h1–h6.
 *     - Scrollbar: sx={[(theme) => theme.mixins.scrollbar, {...}]} (ScrollArea uses it).
 *     - createTheme fills in MUI's defaults; this file only lists what's changed or added.
 */

import { createTheme } from '@mui/material/styles'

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
    // Colours become CSS variables, so light/dark can switch without redrawing everything.
    // The <html> element gets a "light" or "dark" class to say which is active.
    cssVariables: { colorSchemeSelector: 'class' },
    colorSchemes: {
        light: {
            palette: {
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
                // Interaction: under the mouse, or chosen (selected tab, ticked row, chosen filter)
                action: {
                    hover: green[100],
                    selected: green[200],
                },
                // The dark left sidebar
                sidebar: {
                    background: neutral[900],
                    text: '#ffffff',
                    hover: neutral[800],
                    active: green[500],
                },
                // Scrollbar thumb (used by mixins.scrollbar)
                scrollbar: neutral[300],
                tableHeader: neutral[50],
                // Folder icon in the Files table
                folder: '#d97706',
                grey: neutral,
                green,
                success: { main: '#16a34a' },
                warning: { main: '#d97706' },
                error: { main: '#dc2626' },
                info: { main: '#2563eb' },
            },
            // Placeholder text: MUI's 0.42 opacity was too faint (2.75:1); 0.7 gives 6.8:1
            opacity: { inputPlaceholder: 0.7 },
        },
        // Dark: the light palette mirrored (50 ↔ 900, 100 ↔ 800, 200 ↔ 700, 300 ↔ 600, 400 ↔ 500)
        dark: {
            palette: {
                primary: {
                    light: green[400],
                    main: green[200],
                    dark: green[100],
                    contrastText: neutral[900],
                },
                secondary: {
                    light: neutral[200],
                    main: neutral[50],
                    dark: '#ffffff',
                    contrastText: neutral[900],
                },
                background: {
                    default: neutral[800],
                    paper: neutral[900],
                },
                text: {
                    primary: neutral[50],
                    secondary: neutral[200],
                    disabled: neutral[300],
                },
                divider: neutral[700],
                action: {
                    hover: green[800],
                    selected: green[700],
                },
                // Already dark: same as light mode
                sidebar: {
                    background: neutral[900],
                    text: '#ffffff',
                    hover: neutral[800],
                    active: green[500],
                },
                scrollbar: neutral[600],
                tableHeader: neutral[400],
                // Folder icon in the Files table
                folder: '#d97706',
                grey: neutral,
                green,
                success: { main: '#16a34a' },
                warning: { main: '#d97706' },
                error: { main: '#dc2626' },
                info: { main: '#2563eb' },
            },
        },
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
        small: { fontSize: '0.75rem', lineHeight: 1.5 },   // 12px
        medium: { fontSize: '0.875rem', lineHeight: 1.5 }, // 14px
        large: { fontSize: '1rem', lineHeight: 1.5 },      // 16px
    },

    iconSize,

    // Ready-made style bundles, used with sx={[(theme) => theme.mixins.scrollbar, ...]}
    mixins: {
        // Thin scrollbar, always visible when there's something to scroll
        scrollbar: {
            // Chrome, Edge, Firefox
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--mui-palette-scrollbar) transparent',
            // Safari (uses its own older rules)
            '&::-webkit-scrollbar': { width: 8 },
            '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'var(--mui-palette-scrollbar)',
                borderRadius: 999,
            },
        },
    },
    components: {
        // People who ask for less motion (an OS setting): transitions and animations finish instantly
        MuiCssBaseline: {
            styleOverrides: {
                '@media (prefers-reduced-motion: reduce)': {
                    '*, *::before, *::after': {
                        animationDuration: '0.01ms !important',
                        animationIterationCount: '1 !important',
                        transitionDuration: '0.01ms !important',
                        scrollBehavior: 'auto !important',
                    },
                },
            },
        },
        // Tables: MUI's own line is 1px, match the app's lines
        MuiTableCell: {
            styleOverrides: {
                root: ({ theme }) => ({
                    borderBottom: `${theme.shape.borderWidth}px solid ${theme.vars.palette.divider}`,
                }),
            },
        },
        // Active row: same fill as a ticked filter
        MuiTableRow: {
            styleOverrides: {
                root: ({ theme }) => ({
                    // Keyboard focus: green outline and faint fill, like buttons.
                    // Drawn inside the row, so the table's edges don't cut it off
                    '&:focus-visible': {
                        outline: `${theme.shape.borderWidth}px solid ${theme.vars.palette.primary.main}`,
                        outlineOffset: -theme.shape.borderWidth,
                        backgroundColor: theme.vars.palette.action.hover,
                    },
                    '&.Mui-selected, &.Mui-selected:hover': {
                        backgroundColor: theme.vars.palette.action.selected,
                        // Tags use the same green as the row, so they'd disappear
                        '& .MuiChip-root': { backgroundColor: theme.vars.palette.background.paper },
                    },
                }),
            },
        },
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

        // Keyboard focus on every button, tab, checkbox, menu item…: a green outline,
        // distinct from hover (faint fill) and selected (stronger fill)
        MuiButtonBase: {
            styleOverrides: {
                root: ({ theme }) => ({
                    '&.Mui-focusVisible': {
                        outline: `${theme.shape.borderWidth}px solid ${theme.vars.palette.primary.main}`,
                        outlineOffset: 2,
                    },
                }),
            },
        },
        // Keyboard focus is shown by the outline, so no pulsing focus ripple
        MuiButton: { defaultProps: { disableFocusRipple: true } },
        MuiIconButton: { defaultProps: { disableFocusRipple: true } },
        MuiTab: { defaultProps: { disableFocusRipple: true } },
        MuiCheckbox: { defaultProps: { disableFocusRipple: true } },
        MuiRadio: { defaultProps: { disableFocusRipple: true } },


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
