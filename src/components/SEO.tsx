import { useEffect } from "react";

type SEOProps = {
  title: string;
  description?: string;
  canonical?: string;
};

export const SEO = ({ title, description, canonical }: SEOProps) => {
  useEffect(() => {
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && description) desc.setAttribute("content", description);
    const link: HTMLLinkElement = document.querySelector(
      'link[rel="canonical"]'
    ) || document.createElement("link");
    link.setAttribute("rel", "canonical");
    link.setAttribute("href", canonical || window.location.href);
    if (!link.parentNode) document.head.appendChild(link);
  }, [title, description, canonical]);
  return null;
};
