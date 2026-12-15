import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface PageMetadata {
  title: string;
  description: string;
  noIndex?: boolean;
}

const metadata: Record<string, PageMetadata> = {
  "/": {
    title: "Teun Hanssen | Software Engineering Portfolio",
    description:
      "Welkom op het portfolio van Teun Hanssen. Ontdek mijn softwareprojecten, ervaringen en ontwikkelingen als Software Engineering student.",
  },
  "/projects": {
    title: "Projecten | Teun Hanssen",
    description:
      "Bekijk de softwareprojecten van Teun Hanssen, waaronder projecten op het gebied van C#, ASP.NET Core, React en softwareontwikkeling.",
  },
  "/blogposts": {
    title: "Blog | Teun Hanssen",
    description:
      "Lees artikelen, ervaringen en inzichten over softwareontwikkeling en mijn opleiding Software Engineering.",
  },
  "/about": {
    title: "Over mij | Teun Hanssen",
    description:
      "Leer Teun Hanssen kennen, student Software Engineering met interesse in softwareontwikkeling, gaming en koken.",
  },
  "/login": {
    title: "Inloggen | Teun Hanssen",
    description: "Log in op je account.",
    noIndex: true,
  },
  "/register": {
    title: "Registreren | Teun Hanssen",
    description: "Maak een account aan.",
    noIndex: true,
  },
  "/account": {
    title: "Mijn account | Teun Hanssen",
    description: "Beheer je accountgegevens.",
    noIndex: true,
  },
  "/admin": {
    title: "Dashboard | Teun. Control",
    description: "Beheer het portfolio.",
    noIndex: true,
  },
  "/admin/projects": {
    title: "Projectenbeheer | Teun. Control",
    description: "Beheer projecten en projectinformatie.",
    noIndex: true,
  },
  "/admin/blogposts": {
    title: "Blogpostsbeheer | Teun. Control",
    description: "Beheer blogposts en publicaties.",
    noIndex: true,
  },
  "/admin/users": {
    title: "Accountsbeheer | Teun. Control",
    description: "Beheer gebruikers, rollen en accountstatussen.",
    noIndex: true,
  },
};

const detailMetadata: PageMetadata[] = [
  {
    title: "Project | Teun Hanssen",
    description:
      "Bekijk de details en ontwikkelervaringen van een softwareproject van Teun Hanssen.",
  },
  {
    title: "Blogartikel | Teun Hanssen",
    description:
      "Lees een blogartikel van Teun Hanssen over softwareontwikkeling en ervaringen tijdens zijn opleiding.",
  },
];

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.content = content;
}

function setCanonical(url: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!url) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.rel = "canonical";
    document.head.appendChild(element);
  }

  element.href = url;
}

function Seo() {
  const location = useLocation();

  useEffect(() => {
    const pathname =
      location.pathname.length > 1
        ? location.pathname.replace(/\/+$/, "")
        : "/";

    let page = metadata[pathname];

    if (pathname.startsWith("/projects/")) {
      page = detailMetadata[0];
    } else if (pathname.startsWith("/blogposts/")) {
      page = detailMetadata[1];
    }

    const currentPage: PageMetadata = page ?? {
      title: "Pagina niet gevonden | Teun Hanssen",
      description: "De opgevraagde pagina kon niet worden gevonden.",
      noIndex: true,
    };

    document.title = currentPage.title;

    setMetaTag("name", "description", currentPage.description);

    setMetaTag(
      "name",
      "robots",
      currentPage.noIndex ? "noindex, nofollow" : "index, follow",
    );

    setMetaTag("property", "og:title", currentPage.title);

    setMetaTag("property", "og:description", currentPage.description);

    setMetaTag("property", "og:url", `${window.location.origin}${pathname}`);

    setMetaTag(
      "property",
      "og:type",
      pathname.startsWith("/blogposts/") ? "article" : "website",
    );

    setMetaTag("name", "twitter:title", currentPage.title);

    setMetaTag("name", "twitter:description", currentPage.description);

    const canonicalUrl = currentPage.noIndex
      ? null
      : `${window.location.origin}${pathname}`;

    setCanonical(canonicalUrl);
  }, [location.pathname]);

  return null;
}

export default Seo;
