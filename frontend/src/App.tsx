/*import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Innovation from "./pages/Innovation";
import Ventures from "./pages/Ventures";
import Government from "./pages/Government";
import GlobalApproach from "./pages/GlobalApproach";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function PageMeta() {
  const location = useLocation();
  useEffect(() => {
    const titles: Record<string,string> = {
      "/":"HROCYNTH | Shaping Intelligent Futures",
      "/about":"About HROCYNTH | Vision, Purpose & Values",
      "/leadership":"Leadership | HROCYNTH",
      "/solutions":"Technology & Consulting Solutions | HROCYNTH",
      "/industries":"Industries We Serve | HROCYNTH",
      "/innovation":"Innovation & AI | HROCYNTH",
      "/ventures":"Ventures & Partnerships | HROCYNTH",
      "/government":"Government & Public Sector | HROCYNTH",
      "/global-approach":"Our Global Approach | HROCYNTH",
      "/contact":"Contact HROCYNTH",
    };
    document.title = titles[location.pathname] ?? "HROCYNTH";
  }, [location.pathname]);
  return null;
}

export default function App() {
  return <>
    <PageMeta/>
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/leadership" element={<Leadership/>}/>
        <Route path="/solutions" element={<Solutions/>}/>
        <Route path="/industries" element={<Industries/>}/>
        <Route path="/innovation" element={<Innovation/>}/>
        <Route path="/ventures" element={<Ventures/>}/>
        <Route path="/government" element={<Government/>}/>
        <Route path="/global-approach" element={<GlobalApproach/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
    </Routes>
  </>;
}*/

// import { Route, Routes, useLocation } from "react-router-dom";
// import { useEffect } from "react";

// import Layout from "./components/Layout";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Leadership from "./pages/Leadership";
// import Solutions from "./pages/Solutions";
// import Industries from "./pages/Industries";
// import Innovation from "./pages/Innovation";
// import Ventures from "./pages/Ventures";
// import Government from "./pages/Government";
// import GlobalApproach from "./pages/GlobalApproach";
// import Contact from "./pages/Contact";
// import NotFound from "./pages/NotFound";

// const SITE_URL = "https://www.hrocynth.com";

// const pageMetadata: Record<
//   string,
//   { title: string; description: string }
// > = {
//   "/": {
//     title: "HROCYNTH Ventures Private Limited | AI, Technology & Innovation",
//     description:
//       "HROCYNTH is an India-based technology and innovation enterprise focused on applied AI, digital transformation, strategic consulting, institutional projects and venture building.",
//   },

//   "/about": {
//     title: "About HROCYNTH | Vision, Purpose & Values",
//     description:
//       "Discover HROCYNTH Ventures Private Limited, our vision, purpose and commitment to technology, innovation, applied AI and digital transformation.",
//   },

//   "/leadership": {
//     title: "Leadership | HROCYNTH Ventures Private Limited",
//     description:
//       "Meet the leadership of HROCYNTH Ventures Private Limited and discover the vision driving our technology, innovation and venture-building initiatives.",
//   },

//   "/solutions": {
//     title: "Technology & Consulting Solutions | HROCYNTH",
//     description:
//       "Explore HROCYNTH solutions across applied AI, technology, digital transformation, strategic consulting and institutional project execution.",
//   },

//   "/industries": {
//     title: "Industries We Serve | HROCYNTH",
//     description:
//       "Discover the industries and sectors where HROCYNTH applies technology, innovation, strategic consulting and digital transformation.",
//   },

//   "/innovation": {
//     title: "Innovation & Applied AI | HROCYNTH",
//     description:
//       "Explore HROCYNTH's approach to applied artificial intelligence, emerging technologies, innovation and intelligent digital solutions.",
//   },

//   "/ventures": {
//     title: "Venture Building & Strategic Partnerships | HROCYNTH",
//     description:
//       "Discover HROCYNTH's approach to venture creation, strategic partnerships, business development and technology-led growth.",
//   },

//   "/government": {
//     title: "Government & Institutional Projects | HROCYNTH",
//     description:
//       "HROCYNTH works across government and institutional initiatives through technology, digital transformation, strategic consulting and project execution.",
//   },

//   "/global-approach": {
//     title: "Global Approach | HROCYNTH",
//     description:
//       "Explore HROCYNTH's global outlook, international collaboration approach and commitment to scalable technology and innovation.",
//   },

//   "/contact": {
//     title: "Contact HROCYNTH | Business & Strategic Enquiries",
//     description:
//       "Connect with HROCYNTH Ventures Private Limited for business enquiries, strategic partnerships, technology solutions and institutional collaborations.",
//   },
// };

// function setMetaTag(
//   attribute: "name" | "property",
//   key: string,
//   content: string
// ) {
//   let element = document.head.querySelector<HTMLMetaElement>(
//     `meta[${attribute}="${key}"]`
//   );

//   if (!element) {
//     element = document.createElement("meta");
//     element.setAttribute(attribute, key);
//     document.head.appendChild(element);
//   }

//   element.content = content;
// }

// function setCanonical(url: string | null) {
//   let element = document.head.querySelector<HTMLLinkElement>(
//     'link[rel="canonical"]'
//   );

//   if (!url) {
//     element?.remove();
//     return;
//   }

//   if (!element) {
//     element = document.createElement("link");
//     element.rel = "canonical";
//     document.head.appendChild(element);
//   }

//   element.href = url;
// }

// function PageMeta() {
//   const location = useLocation();

//   useEffect(() => {
//     const path = location.pathname.replace(/\/+$/, "") || "/";
//     const metadata = pageMetadata[path];

//     if (!metadata) {
//       document.title = "Page Not Found | HROCYNTH";

//       setMetaTag(
//         "name",
//         "description",
//         "The requested page could not be found on the HROCYNTH website."
//       );

//       setMetaTag("name", "robots", "noindex, follow");

//       setMetaTag(
//         "property",
//         "og:title",
//         "Page Not Found | HROCYNTH"
//       );

//       setMetaTag(
//         "property",
//         "og:description",
//         "The requested page could not be found."
//       );

//       setMetaTag(
//         "name",
//         "twitter:title",
//         "Page Not Found | HROCYNTH"
//       );

//       setMetaTag(
//         "name",
//         "twitter:description",
//         "The requested page could not be found."
//       );

//       setCanonical(null);
//       return;
//     }

//     const canonicalUrl = `${SITE_URL}${path}`;

//     document.title = metadata.title;

//     setMetaTag("name", "description", metadata.description);
//     setMetaTag("name", "robots", "index, follow, max-image-preview:large");

//     setMetaTag("property", "og:type", "website");
//     setMetaTag("property", "og:site_name", "HROCYNTH");
//     setMetaTag("property", "og:title", metadata.title);
//     setMetaTag("property", "og:description", metadata.description);
//     setMetaTag("property", "og:url", canonicalUrl);

//     setMetaTag("name", "twitter:card", "summary");
//     setMetaTag("name", "twitter:title", metadata.title);
//     setMetaTag("name", "twitter:description", metadata.description);

//     setCanonical(canonicalUrl);
//   }, [location.pathname]);

//   return null;
// }

// export default function App() {
//   return (
//     <>
//       <PageMeta />

//       <Routes>
//         <Route element={<Layout />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/leadership" element={<Leadership />} />
//           <Route path="/solutions" element={<Solutions />} />
//           <Route path="/industries" element={<Industries />} />
//           <Route path="/innovation" element={<Innovation />} />
//           <Route path="/ventures" element={<Ventures />} />
//           <Route path="/government" element={<Government />} />
//           <Route path="/global-approach" element={<GlobalApproach />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="*" element={<NotFound />} />
//         </Route>
//       </Routes>
//     </>
//   );
// }


import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Leadership from "./pages/Leadership";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import Innovation from "./pages/Innovation";
import Ventures from "./pages/Ventures";
import Government from "./pages/Government";
import GlobalApproach from "./pages/GlobalApproach";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const SITE_URL = "https://www.hrocynth.com";

const pageMetadata: Record<
  string,
  { title: string; description: string }
> = {
  "/": {
    title: "HROCYNTH Ventures Private Limited | AI, Technology & Innovation",
    description:
      "HROCYNTH is an India-based technology and innovation enterprise focused on applied AI, digital transformation, strategic consulting, institutional projects and venture building.",
  },
  "/about": {
    title: "About HROCYNTH | Vision, Purpose & Values",
    description:
      "Discover HROCYNTH Ventures Private Limited, our vision, purpose and commitment to technology, innovation, applied AI and digital transformation.",
  },
  "/leadership": {
    title: "Leadership | HROCYNTH Ventures Private Limited",
    description:
      "Meet the leadership of HROCYNTH Ventures Private Limited and discover the vision driving our technology, innovation and venture-building initiatives.",
  },
  "/solutions": {
    title: "Technology & Consulting Solutions | HROCYNTH",
    description:
      "Explore HROCYNTH solutions across applied AI, technology, digital transformation, strategic consulting and institutional project execution.",
  },
  "/industries": {
    title: "Industries We Serve | HROCYNTH",
    description:
      "Discover the industries and sectors where HROCYNTH applies technology, innovation, strategic consulting and digital transformation.",
  },
  "/innovation": {
    title: "Innovation & Applied AI | HROCYNTH",
    description:
      "Explore HROCYNTH's approach to applied artificial intelligence, emerging technologies, innovation and intelligent digital solutions.",
  },
  "/ventures": {
    title: "Venture Building & Strategic Partnerships | HROCYNTH",
    description:
      "Discover HROCYNTH's approach to venture creation, strategic partnerships, business development and technology-led growth.",
  },
  "/government": {
    title: "Government & Institutional Projects | HROCYNTH",
    description:
      "HROCYNTH works across government and institutional initiatives through technology, digital transformation, strategic consulting and project execution.",
  },
  "/global-approach": {
    title: "Global Approach | HROCYNTH",
    description:
      "Explore HROCYNTH's global outlook, international collaboration approach and commitment to scalable technology and innovation.",
  },
  "/contact": {
    title: "Contact HROCYNTH | Business & Strategic Enquiries",
    description:
      "Connect with HROCYNTH Ventures Private Limited for business enquiries, strategic partnerships, technology solutions and institutional collaborations.",
  },
};

function setMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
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
    'link[rel="canonical"]'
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

function PageMeta() {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    const metadata = pageMetadata[path];

    if (!metadata) {
      document.title = "Page Not Found | HROCYNTH";

      setMetaTag(
        "name",
        "description",
        "The requested page could not be found on the HROCYNTH website."
      );

      setMetaTag("name", "robots", "noindex, follow");
      setMetaTag("property", "og:title", "Page Not Found | HROCYNTH");
      setMetaTag(
        "property",
        "og:description",
        "The requested page could not be found."
      );

      setCanonical(null);
      return;
    }

    const canonicalUrl = `${SITE_URL}${path}`;

    document.title = metadata.title;

    setMetaTag("name", "description", metadata.description);
    setMetaTag("name", "robots", "index, follow, max-image-preview:large");

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", "HROCYNTH");
    setMetaTag("property", "og:title", metadata.title);
    setMetaTag("property", "og:description", metadata.description);
    setMetaTag("property", "og:url", canonicalUrl);

    setMetaTag("name", "twitter:card", "summary");
    setMetaTag("name", "twitter:title", metadata.title);
    setMetaTag("name", "twitter:description", metadata.description);

    setCanonical(canonicalUrl);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageMeta />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/innovation" element={<Innovation />} />
          <Route path="/ventures" element={<Ventures />} />
          <Route path="/government" element={<Government />} />
          <Route path="/global-approach" element={<GlobalApproach />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
