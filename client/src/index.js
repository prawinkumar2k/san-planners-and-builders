import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './css/index.css';
// The site's styles load with the first file, so the pre-rendered page is styled without scripts.
// The order matters: later files override earlier ones.
import './css/App.css';
import './css/main.css';
import './css/fx.css';
import './css/align.css';
import './css/site.css';
import './css/motion.css';
import './css/theme.css';
import './css/interactive3d.css';
import './css/cinema.css';
import './css/footer.css';
import './css/build3d.css';
import './css/Test.css';

// Text changed in the admin panel. The site still opens with its own text if the server is slow or away.
async function savedEdits() {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 3000);
    try {
        const response = await fetch(`${process.env.REACT_APP_API_URL || ''}/api/content`, { signal: stop.signal });
        const edits = await response.json();
        return Array.isArray(edits) ? edits : [];
    } catch {
        return [];
    } finally {
        clearTimeout(timer);
    }
}

async function start() {
    const admin = window.location.pathname.replace(/\/+$/, '') === '/admin';
    // The changes go in first, so every part of the site is built with them
    const edits = admin ? [] : await savedEdits();
    if (edits.length) (await import('./content/registry')).applyToSite(edits);

    const root = ReactDOM.createRoot(document.getElementById('root'));
    if (admin) {
        const { default: Admin } = await import('./admin/Admin');
        root.render(<Admin />);
        return;
    }
    await import('./i18n');
    const { default: App } = await import('./App');
    root.render(
        <BrowserRouter>
            <App />
        </BrowserRouter>
    );
}

start();
