import type { BlogPost } from "./blog-posts";

export const dockLeakagePost: BlogPost = {
  slug: "loading-dock-door-air-leakage",
  category: "Buying Guides",
  date: "December 17, 2026",
  dateISO: "2026-12-17",
  readTime: "4 min read",
  title: "Loading Dock Door Air Leakage: Where to Check First",
  excerpt: "Trace drafts at refrigerated loading bays by comparing the closed door, the parked trailer and active transfers. Learn what to send a door supplier.",
  keywords: ["loading dock door air leakage", "sectional door bottom seal", "refrigerated dock drafts"],
  image: "/images/blog/dock-leveler-loading-bays.webp",
  imageAlt: "Interior view of three loading bays with overhead door tracks and raised dock equipment",
  intro: "To trace loading dock door air leakage, first record when the draft occurs. At an idle bay, examine the closed sectional door and its threshold. With a trailer in position, check the vehicle interface. During transfers, record how long the opening stays exposed and ask the refrigeration team to assess pressure differences.",
  quickQuestion: "Why does a refrigerated dock still feel drafty after a new door seal is fitted?",
  quickAnswer: "A bottom seal addresses one joint. Air may also pass around a parked trailer, through gaps beside dock equipment or across an open bay under a pressure difference. Compare the same bay in each operating state before ordering another part.",
  quickFacts: [["Bay idle", "Door perimeter"], ["Trailer parked", "Vehicle contact"], ["Goods moving", "Time open"], ["Several bays affected", "Air pressure"]],
  leadImage: "/images/blog/dock-shelter-vehicle-fit.jpg",
  leadImageAlt: "Two closed sectional doors framed by black dock shelters with yellow guide strips",
  leadImageCaption: "The sectional door closes the empty bay. Once it opens for loading, the trailer and shelter form a different boundary.",
  sections: [
    { heading: "Why a single photograph can miss the cause", paragraphs: [
      "Imagine a chilled distribution centre where the morning team reports a draft at Bay 4. A technician visits after dispatch, finds the door fully seated and sees no obvious gap. Both observations can be accurate. The trailer has left, the adjacent bay has closed and the extraction system may be running differently.",
      "The 2026 ASHRAE Handbook on refrigeration discusses leakage around truck openings and recommends estimating time spent partly or fully open at busy docks. For a buyer, that makes a short operating log a useful companion to the installation drawing."
    ] },
    { heading: "Bay idle — check the closed sectional door", paragraphs: [
      "From a safe observation point, record where the draft is noticeable along the closed opening. Mark the left and right jambs, head, panel joints and floor line on a photograph. Include the corners where the bottom seal meets the side seals.",
      "A gap confined to one corner gives the installer a reason to check the floor profile, seal condition and door alignment together. Send a wide view and a close-up with the bay number. Leave adjustment of cables, springs, tracks and travel limits to qualified personnel."
    ], image: "/images/product-details/sectional-seals.jpg", imageAlt: "Black bottom seal along the lower edge of a white sectional door at a metal threshold", imageCaption: "Record where contact changes across the threshold. A close-up of the seal alone can hide a change in floor level." },
    { heading: "Trailer parked — compare two vehicle types", paragraphs: [
      "Suppose the same opening works well with a tall refrigerated trailer but feels drafty with a smaller delivery vehicle. Ask the dock designer to compare the rear body dimensions, roof profile, bumper projection and normal parking position against the shelter drawing.",
      "Use existing operating records or observations made under the facility's approved procedures. Keep survey personnel clear of vehicle movements and the gap between the trailer and building. Ask the installer to review the lower corners and the interfaces beside the leveler separately."
    ], table: { caption: "Example notes for a supplier review", headers: ["Observation", "First comparison"], rows: [["Draft at one corner with bay closed", "Floor profile and seal contact"], ["Draft only with smaller vehicles", "Vehicle dimensions and shelter reach"], ["Draft during dispatch queues", "Open time and waiting periods"], ["Several bays change together", "Ventilation state and pressure readings"]] } },
    { heading: "During transfers, record the pauses", paragraphs: [
      "Log when the door opens, when the first pallet crosses, when the last pallet clears and when the door closes. For example, a bay open for 18 minutes with 12 minutes of handling has six minutes outside active handling. Check what those minutes cover, including required safety checks and vehicle preparation.",
      "If the delay comes from waiting for goods, faster door travel will leave most of that wait unchanged. Review staging with operations. Keep all required clearances and protective functions in the agreed operating sequence."
    ] },
    { heading: "Choose which opening needs work", paragraphs: [
      "An industrial sectional door with insulated panels may suit the exterior bay when idle. Ask for evidence covering the complete proposed door if the project specifies air leakage. A panel insulation figure alone cannot establish airflow through installed joints.",
      "Where forklifts frequently cross an internal boundary behind the dock, consider a PVC rapid door or a zipper door with a retained curtain edge. Check actual temperature, traffic and pressure limits. For frequent exterior access requiring a rigid curtain, review a spiral door and its slat and guide details. Each option serves a different part of the route.",
      "If several doors develop drafts together when extraction starts, give the ventilation engineer the timing and pressure readings. The building team can assess replacement air and refrigeration loads before the buyer commits to a door change."
    ], image: "/images/blog/rapid-door-zone-separation.jpg", imageAlt: "Yellow rapid doors separating adjacent indoor work areas", imageCaption: "An internal rapid door can shorten exposure between zones while the truck bay stays open for a transfer." },
    { heading: "Send SEPPES a bay-by-bay inquiry", paragraphs: [
      "For each opening, send the location, quantity, clear dimensions, temperature on both sides, vehicle mix, traffic frequency and control requirements. Attach a plan, photographs and the operating log. Identify which observations were made with the door closed and which were made during loading.",
      "SEPPES can review industrial doors, dock shelters and levelers together. Ask for a drawing showing how the proposed components meet, the evidence available for the selected configuration and a list of site conditions the local installer needs to verify."
    ] }
  ],
  faqTitle: "Loading Dock Air Leakage Questions",
  faqs: [
    ["Should I replace the bottom seal first?", "Check the location and timing of the draft first. If it occurs only while the door is raised, investigate the trailer interface and conditions during loading."],
    ["Can an insulated sectional door still leak air?", "Yes. Heat transfer through a panel and air movement through joints are separate properties. Ask what the complete door test covers."],
    ["Can a zipper door seal a truck opening?", "The zipper describes how the curtain edge is retained. The gap between a trailer and the building requires its own vehicle-interface review."],
    ["How can I compare two bays?", "Record the same operating state, vehicle type, adjacent openings and ventilation conditions at both bays. Note any remaining differences before interpreting the results."]
  ],
  relatedLinks: [
    {href: "/products/industrial-sectional-door", label: "Industrial sectional doors"},
    {href: "/products/high-speed-roll-up-door", label: "PVC rapid doors"},
    {href: "/products/zipper-high-speed-door", label: "Zipper rapid doors"},
    {href: "/products/high-speed-spiral-door", label: "Rigid spiral doors"},
    {href: "/source/blog/how-to-choose-dock-shelter", label: "Compare dock shelters against vehicle dimensions"},
    {href: "/source/blog/cold-room-door-condensation-frost-control", label: "Investigate condensation at cold-room openings"},
    {href: "https://handbook.ashrae.org/Handbooks/R26/IP/R26_Ch24/r26_ch24_ip.aspx", label: "ASHRAE Handbook, Chapter 24 — Refrigerated-Facility Loads"},
    {href: "/contact", label: "Send a loading bay plan"}
  ],
  relatedHref: "/solutions/cold-chain", relatedLabel: "Cold-chain entrances"
};
