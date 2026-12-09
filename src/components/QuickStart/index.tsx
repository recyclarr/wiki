import React from "react";
import Link from "@docusaurus/Link";
import { Icon } from "@iconify/react";
import { Highlight, themes } from "prism-react-renderer";
import { useColorMode } from "@docusaurus/theme-common";
import styles from "./styles.module.css";

const codeExample = `sonarr:
  web-1080p-v4:
    base_url: http://localhost:8989
    api_key: !secret SONARR_API_KEY

    include:
      # Use pre-built templates for instant setup
      - template: sonarr-quality-definition-series
      - template: sonarr-v4-quality-profile-web-1080p
      - template: sonarr-v4-custom-formats-web-1080p`;

export default function QuickStart() {
  const { colorMode } = useColorMode();
  const theme = colorMode === "dark" ? themes.vsDark : themes.github;

  return (
    <section className={styles.quickStart}>
      <div className={styles.container}>
        <div className={styles.textSection}>
          <h2 className={styles.title}>Set Up in YAML or in Your Browser</h2>
          <p className={styles.subtitle}>
            Add your Sonarr and Radarr instances in a YAML file or in the web UI, and let Recyclarr
            handle the synchronization automatically.
          </p>
        </div>
        <div className={styles.content}>
          <div className={styles.option}>
            <h3 className={styles.optionTitle}>YAML</h3>
            <p className={styles.optionText}>
              Define instances in <code>recyclarr.yml</code> and reference pre-built templates.
            </p>
            <div className={styles.codeSection}>
              <div className={styles.codeHeader}>
                <div className={styles.codeDots}>
                  <span className={styles.dot}></span>
                  <span className={styles.dot}></span>
                  <span className={styles.dot}></span>
                </div>
                <span className={styles.fileName}>recyclarr.yml</span>
              </div>
              <Highlight theme={theme} code={codeExample} language="yaml">
                {({ style, tokens, getLineProps, getTokenProps }) => (
                  <pre className={styles.codeBlock} style={style}>
                    {tokens.map((line, i) => (
                      <div key={i} {...getLineProps({ line })}>
                        {line.map((token, key) => (
                          <span key={key} {...getTokenProps({ token })} />
                        ))}
                      </div>
                    ))}
                  </pre>
                )}
              </Highlight>
            </div>
          </div>
          <div className={styles.option}>
            <h3 className={styles.optionTitle}>Web UI</h3>
            <p className={styles.optionText}>
              Add instances in your browser when Recyclarr runs as a server.
            </p>
            <img
              src="/img/screenshots/instance-form-desktop.webp"
              alt="Adding an instance in the Recyclarr web UI"
              width={1000}
              height={640}
              loading="lazy"
              className={styles.screenshot}
            />
          </div>
        </div>
        <div className={styles.buttons}>
          <Link className={styles.docsButton} to="/guide/getting-started">
            <Icon icon="mdi:book-open-page-variant" />
            Get Started
          </Link>
          <Link className={styles.docsButton} to="/reference/server/web-ui">
            <Icon icon="mdi:web" />
            Web UI Docs
          </Link>
        </div>
      </div>
    </section>
  );
}
