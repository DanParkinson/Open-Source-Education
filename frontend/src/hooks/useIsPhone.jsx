// mui functions
import useMediaQuery from "@mui/material/useMediaQuery"

// True when the screen is narrower than the theme's sm breakpoint (600px)
function useIsPhone() {
    return useMediaQuery((theme) => theme.breakpoints.down("sm"), { noSsr: true })
}

export default useIsPhone
