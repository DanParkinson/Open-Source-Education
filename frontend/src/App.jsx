import { Routes, Route } from "react-router"
import MainLayout from "./layouts/MainLayout"

// Import pages
import HomePage from "./pages/HomePage"
import ProfilePage from "./pages/ProfilePage"
import SettingsPage from "./pages/SettingsPage"
import FilesPage from "./pages/FilesPage"
import NotFoundPage from "./pages/NotFoundPage"

/**
 * The app's routes: which page shows at which address.
 *
 * Routes:
 *     - Every page sits inside MainLayout, so it gets the sidebar.
 *     - The page appears where MainLayout has <Outlet />.
 *     - path="*" catches any unknown address and shows NotFoundPage.
 * Adding a page:
 *     1. Create src/pages/<Name>Page.jsx.
 *     2. Add <Route path="/<name>" element={<NamePage />} /> here, above path="*".
 *     3. Optional: add a SidebarItem with to="/<name>" in Sidebar.jsx.
 *
 * Returns:
 *     The routes, inside MainLayout.
 */


function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/files" element={<FilesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
