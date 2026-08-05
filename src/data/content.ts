export interface TextSegment {
  text: string;
  emphasis?: boolean;
}

export const officeInfo = {
  name: "Realty ONE Group Insight",
  address: "280 Barton Street, Stoney Creek, ON L8E 2K6",
  phone: "(905) 730-5571",
  phoneHref: "tel:+19057305571",
  joinFormUrl: "https://realtyonegroupinsight.com/recruit-form",
};

export const hero = {
  eyebrow: "Stoney Creek & the Greater Toronto Area",
  headlineStart: "Join the",
  subhead:
    "Opening doors every day across Stoney Creek and the Greater Toronto Area. ONE home, ONE dream, ONE life at a time.",
  bodyIntro: [
    { text: "Realty " },
    { text: "ONE", emphasis: true },
    {
      text: " Group was built by an agent, for agents who demand more freedom and real growth. Experience an empowering ",
    },
    { text: "COOLTURE", emphasis: true },
    { text: ", world-class coaching through ONE.U, and cutting-edge technology designed to " },
    { text: "elevate your business", emphasis: true },
    {
      text: "—all while keeping 100% of your hard-earned commission. You get all of this... and you keep more of what you earn.",
    },
  ] as TextSegment[],
  bodyClosing: "Why shouldn’t you have it all?",
  cta: "Join Now",
};

export const whyJoin = {
  eyebrow: "The Keys to Our Success",
  heading: "Why Join The ONE",
  pillars: [
    {
      image: "pillar-coaching.jpg",
      title: "Coaching and Mentorship",
      body: "Continuous growth is essential to achieve lasting success. ONE University provides comprehensive coaching and education designed to help you learn and grow at every stage of your career. With a wealth of resources, from interactive courses to expert-led webinars, whether you’re refining your negotiation tactics, mastering marketing strategies, or diving into leadership training, we’ve got you covered.",
      cta: "Start Learning",
    },
    {
      image: "pillar-toolchest.jpg",
      title: "The ONE Toolchest",
      body: "You’ll need sophisticated, but easy-to-use technology to stay ONE step ahead of today’s real estate market, and we’ve built a tech ecosystem for real estate professionals who want to win more business. From day ONE, you’ll have access to a full suite of tools that streamline your business, including a full-featured CRM, marketing automation platforms, and lead generation systems.",
      cta: "Streamline Your Business",
    },
    {
      image: "pillar-identity.jpg",
      title: "Build Your Identity with the Power of ONE",
      body: "Your brand is your business. That’s why we offer you the tools and support to build a powerful, distinct personal brand paired perfectly with Realty ONE Group’s award-winning, global brand. Whether you’re just starting out or looking to elevate your presence in the market, our customizable marketing materials will ensure you stand out and grow your book of business.",
      cta: null,
    },
  ],
};

export const doTheMath = {
  eyebrow: "Do the Math",
  heading: "Are You Ready to Keep More of What You Earn?",
  description: [
    {
      text: "We’re talking about the difference between living the life you have and living the life of your dreams. ",
    },
    { text: "What more could you do with that money?", emphasis: true },
  ] as TextSegment[],
  cards: [
    {
      image: "math-reinvest.jpg",
      imagePosition: "center 85%",
      title: [{ text: "Reinvest", emphasis: true }, { text: " in Your Business" }] as TextSegment[],
      body: "With our commission model, you're in the driver's seat. Use the extra income to market your listings, upgrade your tools, or attend that industry conference you've been eyeing. The choice is yours.",
    },
    {
      image: "math-balance.jpg",
      imagePosition: "center 15%",
      title: [{ text: "Achieve", emphasis: true }, { text: " Work/Life Balance" }] as TextSegment[],
      body: "Financial stability isn't just about earning more; it's about having the freedom to live life on your terms. With more commission in your pocket, you can finally strike the balance between work and personal life.",
    },
    {
      image: "math-winwin.jpg",
      title: [{ text: "A " }, { text: "Win-Win", emphasis: true }, { text: " Business Model" }] as TextSegment[],
      body: "Our approach is designed to benefit everyONE in the ONE Family. By keeping more of what you earn, you not only grow your individual business but also contribute to a thriving community of like-minded professionals.",
    },
  ],
  cta: "Crunch the Numbers",
};

export const leadership = {
  heading: "Your Local Leadership",
  name: "Alicia Ferreira",
  title: "Broker of Record & Team Leader",
  welcomeNote:
    "I moved to Stoney Creek fifteen years ago and never left. If you’re ready to build a business here, I’ll show you exactly how.",
  bio: "Alicia has closed more than 400 transactions across the Hamilton–Niagara region and built one of the fastest-growing teams in the office’s history. She started her career answering phones at a small brokerage on Barton Street and worked her way into ownership, so she knows what it takes to go from your first showing to your first million in sales. Alicia leads weekly coaching sessions for new real estate professionals and personally reviews every offer her team writes.",
  teamStats: "18 real estate professionals · Serving the GTA since 2011",
  image: "leadership-photo.jpg",
};

export const testimonials = {
  eyebrow: "Testimonials",
  heading: "Real Estate Professionals Are Talking",
  items: [
    {
      quote:
        "I’m able to spend more time with my children now, which I was unable to do as much before I joined Realty ONE Group. Keeping more of your commission allows you to work less while making more money, leaving time to spend with the most important client of all, your family!",
      name: "Terasa Overcash",
      tag: "Realty ONE Group — Results",
      avatar: "avatar-1.jpg",
    },
    {
      quote:
        "Real estate is such a large industry and when you look at the big picture, the potential in this industry is UNlimited!! Love what I do and I LOVE my brand.",
      name: "Janet Howard",
      tag: "Realty ONE Group — Inclusion",
      avatar: "avatar-2.jpg",
    },
    {
      quote:
        "Realty ONE Group has provided me with the opportunity of being my own boss and definitely the opportunity to travel more and grow as a business entrepreneur.",
      name: "Connie Uribe",
      tag: "Realty ONE Group — Modern Edge",
      avatar: "avatar-3.jpg",
    },
    {
      quote:
        "With Realty ONE Group, I don’t get nickled and dimed for everything. I also love the Realty ONE Group app because it’s professional and it helps my clients feel more in control. I’m all about giving back, and I love that every time we have a closing we plant a tree.",
      name: "Melissa Gasper",
      tag: "Realty ONE Group — Las Vegas",
      avatar: "avatar-4.jpg",
    },
    {
      quote:
        "Without being on a 100% commission model, there wouldn’t be enough for the real estate professionals when establishing these larger teams. Making that extra bit every transaction affords me the ability to reinvest in my business.",
      name: "Shad Williams",
      tag: "Realty ONE Group — Green Valley",
      avatar: "avatar-5.jpg",
    },
    {
      quote:
        "I moved my license to Realty ONE Group Insight two years ago and I’ve never looked back. The coaching alone paid for itself in my first quarter.",
      name: "Priya Nair",
      tag: "Realty ONE Group Insight — Stoney Creek",
      avatar: "avatar-1.jpg",
    },
  ],
};

export const resources = {
  eyebrow: "Resources & Momentum",
  cards: [
    {
      image: "resource-guide.jpg",
      title: "Business Planning Guide",
      body: "To achieve the success you deserve, it’s crucial to have a well-defined roadmap guiding your business forward. This guide will help you set clear, actionable goals that align with your vision.",
      cta: "Get the Guide",
      href: "https://www.realtyonegroup.com/business-plan/2026",
    },
    {
      image: "resource-university.jpg",
      title: "It’s What They’re All Talking About",
      body: "Get an UNlimited 30-Day Pass to ONE University Today! Explore our catalog of 3,000+ proprietary courses to help grow your business and increase your knowledge!",
      cta: "Get Your 30-Day Trial",
      href: "https://www.realtyonegroup.com/30-day-lms-trial",
    },
  ],
};

export const faq = {
  eyebrow: "Frequently Asked Questions",
  heading: "Questions Real Estate Professionals Ask Us",
  items: [
    {
      question: "What commission split does Realty ONE Group offer to new agents?",
      answer:
        "Realty ONE Group operates on a 100% commission model, meaning real estate professionals keep 100% of their earned commissions rather than splitting with the brokerage. This approach allows real estate professionals to maximize their earnings potential and build wealth faster than traditional commission split models and still get access to support, technology platforms, and business resources. This structure benefits both new and experienced agents by providing predictable expenses and unlimited earning potential, making it easier to scale your real estate business profitably.",
    },
    {
      question: "What coaching and business development support does Realty ONE Group provide?",
      answer:
        "Realty ONE Group provides robust coaching and business development programs designed to help real estate professionals grow their business and achieve their income goals. Our coaching system includes in-depth ONE-on-ONE business planning sessions, group coaching calls, and specialized training on lead generation strategies, market positioning, and business scaling techniques. Our experienced brokers work with you to develop accountability systems, set realistic goals, and create actionable business plans that drive consistent growth and long-term success.",
    },
    {
      question: "What training and mentorship programs are available for new agents?",
      answer:
        "Realty ONE Group offers extensive training programs specifically designed for new agents, including our ONE University training platform. New agents can work with their broker for weekly coaching sessions and access to experienced team leaders. Our training covers lead generation, contract writing, negotiation strategies, and technology tools. We also provide ongoing education through workshops and annual conferences.",
    },
    {
      question: "What technology tools and marketing support do you provide?",
      answer:
        "Realty ONE Group provides cutting-edge technology including our custom CRM system, mobile app for lead management, professional website with IDX integration, and automated marketing tools. Agents receive branded marketing materials, social media templates, email drip campaigns, and more tools to grow. We also offer 24/7 technical support and regular software updates to keep you competitive in the digital marketplace.",
    },
    {
      question: "What makes Realty ONE Group different from other real estate brokerages?",
      answer:
        "Realty ONE Group offers a time-tested business model focused on empowering agents with 100% commission, comprehensive support, and a collaborative culture. Our tools, technology, and coaching are designed to help you achieve greater success faster.",
    },
    {
      question: "How does Realty ONE Group compare to other traditional brokerages?",
      answer:
        "Realty ONE Group differentiates itself through our 100% commission model, full-scale support systems, and innovative approach to real estate. While other companies typically operate on commission splits that reduce agent earnings, we allow agents to keep their full commissions while providing exceptional support services. This forward-thinking model increases agent satisfaction, improves retention rates, and opens more opportunities for professional and financial growth.",
    },
    {
      question: "What is the ONE Tool Chest and how does it benefit agents?",
      answer:
        "The ONE Tool Chest is Realty ONE Group’s all-inclusive suite of business tools and resources designed to streamline operations and boost agent productivity. This integrated platform includes transaction management software, marketing automation tools, lead management systems, and business analytics dashboards all in one convenient location. This centralized approach eliminates the need for multiple software subscriptions and provides everything agents need to run a successful real estate business.",
    },
    {
      question: "What support do you provide for lead generation and marketing?",
      answer:
        "Realty ONE Group provides wide-ranging lead generation support including branded websites with SEO optimization, AI media advertising campaigns, and local market farming programs. Through ONE University and ONE Coaching, agents learn real, actionable strategies to create consistent lead flow, including building effective daily prospecting routines, mastering social media engagement, strengthening personal branding, and tapping into referral networks.",
    },
    {
      question: "Do you offer health insurance and other benefits to real estate agents?",
      answer:
        "As independent contractors, real estate agents typically don’t receive traditional employee benefits, but Realty ONE Group offers access to group health insurance plans, professional liability insurance (E&O), and various discount programs. We’ve partnered with insurance providers to offer competitive rates for health, dental, and vision coverage.",
    },
    {
      question: "What is the company culture like at Realty ONE Group?",
      answer:
        "Realty ONE Group fosters a collaborative, supportive culture based on our COOLTURE principles — putting clients first, maintaining integrity, and supporting each other’s success. Our leadership style is approachable and supportive rather than hierarchical, with experienced agents mentoring newcomers and sharing knowledge freely.",
    },
  ],
};

export const finalCta = {
  headlineStart: "It’s Time for Something Different. ",
  headlineEmphasis: "Better.",
  body: "Are you ready to grow your business with Realty ONE Group? We’re the only modern, lifestyle brand in the real estate industry working to make a difference for our real estate professionals. Join Realty ONE Group and watch your business grow like never before.",
  cta: "Join Now",
};
