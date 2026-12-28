import type { BlogPost } from "./blog-posts";

export const pestPost: BlogPost = {
  slug: "food-plant-door-pest-exclusion",
  category: "Buying Guides",
  date: "December 28, 2026",
  dateISO: "2026-12-28",
  readTime: "3 min read",
  title: "Food Plant Door Pest Exclusion at Receiving Docks",
  excerpt: "Check threshold gaps, trailer interfaces and traffic patterns before specifying industrial doors for pest control at food receiving docks.",
  keywords: ["food plant door pest exclusion", "loading dock pest control", "food warehouse door seals"],
  image: "/images/blog/receiving-bays.webp",
  imageAlt: "Row of yellow doors at separate loading bays beneath a canopy",
  intro: "A receiving door can close firmly against the floor and still leave a food plant exposed for most of a delivery. Walk the route from the yard to ingredient storage during a real unloading cycle. Record where the barrier changes as the trailer arrives, the door opens and the last pallet leaves.",
  quickQuestion: "Which door should a food plant upgrade first?",
  quickAnswer: "Start where the exposure occurs. A gap under a closed door calls for a threshold and seal review. An opening beside a parked trailer calls for a dock interface check. If pallets queue across an internal doorway, review staging and activation before specifying a faster curtain.",
  quickFacts: [["Idle bay", "Bottom corners"], ["Unloading", "Trailer perimeter"], ["Transfer", "Pallet queues"], ["Sign-off", "Repeat observation"]],
  leadImage: "/images/blog/receiving-threshold.webp",
  leadImageAlt: "Closed silver slatted door with a separate blue personnel entrance alongside",
  leadImageCaption: "Include the adjacent personnel entrance in the survey. It can stay in use while the freight door is closed.",
  sections: [
    {heading: "What the SQF transition means for a door review", paragraphs: [
      "SQFI lists January 1, 2027 as the earliest possible start for Edition 10 audits, subject to benchmarking progress. Ask your certification body which edition applies to your next audit before writing a supplier specification.",
      "Pest exclusion already features in the SQF Food Manufacturing Edition 9 code. Section 11.1.5 distinguishes personnel entrances from openings such as overhead dock doors. Separately, US plants covered by 21 CFR 117.20(b)(7) must provide screening or other adequate pest protection where necessary. Neither reference establishes that a particular door model will pass a site audit."
    ]},
    {heading: "Follow one delivery through the building", paragraphs: [
      "Consider a flour delivery. The dock door stays open while a receiver checks paperwork. A second pallet waits in the internal opening because the staging lane is full. Replacing the internal door alone leaves both waiting periods unchanged.",
      "Log when each opening is clear and when it actually closes. Record the trailer type and the reason for each delay. Compare a busy shift with a quiet one before assigning the problem to the door."
    ], table: {caption: "Receiving survey by operating state", headers: ["State", "Look for", "Request"], rows: [
      ["Bay empty", "Daylight near a bottom corner", "Floor profile and seal detail"],
      ["Truck docked", "Gaps around rear hinges or bumpers", "Shelter fit across the fleet"],
      ["Goods moving", "Curtain held open by staged loads", "Traffic and detection layout"],
      ["Truck gone", "Door left open for the next arrival", "Named closure responsibility"]
    ]}},
    {heading: "Match each door to the exposure", paragraphs: [
      "At an exterior bay that stays closed between deliveries, compare an industrial sectional door with a rigid high-speed spiral door. Ask for a drawing of the bottom seal where it meets the side guides. For frequent vehicle movements, check spiral track space and duty requirements against the actual traffic log.",
      "Inside the building, a PVC rapid door can separate receiving from storage. Where carts frequently disturb the curtain edge, ask how a zipper door retains the edge and how staff can identify an incomplete return to the guide. Confirm recovery limits for the proposed configuration.",
      "Keep the protective devices in the review. Have the installer assess detection coverage with representative traffic before changing any closing sequence."
    ], image: "/images/blog/receiving-corridor.webp", imageAlt: "Blue flexible door with a vision panel beside a marked indoor passage", imageCaption: "Mark the waiting position for the next load on the floor plan so the team can check whether it overlaps the doorway."},
    {heading: "Agree on evidence before placing the order", paragraphs: [
      "Ask the supplier for a section drawing, replaceable seal references and cleaning instructions. Ask the site team to document floor repairs and the dock equipment supplier to review trailer contact. Compare the same views after installation and during a delivery.",
      "The food safety team should review pest monitoring records alongside those observations. A photograph can show a corner gap. It cannot establish the source of pest activity or the effectiveness of the whole control program."
    ]},
    {heading: "Send SEPPES a receiving bay brief", paragraphs: [
      "Include the project country, opening dimensions, quantity, trailer range, traffic peaks and cleaning conditions. Attach a closed-door photograph from inside, a side view of the occupied dock and a sketch of the first staging lane. Identify which point needs attention so SEPPES can review the door configuration and flag interfaces for the building contractor."
    ]}
  ],
  faqTitle: "Food Plant Door Questions",
  faqs: [
    ["Is there a universal allowable gap under a food warehouse door?", "The US provision cited here gives no numerical gap limit. Ask the site food safety lead to define acceptance criteria for the target pests and applicable scheme."],
    ["Can a dock shelter protect an empty bay?", "A trailer contact shelter depends on a vehicle being present. Check the closed door perimeter separately when the bay is empty."],
    ["Will a zipper door resolve an uneven threshold?", "The zipper guides retain the curtain edges. Survey the floor and bottom contact separately to determine whether the threshold needs repair."]
  ],
  relatedLinks: [
    {href: "/products/high-speed-roll-up-door", label: "PVC rapid doors"},
    {href: "/products/zipper-high-speed-door", label: "Zipper doors"},
    {href: "/products/high-speed-spiral-door", label: "Rigid spiral doors"},
    {href: "/products/industrial-sectional-door", label: "Industrial sectional doors"},
    {href: "/source/blog/loading-dock-door-air-leakage", label: "Locate dock air leaks"},
    {href: "/source/blog/high-speed-roll-up-door-food-material-access", label: "Plan ingredient access"},
    {href: "/solutions/food-beverage", label: "Food and beverage applications"},
    {href: "https://www.sqfi.com/the-sqf-code/comply-with-the-code/edition-10-faq", label: "SQFI transition FAQ"},
    {href: "https://www.sqfi.com/docs/sqfilibraries/code-documents/edition-9/code-pdfs/20227fmin_foodmanufacturing_v3-2-final-w-links.pdf#page=58", label: "SQF Food Manufacturing Edition 9"},
    {href: "https://www.law.cornell.edu/cfr/text/21/117.20", label: "US plant and grounds requirements"}
  ],
  relatedHref: "/contact", relatedLabel: "Discuss your receiving bay"
};
