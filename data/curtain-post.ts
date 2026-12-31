import type { BlogPost } from "./blog-posts";

export const curtainPost: BlogPost = {
  slug: "high-speed-door-replacement-curtain",
  category: "Buying Guides",
  date: "December 31, 2026",
  dateISO: "2026-12-31",
  readTime: "3 min read",
  title: "How to Match a High-Speed Door Replacement Curtain",
  excerpt: "Identify a PVC or zipper door curtain by its original build record, edge profile, window position and bottom assembly before ordering overseas.",
  keywords: ["high-speed door replacement curtain", "zipper door curtain replacement", "PVC roll-up door spare parts"],
  image: "/images/blog/curtain-id-line.webp",
  imageAlt: "Blue flexible doors with clear viewing panels along a production line",
  intro: "To match a high-speed door replacement curtain, start with the serial number and the drawing for the installed door. Ask the supplier to confirm the finished curtain dimensions, side edges, attachment to the roller and bottom assembly. The clear opening tells you how much space traffic has. It leaves out the material engaged in the guides and at the roller.",
  quickQuestion: "Can two doors of the same size share a spare curtain?",
  quickAnswer: "Only after the supplier checks both build records and confirms a common part reference. A change in the guide insert or bottom attachment can make two similar blue curtains incompatible. List each approved door ID against the spare before putting it into stock.",
  quickFacts: [["Identity", "Serial and revision"], ["Sides", "Edge and guide"], ["Panel", "Window datum"], ["Scope", "Included hardware"]],
  leadImage: "/images/blog/curtain-id-guide.webp",
  leadImageAlt: "Detail of a blue curtain beside a dark toothed edge and metal guide",
  leadImageCaption: "Pair a close view of the curtain edge with a full view of the same opening. Label both files with the door ID.",
  sections: [
    {heading: "Trace the curtain back to the installed door", paragraphs: [
      "Imagine a distribution center with a row of matching doors. One opening received a new guide assembly during a previous repair. The original purchase order still lists identical doors, but the maintenance record now matters as much as the order.",
      "Give each opening a local reference. Attach the manufacturer label, original order line and latest service report to that reference. If the label is unreadable, ask the supplier to trace the drawing through the project name and installation date. Flag any unresolved changes before releasing the order."
    ]},
    {heading: "Compare the edges before choosing the fabric", paragraphs: [
      "PVC describes the curtain material. A zipper describes how a curtain edge engages with its guide. A zipper door can use PVC fabric, so an order for a blue PVC sheet leaves the edge construction unspecified.",
      "For a conventional roll-up door, check the drawing for reinforcement pockets, end fittings and side seals. For a zipper door, request the matching edge and guide references plus any applicable re-entry details. A replacement curtain alone may leave a damaged guide unresolved."
    ], table: {caption: "What to request on the replacement drawing", headers: ["Feature", "Reference to confirm", "Why it matters"], rows: [
      ["Top", "Roller attachment detail", "Determines how the sheet fits the roller"],
      ["Sides", "Edge profile and guide revision", "Matches the installed guide"],
      ["Window", "Lower edge above finished floor", "Preserves the intended sightline"],
      ["Bottom", "Pocket or bar interface", "Defines which parts can be retained"]
    ]}},
    {heading: "Give the window a fixed reference point", paragraphs: [
      "A photograph taken at an angle can make a clear band appear higher on one side. Mark the window width and its lower edge on the approved front elevation with the door closed. State which side of the opening the drawing shows.",
      "If the original panel had several windows, identify each one. Where the route now carries a different vehicle or load, have the site team review the sightline before copying the old layout."
    ], image: "/images/blog/curtain-id-window.webp", imageAlt: "Orange roll-up curtain with a horizontal transparent panel beside production equipment", imageCaption: "Record the clear band separately from the overall curtain dimensions. A fabric color sample cannot establish window position."},
    {heading: "Define what comes with the spare", paragraphs: [
      "Ask for an itemized reply covering the finished sheet, edge strips, reinforcement, bottom bar and any protective device fitted to it. Mark each item as supplied, retained or pending inspection. Keep rigid spiral slats and sectional door panels on separate parts lists because they use different connections.",
      "For EU projects, Regulation (EU) 2023/1230 generally applies from January 20, 2027. Annex III, section 1.7.4.2, addresses spare part specifications in instructions where operator health and safety are affected. Confirm the applicable requirements for the equipment with the responsible supplier. The date alone does not determine whether an existing curtain needs replacement.",
      "The UK Health and Safety Executive highlights how powered door components work together. Leave access to concealed parts, fitting and return-to-service checks to competent personnel following the manufacturer's instructions."
    ]},
    {heading: "Send SEPPES a door-by-door parts request", paragraphs: [
      "Send the project country, number of openings, application, traffic pattern and available drawings. Include the door IDs, visible damage and any changes to the guides or controls. Specify whether you need a spare for storage or a replacement for a particular opening.",
      "Ask SEPPES to identify which records match, what still needs site verification and which parts are included. Save the confirmed drawing revision and part reference against each opening for the next order."
    ]}
  ],
  faqTitle: "Replacement Curtain Questions",
  faqs: [
    ["Can I order from the torn curtain dimensions?", "Use them only as supporting information. Tears, missing edges and past repairs can distort the outline. Confirm the finished size from the build record."],
    ["Does self-repair mean a torn zipper curtain will mend itself?", "No. Re-entry features on some designs can guide a displaced edge back into position under specified conditions. They cannot mend torn fabric or replace missing teeth."],
    ["What if the supplier proposes a newer part number?", "Request written confirmation of the superseded reference, compatible door IDs and any corresponding changes to the guide or bottom assembly."]
  ],
  relatedLinks: [
    {href: "/products/high-speed-roll-up-door", label: "PVC rapid doors"},
    {href: "/products/zipper-high-speed-door", label: "Zipper high-speed doors"},
    {href: "/source/blog/zipper-vs-brush-sealed-high-speed-doors", label: "Compare side guide designs"},
    {href: "/source/blog/industrial-door-maintenance-plan-overseas-projects", label: "Build a maintenance register"},
    {href: "https://eur-lex.europa.eu/eli/reg/2023/1230/oj", label: "EU Machinery Regulation"},
    {href: "https://www.hse.gov.uk/work-equipment-machinery/powered-gates/safety.htm", label: "UK HSE powered door guidance"}
  ],
  relatedHref: "/contact", relatedLabel: "Request a parts review"
};
