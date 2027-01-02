/**
 * The long form of each project, shown on /projects/<slug>. Everything here
 * comes from the project itself: its code, its manual, or a post on this site.
 *
 * A shot without a `src` is a placeholder. It tells the visitor-to-be (you)
 * what belongs there, and disappears when `showPlaceholders` in site.ts is off.
 * To fill one: put the file in public/projects/screens, then add `src` and `alt`.
 */
export type Shot = {
  label: string;
  ratio: string;
  src?: string;
  alt?: string;
  kind?: "image" | "video";
  /** What to supply, e.g. the size. Only shown on a placeholder. */
  need?: string;
};

export type ShotGroup = { title: string; phone?: boolean; shots: Shot[] };

export type ProjectDetail = {
  role?: string;
  timeline?: string;
  problem: string;
  features: { title: string; text: string }[];
  flow: { title: string; steps: { title: string; text: string }[] };
  screens: ShotGroup[];
  /** Said about the sample data in the screenshots, where there is any. */
  screensNote?: string;
  notes?: { title: string; items: { title: string; text: string }[] };
};

const WIDE = "16/10";
const PHONE = "1170/2532";

const screen = (file: string, label: string, alt: string, ratio = WIDE): Shot => ({
  src: `/projects/screens/${file}.jpg`,
  label,
  alt,
  ratio,
});

export const projectDetails: Record<string, ProjectDetail> = {
  "i-peso": {
    role: "Lead programmer and developer",
    timeline: "Scope set February to March 2026, now in active development",
    problem:
      "Job matching, job fairs and government reporting at a Public Employment Service Office depend on paper and hours of manual collation. Job seekers, employers and PESO staff each need a different tool, but all three have to work from the same records.",
    features: [
      {
        title: "Skill-based matching",
        text: "Each vacancy shows a match score, broken down by skills, occupation, experience and education, so a job seeker can see why a job fits.",
      },
      {
        title: "Job map",
        text: "Vacancies are plotted around the job seeker, with the distance and match score on every listing.",
      },
      {
        title: "Applicant board",
        text: "Employers move applicants from inbox to reviewed, shortlisted, interview and hired, as a board or a table.",
      },
      {
        title: "Job fairs with a QR pass",
        text: "Job seekers register online and show a QR pass at the entrance, where staff scan it to check them in.",
      },
      {
        title: "DOLE reporting",
        text: "Statistical performance, placement and establishment reports come from records already in the system.",
      },
      {
        title: "Resume Studio and ACE",
        text: "The mobile app builds a resume from the profile, and an assistant answers questions in Pangasinan, Filipino or English.",
      },
    ],
    flow: {
      title: "From profile to hire",
      steps: [
        { title: "Build a profile", text: "The job seeker registers and completes their NSRP details and skills." },
        { title: "Find a match", text: "Recommended and nearby jobs are ranked by match score." },
        { title: "Apply", text: "The application is sent with the i-PESO profile, and its status can be followed." },
        { title: "Review and interview", text: "The employer shortlists applicants and schedules interviews." },
        { title: "Report the hire", text: "Placements are reported to PESO, ready for DOLE reporting." },
      ],
    },
    screens: [
      {
        title: "Web",
        shots: [
          screen("ipeso-job-map", "Job map for job seekers", "Job map: a list of vacancies with match scores beside a map of Pangasinan with clustered pins."),
          screen("ipeso-seeker-dashboard", "Job seeker dashboard", "Job seeker dashboard with profile strength, application counts and a list of recommended jobs."),
          screen("ipeso-applications", "Following an application", "Applications page: three applications on the left, and the status and progress of one on the right."),
          screen("ipeso-qr-pass", "Job fair QR pass", "Job fair page with event details, a QR entry pass and the employers attending."),
          screen("ipeso-employer-dashboard", "Employer dashboard", "Employer dashboard with active vacancies, interviews, an applications chart and items needing attention."),
          screen("ipeso-post-job", "Posting a job", "Second of five steps for posting a job, with suggested job fields and their confidence scores."),
          screen("ipeso-admin-dashboard", "PESO operations dashboard", "PESO staff dashboard with registered job seekers, employers, vacancies, applications and pending work."),
          screen("ipeso-analytics", "Labor analytics", "Analytics dashboard with date and location filters above applicant, employer and vacancy totals."),
        ],
      },
      {
        title: "Mobile app",
        phone: true,
        shots: [
          screen("ipeso-app-home", "Home", "Mobile home screen with profile strength, the next interview and quick actions.", PHONE),
          screen("ipeso-app-jobs", "Finding jobs", "Mobile job list with match scores, pay and distance.", PHONE),
          screen("ipeso-app-match", "Why you match", "Mobile job details with a match score broken down by skills, occupation, experience and education.", PHONE),
          screen("ipeso-app-resume", "Resume Studio", "Resume Studio with a readiness checklist above a live resume preview.", PHONE),
          screen("ipeso-app-assistant", "ACE, the assistant", "Chat with the ACE assistant, greeting the user in Filipino with suggested questions.", PHONE),
        ],
      },
    ],
    screensNote: "All names, companies and records in these screenshots are sample data.",
  },

  "barangay-calbueg-ims": {
    problem:
      "A Captain, a Treasurer and a Tanod need different things from the same records. One shared screen would show most people what they don't need, so each role signs in to a dashboard built around its own work.",
    features: [
      {
        title: "Resident and household records",
        text: "Profiles are linked to households, with a printable resident list.",
      },
      {
        title: "Document requests",
        text: "Residents request a document online. Staff verify payment, update the status and upload the finished file.",
      },
      {
        title: "Incident and blotter reports",
        text: "Residents file incidents, and officials process them from report to resolution.",
      },
      {
        title: "Health and medicine",
        text: "Health workers manage programs, medicine stock and residents' medicine requests.",
      },
      {
        title: "Finance",
        text: "Income, expenses and the budget are kept together, with transactions waiting for approval listed first.",
      },
      {
        title: "Projects and the SK",
        text: "Project progress is tracked, and the SK has its own youth profiles, fund status and proposals.",
      },
    ],
    flow: {
      title: "How a document request moves",
      steps: [
        { title: "Pending", text: "The resident picks a document and sends the request." },
        { title: "Processing", text: "Staff check the requirements and payment." },
        { title: "Ready for pickup", text: "The document is prepared, and the resident sees the new status." },
        { title: "Completed", text: "The document is released and stays in the resident's history." },
      ],
    },
    screens: [
      {
        title: "Dashboards by role",
        shots: [
          screen("ibmis-captain-dashboard", "Barangay Captain", "Captain dashboard with totals for residents, funds, requests, projects, incidents and health programs."),
          screen("ibmis-secretary", "Secretary", "Secretary dashboard with resident, fund, request and project totals above recent document requests."),
          screen("ibmis-treasurer", "Treasurer", "Treasurer dashboard with revenue, expenses and available funds, recent transactions and pending approvals."),
          screen("ibmis-health", "Health worker", "Health worker dashboard with programs, beneficiaries, scheduled activities and upcoming events."),
          screen("ibmis-kagawad", "Kagawad", "Kagawad dashboard with active projects, residents, households and priority projects."),
          screen("ibmis-sk", "Sangguniang Kabataan", "SK dashboard with youth totals, fund status, quick actions and upcoming events."),
          screen("ibmis-resident-dashboard", "Resident portal", "Resident portal with pending requests, household members, request history and community updates."),
          {
            label: "Tanod dashboard",
            ratio: WIDE,
            need: "A screenshot of the Tanod dashboard, 1600 × 1000 or larger, with sample data only.",
          },
        ],
      },
      {
        title: "Document requests",
        shots: [
          screen("ibmis-resident-documents", "Choosing a document", "Document services page for residents, listing available documents and their fees."),
          screen("ibmis-captain-request-details", "Processing a request", "A barangay clearance request with payment details beside the form staff use to update it."),
        ],
      },
    ],
    screensNote: "All names, amounts and records in these screenshots are sample data.",
  },

  "automated-event-photobooth": {
    problem:
      "A booth at a live event has one operator, a line of guests and no promise of a steady connection. It has to run a session on its own, and a dropped connection can't cost anyone their photos.",
    features: [
      {
        title: "Two screens at once",
        text: "The operator console stays on the laptop while the guest display fills the second screen or projector, sized to whatever it finds.",
      },
      {
        title: "Automatic sequence",
        text: "A countdown runs on both screens and three photos are taken without touching the camera.",
      },
      {
        title: "Branded strip",
        text: "The photos are placed on the event's artwork. Photo positions, frames and stickers are set in a JSON file.",
      },
      {
        title: "Uploads that wait",
        text: "If an upload fails, the strip joins a pending list and can be sent again when the connection is back.",
      },
      {
        title: "QR delivery",
        text: "A QR code appears beside the strip as soon as the upload lands, and stays up long enough to get a phone out.",
      },
      {
        title: "A copy for the organizers",
        text: "Finished strips can also be copied to a Google Drive folder.",
      },
    ],
    flow: {
      title: "One session, start to finish",
      steps: [
        { title: "Start", text: "The operator starts the session from the console." },
        { title: "Pose", text: "Guests follow the countdown on their own screen, three times." },
        { title: "Strip", text: "The photos are set into the event layout and shown to the guests." },
        { title: "Upload", text: "The strip is sent to the cloud, or held until the connection returns." },
        { title: "Scan", text: "Guests scan the QR code and keep the photo." },
      ],
    },
    screens: [
      {
        title: "The two screens",
        shots: [
          screen("photobooth-operator", "Operator console", "Operator console with the live camera, activity log, latest photo and a preview of the strip.", "1400/860"),
          screen("photobooth-guest", "Guest display", "Guest display counting down from three over a live view, beside the strip being filled.", "16/9"),
        ],
      },
      {
        title: "At an event",
        shots: [
          {
            label: "The booth in use",
            ratio: "3/2",
            need: "A photo of the setup at a real event, landscape. Ask anyone recognizable before posting it.",
          },
          {
            label: "Guests trying it",
            ratio: "16/9",
            kind: "video",
            need: "A 15 to 30 second clip of one full session, MP4, landscape.",
          },
        ],
      },
    ],
    screensNote: "The panther mascot stands in for guests in these screenshots.",
  },

  petsy: {
    problem:
      "A shop needs two apps: one for customers and one for whoever manages the catalogue. Building them separately means writing every product model, database call and price format twice, and watching them drift apart.",
    features: [
      { title: "Browse and search", text: "Products are grouped by pet, with best sellers, new arrivals and search." },
      { title: "Product details", text: "Each product has its own options, such as flavor and size, with a price and quantity." },
      { title: "Cart and checkout", text: "The cart takes promo codes and adds the shipping fee before checkout." },
      { title: "Admin dashboard", text: "The catalogue is managed from the same codebase, behind its own screens and permissions." },
      { title: "One image component", text: "Network, bundled and just-picked images all load and fail the same way." },
      { title: "Shared widgets", text: "Shared pieces take data and actions, and never ask who is looking at them." },
    ],
    flow: {
      title: "From browsing to order",
      steps: [
        { title: "Browse", text: "Start from a category, an offer or search." },
        { title: "Choose", text: "Pick the flavor, size and quantity." },
        { title: "Review", text: "Check the cart, apply a promo code and see the total." },
        { title: "Check out", text: "Confirm the address, shipping and payment method." },
        { title: "Track", text: "Follow the order until it arrives." },
      ],
    },
    screens: [
      {
        title: "Customer app",
        phone: true,
        shots: [
          screen("petsy-home", "Home", "Petsy home screen with a new user offer, pet categories and best sellers.", "375/812"),
          screen("petsy-search", "Search", "Search screen with popular searches and recommended products.", "375/812"),
          screen("petsy-details", "Product details", "Product page for dog food with flavor and size options.", "375/812"),
          screen("petsy-cart", "Cart", "Cart with four products, a promo code field and the total.", "375/812"),
        ],
      },
      {
        title: "Admin dashboard",
        shots: [
          { label: "Product list", ratio: WIDE, need: "A screenshot of the admin product list, with sample data only." },
          { label: "Adding a product", ratio: WIDE, need: "A screenshot of the add or edit product screen." },
        ],
      },
      {
        title: "Demo",
        shots: [
          {
            label: "Walkthrough from home to checkout",
            ratio: "16/9",
            kind: "video",
            need: "A 30 to 60 second screen recording, MP4. Use a made-up name, address and number.",
          },
        ],
      },
    ],
    notes: {
      title: "What I'd do differently",
      items: [
        {
          title: "Build the admin side first",
          text: "The admin panel needed fields the storefront's model didn't have. Starting there would have exposed them early.",
        },
        {
          title: "Settle state management early",
          text: "It grew as the app did, and some widgets ended up rebuilding more than they needed to.",
        },
        {
          title: "Design the empty states",
          text: "An empty cart or a failed order came last, yet those are the moments people are most likely to leave.",
        },
      ],
    },
  },

  captura: {
    problem:
      "Most booking apps open on a price list. Nobody books a photographer that way: they see work they want for themselves, and the price is the second question.",
    features: [
      { title: "Portfolio browsing", text: "Shoots can be opened one by one, with a way to ask for something similar." },
      { title: "Packages", text: "Photography, videography and combined packages, each with its price and what's included." },
      { title: "Custom booking", text: "Clients who don't fit a package describe what they need, step by step." },
      { title: "Contact that stays close", text: "An inquiry can be sent without booking first." },
      { title: "Profile and bookings", text: "Clients can see what they've booked and cancel a request." },
      { title: "A short splash", text: "Brief branding that sets the tone. This site's intro reuses the idea." },
    ],
    flow: {
      title: "The order of the flow",
      steps: [
        { title: "Portfolio", text: "The work makes the pitch." },
        { title: "Packages", text: "The client arrives already wanting something." },
        { title: "Booking", text: "Date, details and confirmation, kept short." },
        { title: "Contact", text: "Always there for anyone who wants to talk first." },
      ],
    },
    screens: [
      {
        title: "App screens",
        phone: true,
        shots: [
          screen("captura-home", "Home", "Captura home screen with a videography banner, shortcuts and featured packages.", "368/797"),
          screen("captura-packages", "Packages", "Package list with filters, prices, inclusions and Book Now buttons.", "360/792"),
          screen("captura-custom-booking", "Custom booking", "First step of a custom booking: photography, videography or both, with starting prices.", "6/13"),
          screen("captura-sign-in", "Sign in", "Sign-in screen with the Captura mark above email and password fields.", "6/13"),
          { label: "Portfolio", ratio: "6/13", need: "A screenshot of the portfolio tab." },
        ],
      },
      {
        title: "Demo",
        shots: [
          {
            label: "Booking a shoot",
            ratio: "16/9",
            kind: "video",
            need: "A 30 to 60 second screen recording of a booking, MP4. Use made-up contact details.",
          },
        ],
      },
    ],
    notes: {
      title: "Decisions behind it",
      items: [
        { title: "No stepper", text: "Booking takes three steps. A progress bar would make it feel like six." },
        { title: "No shadows on photos", text: "Shadows on top of photographs are noise, so the gaps do the separating." },
        { title: "Room around prices", text: "Price is where people hesitate, and a cramped layout makes that worse." },
      ],
    },
  },

  "web-dev-yee": {
    problem:
      "My design work needed one place to live, and the brief was a school project. So the site had to be hand-built, without a framework.",
    features: [
      { title: "Galleries by category", text: "Work is grouped the way people look for it, from campaign posters to logos." },
      { title: "A nameplate hero", text: "A cut-out portrait stands in front of large lettering. This site's hero grew out of it." },
      { title: "No framework", text: "The pages are written directly in HTML, CSS and JavaScript." },
    ],
    flow: {
      title: "How it's organized",
      steps: [
        { title: "Home", text: "The name, the portrait and where to go next." },
        { title: "About me", text: "Who is behind the work." },
        { title: "Gallery", text: "Every category, with its pieces." },
      ],
    },
    screens: [
      {
        title: "Pages",
        shots: [
          { label: "About page", ratio: WIDE, need: "A full browser-window screenshot, or the about.html file." },
          { label: "Gallery page", ratio: WIDE, need: "A full browser-window screenshot, or the gallery.html file." },
        ],
      },
    ],
  },
};
