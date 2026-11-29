import { useEffect } from 'react';

function setMeta(attribute: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = value;
}

export function useMeta(title: string, description: string): void {
  useEffect(() => {
    const pageTitle = title === 'espoir' ? 'espoir — um espaço para refletir' : `${title} — espoir`;
    document.title = pageTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', window.location.href);
    setMeta('name', 'twitter:title', `${title} — espoir`);
    setMeta('name', 'twitter:description', description);
  }, [title, description]);
}
