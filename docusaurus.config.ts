import type { Config } from "@docusaurus/types";
import type { ScalarOptions } from "@scalar/docusaurus";
import { themes } from "prism-react-renderer";
// import darkCodeTheme from 'prism-react-renderer/themes/dracula';

const isNext = process.env.GITHUB_REF === "refs/heads/next";

// URLs can be overridden via environment variables for local development
const currentUrl =
  process.env.CURRENT_URL || (isNext ? "https://next.recyclarr.dev" : "https://recyclarr.dev");
const otherUrl =
  process.env.OTHER_URL || (isNext ? "https://recyclarr.dev" : "https://next.recyclarr.dev");
const otherVersionTitle = isNext ? "Current" : "Next";

const config: Config = {
  // Enable Docusaurus v4 future flags for easier future upgrades
  future: {
    v4: true,
  },

  title: "Recyclarr",
  tagline: "Documentation for Recyclarr",
  url: currentUrl,
  baseUrl: "/",
  trailingSlash: true,
  onBrokenLinks: "throw",
  // Publishes Scalar's self-contained browser bundle at the site root.
  staticDirectories: ["static", "node_modules/@scalar/api-reference/dist/browser"],
  favicon: "img/favicon.ico",

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  customFields: {
    isNext: isNext,
    otherUrl: otherUrl,
    otherVersionTitle: otherVersionTitle,
  },

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "recyclarr", // Usually your GitHub org/user name.
  projectName: "recyclarr", // Usually your repo name.

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          path: "docs",
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          editUrl: "https://github.com/recyclarr/wiki/tree/master/",
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.scss"),
        },
      },
    ],
  ],

  plugins: [
    "docusaurus-plugin-sass",
    [
      "@scalar/docusaurus",
      {
        route: "/api",
        // The navbar "API" item below links here and keeps the active state for /api paths.
        showNavLink: false,
        // Served from staticDirectories so the page loads nothing from jsDelivr.
        cdn: "/standalone.js",
        configuration: {
          url: `https://schemas.recyclarr.dev/${isNext ? "next" : "latest"}/openapi-v1.json`,
          telemetry: false,
          withDefaultFonts: false,
          agent: { disabled: true },
          mcp: { disabled: true },
          showToolbar: "never",
          showDeveloperTools: "never",
        },
      } satisfies ScalarOptions,
    ],
  ],

  themes: ["docusaurus-theme-github-codeblock"],

  themeConfig: {
    navbar: {
      title: "Recyclarr",
      logo: {
        alt: "Recyclarr Logo",
        src: "img/recyclarr.png",
      },
      style: "dark",
      items: [
        {
          type: "doc",
          docId: "guide/index",
          position: "left",
          label: "Guide",
        },
        {
          type: "doc",
          docId: "reference/index",
          position: "left",
          label: "Reference",
        },
        {
          type: "doc",
          docId: "cli/index",
          position: "left",
          label: "CLI",
        },
        {
          to: "/api",
          position: "left",
          label: "API",
          activeBasePath: "api",
        },
        {
          type: "custom-versionSwitch",
          position: "right",
        },
        {
          href: "https://github.com/recyclarr/recyclarr",
          position: "right",
          className: "header-github-link",
          "aria-label": "GitHub repository",
        },
      ],
    },
    footer: {
      style: "dark",
      // Sponsor credit: Blacksmith sponsors Recyclarr's CI.
      logo: {
        alt: "CI powered by Blacksmith",
        src: "img/blacksmith.png",
        href: "https://www.blacksmith.sh/",
        width: 300,
        height: 103,
      },
      links: [
        {
          title: "Community",
          items: [
            {
              label: "Discord",
              href: "https://discord.com/invite/Vau8dZ3",
            },
          ],
        },
        {
          title: "Github",
          items: [
            {
              label: "Recyclarr",
              href: "https://github.com/recyclarr/recyclarr",
            },
            {
              label: "Wiki",
              href: "https://github.com/recyclarr/wiki",
            },
          ],
        },
        {
          title: "Versions",
          items: [
            {
              label: `${otherVersionTitle} Version Docs`,
              href: `${otherUrl}/guide`,
            },
          ],
        },
      ],
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.oneDark,
      additionalLanguages: ["bash", "ini", "powershell"],
    },
    colorMode: {
      defaultMode: "dark",
      disableSwitch: false,
      respectPrefersColorScheme: false,
    },
    algolia: {
      appId: "55D8QHPBTN",
      apiKey: "0473b22a41705ad31b85bdad1ee940f5",
      indexName: "recyclarr",
    },
    codeblock: {
      showGithubLink: true,
      githubLinkLabel: "View on GitHub",
      showRunmeLink: false,
      runmeLinkLabel: "Checkout via Runme",
    },
  },
};

module.exports = config;
