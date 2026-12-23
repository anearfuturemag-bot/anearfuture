/* A NEAR FUTURE · Calendar data
   One entry per item. type: "event" or "grant".
   status: "open" (default) or "watch" (not open yet, last year's pattern shown).
   start/end/deadline are YYYY-MM-DD. Items drop off the site automatically
   the day after their end (events) or deadline (grants).
   Every item must be verified on the source page before it goes in. */
window.ANF_CALENDAR = [
  { type:"event", title:"Start Studio Showcase 2026", org:"TechTown Detroit",
    start:"2026-12-16", time:"5 PM to 9 PM", where:"WSU Industry Innovation Center, 461 Burroughs St",
    tags:["Tech","Founders"], note:"Demo day for TechTown's Start Studio tech founders.",
    url:"https://techtowndetroit.org/event/start-studio-showcase-2026/" },

  { type:"event", title:"Young Entrepreneurs: Dream It, Build It, Sell It", org:"She Dreams Inc. at Detroit Public Library",
    start:"2026-12-19", time:"12:30 PM to 2 PM", where:"Detroit Public Library Main, 5201 Woodward Ave",
    tags:["Free","Ages 12 to 18"], note:"Hands-on workshop: budgeting, pricing, marketing, then build and pitch your own business idea.",
    url:"https://www.eventbrite.com/e/young-entrepreneurs-dream-it-build-it-sell-it-tickets-2005978908916" },

  { type:"event", title:"HYPE Saturday: Creative Collective", org:"Detroit Public Library",
    start:"2026-12-19", time:"2 PM", where:"Detroit Public Library Main, 5201 Woodward Ave",
    tags:["Free","Ages 13 to 18"], note:"Monthly open studio for teens: art, music, writing and digital media.",
    url:"https://oazis.app/en/event/hype-saturday-creative-collective-detroit-2026-12-19" },

  { type:"event", title:"Detroit Community Winter Festival", org:"Avengers Youth Mentoring Organization",
    start:"2026-12-19", time:"2 PM to 6 PM", where:"Avengers Chess Park, 17124 W. Seven Mile Rd",
    tags:["Free","Youth-led"], note:"Youth-run store from 2 to 4:30 PM, plus a holiday giveaway. Online registration is full; walk-ins are served after registered families.",
    url:"https://www.eventbrite.com/e/2026-detroit-community-winter-festival-holiday-giveaway-tickets-2005823918335" },

  { type:"event", title:"Kresge Fellowship Q&A (virtual)", org:"Kresge Arts in Detroit",
    start:"2027-01-07", time:"5:30 PM to 6:30 PM", where:"Online (Zoom)",
    tags:["Free","Artists"], note:"Last live Q&A before the $50,000 fellowship deadline. Not recorded.",
    url:"https://kresgeartsindetroit.org/apply/" },

  { type:"event", title:"Detroit Auto Show", org:"Detroit Auto Show",
    start:"2027-01-16", end:"2027-01-24", where:"Huntington Place, 1 Washington Blvd",
    tags:["Ticketed"], note:"Public show days. Racing Day with the Detroit Grand Prix is Tuesday, Jan 19.",
    url:"https://detroitautoshow.com/" },

  { type:"event", title:"MLK Day at The Wright", org:"Charles H. Wright Museum of African American History",
    start:"2027-01-18", time:"10 AM to 5 PM", where:"The Wright Museum, 315 East Warren Ave",
    tags:["Free","Families"], note:"Free admission and free events all day, including a family cycling ride with Tour de Troit at 11 AM (registration required). The ticketed prayer breakfast features Dr. Angela Davis.",
    url:"https://www.thewright.org/mlk" },

  { type:"event", title:"Building a Resilient Business", org:"TechTown Detroit",
    start:"2027-01-25", time:"11:30 AM to 1 PM", where:"Huron Charter Township Office, 22950 Huron River Dr, New Boston",
    tags:["Founders","Workshop"], note:"In-person workshop: assess your business's weak points and leave with a personal resiliency plan.",
    url:"https://techtowndetroit.org/event/building-a-resilient-business-huron-twp/" },

  { type:"grant", title:"Kresge Artist Fellowships", org:"Kresge Arts in Detroit",
    deadline:"2027-01-14", amount:"$50,000 fellowships · $5,000 Gilda Awards",
    who:"Literary and visual artists, 18+, living in Wayne, Oakland or Macomb county for the past two years. Current degree students are not eligible.",
    tags:["Artists","No strings"], url:"https://kresgeartsindetroit.org/apply/" },

  { type:"grant", title:"Coney Youth Arts Education Grants", org:"Children's Foundation of Michigan",
    deadline:"2027-02-04", amount:"$5,000 to $75,000",
    who:"Detroit nonprofits running youth arts programs. Full applications are by invitation after the fall inquiry round.",
    tags:["Nonprofits","Invite only"], url:"https://yourchildrensfoundation.org/announcements/new-funding-opportunity-the-coney-youth-arts-education-grants/" },

  { type:"grant", status:"watch", title:"Comerica Hatch Detroit Contest", org:"TechTown Detroit",
    amount:"Up to $100,000", expected:"2027 dates not posted yet. Last year it opened Jan 14 and closed Feb 27.",
    who:"Entrepreneurs opening a first permanent storefront in Detroit, Hamtramck or Highland Park. 18+.",
    tags:["Retail","Founders"], url:"https://hatchdetroit.com/apply" },

  { type:"grant", status:"watch", title:"Grow Detroit's Young Talent", org:"City of Detroit",
    amount:"Paid summer jobs", expected:"2027 dates not posted yet. Last year the portal opened March 13.",
    who:"Detroit residents ages 14 to 24.",
    tags:["Youth","Jobs"], url:"https://detroitmi.gov/news/detroit-youth-can-now-register-summer-jobs-mayor-sheffield-announces-opening-2026-gdyt-application" }
];
