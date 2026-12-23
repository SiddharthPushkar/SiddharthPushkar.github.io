import {renderToString} from 'react-dom/server';
import App from './App.tsx';
import {CASE_STUDIES} from './data/caseStudies';
import {RouteSlug} from './routes';

// Used only by the build (vite.config.ts) to pre-render each page's HTML.
export function render(route: RouteSlug) {
  return {
    html: renderToString(<App initialRoute={route} />),
    bodyClass: CASE_STUDIES[route]?.bodyClass ?? '',
  };
}
