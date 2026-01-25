export const linkedInPosts = [
  {
    name: "Sarah Mitchell (HR)",
    role: "Human Resources Manager | Tech Innovation Enthusiast",
    time: "2h",
    profileImg: require("../../assets/images/Posts/hiring-user.jpg"),
    image: [
      require("../../assets/images/Posts/hiring.gif")    ],
    reactionImg: ["like", "love", "support"],
    likes: 1247,
    comments: [
      {
        user: "Michael Chen",
        userImg: require("../../assets/images/Posts/hiring-comment.jpg"),
        comment: "This is exactly what our team needed to hear! We've been so focused on shipping features that we forgot to validate with users first. Last quarter we launched 3 features that barely got used because we didn't take the time to understand the actual pain points. Your post is a great reminder that user feedback isn't just nice to have—it's essential. We're implementing a new feedback loop process starting next week. Thanks for sharing this!"
      },
      {
        user: "Elena Rodriguez",
        userImg: require("../../assets/images/Posts/hiring-comment.jpg"),
        comment: "Absolutely agree! The future of product development is human-centered design. We've seen a 40% increase in feature adoption when we involve users early in the process."
      },
      {
        user: "James Patterson",
        userImg: require("../../assets/images/Posts/hiring-comment.jpg"),
        comment: "500 responses in 48 hours is incredible! What channels did you use to collect feedback? We struggle to get meaningful responses from our user base."
      },
    ],
    repost: 89,
    title: "The Power of User Feedback in Product Development",
    content: `🚨hashtag#UrgentHiring Alert 🚨

We’re urgently looking for talented individuals who can start immediately! 💼✨

📅 Last Date To Apply: 30/2/2026
🌍 Location: Remote
🕓 Working Hours: Flexible (5 Days/Week)
💰 Income: $500– $1500 / Month
🎓 Experience: 0–1 year


👨‍🎓 Open to hashtag#CollegeStudents &
hashtag#Freshers – Training will be provided! 

💥 Open Positions:
🔥hashtag#FrontendDeveloper
⚛️#ReactUIDeveloper
📱hashtag#FlutterDeveloperIntern
🖌️#GraphicDesigner
💻hashtag#FullStackDeveloper
🎨hashtag#UIUXDesigner
🐍hashtag#Python / 
☕hashtag#JavaProgramming
📊hashtag#DataScienceIntern
👥hashtag#HRRecruitment
✍️#ContentCreator / hashtag#Writer 
🌐 #Writer#WebDesigner

📩 Interested?
👉 Comment your Email ID below so our HR team can reach out to you!

⚠️ *Please respond only if you’re genuinely interested. Let’s grow together!* 🌟
Activate to view larger image,
Activate to view larger image,
#HiringNow #JobOpportunity #JoinOurTeam #TechJobs #RemoteWork`,
  },
  {
    name: "David Okonkwo",
    role: "Senior Software Engineer | Open Source Contributor",
    time: "5h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif")
    ],
    reactionImg: ["like", "insight", "celebrate"],
    likes: 892,
    comments: [
      {
        user: "Priya Sharma",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Clean code is a game changer! We just completed a major refactoring project and the improvement in our CI/CD pipeline is night and day. What used to take 30 minutes now takes 8. The best part? New developers can onboard so much faster because the codebase actually makes sense now. Technical debt is real and it compounds just like financial debt. Pay it down early and often!"
      },
      {
        user: "Alex Thompson",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "45 minutes to 12 minutes is insane! What were the main issues you found during refactoring? I'm about to tackle a similar project and would love to know what to look out for."
      },
    ],
    repost: 156,
    title: "Why Clean Code Matters More Than Ever",
    content: `A Cleaner Way to Handle Dark Mode in CSS 🌗

(Without JS)

So, here's the thing:

Instead of writing massive media queries and repeating your variables twice...

Modern CSS lets you handle dark mode directly inside your variables!

🔥 The Modern Way:

:root {
 color-scheme: light dark;
 --bg-color: light-dark(white, black);
 --text-color: light-dark(black, white);
}

Let’s break it down:

✅ color-scheme: light dark;

This is the "master switch." It tells the browser your site officially supports both modes. 

Important: The light-dark() function will NOT work unless you include this line! It also automatically styles scrollbars and form inputs to match the theme.

✅ light-dark() function

This is the real star!

It takes two arguments: light-dark(value-for-light, value-for-dark).

--text-color: light-dark(black, white);

No more @media (prefers-color-scheme) blocks cluttering up your file. Just one clean line, and the browser instantly picks the right color based on the user's system settings.

Browser Support: It's supported in all the major browsers, with a global support of 88%

Let me know what do you think about it.

PS: If you want to learn 100+ modern CSS features, get a FREE full list here: https://lnkd.in/gwKg5swS`,
  },
  {
    name: "Amanda Foster",
    role: "Marketing Director | Brand Strategist | Growth Hacker",
    time: "1d",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "love", "insight"],
    likes: 2134,
    comments: [
      {
        user: "James Wilson",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "The authenticity piece is crucial. Consumers can spot fake from a mile away. We recently pivoted our entire social strategy to focus on behind-the-scenes content and real employee stories instead of polished corporate messaging. Our engagement rate tripled in just two months. People want to connect with real humans, not faceless brands. The days of perfectly curated feeds are over—authenticity is the new currency in marketing."
      },
      {
        user: "Lisa Nguyen",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "We implemented a similar strategy and saw a 40% increase in engagement! Community-first approach is definitely the way forward."
      },
      {
        user: "Carlos Martinez",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "2M impressions on a modest budget is impressive! Can you share what platforms worked best for you?"
      },
    ],
    repost: 298,
    title: "3 Marketing Lessons from Our Latest Campaign",
    content: "Our recent campaign reached 2M impressions with a modest budget. Here's what worked: 1) Authenticity over perfection, 2) Community engagement before promotion, 3) Data-driven creativity. Marketing in 2026 is about building genuine connections, not just broadcasting messages. What's your biggest marketing win this year?",
  },
  {
    name: "Dr. Emily Chen",
    role: "Data Scientist | AI/ML Researcher | Analytics Lead",
    time: "3h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "insight", "support"],
    likes: 1567,
    comments: [
      {
        user: "Robert Kim",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "This is brilliant advice! I've been struggling to communicate the value of our ML models to the exec team. They keep asking about precision and recall when what they really care about is ROI and customer impact. Your point about translating technical work into business outcomes is spot on. I'm going to completely revamp my next presentation to focus on the 'so what' rather than the 'how'. Do you have any templates or frameworks you use for these types of stakeholder presentations?"
      },
      {
        user: "Aisha Patel",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Exactly what I've been trying to explain to stakeholders! They don't need to understand the algorithm, they need to understand the impact."
      },
    ],
    repost: 203,
    title: "Making Data Science Accessible to Non-Technical Stakeholders",
    content: "Just wrapped up a presentation for non-technical stakeholders. The key? Stop talking about algorithms and start talking about outcomes. People don't care about your Random Forest model—they care about the 15% increase in customer retention it predicts. Translate your technical work into business impact.",
  },
  {
    name: "Marcus Johnson",
    role: "UX/UI Designer | Design Systems Architect | Accessibility Advocate",
    time: "7h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "love", "celebrate"],
    likes: 3421,
    comments: [
      {
        user: "Jennifer Park",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Accessibility should NEVER be an afterthought! I can't stress this enough. We recently had a user reach out to thank us for making our app usable with a screen reader. Turns out she's been a customer for 2 years but could barely use half the features until we fixed the accessibility issues. The emotional impact of that conversation was profound. We're not just building features—we're building experiences that should be available to everyone. The business case is clear, but the human case is even stronger."
      },
      {
        user: "Maria Santos",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "28% increase across ALL users is amazing! We're planning our first accessibility audit next month. Any tips on where to start?"
      },
      {
        user: "David Lee",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "This is so important. Accessibility benefits everyone—better contrast helps people using phones in sunlight, clear navigation helps people in a hurry, etc."
      },
    ],
    repost: 412,
    title: "Designing for Accessibility Means Designing for Everyone",
    content: "Completed an accessibility audit that revealed 23 critical issues in our flagship product. The fix took 2 weeks. The impact? A 28% increase in user satisfaction across ALL users, not just those with disabilities. Good design is inclusive design. When you design for accessibility, everyone benefits.",
  },
  {
    name: "Thomas Anderson",
    role: "VP of Sales | B2B SaaS | Revenue Growth Strategist",
    time: "12h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "support", "insight"],
    likes: 1876,
    comments: [
      {
        user: "Sophie Turner",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "The 40 minutes of questions, 5 minutes of pitching ratio is pure gold! So many sales reps (including my younger self) fall into the trap of talking too much. I remember early in my career, I'd walk into meetings with a 30-slide deck ready to go. My close rate was terrible. Now I bring maybe 5 slides and spend most of the time asking questions and really listening. The difference is night and day. People buy from people who understand them, not from people who talk at them."
      },
      {
        user: "Rachel Green",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "This changed my entire approach to sales. Active listening is truly a superpower that most people overlook."
      },
    ],
    repost: 267,
    title: "The One Sales Skill That Changed Everything for Me",
    content: "After 15 years in sales, I've learned that listening beats talking every single time. Last month, I closed our biggest deal by asking questions for 40 minutes and pitching for 5. Your prospect doesn't want to hear about your product—they want to be heard. Master the art of active listening, and watch your close rate soar.",
  },
  {
    name: "Fatima Al-Hassan",
    role: "Cybersecurity Analyst | Ethical Hacker | Security Consultant",
    time: "4h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "insight", "support"],
    likes: 2891,
    comments: [
      {
        user: "Marcus Davis",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "We just implemented MFA company-wide last month after a close call with a phishing attempt. Should have done it years ago! The resistance from employees was real at first, but once we showed them how easy it is with authenticator apps, adoption went smoothly. Security isn't just an IT problem—it's everyone's responsibility. One weak password can be the entry point for a massive breach. Invest in security training and make it part of your culture, not just a quarterly compliance checkbox."
      },
      {
        user: "Anna Kowalski",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "The password manager recommendation is something I always share with friends and family. It's such an easy win for security."
      },
      {
        user: "Chen Wei",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "60% password reuse is scary but not surprising. We see this all the time. What password manager do you recommend for enterprise use?"
      },
    ],
    repost: 534,
    title: "Your Company's Security is Only as Strong as Your Weakest Password",
    content: "Conducted a security audit this week. 60% of employees were reusing passwords across platforms. One compromised account could have exposed our entire infrastructure. Here's what every organization needs: 1) Mandatory MFA, 2) Password managers for all staff, 3) Regular security training. Don't wait for a breach to take security seriously.",
  },
  {
    name: "Kevin Mburu",
    role: "Founder & CEO | Startup Advisor | Tech Entrepreneur",
    time: "6h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "support", "love"],
    likes: 4567,
    comments: [
      {
        user: "Laura Martinez",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Failure is just expensive feedback! I love this perspective. Our first product failed spectacularly after 18 months of development. We built something nobody wanted because we were too in love with our solution to actually validate the problem. It was devastating at the time, but looking back, those lessons were invaluable. We learned to talk to customers BEFORE writing a single line of code. We learned to test assumptions quickly and cheaply. We learned that ego has no place in entrepreneurship. Now our second venture is thriving because we're building what people actually need."
      },
      {
        user: "Ahmed Hassan",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Our pivot was the best decision we ever made. Sometimes you have to let go of the original vision to find the right path."
      },
      {
        user: "Samantha Park",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "This is so inspiring! Currently in the middle of a difficult pivot and needed to hear this. Thank you for sharing your story."
      },
    ],
    repost: 678,
    title: "Why Our First Startup Failed (And What We Learned)",
    content: "9 months ago, we shut down our first product. It hurt. But that 'failure' taught us more than any success could have. We learned to validate before building, to listen to customer pain points, and to pivot without ego. Today, we're launching our second product with pre-orders already exceeding our first year targets. Embrace failure—it's expensive education.",
  },
  {
    name: "Nina Ivanova",
    role: "Chief People Officer | HR Business Partner | Talent Development",
    time: "8h",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "love", "support"],
    likes: 3298,
    comments: [
      {
        user: "Chris Taylor",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Employee well-being directly impacts productivity and this data proves it! We surveyed our team last quarter and the results were clear: people don't want fancy offices or free snacks—they want flexibility, they want to be treated like adults, and they want their mental health to be taken seriously. We've since implemented flexible working hours, mental health days (no questions asked), and quarterly well-being check-ins. Our retention has improved by 35% and productivity is up 22%. Taking care of people isn't just the right thing to do—it's good business."
      },
      {
        user: "Yuki Tanaka",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Flexibility and well-being over ping-pong tables! We implemented 4-day work weeks and the results have been incredible."
      },
      {
        user: "Daniel Torres",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "500+ employee survey is substantial research! Would love to see more details on the findings if you're able to share."
      },
    ],
    repost: 445,
    title: "The Future of Work is Human-Centered",
    content: "After surveying 500+ employees across various industries, one thing became clear: flexibility and well-being trump perks and ping-pong tables. Companies that prioritize mental health, work-life balance, and genuine employee development will win the talent war. It's not about where people work—it's about how they feel while working.",
  },
  {
    name: "Rajesh Patel",
    role: "Full Stack Developer | React & Node.js Specialist | Open Source",
    time: "2d",
    profileImg: require("../../assets/images/Posts/Utsav_DP.jpg"),
    image: [
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
      require("../../assets/images/Posts/Utsav.gif"),
    ],
    reactionImg: ["like", "celebrate", "insight"],
    likes: 1923,
    comments: [
      {
        user: "Isabella Romano",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "State management has always been a hot topic in React! We recently migrated from Redux to Zustand for our main app and the developer experience improved dramatically. Less boilerplate, easier to understand, and the bundle size decreased by 40%. That said, I think the 'best' solution really depends on your use case. Small apps might not need any library at all—Context + Hooks work great. Large apps with complex state might benefit from something more robust. The key is understanding the trade-offs and choosing what fits your specific needs, not just following trends."
      },
      {
        user: "Mohammad Ali",
        userImg: require("../../assets/images/Posts/Theodore.jpg"),
        comment: "Great breakdown! I've been using Context API for simpler projects and Redux Toolkit for complex ones. Works perfectly."
      },
    ],
    repost: 312,
    title: "React State Management in 2026: What Actually Works",
    content: "After building 20+ production React apps, here's my take on state management: Context API for simple state, Zustand for medium complexity, and Redux Toolkit for enterprise apps. Stop over-engineering. Use the simplest solution that solves your problem. Your team will thank you.",
  },
];
