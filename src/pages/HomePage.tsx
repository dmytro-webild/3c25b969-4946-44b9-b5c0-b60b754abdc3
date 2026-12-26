import HeroFluidDashboard from "@/components/sections/hero/HeroFluidDashboard";
import FeaturesFluidUseCases from "@/components/sections/features/FeaturesFluidUseCases";
import IntegrationsTileGrid from "@/components/sections/features/IntegrationsTileGrid";
import PricingFluidPlans from "@/components/sections/pricing/PricingFluidPlans";
import TestimonialGlassSlider from "@/components/sections/testimonial/TestimonialGlassSlider";
import FaqStickyAccordion from "@/components/sections/faq/FaqStickyAccordion";
import ContactFluidForm from "@/components/sections/contact/ContactFluidForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroFluidDashboard" data-webild-section-id="HeroFluidDashboard-1" data-section="hero">
        <HeroFluidDashboard
          tag="Innovative NFC Solutions"
          title="Upgrade Your Business Identity"
          mutedTitle="with Smart NFC Cards"
          description="Smart custom NFC business cards paired with high-performance web development. Connect instantly and scale your business effortlessly."
          primaryButton={{
            text: "Explore Services",
            href: "#services"
          }}
          secondaryButton={{
            text: "Get a Quote",
            href: "#contact"
          }}
          variant="board"
          dashboard={{
            appName: "BST Connect",
            menuLabel: "Menu",
            navItems: [
              {
                label: "Overview",
                icon: "overview"
              },
              {
                label: "NFC Analytics",
                icon: "chart"
              },
              {
                label: "Cards",
                icon: "card"
              },
              {
                label: "Web Services",
                icon: "globe"
              },
              {
                label: "Inquiries",
                icon: "inbox"
              }
            ],
            activeIndex: 0,
            generalLabel: "Account",
            generalItems: [
              {
                label: "Settings",
                icon: "settings"
              },
              {
                label: "Support",
                icon: "help"
              }
            ],
            pageTitle: "NFC Hub",
            greeting: "Welcome to BST Dashboard",
            subline: "Track smart card taps and active web services.",
            stats: [
              {
                label: "Cards Deployed",
                value: "15,000+",
                delta: "+12%",
                points: [
                  10,
                  12,
                  14,
                  15,
                  18,
                  20,
                  22
                ]
              },
              {
                label: "Connects Processed",
                value: "450k+",
                delta: "+24%",
                points: [
                  100,
                  150,
                  220,
                  310,
                  450
                ]
              }
            ],
            chart: {
              title: "Tap Analytics",
              legend: [
                "Reviews",
                "Social"
              ],
              bars: [
                {
                  label: "Mon",
                  value: 1200,
                  target: 2000
                },
                {
                  label: "Tue",
                  value: 1800,
                  target: 2000
                },
                {
                  label: "Wed",
                  value: 2400,
                  target: 2500
                },
                {
                  label: "Thu",
                  value: 3100,
                  target: 3000
                },
                {
                  label: "Fri",
                  value: 4200,
                  target: 4000
                },
                {
                  label: "Sat",
                  value: 3800,
                  target: 3500
                }
              ]
            },
            table: {
              title: "Recent Taps",
              columns: [
                "Type",
                "Status"
              ],
              rows: [
                {
                  title: "Google Review Card",
                  meta: "Tap from Delhi",
                  value: "Just now"
                },
                {
                  title: "3-in-1 Social Card",
                  meta: "Tap from Mumbai",
                  value: "2 mins ago"
                },
                {
                  title: "Digital Menu Card",
                  meta: "Tap from Jaipur",
                  value: "5 mins ago"
                }
              ]
            },
            promo: {
              title: "Order Custom Cards",
              text: "Get smart NFC cards delivered in 48h.",
              progress: 0.95,
              button: {
                text: "Contact Us",
                href: "#contact"
              }
            }
          }}
          introDelay={0.2}
        />
      </div>

      <div id="services" data-webild-section="FeaturesFluidUseCases" data-webild-section-id="FeaturesFluidUseCases-1" data-section="services">
        <FeaturesFluidUseCases
          label="Smart Solutions"
          variant="metrics"
          title="Where Tech Meets Networking"
          mutedTitle="Networking"
          description="Upgrade your business identity with smart NFC cards and high-performance web development solutions designed for instant connection."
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
              price: "Custom",
              period: "/package",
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
          label="Client Stories"
          title="What Partners Say"
          mutedTitle="Partners Say"
          description="Real results from real industry leaders using BST smart NFC cards and high-performance digital networking solutions."
          items={[
            {
              quote: "The NFC setup transformed how we exchange contacts. Professional and fast.",
              name: "Sarah M.",
              role: "CEO",
              metric: "10x tap rate",
              imageSrc: "https://img.b2bpic.net/free-photo/relaxing-with-laptop-cup-coffee_329181-11582.jpg",
              imageAlt: "Relaxing with laptop and cup of coffee"
            },
            {
              quote: "Stunning web integration with the cards. Everything just works perfectly.",
              name: "David C.",
              role: "Founder",
              metric: "100% digital",
              imageSrc: "https://img.b2bpic.net/free-photo/young-businessman-carrying-white-backpack-his-shoulder-hitchhiking_23-2148176143.jpg",
              imageAlt: "Young businessman carrying white backpack on his shoulder hitchhiking"
            },
            {
              quote: "Their design team captured our aesthetic perfectly in the digital profile.",
              name: "Elena R.",
              role: "Creative Lead",
              metric: "Fast setup",
              imageSrc: "https://img.b2bpic.net/free-photo/urban-meeting-woman-confidence-office-building_1134-851.jpg",
              imageAlt: "urban meeting woman confidence office building"
            },
            {
              quote: "Super reliable infrastructure and quick support for our custom needs.",
              name: "Mark J.",
              role: "Engineering",
              metric: "< 48h setup",
              imageSrc: "https://img.b2bpic.net/free-photo/stylish-bearded-hipster-male-dressed-suit-sunglasses-dark-grey-background_613910-4689.jpg",
              imageAlt: "A stylish bearded hipster male dressed in a suit and sunglasses over dark grey background."
            },
            {
              quote: "We've seen a measurable increase in conversion since moving to NFC.",
              name: "Kimberly Wu",
              role: "Director",
              metric: "+45% leads",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-using-tablet-office_23-2148056090.jpg",
              imageAlt: "Young woman using tablet in office"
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
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-posing-cafe_1157-45700.jpg",
              imageAlt: "Businessman posing in a cafe",
              initials: "CP"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/confident-smiling-young-businesswoman-sitting-desk-her-modern-office_23-2147943752.jpg",
              imageAlt: "Confident smiling young businesswoman sitting at desk in her modern office",
              initials: "NF"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-successful-businessman-smiling-posing-with-crossed-arms-office_176420-910.jpg",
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
