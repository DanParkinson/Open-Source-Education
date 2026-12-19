import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import { Link } from "react-router"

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
