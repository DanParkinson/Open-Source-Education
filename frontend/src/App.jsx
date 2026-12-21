import { Routes, Route } from "react-router"
import MainLayout from "./layouts/MainLayout"

// Import pages
import HomePage from "./pages/HomePage"
import ProfilePage from "./pages/ProfilePage"
import SettingsPage from "./pages/SettingsPage"
import FilesPage from "./pages/FilesPage"
import NotFoundPage from "./pages/NotFoundPage"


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
