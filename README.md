# Dreams Abroad Navigator

Dreams Abroad Solution



Website Design & Development Instructions 

 

১. হেডার (Header) 

উপরের সোশ্যাল মিডিয়া আইকন (Facebook, LinkedIn ইত্যাদি) সরাতে হবে — শুধু ফুটারে থাকবে 

হটলাইন নাম্বার: শুধু যেটার শেষে 99 আছে সেই নাম্বারটা রাখতে হবে, বাকিগুলো বাদ 

নতুন একটা প্রফেশনাল ওয়েব মেইল (যেমন info@dreamsabroadsolution.com) বানিয়ে সেটা বসাতে হবে — এই মেইল দিয়ে ইউজাররা সরাসরি যোগাযোগ করতে পারবে 

অফিস শিডিউল লাইন (Saturday-Thursday 10 AM - 7 PM) সরিয়ে ওই জায়গায় 'Book Appointment' বাটন বসবে 

মেনুতে সর্বোচ্চ ৫-৬টা আইটেম রাখতে হবে: Home, About, Study Destinations (dropdown), Services (dropdown), Blog, Contact 

লোগোর পাশে হেডার transparent/sticky হবে — স্ক্রল করলে সাদা ব্যাকগ্রাউন্ডসহ ছোট হয়ে উপরে আটকে থাকবে (sticky header), যাতে যেকোনো জায়গা থেকে মেনু ও Book Appointment বাটনে পৌঁছানো যায় 

 

২. Book Appointment ফিচার 

হেডারে 'Book Appointment' বাটনে ক্লিক করলে একটা পপআপ মডাল (modal) ওপেন হবে — আলাদা পেজে নেওয়ার দরকার নেই, এতে ইউজার দ্রুত কাজ সারতে পারবে এবং ড্রপ-অফ কম হবে। মডালে থাকবে: 

নাম, ইমেইল, ফোন নাম্বার (WhatsApp নম্বরও ব্যবহার করা যায় উল্লেখসহ) 

কোন বিষয়ে অ্যাপয়েন্টমেন্ট — dropdown (Study Visa / Work Visa / University Admission / General Consultation) 

আগ্রহের দেশ — dropdown (Malaysia, Malta, Cyprus, USA, UK, Canada) 

ক্যালেন্ডার পিকার — তারিখ ও সময় স্লট সিলেক্ট করার জন্য (flatpickr বা সমমানের lightweight JS লাইব্রেরি ব্যবহার করা যেতে পারে) 

Submit করলে confirmation message দেখাবে এবং রিকোয়েস্টটা ইমেইলে ও ব্যাকএন্ড অ্যাডমিন প্যানেলে জমা হবে 

 

৩. Study Destinations সেকশন 

সিরিয়াল: Malaysia → Malta → Cyprus → USA → UK → Canada 

ডিজাইন আইডিয়া: ৬টা দেশ একটা গ্রিডে (৩x২ বা ৬-ইন-এ-রো ডেস্কটপে, মোবাইলে ২ কলামে) কার্ড আকারে দেখানো হবে। প্রতিটা কার্ডে থাকবে: 

দেশের পতাকা আইকন বা একটা প্রতিনিধিত্বমূলক ল্যান্ডমার্ক ছবি (যেমন Malaysia-তে Petronas Tower, UK-তে Big Ben) 

দেশের নাম + একলাইন ট্যাগলাইন (যেমন 'Malaysia — Affordable Quality Education') 

হোভার করলে কার্ড একটু উপরে উঠবে (hover lift effect) এবং একটা হালকা শ্যাডো পড়বে — এতে ইন্টারঅ্যাক্টিভ মনে হবে 

ক্লিক করলে সংশ্লিষ্ট দেশের পেজে নিয়ে যাবে 

নোট: এই ওয়েবসাইট শুধুমাত্র মালয়েশিয়া-কেন্দ্রিক নয় — Dreams Abroad Solution একাধিক দেশ নিয়ে কাজ করবে, তাই কোথাও 'Malaysia-based' এই ধরনের লেখা বা ব্র্যান্ডিং রাখা যাবে না 

 

 

৪. হিরো ব্যানার (Homepage) — ইউনিক ডিজাইন স্পেসিফিকেশন 

সাধারণ এডুকেশন কনসালটেন্সি সাইটগুলোতে একটানা স্লাইডার ব্যানার ব্যবহার হয় (একই ফরম্যাট সবখানে দেখা যায়) — সেই জেনেরিক স্লাইডার স্টাইল এড়িয়ে নিচের ডিজাইন অনুসরণ করতে হবে। এটি গবেষণা করে ঠিক করা একটি আধুনিক, ২০২৬ সালের কনসালটেন্সি ও সার্ভিস ব্র্যান্ডদের ট্রেন্ড অনুযায়ী ডিজাইন। 

৪.১ লেআউট 

Split-screen লেআউট: বাম পাশে (৫৫%) টেক্সট ও CTA, ডান পাশে (৪৫%) ভিজ্যুয়াল — স্লাইডার নয়, একটাই স্থির, শক্তিশালী কম্পোজিশন 

স্লাইডিং ব্যানারের বদলে static hero ব্যবহার করতে হবে — ২০২৬ সালের ডিজাইন রিসার্চ অনুযায়ী স্লাইডার ব্যানারের যুগ কার্যত শেষ, কারণ এটি লোডিং স্লো করে এবং প্রথম মেসেজটা স্পষ্টভাবে পৌঁছায় না 

৪.২ ভিজ্যুয়াল 

ডান পাশে একটা হালকা floating card/collage ব্যবহার করতে হবে — মূল ছবির উপর ছোট ২-৩টা ভাসমান কার্ড (যেমন: '৯৮% Visa Success Rate', 'student পড়ছে এমন ছবি', '৬টি দেশের পতাকা স্ট্রিপ') 

ছবি: একজন আত্মবিশ্বাসী বাংলাদেশি/এশিয়ান শিক্ষার্থীর high-resolution ছবি (ব্যাগ কাঁধে, ক্যাম্পাসের মতো পরিবেশে), CTA বাটনের দিকে তাকানো বা ইশারা করা ভঙ্গিতে — এটি subconscious ভাবে ইউজারের চোখ CTA-এর দিকে নিয়ে যায় 

ব্যাকগ্রাউন্ডে subtle geometric shape বা gradient blob (নীল-হলুদ টোনে) থাকবে, একদম ফ্ল্যাট সাদা ব্যাকগ্রাউন্ড নয় 

৪.৩ টাইপোগ্রাফি ও কনটেন্ট 

বড়, কনফিডেন্ট হেডলাইন (৪৮-৬০px) — যেমন: 'Your Future Beyond Borders Starts Here' বা 'Where Dreams Find Their Destination' 

হেডলাইনের একটা শব্দ বা অংশ অ্যাকসেন্ট কালারে (হলুদ/কমলা) হাইলাইট করতে হবে — টাইপোগ্রাফিকে ডিজাইন এলিমেন্ট হিসেবে ব্যবহার, শুধু লেখা নয় 

সাব-টেক্সট ছোট ও স্পষ্ট: এক লাইনে মূল প্রতিশ্রুতি (university admission + visa + relocation — সব এক জায়গায়) 

৪.৪ বাটন (CTA) 

প্রাইমারি বাটন: 'Book Free Consultation' — সলিড অ্যাকসেন্ট কালার (যেমন কমলা/লাল), rounded-pill shape 

সেকেন্ডারি বাটন: 'Explore Destinations' — outline/ghost style বাটন (শুধু বর্ডার, ব্যাকগ্রাউন্ড transparent) — ক্লিক করলে Study Destinations সেকশনে স্মুথ স্ক্রল করবে 

দুটো বাটন পাশাপাশি, প্রাইমারিটা বেশি প্রমিনেন্ট 

৪.৫ মাইক্রো-এলিমেন্ট (Trust Signals) 

হেডলাইনের নিচে একটা ছোট horizontal trust strip: '৬টি দেশ | ৫০০+ সফল শিক্ষার্থী | ৯৮% ভিসা সাফল্য' — আইকনসহ 

Animation: হিরো সেকশন লোড হওয়ার সময় টেক্সট ও ছবি হালকা fade-in/slide-up অ্যানিমেশনে আসবে (subtle, এক সেকেন্ডের কম) — পেজটাকে প্রাণবন্ত মনে হবে কিন্তু ভারী মনে হবে না 

 

 

৫. দেশভিত্তিক পেজ (Country Pages) 

Study Destination বাটনে ক্লিক করলে নিচের স্ট্রাকচার অনুযায়ী পেজ ওপেন হবে: 

সবার উপরে: ছোট hero banner — দেশের নাম + একলাইন ট্যাগলাইন, ব্যাকগ্রাউন্ডে সেই দেশের ছবি 

তারপর: ওই দেশের ইউনিভার্সিটিগুলোর নাম/লোগো একটা horizontal auto-scrolling slider — একটার পর একটা স্বয়ংক্রিয়ভাবে চলতে থাকবে (infinite loop) 

তারপর: একটা বড় About সেকশন — দেশ সম্পর্কে বিস্তারিত লেখা (কেন এই দেশে পড়বে/কাজ করবে, জীবনযাত্রা, সুযোগ-সুবিধা) 

তারপর: 'Why Choose [Country Name]' — ৩-৪টা পয়েন্ট আইকনসহ (যেমন: Affordable Tuition, Easy Visa Process, Post-Study Work Opportunity, Quality Education) 

সবার নিচে: 'Apply Now' বাটন — ক্লিক করলে ফর্ম (নাম, ইমেইল, মোবাইল, মেসেজ) — Submit করলে ইমেইল ও ব্যাকএন্ডে জমা হবে 

এই স্ট্রাকচার সব দেশের পেজে প্রযোজ্য (Apply Now ফর্মসহ) 

বিশেষ নোট: Malaysia পেজটি একটি নির্দিষ্ট কম্পিটিটর সাইটের পেজ রেফারেন্স করে হুবহু কপি করে বানাতে হবে (ইউনিভার্সিটি ও কোর্স তথ্যসহ) — রেফারেন্স লিংক আলাদাভাবে দেওয়া হবে। 

 

৬. Testimonials (ফুটারের ঠিক উপরে) 

স্টুডেন্টদের ভিডিও টেস্টিমোনিয়াল (YouTube embed) horizontal slider আকারে — ইউজার একটার পর একটা দেখতে/স্ক্রল করতে পারবে 

প্রতিটা কার্ডে: ভিডিও থাম্বনেইল + স্টুডেন্টের নাম + কোন দেশে গেছে (যেমন: 'Rafiq Ahmed — Studying in Malaysia') 

 

৭. অতিরিক্ত সেকশন (ওয়েবসাইট সম্পূর্ণ করার জন্য প্রয়োজনীয়) 

client এর instruction-এ উল্লেখ না থাকলেও একটা পূর্ণাঙ্গ প্রফেশনাল কনসালটেন্সি সাইটে নিচের সেকশনগুলো না থাকলে সাইট অসম্পূর্ণ ও কম বিশ্বাসযোগ্য মনে হবে। তাই হোমপেজে এগুলো যোগ করতে হবে: 

৭.১ Stats / Counter সেকশন 

৫০০+ সফল শিক্ষার্থী, ৬+ দেশ, ৯৮% ভিসা সাফল্য, ৫+ বছরের অভিজ্ঞতা — সংখ্যাগুলো scroll করলে animate (count-up) হবে 

৭.২ Why Choose Us 

৪টা আইকন কার্ড: Free Consultation, Expert Counselors, End-to-End Visa Support, Pre-Departure Assistance 

৭.৩ আমাদের সেবা (Services) — সারসংক্ষেপ কার্ড 

University Admission, Visa Processing, Scholarship Guidance, Document/SOP Support, Pre-Departure Support — প্রতিটার আলাদা ছোট পেজও থাকবে 

৭.৪ Process / How It Works 

৪-৫ ধাপের একটা visual timeline: Free Consultation → University Selection → Document & Visa Processing → Pre-Departure → Fly to Your Destination — এটা ইউজারকে পুরো যাত্রাটা এক নজরে বোঝাবে এবং বিশ্বাসযোগ্যতা বাড়ায় 

৭.৫ পার্টনার ইউনিভার্সিটি লোগো স্ট্রিপ 

হোমপেজে একটা auto-scrolling লোগো স্ট্রিপ — সব দেশের পার্টনার ইউনিভার্সিটির লোগো একসাথে 

৭.৬ ব্লগ সেকশন 

সর্বশেষ ৩টা ব্লগ পোস্টের কার্ড — SEO ও বিশ্বাসযোগ্যতার জন্য গুরুত্বপূর্ণ (বিস্তারিত ৯ নং সেকশনে) 

৭.৭ FAQ সেকশন 

Accordion স্টাইলে ৫-৬টা কমন প্রশ্ন (যেমন: 'ভিসা প্রসেস হতে কতদিন লাগে?', 'কোন কোন ডকুমেন্ট লাগবে?') — এটা SEO-তেও সাহায্য করে (FAQ schema) 

৭.৮ Final CTA ব্যানার 

ফুটারের ঠিক আগে একটা ফুল-উইডথ ব্যানার: 'Ready to Start Your Journey?' + Book Appointment বাটন 

 

 

৮. ফুটার (Footer) 

লোগো + সংক্ষিপ্ত পরিচিতি 

Quick Links: Home, About, Services, Destinations, Blog, Contact 

Study Destinations: ৬টা দেশের লিঙ্ক 

যোগাযোগ তথ্য: ঠিকানা, হটলাইন (99 দিয়ে শেষ হওয়া নাম্বার), নতুন প্রফেশনাল ইমেইল 

সোশ্যাল মিডিয়া আইকন (Facebook, Instagram, YouTube, LinkedIn, WhatsApp) 

Newsletter সাবস্ক্রাইব বক্স (ঐচ্ছিক কিন্তু ভালো — ইমেইল লিড সংগ্রহের জন্য) 

কপিরাইট লাইন 

 

৯. SEO নির্দেশিকা 

client কে competitor সাইট দেখে SEO আইডিয়া আনতে বলা হয়েছিল — সেটা রিসার্চ করে নিচের চেকলিস্ট তৈরি করা হয়েছে। ডেভেলপারকে এই পয়েন্টগুলো implement করতে হবে: 

৯.১ টেকনিক্যাল SEO 

HTTPS (SSL) থাকতে হবে 

মোবাইল-ফ্রেন্ডলি ও fast-loading (ছবি WebP ফরম্যাটে কমপ্রেস করতে হবে) 

প্রতিটা পেজের নিজস্ব unique title tag ও meta description থাকবে 

Sitemap.xml ও robots.txt সেটআপ করতে হবে 

৯.২ স্ট্রাকচার্ড ডেটা (Schema Markup) 

হোমপেজে Organization schema — নাম, লোগো, যোগাযোগ তথ্য, সোশ্যাল লিঙ্কসহ 

LocalBusiness schema — NAP (Name, Address, Phone) তথ্যসহ, Google-এ যেন সঠিকভাবে দেখায় 

FAQ schema — FAQ সেকশনে যোগ করতে হবে, এতে Google search result-এ FAQ rich snippet দেখাতে পারে 

BreadcrumbList schema — দেশভিত্তিক ও সার্ভিস পেজে breadcrumb দেখানোর জন্য 

৯.৩ পেজ স্ট্রাকচার ও কন্টেন্ট 

প্রতিটা দেশের জন্য আলাদা, ইউনিক পেজ (যেমন 'Study in Malaysia', 'Study in UK') — কন্টেন্ট কপি-পেস্ট/ডুপ্লিকেট না হয়ে প্রতিটাতে নিজস্ব তথ্য থাকতে হবে 

প্রতিটা সার্ভিসের (Visa Processing, University Admission ইত্যাদি) আলাদা পেজ — প্রতিটা নির্দিষ্ট keyword টার্গেট করে 

হেডিং স্ট্রাকচার ঠিকভাবে মানতে হবে: প্রতি পেজে একটাই H1, এরপর H2/H3 ক্রমান্বয়ে 

ইন্টারনাল লিংকিং: ব্লগ পোস্ট থেকে সংশ্লিষ্ট সার্ভিস/দেশের পেজে লিংক দিতে হবে 

৯.৪ Google Business Profile 

Google Business Profile তৈরি ও সম্পূর্ণ করতে হবে (ক্যাটাগরি, ছবি, ঠিকানা, কাজের সময়, সার্ভিস তালিকা) — ওয়েবসাইটের NAP তথ্যের সাথে এটা হুবহু মিলতে হবে 

৯.৫ ব্লগ কন্টেন্ট স্ট্র্যাটেজি 

নিয়মিত ব্লগ পোস্ট: ভিসা গাইড, ইউনিভার্সিটি রিভিউ, জীবনযাত্রার খরচ, স্কলারশিপ আপডেট — প্রতিটা একটা নির্দিষ্ট সার্চ ইনটেন্ট (যেমন 'Malaysia student visa requirements') টার্গেট করে লেখা 

প্রতিটা পোস্টে একটা স্পষ্ট CTA (Book Appointment বা সংশ্লিষ্ট দেশের পেজের লিংক) থাকবে 

 

১০. WhatsApp ফ্লোটিং বাটন 

পুরো ওয়েবসাইটে (সব পেজে) ডানদিকে নিচে ভাসমান WhatsApp আইকন বাটন থাকবে 

ক্লিক করলে সরাসরি নির্দিষ্ট WhatsApp নাম্বারে চ্যাট ওপেন হবে (pre-filled message সহ, যেমন: 'Hi, I want to know more about studying abroad') 

 

১১. ডেভেলপমেন্ট নোট 

সাইটটি Laravel-এ তৈরি হচ্ছে — উপরের সব ফিচার (Book Appointment ফর্ম, Apply Now ফর্ম, ব্যাকএন্ড থেকে সাবমিশন দেখা) Laravel admin panel-এর মাধ্যমে ম্যানেজ করা যাবে এভাবে সেটআপ করতে হবে 

সব ফর্ম সাবমিশন ইমেইল নোটিফিকেশন + ব্যাকএন্ড ডাটাবেজ — দুই জায়গাতেই সংরক্ষিত হবে

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://dreamsabroad.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/aecba64a-56ac-4876-b078-0876f02f5dd5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
