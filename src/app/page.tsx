"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Cog, Diamond, Headphones, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmallSizeMediumTitles"
        background="floatingGradient"
        cardStyle="inset"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Collections",
          id: "#products",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-photo/close-up-clock-with-time-change_23-2149241142.jpg"
      logoAlt="Bese Luxury Watch Store Logo"
      brandName="Bese Luxury Watch Store"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Bese Luxury Watch Store: Time Defines You."
      description="Discover timeless elegance and wear your success with our premium collection of luxury watches. Each timepiece is a masterpiece of craftsmanship, designed for those who value prestige and unparalleled style."
      buttons={[
        {
          text: "Explore Collections",
          href: "#products",
        },
        {
          text: "Contact Us",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-seller-s-hand-gloves-shows-exclusive-men-s-watch-from-new-collection-luxury-jewelry-store_613910-20420.jpg"
      imageAlt="Elegant luxury watch on dark background"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-handsome-bearded-african-american-businessman-brown-classic-jacket-isolated-dark-background_613910-6626.jpg",
          alt: "Successful businessman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg",
          alt: "Elegant man wearing luxury watch",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-black-suit_158538-11508.jpg",
          alt: "Professional man with wristwatch",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-is-putting-watch-his-wrist_8353-10445.jpg",
          alt: "Man adjusting cufflink and watch",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-fashion-stylish-hipster-businessman-model-dressed-elegant-black-suit_158538-11469.jpg",
          alt: "Executive with luxury timepiece",
        },
      ]}
      avatarText="Join our community of over 5000 satisfied collectors worldwide."
      marqueeItems={[
        {
          type: "text-icon",
          text: "Precision Craftsmanship",
          icon: Cog,
        },
        {
          type: "text-icon",
          text: "Swiss Engineered",
          icon: Diamond,
        },
        {
          type: "text-icon",
          text: "Timeless Design",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "Luxury Guaranteed",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "Exceptional Service",
          icon: Headphones,
        },
        {
          type: "text",
          text: "Wear Your Success",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="Our Story"
      title="Bese: Where Luxury Meets Legacy"
      description="Bese Luxury Watch Store is a premium brand dedicated to offering elegant, stylish, and high-quality watches for discerning individuals. We believe a watch is more than just a time-telling device; it's a statement of confidence, class, and timeless success. Our mission is to bring exceptional style and lasting prestige through meticulously crafted timepieces."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Mass-produced generic designs",
          "Compromised material quality",
          "Limited warranty support",
        ],
      }}
      positiveCard={{
        items: [
          "Hand-assembled Swiss movements",
          "Scratch-resistant sapphire crystal",
          "Exclusive design aesthetics",
        ],
      }}
      title="Unparalleled Quality & Design"
      description="Every Bese watch embodies precision engineering and exquisite aesthetics. We ensure superior performance and stunning visual appeal through meticulous attention to detail and selection of the finest materials."
      tag="Craftsmanship"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "product-1",
          name: "The Executive Chronograph",
          price: "$5,499",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-casual-cloth-suit-with-accesories-hands_158538-9450.jpg",
          imageAlt: "The Executive Chronograph Watch",
        },
        {
          id: "product-2",
          name: "Timeless Diamond Elegance",
          price: "$8,999",
          imageSrc: "http://img.b2bpic.net/free-photo/man-looking-time-his-wrist-watch_78826-2326.jpg",
          imageAlt: "Timeless Diamond Elegance Watch",
        },
        {
          id: "product-3",
          name: "The Adventurer's Dive",
          price: "$4,199",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-wearing-watch_23-2148861948.jpg",
          imageAlt: "The Adventurer's Dive Watch",
        },
        {
          id: "product-4",
          name: "Horizon Smart Luxury",
          price: "$3,299",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hand-wearing-watch_23-2149235415.jpg",
          imageAlt: "Horizon Smart Luxury Watch",
        },
        {
          id: "product-5",
          name: "Vintage Aviator Classic",
          price: "$6,799",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-accessoires-travel-with-man-clothing-concept-shirt-jean-mobile-phone-wooden-background-watch-sunglasses-shoes-wood-table_1921-82.jpg",
          imageAlt: "Vintage Aviator Classic Watch",
        },
        {
          id: "product-6",
          name: "Celestial Skeleton Dial",
          price: "$12,500",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-time-machine_23-2151599335.jpg",
          imageAlt: "Celestial Skeleton Dial Watch",
        },
      ]}
      title="Our Exclusive Collections"
      description="Explore our curated selection of luxury watches, each a testament to sophisticated design and impeccable functionality. Find the perfect timepiece to complement your unique style."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "entry",
          badge: "Heritage",
          price: "From $2,500",
          subtitle: "Classic designs, enduring quality.",
          buttons: [
            {
              text: "View Collection",
              href: "#products",
            },
          ],
          features: [
            "Swiss Quartz Movement",
            "Premium Leather Straps",
            "Water-Resistant (5 ATM)",
            "2-Year International Warranty",
          ],
        },
        {
          id: "mid",
          badge: "Prestige",
          price: "From $5,000",
          subtitle: "Elevated craftsmanship, distinct style.",
          buttons: [
            {
              text: "View Collection",
              href: "#products",
            },
          ],
          features: [
            "Automatic Self-Winding Movement",
            "Sapphire Crystal Glass",
            "Customizable Dial Options",
            "5-Year International Warranty",
          ],
        },
        {
          id: "premium",
          badge: "Bespoke",
          price: "Upon Request",
          subtitle: "Ultimate luxury, personalized to perfection.",
          buttons: [
            {
              text: "Inquire Now",
              href: "#contact",
            },
          ],
          features: [
            "Certified Chronometer (COSC)",
            "Precious Metal Casings",
            "Hand-Engraved Details",
            "Lifetime Global Servicing",
          ],
        },
      ]}
      title="Find Your Signature Timepiece"
      description="Our collections are crafted to suit diverse preferences, from classic sophistication to modern innovation. Explore the tiers and discover the perfect Bese watch for your journey."
      tag="Collections"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Haute Horlogerie Guild",
        "Luxury Lifestyle Magazine",
        "Geneva Watch Group",
        "Prestige Fashion Week",
        "Elite Jewelers Association",
        "Global Timepiece Alliance",
        "Swiss Design Institute",
      ]}
      title="Partners in Excellence"
      description="Our commitment to luxury extends to our esteemed partnerships. We collaborate with leaders in design, fashion, and technology to bring you an unparalleled experience."
      tag="Trusted By"
      showCard={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sophia R.",
          imageSrc: "http://img.b2bpic.net/free-photo/party-girl-with-yellow-color-effect_23-2147635310.jpg",
          imageAlt: "Sophia R.",
        },
        {
          id: "2",
          name: "Marcus L.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-looking-through-stores-window_329181-20476.jpg",
          imageAlt: "Marcus L.",
        },
        {
          id: "3",
          name: "Elena P.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-young-woman-pearl-necklace-stylish-white-blouse-shows-peace-sign-smiles-takes-selfie-restaurant_197531-28330.jpg",
          imageAlt: "Elena P.",
        },
        {
          id: "4",
          name: "Robert K.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-friends-hostel_23-2150518150.jpg",
          imageAlt: "Robert K.",
        },
        {
          id: "5",
          name: "Jessica & David M.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-fashion-woman-her-handsome-elegant-boyfriend-suit-sexy-brunette-model-black-evening-dress-fashionable-couple-posing-street-europe-brutal-man-his-female-outdoors_158538-22974.jpg",
          imageAlt: "Jessica & David M.",
        },
      ]}
      cardTitle="Our Clients Share Their Experience"
      cardTag="Rave Reviews"
      cardAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in Touch"
      title="Experience Bese Firsthand"
      description="Visit our boutique in Addis Ababa or connect with our specialists for a personalized consultation. We are here to assist you in finding your perfect luxury timepiece."
      imageSrc="http://img.b2bpic.net/free-photo/man-looking-his-watch_53876-13503.jpg"
      imageAlt="Luxury watch store interior"
      mediaAnimation="slide-up"
      inputPlaceholder="Enter your email for updates"
      buttonText="Subscribe"
      termsText="By subscribing, you agree to receive marketing emails from Bese Luxury Watch Store."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoSrc="http://img.b2bpic.net/free-photo/close-up-clock-with-time-change_23-2149241142.jpg"
      logoAlt="Bese Luxury Watch Store Logo"
      logoText="Bese Luxury Watch Store"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
