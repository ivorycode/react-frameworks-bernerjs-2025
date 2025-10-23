import * as React from 'react'
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute, Link,
} from '@tanstack/react-router'
import {TanStackRouterDevtools} from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Start Starter',
      },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootDocument>
      <Outlet/>
      {/*<TanStackRouterDevtools/>*/}
    </RootDocument>
  )
}

function RootDocument({children}: { children: React.ReactNode }) {
  return (
    <html>
    <head>
      <HeadContent/>
      <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.classless.min.css"/>
    </head>
    <body>
    <main>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </nav>
      {children}
    </main>
    <Scripts/>
    </body>
    </html>
  )
}
