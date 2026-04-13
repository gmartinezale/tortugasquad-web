import 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'rssapp-carousel': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { id?: string },
        HTMLElement
      >;
    }
  }
}
