import React from 'react';
import { createRoot } from 'react-dom/client';
import { SiteLayout } from './site-layout.jsx';

const content = document.getElementById('blog-content').innerHTML;

createRoot(document.getElementById('root')).render(
  <SiteLayout page="blog">
    <div dangerouslySetInnerHTML={{ __html: content }} />
  </SiteLayout>,
);
