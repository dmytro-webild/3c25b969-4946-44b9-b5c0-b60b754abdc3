import ScreenWellHero from "@/components/showcase/ScreenWellHero";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="ScreenWellHero" data-webild-section-id="ScreenWellHero-1" data-section="hero">
        <ScreenWellHero
          title=""
          scrollHint="scroll to dive in"
          ariaLabel="BST Smart NFC and Web Solutions"
          align="left"
          screens={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-male-courier-green-shirt-green-cap-holding-white-card-using-his-smartphone-yellow_140725-21572.jpg",
              imageAlt: "Front view young male courier in green shirt green cap holding white card using his smartphone on yellow"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-48771.jpg",
              imageAlt: "Computer in a dark room with graphs on the screen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-credit-card-smartphone-woman-s-hands_273609-15495.jpg",
              imageAlt: "Closeup of credit card and smartphone in womans hands"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/expert-artist-woman-editing-digital-photos-copy-space-computer_482257-118970.jpg",
              imageAlt: "Expert artist woman editing digital photos next to copy space on computer"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-smartphone-tickets-table_23-2149340919.jpg",
              imageAlt: "High angle smartphone and tickets on table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-hands-holding-smartphone_23-2149303372.jpg",
              imageAlt: "Close up hands holding smartphone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-empty-business-card_23-2148498257.jpg",
              imageAlt: "Top view empty business card"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/employee-working-marketing-setting_23-2151871193.jpg",
              imageAlt: "Employee working in a marketing setting"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Smart Solutions"
          variant="metrics"
          title="Where Tech Meets Networking"
          mutedTitle="Networking"
          description="Smart NFC cards and fast, editable web builds designed for instant connection."
          items={[
            {
              title: "NFC Smart Cards",
              heading: "Tap to connect instantly with clients.",
              description: "Share contact details, Google reviews, and social profiles in a single tap without requiring any app downloads.",
              points: [
                "Instant single-tap sharing",
                "Only Google review card at 99 ruppe",
                "Google WhatsApp Instagram card at 210"
              ],
              tags: ["NFC Hardware", "Zero App", "Google Review Card", "Social Trio Card"],
              href: "#pricing",
              panel: {
                variant: "status",
                icon: "grid",
                title: "Card Products",
                meta: "Standard Rates",
                rows: [
                  {
                    name: "Google Review Card",
                    status: "99 ruppe",
                    tone: "done"
                  },
                  {
                    name: "Social Trio Card",
                    status: "210 ruppe",
                    tone: "done"
                  },
                  {
                    name: "Full Stack Card",
                    status: "Digital Menu",
                    tone: "pending"
                  }
                ],
                note: "Instant tap connection with zero app installation required.",
                action: "View Products"
              }
            },
            {
              title: "Web Solutions",
              heading: "High performance custom business websites.",
              description: "Fast, sleek web development built so you can edit content yourself and keep your business identity agile.",
              points: [
                "Self-editable website builds",
                "Deployment in under 48 hours",
                "High-performance code"
              ],
              tags: ["Custom Web", "Self-Editable", "< 48h Launch"],
              href: "#contact",
              panel: {
                variant: "metrics",
                icon: "building",
                title: "Web Specs",
                meta: "Performance",
                stats: [
                  {
                    label: "Deployment",
                    value: "< 48h",
                    delta: "Fast build"
                  },
                  {
                    label: "Retention",
                    value: "98%",
                    delta: "Client score"
                  }
                ],
                chart: [
                  85,
                  90,
                  94,
                  98,
                  97,
                  99
                ],
                chartType: "line",
                action: "Explore Web"
              }
            },
            {
              title: "Digital Management",
              heading: "Full stack NFC card with digital menu.",
              description: "Empower your venue or business with smart NFC cards integrated directly with digital menus and live stock management.",
              points: [
                "Digital menu integration",
                "Stock management service",
                "Instant customer updates"
              ],
              tags: ["Digital Menu", "Stock Control", "Live Updates"],
              href: "#pricing",
              panel: {
                variant: "timeline",
                icon: "tasks",
                title: "Setup Workflow",
                meta: "Step by Step",
                steps: [
                  {
                    name: "Select NFC card tier",
                    time: "Day 1",
                    done: true
                  },
                  {
                    name: "Configure menu & stock",
                    time: "Day 1",
                    done: true
                  },
                  {
                    name: "Encode NFC smart hardware",
                    time: "Day 2",
                    done: true
                  },
                  {
                    name: "Dispatch ready product",
                    time: "Day 2",
                    done: false
                  }
                ],
                action: "Start Setup"
              }
            },
            {
              title: "Identity Upgrade",
              heading: "Empower your brand with smart networking.",
              description: "Replace outdated business cards with futuristic NFC tech and custom websites engineered to convert leads fast.",
              points: [
                "15,000+ cards deployed",
                "450k+ connects processed",
                "Sleek futuristic design"
              ],
              tags: ["15k+ Cards", "450k+ Connects", "Lead Capture"],
              href: "#contact",
              panel: {
                variant: "metrics",
                icon: "rocket",
                title: "Total Reach",
                meta: "All Time",
                stats: [
                  {
                    label: "Cards Shipped",
                    value: "15,000+",
                    delta: "+3k this mo"
                  },
                  {
                    label: "Connects",
                    value: "450k+",
                    delta: "Processed"
                  }
                ],
                chart: [
                  10,
                  15,
                  22,
                  35,
                  42,
                  50,
                  65
                ],
                chartType: "bars",
                action: "Upgrade Now"
              }
            }
          ]}
        />
      </div>

      <div id="integrations" data-webild-section="IntegrationsTileGrid" data-webild-section-id="IntegrationsTileGrid-1" data-section="integrations">
        <IntegrationsTileGrid
          label="Modern Edge"
          title="Old Networking vs New Era Tech"
          mutedTitle="vs New Era Tech"
          description="Ditch the paper stack and embrace real-time connections. Upgrade your business identity with smart NFC cards and high-performance web development."
          button={{
            text: "Get Your NFC Card",
            href: "#contact"
          }}
          items={[
            {
              name: "Google Reviews",
              category: "Reviews",
              icon: "Star"
            },
            {
              name: "WhatsApp Chat",
              category: "Messaging",
              icon: "MessageCircle"
            },
            {
              name: "Instagram Profile",
              category: "Social Media",
              icon: "Instagram"
            },
            {
              name: "Digital VCard",
              category: "Sharing",
              icon: "UserCheck"
            },
            {
              name: "Digital Menu",
              category: "Services",
              icon: "QrCode"
            },
            {
              name: "Stock Management",
              category: "Management",
              icon: "Layers"
            },
            {
              name: "Custom Website",
              category: "Web Services",
              icon: "Globe"
            },
            {
              name: "Social Links",
              category: "Networking",
              icon: "Share2"
            },
            {
              name: "Smart NFC Card",
              category: "NFC Hardware",
              icon: "Smartphone"
            },
            {
              name: "Live Analytics",
              category: "Metrics",
              icon: "BarChart"
            },
            {
              name: "Instant Connect",
              category: "Networking",
              icon: "Zap"
            },
            {
              name: "Lead Contact Form",
              category: "Inquiries",
              icon: "Send"
            }
          ]}
        />
      </div>

      <div id="showcase" data-webild-section="LiquidGlassCarousel" data-webild-section-id="LiquidGlassCarousel-1" data-section="showcase">
        <LiquidGlassCarousel
          label="Showcase"
          title="Built for Every Tap and Screen"
          mutedTitle="Every Tap and Screen"
          description="Browse our smart NFC cards and custom web solutions built to turn every handshake and visit into a fast connection."
          items={[
            {
              image: "https://img.b2bpic.net/free-photo/closeup-credit-card-smartphone-woman-s-hands_273609-15495.jpg",
              title: "Single-Tap NFC",
              category: "Hardware",
              year: "2026",
              subtitle: "Share contacts and profiles instantly with no app download",
              alt: "Close-up of a smart card tapped against a smartphone",
              href: "#pricing",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/top-view-empty-business-card_23-2148498257.jpg",
              title: "Google Review Card",
              category: "NFC Card",
              year: "2026",
              subtitle: "Dedicated NFC card for instant Google review collection",
              alt: "Minimal business card viewed from above",
              href: "#pricing",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/close-up-hands-holding-smartphone_23-2149303372.jpg",
              title: "Social Trio Card",
              category: "NFC Card",
              year: "2026",
              subtitle: "Direct links to Google, WhatsApp, and Instagram in one tap",
              alt: "Hands holding a smartphone for quick social sharing",
              href: "#pricing",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/computer-dark-room-with-graphs-screen_169016-48771.jpg",
              title: "Web Performance",
              category: "Web Build",
              year: "2026",
              subtitle: "Custom business websites deployed in under 48 hours",
              alt: "Computer screen showing analytics graphs in a dark studio",
              href: "#services",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/high-angle-smartphone-tickets-table_23-2149340919.jpg",
              title: "Digital Menus",
              category: "Hospitality",
              year: "2026",
              subtitle: "Full stack NFC cards connected to live menu updates",
              alt: "Smartphone and printed cards arranged on a table",
              href: "#pricing",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/expert-artist-woman-editing-digital-photos-copy-space-computer_482257-118970.jpg",
              title: "Self-Editable Builds",
              category: "CMS",
              year: "2026",
              subtitle: "Update your website content effortlessly anytime after launch",
              alt: "Designer editing digital content on a computer screen",
              href: "#services",
              ctaLabel: "View project"
            },
            {
              image: "https://img.b2bpic.net/free-photo/employee-working-marketing-setting_23-2151871193.jpg",
              title: "Stock Management",
              category: "Operations",
              year: "2026",
              subtitle: "Integrated management tools tailored for growing businesses",
              alt: "Team member managing business operations in a modern workspace",
              href: "#contact",
              ctaLabel: "View project"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingFluidPlans" data-webild-section-id="PricingFluidPlans-1" data-section="pricing">
        <PricingFluidPlans
          label="NFC Pricing"
          title="Smart NFC Solutions and Custom Web Development"
          mutedTitle="for Modern Brands"
          description="Upgrade your business identity with high performance NFC cards and web services built to expand your customer network."
          items={[
            {
              name: "Google Card",
              price: "₹99",
              period: "/piece",
              description: "Dedicated NFC card configured exclusively for instant Google review collection.",
              features: [
                "Instant Google review tap",
                "One piece NFC smart card",
                "Fast contactless tap setup",
                "Zero recurring software fees"
              ],
              button: {
                text: "Send Inquiry",
                href: "#contact"
              }
            },
            {
              name: "Social Trio",
              price: "₹210",
              period: "/piece",
              description: "NFC card integrated with Google, WhatsApp, and Instagram direct connections.",
              features: [
                "Google Review integration",
                "WhatsApp quick connect link",
                "Instagram profile direct link",
                "Sleek smart card finish"
              ],
              button: {
                text: "Send Inquiry",
                href: "#contact"
              }
            },
            {
              name: "Full Stack",
              price: "₹450",
              period: "/piece",
              description: "Full stack NFC card with digital menu, stock management, and web services.",
              features: [
                "Full stack NFC card",
                "Digital menu system",
                "Stock management service",
                "Custom editable web services",
                "Self manageable web setup"
              ],
              button: {
                text: "Send Inquiry",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialGlassSlider" data-webild-section-id="TestimonialGlassSlider-1" data-section="testimonial">
        <TestimonialGlassSlider
          label="Client Perspectives"
          title="Trusted in Every Handshake"
          mutedTitle="Every Handshake"
          description="How teams put smart NFC cards and custom web builds to work in everyday customer conversations."
          items={[
            {
              quote: "One tap puts our contact card, menu, and social links straight onto a customer’s phone without a single printed flyer.",
              name: "Rohan Sharma",
              role: "Founder, Northline Cafe",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-posing-cafe_1157-45700.jpg?_wi=2",
              imageAlt: "Portrait of a cafe founder",
              caseStudyLabel: "Read case study",
              caseStudyHref: "#showcase"
            },
            {
              quote: "Our custom site went live in under two days, and being able to edit product details ourselves keeps everything current.",
              name: "Neha Verma",
              role: "Director, Studio Meridian",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-smiling-young-businesswoman-sitting-desk-her-modern-office_23-2147943752.jpg?_wi=1",
              imageAlt: "Portrait of a studio director in an office",
              caseStudyLabel: "Read case study",
              caseStudyHref: "#showcase"
            },
            {
              quote: "Customers actually leave feedback now because tapping the card takes two seconds instead of typing out a link.",
              name: "Karan Mehta",
              role: "Operations Lead, Urban Motors",
              imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-910.jpg?_wi=1",
              imageAlt: "Portrait of an operations lead",
              caseStudyLabel: "Read case study",
              caseStudyHref: "#showcase"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqStickyAccordion" data-webild-section-id="FaqStickyAccordion-1" data-section="faq">
        <FaqStickyAccordion
          label="Quick Answers"
          title="Frequently Asked Questions"
          mutedTitle="Clear answers."
          description="Everything you need to know about getting started with BST(BHORIA SMART TECH) NFC cards and web services."
          items={[
            {
              question: "What is an NFC card?",
              answer: "It is a business card with a chip that allows instant data sharing when tapped against a phone."
            },
            {
              question: "Does it need an app?",
              answer: "No, it shares contact information directly via web browser without requiring any apps."
            },
            {
              question: "Can I link to my existing site?",
              answer: "Yes, our cards can be programmed to direct visitors to any URL of your choice."
            },
            {
              question: "How long is the setup?",
              answer: "We typically get most custom setups live within 48 hours."
            },
            {
              question: "What pricing options do you offer for NFC cards?",
              answer: "We offer Google Review cards for 99 ruppe for one piece, Google plus WhatsApp plus Instagram cards for 210 for one piece, and full stack NFC cards with digital menu and stock management service."
            },
            {
              question: "Can I edit my web service after deployment?",
              answer: "Yes, our web services are built so you can edit content yourself effortlessly anytime."
            }
          ]}
          contactCard={{
            title: "Still have questions?",
            description: "Send an inquiry through our contact form for custom solutions.",
            button: {
              text: "Send Inquiry",
              href: "#contact"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/front-view-ofcomfortable-working-place-office_158595-1322.jpg",
            imageAlt: "modern empty office workspace"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactFluidForm" data-webild-section-id="ContactFluidForm-1" data-section="contact">
        <ContactFluidForm
          tag="Contact Us"
          title="Talk to our tech team."
          mutedTitle="our tech team."
          nameLabel="Full Name"
          emailLabel="Work Email"
          companyLabel="Company Name"
          messageLabel="Project Details"
          submitText="Send Inquiry"
          variant="status"
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-posing-cafe_1157-45700.jpg?_wi=3",
              imageAlt: "Businessman posing in a cafe",
              initials: "CP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/confident-smiling-young-businesswoman-sitting-desk-her-modern-office_23-2147943752.jpg?_wi=2",
              imageAlt: "Confident smiling young businesswoman sitting at desk in her modern office",
              initials: "NF"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-910.jpg?_wi=2",
              imageAlt: "Young successful businessman smiling, posing with crossed arms, over office",
              initials: "LF"
            }
          ]}
          note="Replies within 2 hours"
          successText="Inquiry sent successfully"
          sendingText="Sending inquiry..."
          errorText="Error sending, try again"
          placeholders={{
            name: "Callum Patel",
            company: "BST Enterprises",
            message: "Specify NFC card type or custom web development requirements..."
          }}
        />
      </div>
    </>
  );
}
