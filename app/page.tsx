```tsx
// app/page.tsx

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Introduction from '@/components/Introduction';
import CTA from '@/components/CTA';
import Bio from '@/components/Bio';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import ProjectGallery from '@/components/ProjectGallery';
import ProjectDetails from '@/components/ProjectDetails';
import ContactForm from '@/components/ContactForm';
import SocialLinks from '@/components/SocialLinks';

const HomePage: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />
      <main>
        <section id="home" className="py-16">
          <Hero />
          <Introduction />
          <CTA />
        </section>
        <section id="about" className="py-16">
          <Bio />
          <Skills />
          <Experience />
        </section>
        <section id="portfolio" className="py-16">
          <ProjectGallery />
          <ProjectDetails />
        </section>
        <section id="contact" className="py-16">
          <ContactForm />
          <SocialLinks />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
```

```tsx
// components/Navbar.tsx

import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gray-800 p-4">
      <ul className="flex space-x-4">
        <li><a href="#home" className="hover:text-gray-400">Home</a></li>
        <li><a href="#about" className="hover:text-gray-400">About</a></li>
        <li><a href="#portfolio" className="hover:text-gray-400">Portfolio</a></li>
        <li><a href="#contact" className="hover:text-gray-400">Contact</a></li>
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
    <footer className="bg-gray-800 p-4 text-center">
      <p>© 2023 Your Name. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
```

```tsx
// components/Hero.tsx

import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold">Welcome to My Portfolio</h1>
      <p className="mt-4">Discover my work and experiences.</p>
    </div>
  );
};

export default Hero;
```

```tsx
// components/Introduction.tsx

import React from 'react';

const Introduction: React.FC = () => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold">Introduction</h2>
      <p className="mt-2">I am a passionate developer...</p>
    </div>
  );
};

export default Introduction;
```

```tsx
// components/CTA.tsx

import React from 'react';

const CTA: React.FC = () => {
  return (
    <div className="mt-8">
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Get in Touch</button>
    </div>
  );
};

export default CTA;
```

```tsx
// components/Bio.tsx

import React from 'react';

const Bio: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">About Me</h2>
      <p className="mt-2">Here's a brief bio...</p>
    </div>
  );
};

export default Bio;
```

```tsx
// components/Skills.tsx

import React from 'react';

const Skills: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Skills</h2>
      <ul className="mt-2 list-disc list-inside">
        <li>JavaScript</li>
        <li>React</li>
        <li>Next.js</li>
        <li>TypeScript</li>
      </ul>
    </div>
  );
};

export default Skills;
```

```tsx
// components/Experience.tsx

import React from 'react';

const Experience: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Experience</h2>
      <p className="mt-2">Details about my experience...</p>
    </div>
  );
};

export default Experience;
```

```tsx
// components/ProjectGallery.tsx

import React from 'react';

const ProjectGallery: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Project Gallery</h2>
      <p className="mt-2">Showcasing my projects...</p>
    </div>
  );
};

export default ProjectGallery;
```

```tsx
// components/ProjectDetails.tsx

import React from 'react';

const ProjectDetails: React.FC = () => {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Project Details</h2>
      <p className="mt-2">In-depth information about projects...</p>
    </div>
  );
};

export default ProjectDetails;
```

```tsx
// components/ContactForm.tsx

import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <form className="mt-4">
      <h2 className="text-2xl font-semibold">Contact Me</h2>
      <input type="text" placeholder="Your Name" className="mt-2 p-2 w-full bg-gray-700 border border-gray-600 rounded" />
      <input type="email" placeholder="Your Email" className="mt-2 p-2 w-full bg-gray-700 border border-gray-600 rounded" />
      <textarea placeholder="Your Message" className="mt-2 p-2 w-full bg-gray-700 border border-gray-600 rounded" rows={4} />
      <button type="submit" className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Send</button>
    </form>
  );
};

export default ContactForm;
```

```tsx
// components/SocialLinks.tsx

import React from 'react';

const SocialLinks: React.FC = () => {
  return (
    <div className="mt-4">
      <h2 className="text-2xl font-semibold">Follow Me</h2>
      <div className="flex space-x-4 mt-2">
        <a href="#" className="text-blue-400">Twitter</a>
        <a href="#" className="text-blue-400">LinkedIn</a>
        <a href="#" className="text-blue-400">GitHub</a>
      </div>
    </div>
  );
};

export default SocialLinks;
```