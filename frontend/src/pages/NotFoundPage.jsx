import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import { Link } from "react-router"

/**
 * Shown for any address that isn't a page (the path="*" route in App.jsx).
 *
 * Returns:
 *     A "Page not found" h1 and a button back to Home.
 */
function NotFoundPage() {
    return (
        <>
            <Typography variant="h4" component="h1" gutterBottom>
                Page not found
            </Typography>
            <Button variant="contained" component={Link} to="/">
                Go to Home
            </Button>
        </>
    )
}

export default NotFoundPage
