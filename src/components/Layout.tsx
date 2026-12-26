import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useLenis } from "lenis/react";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (!hash) {
      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = hash.slice(1);
    let attempts = 0;
    let timer: number | undefined;

    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        if (lenis) lenis.scrollTo(target, { immediate: false });
        else target.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 80);
      }
    };

    timer = window.setTimeout(tryScroll, 20);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [pathname, hash, lenis]);

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="BST(BHORIA SMART TECH)"
          navItems={[
            {
              name: "NFC Services",
              href: "/#web-services"
            },
            {
              name: "Comparison",
              href: "/#integrations"
            },
            {
              name: "Showcase",
              href: "/#showcase"
            },
            {
              name: "Pricing",
              href: "/#pricing"
            },
            {
              name: "Web Pricing",
              href: "/#web-pricing"
            },
            {
              name: "FAQ",
              href: "/#faq"
            },
            {
              name: "Support Policy",
              href: "/support-policy"
            },
            {
              name: "Legal Notices",
              href: "/legal-notices"
            }
          ]}
          primaryButton={{
            text: "Send Inquiry",
            href: "/#contact"
          }}
          secondaryButton={{
            text: "View Cards",
            href: "/#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="BST(BHORIA SMART TECH)"
          description="Upgrade your business identity with smart NFC cards and high-performance web development solutions."
          subscribe={{
            placeholder: "Enter your email address",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Google Review NFC Card",
                  href: "/#pricing"
                },
                {
                  text: "Google + Social NFC Card",
                  href: "/#pricing"
                },
                {
                  text: "Full Stack NFC Solution",
                  href: "/#pricing"
                },
                {
                  text: "Card Pricing",
                  href: "/#pricing"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "NFC Networking",
                  href: "/#web-services"
                },
                {
                  text: "Web Development",
                  href: "/#web-services"
                },
                {
                  text: "Digital Menus",
                  href: "/#web-services"
                },
                {
                  text: "Stock Management Systems",
                  href: "/#web-services"
                },
                {
                  text: "Web Pricing",
                  href: "/#web-pricing"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About BST",
                  href: "/#hero"
                },
                {
                  text: "Why Smart NFC",
                  href: "/#integrations"
                },
                {
                  text: "Contact Us",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "FAQ",
                  href: "/#faq"
                },
                {
                  text: "Email Support",
                  href: "/#contact"
                },
                {
                  text: "Support Policy",
                  href: "/support-policy"
                },
                {
                  text: "Legal Notices",
                  href: "/legal-notices"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "X / Twitter",
              href: "#"
            }
          ]}
          copyright="© 2026 BST(BHORIA SMART TECH). All rights reserved."
          successText="Subscribed successfully"
          sendingText="Sending..."
          errorText="Could not subscribe, please try again"
        />
      </footer>
    </div>
  );
}
