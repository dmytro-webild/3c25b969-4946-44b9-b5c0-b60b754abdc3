import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="BST(BHORIA SMART TECH)"
          navItems={[
            {
              name: "NFC Services",
              href: "#services"
            },
            {
              name: "Comparison",
              href: "#integrations"
            },
            {
              name: "Showcase",
              href: "#showcase"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Send Inquiry",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Cards",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="BST(BHORIA SMART TECH)"
          eyebrow="Start a Project"
          heading="Let’s build your next smart connection."
          responseLine="Typical response within one business day."
          cta={{
            text: "Send Inquiry",
            href: "#contact"
          }}
          backdropSrc="https://img.b2bpic.net/free-photo/front-view-desk-concept-with-copy-space_23-2148459728.jpg"
          backdropAlt="Front view of desk concept with copy space"
          description="Smart NFC cards and high-performance web development solutions built for instant connection."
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
                  href: "#pricing"
                },
                {
                  text: "Google + Social NFC Card",
                  href: "#pricing"
                },
                {
                  text: "Full Stack NFC Solution",
                  href: "#pricing"
                },
                {
                  text: "Card Pricing",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "NFC Networking",
                  href: "#services"
                },
                {
                  text: "Web Development",
                  href: "#services"
                },
                {
                  text: "Digital Menus",
                  href: "#services"
                },
                {
                  text: "Stock Management Systems",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About BST",
                  href: "#hero"
                },
                {
                  text: "Why Smart NFC",
                  href: "#integrations"
                },
                {
                  text: "Client Perspectives",
                  href: "#testimonial"
                },
                {
                  text: "Contact Us",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Email Support",
                  href: "#contact"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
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
