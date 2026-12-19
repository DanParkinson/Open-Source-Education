# Routing

Pages are switched with React Router (`react-router`), without reloading the page.

## Files
- `frontend/src/main.jsx`: `BrowserRouter` around `<App />`.
- `frontend/src/App.jsx`: the routes. Pages inside the `MainLayout` route get the sidebar.
- `frontend/src/pages/`: one file per page, named `<Name>Page.jsx`.
- `frontend/src/layouts/MainLayout.jsx`: `<Outlet />` is where the page goes.
- `frontend/src/layouts/sidebar/SidebarItem.jsx`: `to` prop makes the button a link; the current page is highlighted.

## Adding a page
```jsx
// 1. create frontend/src/pages/<Name>Page.jsx

// 2. App.jsx, inside the MainLayout route, above path="*"
<Route path="/<name>" element={<NamePage />} />

// 3. Sidebar.jsx (optional)
<SidebarItem open={open} icon={<SomeIcon />} label="<Name>" to="/<name>" />
```
