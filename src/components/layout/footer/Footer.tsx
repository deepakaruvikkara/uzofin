import styles from "./footer.module.scss";

import TwitterIcon from "../../shared/Icons/TwitterIcon";
import FacebookIcon from "../../shared/Icons/FacebookIcon";
import InstaIcon from "../../shared/Icons/InstaIcon";
import LinkedInIcon from "../../shared/Icons/LinkedInIcon";
import logoLarge from "../../../assets/UzoFinLogo.svg";

export const ICONS = {
  in: LinkedInIcon,
  x: TwitterIcon,
  ig: InstaIcon,
  fb: FacebookIcon,
} as const;

const footerLinks = [
  {
    title: "Products",
    links: ["AI Banking", "Payment", "Payout", "Merchant Onboarding", "FRM"],
  },
  {
    title: "Company",
    links: ["About Us", "Help Center", "Contact"],
  },
  {
    title: "Legal",
    links: ["Cookie Policy", "Privacy Policy", "Terms of Service"],
  },
];

type SocialKey = keyof typeof ICONS;

const socialLinks: {
  icon: SocialKey;
  label: string;
  url: string;
}[] = [
  { icon: "in", label: "/uzofin", url: "/uzofin" },
  { icon: "x", label: "/uzofin", url: "/uzofin" },
  { icon: "ig", label: "/uzofin", url: "/uzofin" },
  { icon: "fb", label: "/uzofin", url: "/uzofin" },
];
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Top Section */}
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <img src={logoLarge} alt="Banner" />
            </a>
            <p className={styles.desc}>
              Experience the new age of payments with UzOFin and explore new
              growth opportunities to reach greater heights
            </p>
          </div>

          {/* Links */}
          <div className={styles.links}>
            {footerLinks.map((section) => (
              <div key={section.title} className={styles.column}>
                <h4>{section.title}</h4>
                <ul>
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="/">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Social */}
            <div className={styles.column}>
              <h4>Social</h4>
              <ul className={styles.social}>
                {socialLinks.map((item) => {
                  const Icon = ICONS[item.icon];

                  return (
                    <li key={item.icon}>
                      <span className={styles.icon}>
                        <Icon />
                      </span>
                      <a href={item.url} aria-label={item.label}>
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <span>Copyright © 2025 UzOFin. All rights reserved</span>
          <span>India (EN)</span>
        </div>
      </div>
    </footer>
  );
}
