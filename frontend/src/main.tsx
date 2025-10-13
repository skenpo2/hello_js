import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './ui/AppLayout'
import { DashboardPage } from './pages/DashboardPage'
import { NumbersPage } from './pages/NumbersPage'
import { BroadcastPage } from './pages/BroadcastPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'numbers', element: <NumbersPage /> },
      { path: 'broadcast', element: <BroadcastPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
