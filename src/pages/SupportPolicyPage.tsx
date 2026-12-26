import PolicyPageLayout from "@/components/sections/legal/PolicyPageLayout";

export default function SupportPolicyPage() {
  return (
    <PolicyPageLayout
      sectionPrefix="support"
      badge="Support Policy"
      title="How we support every card and build."
      mutedTitle="card and build."
      description="Clear expectations for response times, NFC smart card assistance, custom website handoff, and ongoing support from BST(BHORIA SMART TECH)."
      meta={[
        "Last updated: December 26, 2026",
        "Applies to: NFC Cards & Web Services",
      ]}
      highlights={[
        {
          icon: "clock",
          title: "Response Window",
          description:
            "Inquiries sent through our contact form typically receive an initial reply within 2 hours.",
        },
        {
          icon: "wrench",
          title: "Setup & Deployment",
          description:
            "Most custom NFC card setups and business website builds are delivered and ready in under 48 hours.",
        },
        {
          icon: "headphones",
          title: "Self-Editable Handoff",
          description:
            "Web builds are designed so you can update content directly in your browser without waiting on a ticket.",
        },
      ]}
      sections={[
        {
          id: "scope",
          title: "Scope of Support",
          paragraphs: [
            "This Support Policy explains how BST(BHORIA SMART TECH) assists customers who order NFC smart cards or commission web development and digital management services.",
          ],
          points: [
            "Google Review NFC Cards configured for instant review links.",
            "Social Trio NFC Cards linking Google Reviews, WhatsApp, and Instagram.",
            "Full Stack NFC Cards paired with digital menu and stock management setups.",
            "Custom, self-editable business websites and browser-based digital menu builds.",
          ],
        },
        {
          id: "channels",
          title: "How to Request Support",
          paragraphs: [
            "All support requests, card setup updates, and project questions are submitted through our website inquiry form so our tech team has the full context needed to help quickly.",
            "When reaching out, include your full name, company or business name, the product or service you ordered, and a brief description of what you need updated or resolved.",
          ],
          note: "Tip: For faster setup or troubleshooting, mention the exact URL, Google Review link, WhatsApp number, or Instagram handle connected to your card.",
        },
        {
          id: "response-times",
          title: "Response and Setup Times",
          paragraphs: [
            "We aim to acknowledge new inquiries within 2 hours. Standard NFC encoding and custom website deployment typically finish within 48 hours once all required links and business content have been shared.",
            "Complex custom builds, large multi-card orders, or requests involving bespoke digital menu and stock management workflows may require additional time, which we confirm before starting work.",
          ],
        },
        {
          id: "nfc-hardware",
          title: "NFC Card Assistance & Reprogramming",
          paragraphs: [
            "NFC smart cards work directly through a smartphone's built-in NFC reader and web browser—no app download is required. We provide guidance if you need help testing tap placement on supported devices.",
          ],
          points: [
            "Initial programming to your chosen URL, Google Review link, WhatsApp chat, or Instagram profile is included.",
            "If a card arrives with a programming error or fails to read on delivery, notify us promptly via the inquiry form so we can arrange a correction or replacement.",
            "If you later need to point an existing card to a new destination URL, send us an inquiry with your updated link details.",
          ],
        },
        {
          id: "web-services",
          title: "Web Services, Digital Menus & Stock Management",
          paragraphs: [
            "Our custom web development plans are built to be self-editable, allowing you to update text, pricing, menu items, and day-to-day business information directly from a web browser after deployment.",
            "Following launch, we help clarify how to manage edits, link existing domains or URLs, and resolve issues directly related to the delivered build.",
          ],
        },
        {
          id: "revisions",
          title: "Adjustments vs. New Requests",
          paragraphs: [
            "Minor setup corrections—such as fixing a typo, updating an incorrect link submitted during onboarding, or adjusting initial configuration—are handled as part of your setup support.",
            "New pages, major redesigns, additional stock management features, custom integrations, or extra NFC card quantities are treated as new requests and confirmed separately before work begins.",
          ],
        },
        {
          id: "exclusions",
          title: "What Is Not Covered",
          paragraphs: [
            "To keep turnaround times fast for every customer, standard support does not cover the following situations:",
          ],
          points: [
            "Physical damage caused by bending, scratching, crushing, water immersion, or extreme heat after delivery.",
            "Issues caused by unauthorized modification or third-party tampering with NFC chips or delivered website code.",
            "Outages, account restrictions, or policy changes on external platforms such as Google, WhatsApp, or Instagram.",
            "Older mobile devices that lack built-in NFC hardware or have NFC reading disabled in device settings.",
          ],
        },
        {
          id: "policy-updates",
          title: "Updates to This Policy",
          paragraphs: [
            "We may update this Support Policy as BST(BHORIA SMART TECH) introduces new smart card tiers, web tools, or support workflows. Any changes take effect when posted on this page, reflected by the last updated date above.",
          ],
        },
      ]}
      contactCard={{
        title: "Need help right now?",
        description:
          "Send your question or card details through our inquiry form and our tech team will reply within 2 hours.",
        primaryLink: { text: "Send Inquiry", to: "/#contact" },
        secondaryLink: { text: "View Legal Notices", to: "/legal-notices" },
        seed: 84,
      }}
    />
  );
}
