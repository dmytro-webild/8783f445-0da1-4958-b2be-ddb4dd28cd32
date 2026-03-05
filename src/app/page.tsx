"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingInline from "@/components/navbar/NavbarLayoutFloatingInline";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardTwentySeven from "@/components/sections/feature/FeatureCardTwentySeven";
import ProductCardThree from "@/components/sections/product/ProductCardThree";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import BlogCardTwo from "@/components/sections/blog/BlogCardTwo";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactSplit from "@/components/sections/contact/ContactSplit";
import MetricCardOne from "@/components/sections/metrics/MetricCardOne";
import FooterCard from "@/components/sections/footer/FooterCard";
import { UtensilsCrossed, Coffee, Utensils, Sparkles, Star, ImageIcon, Menu, MessageSquare, MapPin, Clock, Instagram, Facebook, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="inset"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingInline
          brandName="Nirva Cafe"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Menu", id: "menu" },
            { name: "Party Hall", id: "party-hall" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Book a Table", href: "contact" }}
          animateOnLoad={true}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Best Family Restaurant & Party Hall in Meerut"
          description="Experience cozy elegance and premium fine dining at Nirva Cafe. Perfect for family gatherings, romantic dinners, and unforgettable celebrations with our spacious party hall."
          tag="Welcome to Nirva"
          tagIcon={UtensilsCrossed}
          tagAnimation="slide-up"
          background={{ variant: "glowing-orb" }}
          buttons={[
            { text: "Call Now", href: "tel:+919876543210" },
            { text: "Book a Table", href: "contact" },
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/restaurant-interior_1127-3394.jpg?_wi=1"
          imageAlt="Nirva Cafe - Elegant interior with warm lighting and cozy seating"
          mediaAnimation="blur-reveal"
          imagePosition="right"
          fixedMediaHeight={true}
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          tag="Our Story"
          tagIcon={Coffee}
          title="About Nirva Cafe & Restaurant"
          description="Nirva is more than just a cafe - it's a sanctuary for food lovers and celebration enthusiasts. With a 4.8-star rating from nearly 200 happy customers, we pride ourselves on creating memorable experiences through premium, affordable cuisine, elegant ambiance, and exceptional hospitality. Whether you're seeking a peaceful hangout spot or planning your next big celebration, Nirva is your destination."
          metrics={[
            { value: "4.8", title: "Star Rating" },
            { value: "190+", title: "Happy Customers" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/restaurant-interior_1127-3394.jpg?_wi=2"
          imageAlt="Nirva Cafe - Beautiful interior showcasing elegant seating and ambiance"
          useInvertedBackground={false}
          tagAnimation="slide-up"
          mediaAnimation="blur-reveal"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="popular-dishes" data-section="popular-dishes">
        <FeatureCardTwentySeven
          features={[
            {
              id: "1",              title: "White Sauce Pasta",              description: "Creamy, delicate pasta in our signature white sauce with fresh herbs and premium cheese",              imageSrc: "http://img.b2bpic.net/free-photo/fettucine-white-cream-sauce-with-shrimp-mushroom_74190-7574.jpg",              imageAlt: "White sauce pasta - signature dish"
            },
            {
              id: "2",              title: "Wood-Fired Pizza",              description: "Authentic Italian pizza with fresh toppings, crispy crust, and traditional preparation",              imageSrc: "http://img.b2bpic.net/free-photo/half-meat-pizza-with-bell-pepper-tomato-mushroom-cheese_140725-5019.jpg",              imageAlt: "Gourmet pizza"
            },
            {
              id: "3",              title: "Specialty Coffee",              description: "Freshly brewed specialty coffee with latte art and premium bean selection",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-barista-pouring-hot-coffee-into-cup_23-2148420318.jpg",              imageAlt: "Specialty coffee service"
            },
            {
              id: "4",              title: "Chili Potato",              description: "Crispy, spiced potato bites - a must-try appetizer with our signature chili flavor",              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-esquites-with-spices_23-2149891095.jpg",              imageAlt: "Chili potato appetizer"
            },
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          title="Popular Dishes"
          description="Discover our signature menu favorites loved by our guests"
          tag="Menu Highlights"
          tagIcon={Utensils}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "View Full Menu", href: "menu" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="party-hall" data-section="party-hall">
        <ProductCardThree
          products={[
            {
              id: "1",              name: "Birthday Parties",              price: "Starting $200",              imageSrc: "http://img.b2bpic.net/free-photo/wedding-reception_627829-11990.jpg?_wi=1",              imageAlt: "Birthday party setup"
            },
            {
              id: "2",              name: "Anniversary Celebrations",              price: "Starting $150",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-christmas-interior-decoration_181624-32496.jpg",              imageAlt: "Anniversary celebration space"
            },
            {
              id: "3",              name: "Family Gatherings",              price: "Starting $300",              imageSrc: "http://img.b2bpic.net/free-photo/wedding-reception_627829-11990.jpg?_wi=2",              imageAlt: "Family event setup"
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="Party Hall & Event Booking"
          description="Ideal for birthday parties, anniversaries, family gatherings, and small events"
          tag="Celebrations"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Book Party Hall", onClick: () => {} }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          testimonials={[
            {
              id: "1",              name: "Priya Sharma",              role: "Frequent Visitor",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=1",              imageAlt: "Priya Sharma"
            },
            {
              id: "2",              name: "Rajesh Kumar",              role: "Event Host",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=2",              imageAlt: "Rajesh Kumar"
            },
            {
              id: "3",              name: "Anjali Verma",              role: "Food Enthusiast",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=3",              imageAlt: "Anjali Verma"
            },
            {
              id: "4",              name: "Vikram Singh",              role: "Party Planner",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=4",              imageAlt: "Vikram Singh"
            },
            {
              id: "5",              name: "Deepa Gupta",              role: "Regular Customer",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=5",              imageAlt: "Deepa Gupta"
            },
            {
              id: "6",              name: "Arjun Patel",              role: "Date Night Regular",              company: "Meerut",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg?_wi=6",              imageAlt: "Arjun Patel"
            },
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          title="What Our Customers Say"
          description="Real feedback from our valued guests who trust Nirva"
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "See All Reviews", href: "https://www.google.com/maps" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="gallery" data-section="gallery">
        <BlogCardTwo
          blogs={[
            {
              id: "1",              category: "Interior",              title: "Cafe Interior - Cozy Seating",              excerpt: "Experience the warm ambiance of our thoughtfully designed seating areas",              imageSrc: "http://img.b2bpic.net/free-photo/restaurant-interior_1127-3394.jpg?_wi=3",              imageAlt: "Cafe interior",              authorName: "Nirva Team",              authorAvatar: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg",              date: "Latest"
            },
            {
              id: "2",              category: "Food",              title: "Gourmet Food Plating",              excerpt: "Premium cuisine presentation and attention to culinary detail",              imageSrc: "http://img.b2bpic.net/free-photo/chick-kebab-served-with-cherries-green-salad_114579-1996.jpg",              imageAlt: "Food plating",              authorName: "Nirva Team",              authorAvatar: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg",              date: "Latest"
            },
            {
              id: "3",              category: "Beverages",              title: "Coffee & Beverage Service",              excerpt: "Specialty coffee and carefully curated beverage selection",              imageSrc: "http://img.b2bpic.net/free-photo/tasty-plain-cup-latte-wooden-table-coffee-shop-bokeh-lights-background_1268-20258.jpg",              imageAlt: "Coffee service",              authorName: "Nirva Team",              authorAvatar: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg",              date: "Latest"
            },
            {
              id: "4",              category: "Events",              title: "Event & Party Setups",              excerpt: "Beautiful decorated spaces ready for your special celebrations",              imageSrc: "http://img.b2bpic.net/free-photo/wedding-reception_627829-11990.jpg?_wi=3",              imageAlt: "Event setup",              authorName: "Nirva Team",              authorAvatar: "http://img.b2bpic.net/free-photo/smiling-african-american-man-posing-library_74855-1619.jpg",              date: "Latest"
            },
          ]}
          animationType="slide-up"
          title="Gallery"
          description="Explore the beauty and elegance of Nirva Cafe through our photo collection"
          tag="Visual Tour"
          tagIcon={ImageIcon}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="menu" data-section="menu">
        <FaqBase
          faqs={[
            {
              id: "1",              title: "Cafe Snacks",              content: "Delicious light snacks and pastries perfect for your coffee break - croissants, muffins, sandwiches, and more."
            },
            {
              id: "2",              title: "Italian Cuisine",              content: "Authentic Italian dishes including pasta, risotto, and pizza made with fresh ingredients and traditional recipes."
            },
            {
              id: "3",              title: "Premium Coffee",              content: "Specialty coffee drinks including espresso, cappuccino, latte, cold brew, and seasonal specials with latte art."
            },
            {
              id: "4",              title: "Beverages",              content: "Refreshing drinks including fresh juices, iced teas, smoothies, and hot beverages to complement your meal."
            },
            {
              id: "5",              title: "Main Course",              content: "Hearty main dishes featuring premium ingredients, traditional cooking methods, and contemporary presentations."
            },
          ]}
          title="Menu Categories"
          description="Explore our diverse menu offerings across different cuisines"
          tag="Our Menu"
          tagIcon={Menu}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          animationType="smooth"
          buttons={[{ text: "Download Full Menu", href: "#" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Get In Touch"
          title="Book Your Table or Party"
          description="Reserve your table for a memorable dining experience or inquire about our party hall for your next celebration. We're excited to welcome you to Nirva!"
          tagIcon={MessageSquare}
          tagAnimation="slide-up"
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/there-are-glasses-wine-water-table-with-white-cloth-are-ready-dining_613910-17447.jpg"
          imageAlt="Nirva Cafe - Intimate dining setup"
          mediaAnimation="blur-reveal"
          mediaPosition="right"
          inputPlaceholder="Enter your email"
          buttonText="Contact Us"
          termsText="We respect your privacy. Your inquiry will be responded to within 24 hours."
        />
      </div>

      <div id="location" data-section="location">
        <MetricCardOne
          metrics={[
            {
              id: "1",              value: "Meerut",              title: "Uttar Pradesh",              description: "Premier dining destination",              icon: MapPin,
            },
            {
              id: "2",              value: "11 AM",              title: "to Late Evening",              description: "Open daily for your convenience",              icon: Clock,
            },
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          title="Visit Nirva Cafe"
          description="Located in the heart of Meerut, easily accessible and ready to serve you"
          tag="Location & Hours"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            { text: "Get Directions", href: "https://www.google.com/maps" },
            { text: "Call Now", href: "tel:+919876543210" },
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Nirva Cafe"
          copyrightText="© 2025 Nirva Cafe & Restaurant | Best Family Restaurant & Party Hall in Meerut"
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com/nirvacafe", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com/nirvacafe", ariaLabel: "Facebook" },
            { icon: Phone, href: "tel:+919876543210", ariaLabel: "Call us" },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}