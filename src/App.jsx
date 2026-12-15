import { BrowserRouter, StaticRouter, Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/layout/SiteLayout'
import AboutPage from './pages/AboutPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProjectPage from './pages/ProjectPage'
import { redirects, routes } from './routes'

export default function App({ serverLocation }) {
  const Router = serverLocation ? StaticRouter : BrowserRouter
  return (
    <Router location={serverLocation}>
      <Routes>
        <Route element={<SiteLayout />}>
          {routes.map(({ id, path }) => {
            const Page = id === 'home' ? HomePage : id === 'about' ? AboutPage : ProjectPage
            return <Route key={path} path={path} caseSensitive element={<Page />} />
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        {Object.entries(redirects).map(([from, to]) => (
          <Route key={from} path={from} caseSensitive element={<Navigate replace to={to} />} />
        ))}
      </Routes>
    </Router>
  )
}
