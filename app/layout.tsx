```tsx
// app/layout.tsx

import React from 'react';
import { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  title: 'My Portfolio',
  description: 'A showcase of my work and skills',
};

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <html lang="en" className="bg-primary text-secondary">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default Layout;
```

```tsx
// app/globals.css

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary: #1e1e1e;
  --secondary: #ffffff;
}

body {
  background-color: var(--primary);
  color: var(--secondary);
}
```

```tsx
// components/Navbar.tsx

import React from 'react';
import Link from 'next/link';

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center p-4">
      <div className="text-xl font-bold">My Portfolio</div>
      <ul className="flex space-x-4">
        {['Home', 'About', 'Portfolio', 'Contact'].map((page) => (
          <li key={page}>
            <Link href={`/${page.toLowerCase()}`} className="hover:underline">
              {page}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
```

```tsx
// components/Footer.tsx

import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="p-4 text-center">
      <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
```