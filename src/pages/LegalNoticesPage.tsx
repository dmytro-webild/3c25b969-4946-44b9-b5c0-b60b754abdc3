import PolicyPageLayout from "@/components/sections/legal/PolicyPageLayout";

export default function LegalNoticesPage() {
  return (
    <PolicyPageLayout
      sectionPrefix="legal"
      badge="Legal Notices"
      title="Legal notices and terms of use."
      mutedTitle="terms of use."
      description="Important information regarding website ownership, intellectual property, pricing disclosures, third-party services, and responsible use of BST(BHORIA SMART TECH) offerings."
      meta={[
        "Last updated: December 26, 2026",
        "Operator: BST(BHORIA SMART TECH)",
      ]}
      highlights={[
        {
          icon: "scale",
          title: "Site Operator",
          description:
            "This website is published and operated under the brand name BST(BHORIA SMART TECH).",
        },
        {
          icon: "shield",
          title: "Inquiry Privacy",
          description:
            "Details sent through our contact or newsletter forms are used strictly to respond to your request or updates.",
        },
        {
          icon: "globe",
          title: "Third-Party Links",
          description:
            "Smart NFC cards may link to external services like Google, WhatsApp, or Instagram under their own terms.",
        },
      ]}
      sections={[
        {
          id: "publisher",
          title: "Publisher & Contact Information",
          paragraphs: [
            "This website is owned and operated by BST(BHORIA SMART TECH), providing smart NFC business cards, custom web development, digital menus, and stock management solutions.",
            "For any legal notices, questions regarding these terms, or requests concerning content on this website, please contact our team through the inquiry form on our home page.",
          ],
          note: "Please include the subject of your notice and a valid reply email address in your inquiry so our team can respond appropriately.",
        },
        {
          id: "intellectual-property",
          title: "Intellectual Property",
          paragraphs: [
            "Unless otherwise indicated, all original content on this website—including layout, copy, design elements, graphics, and custom code—is the property of BST(BHORIA SMART TECH) and is protected by applicable copyright and intellectual property laws.",
            "You may view and share links to this website for legitimate business evaluation. Reproducing, modifying, or redistributing substantial portions of this site for commercial reuse without prior written permission is not permitted.",
            "Client logos, names, product photos, and brand assets supplied for custom NFC cards or website builds remain the property of their respective owners.",
          ],
        },
        {
          id: "acceptable-use",
          title: "Acceptable Use of Site & NFC Services",
          paragraphs: [
            "By accessing this website or ordering NFC cards and web services from BST(BHORIA SMART TECH), you agree to use them lawfully and responsibly.",
          ],
          points: [
            "Do not use our contact or subscription forms to transmit spam, malicious links, or misleading information.",
            "Do not attempt to disrupt, reverse engineer, or gain unauthorized access to this website or related infrastructure.",
            "Do not instruct us to encode NFC cards or publish digital menus pointing to unlawful, fraudulent, or harmful destinations.",
          ],
        },
        {
          id: "pricing-descriptions",
          title: "Pricing & Service Descriptions",
          paragraphs: [
            "Prices displayed on this site—including those listed for the Google Review NFC Card, the Social Trio NFC Card, and the Full Stack NFC Card—are presented for general reference and planning.",
            "Final pricing, bulk quantities, custom web development scopes, digital menu configurations, and delivery timelines are confirmed directly with you during the inquiry and onboarding process.",
          ],
        },
        {
          id: "third-party-links",
          title: "Third-Party Links & Platforms",
          paragraphs: [
            "Our website, custom builds, and NFC cards may direct visitors to third-party platforms such as Google Reviews, WhatsApp, Instagram, or client-owned domains.",
            "These external services operate independently and are governed by their own terms of use and privacy policies. BST(BHORIA SMART TECH) is not responsible for the availability, content, pricing, or policy changes of third-party platforms.",
          ],
        },
        {
          id: "privacy-data",
          title: "Privacy & Submitted Information",
          paragraphs: [
            "When you submit an inquiry or subscribe to updates on this website, you voluntarily provide information such as your name, email address, company name, and project details.",
          ],
          points: [
            "Information you submit is used solely to reply to your inquiry, prepare requested NFC card or web setups, or send updates you signed up to receive.",
            "We do not sell or rent your submitted contact details to third-party marketers.",
            "To request correction or removal of information you previously submitted through this website, reach out through our inquiry form.",
          ],
        },
        {
          id: "liability",
          title: "Disclaimer & Limitation of Liability",
          paragraphs: [
            "We strive to keep all information on this website accurate and up to date. However, this website is provided on an 'as is' basis without warranties of uninterrupted availability or complete freedom from technical errors.",
            "To the extent permitted by applicable law, BST(BHORIA SMART TECH) shall not be liable for indirect, incidental, or consequential damages resulting from the use of this website, temporary service interruptions, changes made by third-party platforms, or improper physical handling of NFC cards.",
          ],
        },
        {
          id: "changes",
          title: "Changes to These Legal Notices",
          paragraphs: [
            "BST(BHORIA SMART TECH) reserves the right to revise these legal notices at any time to reflect updates in our business operations, products, or applicable requirements. Updated versions become effective immediately upon publication on this page.",
          ],
        },
      ]}
      contactCard={{
        title: "Questions about these notices?",
        description:
          "Reach out through our contact form for legal inquiries, content requests, or service terms clarifications.",
        primaryLink: { text: "Send Inquiry", to: "/#contact" },
        secondaryLink: { text: "Read Support Policy", to: "/support-policy" },
        seed: 132,
      }}
    />
  );
}
