'use client';

import { GENERAL_INFO } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="text-center pb-5" id="contact">
      <div className="container">
        <p className="text-lg">Have a project in mind?</p>

        <a
          href={`mailto:${GENERAL_INFO.email}`}
          className="text-3xl sm:text-4xl font-anton inline-block mt-5 mb-10 hover:underline"
        >
          {GENERAL_INFO.email}
        </a>

        <div className="text-muted-foreground">
          <p>
            Built by{' '}
            <a
              href="https://github.com/ckstck"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-white"
            >
              Fernando Interiano
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
