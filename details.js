/* YOUR DETAILS. This is the only file to edit for normal updates.
   Put text between the quotes. Put photos in the "images" folder and write their names here,
   for example  gate: "images/gate.jpg".
   While draft is true, anything left empty shows an amber "Needed" tag.
   Set draft to false before going live: empty items are then hidden from customers. */
window.DETAILS = {
  draft: true,

  hours: "",        // e.g. "Monday to Saturday, 9 am to 6 pm"
  areas: "",        // e.g. "Manjeri, Malappuram and Perinthalmanna"
  since: "",        // year, e.g. "2012"
  instagram: "",    // full link
  facebook: "",     // full link

  workshop: "",     // e.g. "We make your work in our own workshop in Manjeri."
  drawings: "",     // e.g. "We can work from your architect's drawings."
  warranty: "",     // e.g. "1 year warranty on welding and fitting."

  timeTaken: "",    // How long does the work take?
  materials: "",    // Which materials do you use?
  visitFree: "",    // Is the site visit free?

  mapEmbed: "",     // Google Maps > Share > Embed a map: paste only the link inside src="..."

  // A file name starting with "example-" is not your own work (for example an AI picture),
  // so the website labels it "Example design". Replace it with a real photo under another name.
  photos: {
    hero: "images/example-hero.webp",
    about: "",
    stairs: "images/example-stairs.webp",
    railing: "images/example-railing.webp",
    gate: "images/example-gate.webp",
    roof: "images/example-roof.webp",
    porch: "images/example-porch.webp",
    shutter: "images/example-shutter.webp",
    solar: "images/example-solar.webp",
    custom: "images/example-custom.webp"
  },

  // More designs for a service. Tapping that service's picture opens them one by one.
  // Use the same short names as in "photos" above, for example  solar: [ { photo: "...", name: "..." } ]
  designs: {
    stairs: [
      { photo: "images/example-stairs.webp", name: "Outside stairs with side rails" },
      { photo: "images/example-stairs-spiral.webp", name: "Spiral stairs" },
      { photo: "images/example-stairs-glass.webp", name: "Wood steps with glass sides" },
      { photo: "images/example-stairs-mesh.webp", name: "Outside stairs with mesh sides" },
      { photo: "images/example-stairs-floating.webp", name: "Floating steps with thin cables" },
      { photo: "images/example-stairs-bars.webp", name: "Outside stairs with long side bars" }
    ],
    railing: [
      { photo: "images/example-railing.webp", name: "Upright bars with a light top rail" },
      { photo: "images/example-railing-upright.webp", name: "Black upright bars" },
      { photo: "images/example-railing-cable.webp", name: "Thin steel cables" },
      { photo: "images/example-railing-pattern.webp", name: "Cut pattern panels" },
      { photo: "images/example-railing-glass.webp", name: "Glass with steel posts" },
      { photo: "images/example-railing-wood.webp", name: "Side bars, wood top rail" }
    ],
    gate: [
      { photo: "images/example-gate.webp", name: "Wood finish and upright bars" },
      { photo: "images/example-gate-wood.webp", name: "Full wood finish" },
      { photo: "images/example-gate-pattern.webp", name: "Cut pattern with side gate" },
      { photo: "images/example-gate-sliding.webp", name: "Sliding gate" },
      { photo: "images/example-gate-panels.webp", name: "Four panels with upright bars" },
      { photo: "images/example-gate-mesh.webp", name: "Mesh panels" }
    ],
    roof: [
      { photo: "images/example-roof.webp", name: "Large shed, inside view" },
      { photo: "images/example-roof-shed.webp", name: "Large shed with a sloped roof" },
      { photo: "images/example-roof-curved.webp", name: "Curved roof" },
      { photo: "images/example-roof-canopy.webp", name: "Roof in front of a building" },
      { photo: "images/example-roof-terrace.webp", name: "Terrace roof with clear sheets" },
      { photo: "images/example-roof-open.webp", name: "Shed with an open front" }
    ],
    porch: [
      { photo: "images/example-porch-panel.webp", name: "Clear panel roof" },
      { photo: "images/example-porch-flat.webp", name: "Flat roof with wood finish ceiling" },
      { photo: "images/example-porch-curved.webp", name: "Curved roof" },
      { photo: "images/example-porch-sloped.webp", name: "Sloped sheet roof for two cars" },
      { photo: "images/example-porch-slatted.webp", name: "Slatted roof" }
    ]
  },

  // Your own finished work only, never example pictures. group must be: "Home renovation", "New house" or "Shops and buildings"
  // { photo: "images/work1.jpg", group: "New house", type: "Main gate", place: "Manjeri", material: "Mild steel" },
  work: [],

  // Same place, same angle: { before: "images/before.jpg", after: "images/after.jpg", caption: "Balcony railing, Manjeri" }
  beforeAfter: null,

  // Real reviews only: { text: "...", name: "...", place: "..." }
  reviews: []
};
