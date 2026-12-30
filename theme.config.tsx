import React from "react";
import { DocsThemeConfig, useConfig, useTheme } from "nextra-theme-docs";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import { NextSeoProps } from "next-seo";

const ARCHIVE_DESCRIPTION =
  "Archive of the ICON Network documentation. The network's final day is 31 December 2026. Kept as a historical record and no longer maintained.";
const ARCHIVE_IMAGE = "https://docs.icon.community/images/link-preview-archive.png";

function useDescription() {
  const { pathname } = useRouter();
  const { frontMatter } = useConfig();
  return (pathname !== "/" && frontMatter.description) || ARCHIVE_DESCRIPTION;
}

const config: DocsThemeConfig = {
  project: {
    link: "https://github.com/icon-community/docs.icon.community"
  },
  docsRepositoryBase: "https://github.com/icon-community/docs.icon.community/blob/master",
  useNextSeoProps(): NextSeoProps {
    const { asPath, pathname } = useRouter();
    const isHome = pathname === "/";
    const description = useDescription();

    return {
      // Inner pages keep their own title, also in og:title.
      ...(isHome && { title: "ICON Documentation Archive" }),
      titleTemplate: isHome ? "%s" : "%s – ICON Documentation",
      description,
      openGraph: {
        description,
        url: `https://docs.icon.community${asPath}`,
        siteName: "ICON Documentation",
        images: [
          {
            url: ARCHIVE_IMAGE,
            alt: "ICON developer documentation archive",
            width: 1200,
            height: 630
          }
        ],
        locale: "en_US",
        type: "website"
      },
      twitter: {
        cardType: "summary_large_image"
      }
    };
  },
  gitTimestamp: () => {
    const { frontMatter } = useConfig();
    return (
      <div>
        {/* Keeping this empty on purpose */}
        {/* Last updated on: {frontMatter.gitTimestamp} */}
      </div>
    );
  },
  primaryHue: {
    dark: 182,
    light: 192
  },
  head: () => {
    const { asPath, defaultLocale, locale } = useRouter();
    const { title, frontMatter } = useConfig();
    const description = useDescription();
    const gitTimestampString = frontMatter.gitTimestamp;
    const realTitle = title !== "Index" ? title : "ICON Documentation";

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: realTitle,
      image: "https://docs.icon.community/images/link-preview.jpg",
      author: {
        "@type": "Organization",
        name: "ICON Foundation",
        url: "https://www.icon.foundation/"
      },
      publisher: {
        "@type": "Organization",
        name: "ICON Foundation",
        logo: {
          "@type": "ImageObject",
          url: "https://docs.icon.community/images/icon-foundation-logo.svg"
        }
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://docs.icon.community/"
      },
      datePublished: "2023-07-31",
      dateModified: gitTimestampString,
      description:
        "ICON Documentation - General purpose blockchain ecosystem with a focus on linking different blockchains together"
    };

    return (
      <>
        <link
          rel="icon"
          type="image/png"
          href="/images/favicon.ico"
          hrefLang="en"
        />
        <meta name="msapplication-TileColor" content="#fff" />
        <meta name="theme-color" content="#fff" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta httpEquiv="Content-Language" content="en" />
        <meta name="apple-mobile-web-app-title" content="ICON Documentation" />
        <meta name="twitter:image" content={ARCHIVE_IMAGE} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:site:domain" content="docs.icon.community" />
        <meta name="twitter:url" content="https://docs.icon.community" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData)
          }}
        />
      </>
    );
  },
  editLink: {
    text: "Contribute directly to this page →"
  },
  feedback: {
    content: "Feedback or questions about this page? Post them here →",
    labels: "feedback"
  },
  logo: () => {
    return (
      <Image
        src="/images/icon-documentation-over-white.svg"
        height="50"
        width="240"
        alt={"ICON logo"}
      />
    );
  },
  sidebar: {
    titleComponent({ title, type }) {
      if (title === "Cross-chain Communication" || title === "Develop on ICON Chain" || title === "Welcome" || title === "Operate ICON" || title === "Advanced Topics" || title === "Contact") {
        return <span className="py-4 ">{title}</span>;
      }
      return <>{title}</>;
    },
    defaultMenuCollapseLevel: 1,
    toggleButton: true
  },
  // banner: {
  //   key: 'banner-2',
  //   text: <span>💬 Help us improve this documentation and drop us some <Link className="font-bold" href='/contact'>feedback</Link>!</span>
  // },
  navigation: {
    prev: true,
    next: true
  },
  footer: {
    text: (
      <div className="grid w-full grid-cols-2 sm:grid-cols-3">
        <div className="flex flex-col px-2">
          <h3 className="font-bold">Ecosystem</h3>
          <Link className='text-sm ' href="https://forum.icon.community/">Forum</Link>
          <Link className='text-sm'  href="https://tracker.icon.community/">ICON Tracker</Link>
        </div>
        <div className="flex flex-col px-2">
          <h3 className="font-bold">Resources</h3>
          <Link className='text-sm'  href="/assets/icon-all-logos.zip">Branding Kit</Link>
        </div>
        <div className="flex flex-col px-2">
          <h3 className="font-bold">Community</h3>
          <Link  className='text-sm' href="https://twitter.com/poweredbyicx">X (Twitter)</Link>
          <Link  className='text-sm' href="https://coinmarketcap.com/community/profile/ICONNetwork">CoinMarketCap</Link>
          <p className="text-sm opacity-100">-</p>
          <p className='text-sm' >© ICON Foundation 2024</p>
        </div>
      </div>
    )
  },
  faviconGlyph: "🌐"
};

export default config;
