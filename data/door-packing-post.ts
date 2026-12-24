import type { BlogPost } from "./blog-posts";

export const doorPackingPost: BlogPost = {
  slug: "industrial-door-export-packing-list",
  category: "Buying Guides",
  date: "December 24, 2026",
  dateISO: "2026-12-24",
  readTime: "4 min read",
  title: "Industrial Door Export Packing List for Multi-Door Projects",
  excerpt: "Match door kits to openings, locate shared hardware and check packaging requirements before shipping industrial doors to an overseas installation site.",
  keywords: ["industrial door export packing list", "industrial door shipping dimensions", "sectional door packing list"],
  image: "/images/factory-doors.jpg",
  imageAlt: "Three yellow rapid doors at separate openings in a production area",
  intro: "An industrial door export packing list should connect each package number to the opening it serves. Ask for the contents, quantity, packed dimensions and gross weight of each unit, plus a separate breakdown for shared crates. Give the receiving crew a copy keyed to the approved layout so they can locate a complete door kit before installation starts.",
  quickQuestion: "How can an importer check a shipment with several similar doors?",
  quickAnswer: "Read the list in both directions. Pick one opening and find every package it needs. Then pick one crate and identify which openings receive its contents. Resolve any unassigned guides, drives or accessories while the supplier can still check the packing.",
  quickFacts: [["Drawing", "Opening reference"], ["Label", "Package number"], ["Freight", "Packed size and weight"], ["Receiving", "Contents by opening"]],
  leadImage: "/images/blog/packing-list-container.webp",
  leadImageAlt: "Red forklift at an open freight container on a covered loading dock",
  leadImageCaption: "Give the freight forwarder the dimensions and gross weight of the longest package as well as the shipment total.",
  sections: [
    {heading: "One missing reference can hold up an installation", paragraphs: [
      "Imagine a plant ordering three yellow rapid doors for adjacent production rooms. Two openings have the same width, but the approved drawings put their drives on opposite sides. The shipment arrives with the correct number of cases. The installer still needs to know which drive assembly belongs at each opening.",
      "Assign each opening a short reference on the plan before approving the order. Carry that reference through the drawing revision, packing list and package labels. If the contractor renumbers the rooms, send the supplier a table linking the old and new references."
    ]},
    {heading: "Test the list with one door kit", paragraphs: [
      "In this illustrative shipment, the crew plans to install opening A02 first. It needs the main assembly in case 02, the matching pair of guides in case 03 and the labelled accessory bag in case 04. Delivering case 02 alone to the installation area would leave the crew short of parts.",
      "Ask the supplier to identify shared contents individually. A line reading “accessories for two doors” gives the receiving team no way to distinguish the kits after the outer case is opened."
    ], table: {caption: "Example package index for two openings", headers: ["Case", "Opening", "Contents"], rows: [["01", "A01", "Main assembly for A01"], ["02", "A02", "Main assembly for A02"], ["03", "A01 and A02", "Two guide pairs, each tagged by opening"], ["04", "A01 and A02", "Separate A01 and A02 accessory bags"]]}},
    {heading: "Check the parts that vary by door type", paragraphs: [
      "For PVC rapid doors, match the curtain dimensions, vision band and drive side to the drawing. For zipper rapid doors, identify the matching curtain edges and guides. If the order includes spare parts, list them separately so the crew can distinguish them from components needed on day one.",
      "For rigid spiral doors, identify the slat assemblies, track sets and drive packages for each opening. For industrial sectional doors, check the panel sequence, window positions, track configuration and lifting hardware against the approved parts list. Keep the supplier’s identification on matched assemblies."
    ], image: "/images/blog/packing-list-openings.webp", imageAlt: "Two raised blue rapid doors beside a larger floor-level door in the same room", imageCaption: "Assign each opening its own ID. Even the two similar raised doors need separate entries for their guides and controls."},
    {heading: "Check the route before booking freight", paragraphs: [
      "Australia’s 2026–27 brown marmorated stink bug measures identify China among the origins that may face random onshore inspections for shipments from September 1 through April 30. Ask the importer to check the goods, shipping dates, routing and transport mode against the Australian Department of Agriculture, Fisheries and Forestry guidance. Inspection eligibility alone does not establish a treatment requirement.",
      "For a US delivery, review regulated wood packaging with the importer. USDA APHIS guidance covers treatment and marking for regulated wood used to support or protect cargo. Include pallets, timber supports and loose bracing in that discussion, even when the case walls are made of processed board. Have the broker confirm which materials fall within scope before loading."
    ]},
    {heading: "Plan the handoff from container to work area", paragraphs: [
      "Send the forwarder the outside dimensions of each packed unit, including projections. Ask the local handling contractor to review the heaviest case, the longest case and the route through the building. A package that fits through the receiving door may still have too little turning space in the next aisle.",
      "At receipt, compare visible labels with the final list and record any damage or discrepancies before distributing parts. If a case has been opened for inspection, reconcile its contents against the item breakdown. Refer unclear or damaged assemblies to the supplier before installation."
    ], image: "/images/blog/packing-list-route.webp", imageAlt: "Yellow guardrails lining the approach to a silver industrial door", imageCaption: "Measure the clear width between guardrails along the delivery route before scheduling a long crate."},
    {heading: "What to send SEPPES for a packing review", paragraphs: [
      "Send a marked plan with opening dimensions, door quantities, application, traffic frequency, environmental conditions and controls. Include the destination country, delivery location, installation sequence, access restrictions and any available site photographs.",
      "Ask SEPPES which items can be grouped by installation phase, which long parts will share a case and when final packed dimensions will be available. Give the approved revision to the importer, forwarder and receiving supervisor."
    ]}
  ],
  faqTitle: "Industrial Door Shipping Questions",
  faqs: [
    ["Can several doors share one crate?", "Yes, if the agreed packaging allows it. Request an item breakdown with opening references on the inner bundles so the receiving team can separate them."],
    ["Can I use the clear opening width as the freight length?", "No. The assembly, end protection and outer case can extend beyond the opening width. Obtain the final outside dimensions for freight planning."],
    ["What if the installation sequence changes?", "Tell the supplier which opening now comes first. Check whether shared cases can be accessed in the revised order and issue an updated receiving list."],
    ["Does a plywood case settle the wood packaging question?", "Check the complete package, including its base, braces and any separate timber supports. Ask the importer to confirm destination requirements for each material."]
  ],
  relatedLinks: [
    {href: "/products/high-speed-roll-up-door", label: "PVC rapid doors"},
    {href: "/products/zipper-high-speed-door", label: "Zipper rapid doors"},
    {href: "/products/high-speed-spiral-door", label: "Rigid spiral doors"},
    {href: "/products/industrial-sectional-door", label: "Industrial sectional doors"},
    {href: "/source/blog/industrial-door-handover-documents-importers", label: "Prepare the installation handover file"},
    {href: "/source/blog/high-speed-door-retrofit-warehouse-site-survey", label: "Survey existing warehouse openings"},
    {href: "https://www.agriculture.gov.au/import/before/brown-marmorated-stink-bugs", label: "Australia — seasonal BMSB measures"},
    {href: "https://www.aphis.usda.gov/plant-imports/wood-packaging-material", label: "USDA APHIS — wood packaging material"},
    {href: "/contact", label: "Send your opening schedule"}
  ],
  relatedHref: "/project-support", relatedLabel: "Explore project support"
};
