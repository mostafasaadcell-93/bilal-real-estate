/**
 * Bilal Real Estate: site data.
 *
 * MEDIA: every photo registered once by id. src = full WebP, thumb = 1100px WebP for cards,
 * lqip = tiny blurred preview shown while it loads. Sharp stock photos stand in for the
 * listings until Bilal sends his own; "topo-land" is a drawn contour map for the land plot.
 */
window.BR_MEDIA = {
  "sunset-terrace": {"src": "assets/media/sunset-terrace.webp", "thumb": "assets/media/sunset-terrace-sm.webp", "width": 2200, "height": 1182, "alt": "Covered terrace with lounge chairs at sunset over the sea", "lqip": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBAAAPj5lGwFkVhuV2nYAP6U0D7xYcB5I7TI2Dcstiz+nkdrsVq9RAyo+VUEfYeG8aIqezqAW4A68wEWIuDfQ6TxyUhvxH4iZ1D3FMLV+4zc9P5mJRnYLhp7G9HzqD1zVv4hZZl/gTLSdE7lpVy4CcSOGiaGsdE918cWZakBi+u+gAA="},
  "sea-arch": {"src": "assets/media/sea-arch.webp", "thumb": "assets/media/sea-arch-sm.webp", "width": 2200, "height": 1181, "alt": "Living room with arched windows opening onto the sea", "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAADQAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBWABFfPRU+k/plS3kAA+3P+4NFfTP+lYwn6zZO1b2hDZvJ9wN+ifma7fY8CiCZTOUilyxyU+GReL+gdkeV+1vd8oYmWo4t+r68/4cg83U7qnYAN7hnh5IPoigZ2p9HHbDbNKGh6B20FrGzBkPu+DK4AAA=="},
  "pool-villa": {"src": "assets/media/pool-villa.webp", "thumb": "assets/media/pool-villa-sm.webp", "width": 1920, "height": 1031, "alt": "Villa with a lit pool at dusk", "lqip": "data:image/webp;base64,UklGRr4AAABXRUJQVlA4ILIAAADwBACdASoYAA0APu1iqk2ppaQiMAgBMB2JbACdMoRwIsBxf9j/gUDhMM/XyKfOhQAA/rxtUHzB8rgRcnT7IhKst1S5sw+TGqn+7nj+bDCOFN21CYvEAA+tO+VvwMQvFWSP685ySatLMWsVsG4U9rz0d2FpnycZn/HRfQOJRk0U70VGfJbny+ApcQ75ahEwWHrBVkkAuZk44eD3ncDkjQJELmzJT8cXOIqCy23rX4sdAAAA"},
  "city-glass": {"src": "assets/media/city-glass.webp", "thumb": "assets/media/city-glass-sm.webp", "width": 1920, "height": 1031, "alt": "High-floor living room with glass walls over the city", "lqip": "data:image/webp;base64,UklGRqIAAABXRUJQVlA4IJYAAAAQBACdASoYAA0APu1iqU2ppaOiMAgBMB2JYwCw7CIG0mv2xDHgoAtgAAD+yMtFTP5J5XePYDRxehlxVi/Jdk0GSSkt/njf3BuJELExGQcXUwRv6elUWEqdZXneHUw8KQg9pEyMitmYODnZSfSzrzjTNHwX3z4rzoyUC90rRyLk0g+T/l969i0+EpE5pbIx+EaMkZTAAAA="},
  "bright-living": {"src": "assets/media/bright-living.webp", "thumb": "assets/media/bright-living-sm.webp", "width": 2200, "height": 1182, "alt": "Bright living room with a tall window and white sofa", "lqip": "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JQBadMYdb3o0BBo4aSYTgAP7te2YTHydjrtUo7unXFQeHghHSa0KzS1sYuN82ezNzAwQcD8jD7Kgr0hCeW/xUJQ5UU/LQAplcm7St+ehIndddVYvaMs3J+0vf7x35l614tcprgWLtUquNrUSpYAAA"},
  "tower-facade": {"src": "assets/media/tower-facade.webp", "thumb": "assets/media/tower-facade-sm.webp", "width": 1600, "height": 2000, "alt": "Stone residential towers at golden hour", "lqip": "data:image/webp;base64,UklGRuoAAABXRUJQVlA4IN4AAACQBQCdASoYAB4APu1ur1IppiQiqAgBMB2JZQDG9YygGSAX2Wvyu/mQEyUqBI8Yc5yOLdgaGAD3J68mJbVG8eXqaxamg912kbdbjyU3YWtevUGXRjKspxNK3DfvyQXre3hRi882+xWIPj3BNKlxEYUpL1uIvzSxiE9V15c8Ww/bSP4NHZZzwru20Y8Lr4p5txtBp3EHdyA+riuujUpffN8uQkeEATBWhfM6Hp9xifvc8haGbyzFxEaj4zyDBGAoO3wBbqXZ8qZOI2hFWqWXen1RzayPZGYSJaAaee4AAAA="},
  "glass-tower": {"src": "assets/media/glass-tower.webp", "thumb": "assets/media/glass-tower-sm.webp", "width": 1920, "height": 1440, "alt": "Glass tower seen from below", "lqip": "data:image/webp;base64,UklGRt4AAABXRUJQVlA4INIAAACwBQCdASoYABIAPu1orFEppaQiqAqpMB2JZACxHtCEI8LVyAdIDG+y837ox2dG+pkSPbv8h6AA/uXvDnV/61JTeYGWksVbcG1X2/jOsXnGu8TiqPM+1RQkzxQe0DF9eZv32ZIaEBh5Kk5fc6Uech6h8LbaimhvrCDxgx8sasaDpnfopkRnricyxYkzaM7qIljlgWY2GBppEb7jushTPoM3PpS7oLcgRPnthZhSgmsYLkp+RBqaMN7Nu7EXkk8+puHOyoXzc25E5iG2ulx1fJrbAAA="},
  "green-sofa": {"src": "assets/media/green-sofa.webp", "thumb": "assets/media/green-sofa-sm.webp", "width": 1420, "height": 730, "alt": "Living room with a green velvet sofa and wall panelling", "lqip": "data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAAAwBACdASoYAAwAPu1kqU4ppaOiMAgBMB2JZwC7ACK5uRI1v2Ls1dwakQAA/si7qCbHKFe0fO+bXgitnhqTqH2OyzsA3731aygmkYmADTw4lANXPP/3RCPOv/rRT2mvm2iV0YerIfjax+/Q3uJ5DXAfhryUTZ3DyORf1vKIBoZ7vOawd6ggaogxe+PLYAAA"},
  "kitchen": {"src": "assets/media/kitchen.webp", "thumb": "assets/media/kitchen-sm.webp", "width": 1420, "height": 730, "alt": "White kitchen with an island and timber stools", "lqip": "data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAAAQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdAB6yJtFs2TcWRVRgAAD+WB5HfJx8M114Ah2jtpq+wNQDXPZawZg6WuOSc724H7jXQc4l84y64Pv7pJTqE5L1O+9oRVNvGqvBvTwTE2HRt8mVrZ45u1umfNNy+gVhviTjODhSIyNFudwna4EheAXdnDBnEkyBLmeMWtHMAAAA"},
  "dining": {"src": "assets/media/dining.webp", "thumb": "assets/media/dining-sm.webp", "width": 1340, "height": 740, "alt": "Dining table beside tall windows", "lqip": "data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAAAQBACdASoYAA0APu1iqk2ppaQiMAgBMB2JYwDE2CPneYjoL3G1wYjrIAD+6uUrCEdk1OLkX4PPha8BHPLxGYXz+Zuc+Ovnwe4omJOriBDHVQXPpzoKIg/Dtsq/ghFAD/obLA3HZajBh2XCkSQE71T6O9Hj2g0jEzRLCtsud7p/olD+JsIpuAH7LRV2/2wwX4AAAA=="},
  "jungle-living": {"src": "assets/media/jungle-living.webp", "thumb": "assets/media/jungle-living-sm.webp", "width": 1420, "height": 730, "alt": "Living room with plants, art and large black-framed windows", "lqip": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdMoABrU8IDlP0zGg1YAAAzcQonCazLyPmHktAbSkrIxImLAhAMaM4tJHUn67MJULx8sXPD8PAf2+LLkYdGBRoU5AAG/Fau/j+BZTk/+86rqfPGNzVMe7lQa2B6kMOrr5lHrZ3vXmLL55sEX7/WTsBpj7h627k5YfxM3mL2fFYAAA="},
  "boho-bedroom": {"src": "assets/media/boho-bedroom.webp", "thumb": "assets/media/boho-bedroom-sm.webp", "width": 1800, "height": 1205, "alt": "Bedroom with a timber screen and soft linen", "lqip": "data:image/webp;base64,UklGRpgAAABXRUJQVlA4IIwAAAAQBACdASoYABAAPu1iqU2ppaOiMAgBMB2JQBOgMYJboE6rhvODGFu+UADeHfitSZdqd2U1hXVecdTpJ2pNwmHhLa2zDTWEambT5P0/ocV8DjtVXYokBDDfJkCtaw/bE9E6xjTwWi/6UX5KJv/G3DwBH8IfLafA7mb+YU8UUvQyY8COqnuZk8kp0wAAAA=="},
  "art-living": {"src": "assets/media/art-living.webp", "thumb": "assets/media/art-living-sm.webp", "width": 1340, "height": 740, "alt": "Renovated living room with framed art and plants", "lqip": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABwBACdASoYAA0APu1iqU2ppaOiMAgBMB2JZACdAdwAs1Dfb2yRkeQbBiETAADOMITADewf1/KZ8QfHoeJXqMmh5Q7yntlj6X8ktezA9opp7Eti2/d3mN3Za4ptBe8EPsP6r5P0bR27bpBVGOuEn/iJmErthyjouVoDZ4ksm0p7rgI7gOp0TVNd+UK/BJLsufLtHCEY5gGD24gw3ohgAA=="},
  "orange-lounge": {"src": "assets/media/orange-lounge.webp", "thumb": "assets/media/orange-lounge-sm.webp", "width": 1340, "height": 740, "alt": "Living room with an orange sofa and arched mirror", "lqip": "data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JZACdMoABaiAcyB+HdkkAAPsZhIKvtH/CpMuwXE8uIazugCEy6r1DHE7GWnu230TRNIfERkfsQIyRIw+hOVTriQbvpoaqWm2sPZd7jG6Dwd9vvrHQczbqAVAUce4p/5ysPukf+tPdDhWxCy2wJkEvfSEdCzeYAAA="},
  "glass-bedroom": {"src": "assets/media/glass-bedroom.webp", "thumb": "assets/media/glass-bedroom-sm.webp", "width": 1420, "height": 730, "alt": "Bedroom with a timber bed and a glass partition", "lqip": "data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAABQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYwAAYZ0F88Bdz7iZyG30XuQAAPa9i/3YOlnHRvT85REBsp/UTOEeHihHd18q321oDzt/R4YuzR28UDaFeLOjzDxO/uh3XpTcOjNKg/tnq6+Fp1dzgqUNjtpOFdiANbyacpD3v0HaCrzKJzwAAA=="},
  "grey-lounge": {"src": "assets/media/grey-lounge.webp", "thumb": "assets/media/grey-lounge-sm.webp", "width": 1435, "height": 745, "alt": "Open lounge with a grey sectional", "lqip": "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABwBACdASoYAAwAPu1iqU2ppaQiMAgBMB2JZQDCgywBlD0B8Wljzp/JVpK/AAD+0HJM6hOWJ5n92iLWjEjn3TPYwdLgc5Idr6hZzF0jjvC/HpH0Bnnp4loha57wgqgUFj4+yvPAx/8Qc2un69zhfY09cye9wUgQZ0zVpl1OK4ueUmoxQ4/CZCfZfqSmaz4h5VIH6HG3XQNvnIAAAAA="},
  "garden-villa": {"src": "assets/media/garden-villa.webp", "thumb": "assets/media/garden-villa-sm.webp", "width": 1920, "height": 1080, "alt": "White villa with a pool and palm trees", "lqip": "data:image/webp;base64,UklGRrIAAABXRUJQVlA4IKYAAAAQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JbACdH8ACYinUny7fGfmmQAD+kRMdv42xuaWPTNS7Nire6iasiPH8/eINZg5rqz30+d0yeGWXH/6rQlrBiilIH/fErP2H2Y9WsErr7coEkB2WbzXaoh0IfaGvbIrFt1rkIE1NanHqf/HFKWxjp/KDtVZV1OV07ktUOhlzkyCgZeSW+PkY1CH6B+vQIAAA"},
  "modern-villa": {"src": "assets/media/modern-villa.webp", "thumb": "assets/media/modern-villa-sm.webp", "width": 1680, "height": 847, "alt": "Modern villa with timber slats among palms", "lqip": "data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAQBACdASoYAAwAPu1kqU4ppaOiMAgBMB2JYgCdGvAAWaVuEPXtVFGL4AD+3nEjs1CYWi/EqE2Kg+yxxn5HOUkx/yyCs/lW0Vdn84tHnQW6iSqUNLpGbVM9/NrFv8e1I5AuWW4H+DWejmlanYBGFLcOCOA+d//wU6bpTG3xBtmAAA=="},
  "topo-land": {"src": "assets/media/topo-land.webp", "thumb": "assets/media/topo-land-sm.webp", "width": 1600, "height": 2000, "alt": "Gold contour map with the plot outlined", "lqip": "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwBACdASoYAB4APtFWok2oJKMiN+gBABoJYwCo9DJP/J2bFhgQpzis8AAA/vC9CClIrCop8yMS3V3/sB7bV6F6ABYXcongXMuPsK6cIH4iouyvYwKAAA=="}
};

/**
 * LISTINGS: order here = order on the site. Taken from Bilal's Instagram posts
 * (type, location and size). Prices and room counts are not in the posts, so price is null
 * ("Price on request") until he sends them; add beds/baths/price when known and they appear.
 *   deal: "sale" | "rent"   type: "Apartment" | "Villa" | "Land"
 *   poster: the big first line on his post design ("Apartment for sale", "Prime investment land")
 *   sample: true marks demo listings that are not from his feed
 *   pin: approximate [lat, lon] for the map
 */
window.BR_LISTINGS = [
  {
    slug: "3-beirut-downtown",
    poster: "Apartment for sale", title: "Apartment in 3 Beirut, Downtown",
    deal: "sale", type: "Apartment", price: null, area: 210,
    location: "3 Beirut, Downtown", mapName: "Downtown", region: "Beirut",
    highlight: "Downtown tower living",
    summary: "210 m² in the 3 Beirut towers, in the heart of Downtown.",
    description: "A 210 m² apartment in 3 Beirut, the residential towers in Downtown Beirut. Ask Bilal for the floor, the layout and the price, or book a private viewing.",
    features: ["210 m²", "3 Beirut residential towers", "Heart of Downtown Beirut", "Video tour on Instagram"],
    coverId: "tower-facade", galleryIds: ["tower-facade", "glass-tower", "glass-bedroom", "grey-lounge"],
    pin: [33.8975, 35.5065]
  },
  {
    slug: "ras-el-nabeh-apartment",
    poster: "Apartment for sale", title: "Apartment for sale in Ras El Nabeh",
    deal: "sale", type: "Apartment", price: null, area: 190,
    location: "Ras El Nabeh", region: "Beirut",
    highlight: "Open sunset view over the city",
    summary: "190 m² in Ras El Nabeh with an open view over Beirut at sunset.",
    description: "A 190 m² apartment in Ras El Nabeh, minutes from Downtown and Achrafieh, with an open view over the city rooftops that turns gold at sunset. Ask for the floor, rooms and price.",
    features: ["190 m²", "Open city view", "Sunset from the balcony", "Minutes from Downtown", "Video tour on Instagram"],
    coverId: "city-glass", galleryIds: ["city-glass", "green-sofa", "kitchen", "dining"],
    pin: [33.8790, 35.5110]
  },
  {
    slug: "doha-aramoun-apartment",
    poster: "Apartment for sale", title: "Sea-view apartment in Doha Aramoun",
    deal: "sale", type: "Apartment", price: null, area: 220,
    location: "Doha Aramoun", region: "Aley",
    highlight: "Panoramic sea and city view",
    summary: "220 m² in Doha Aramoun with glass windows over the sea and the city.",
    description: "A 220 m² apartment in Doha Aramoun with wide glass windows that frame the sea and the coast down to Beirut. A calm area fifteen minutes from the city and the airport.",
    features: ["220 m²", "Panoramic sea view", "Wide glass windows", "15 minutes from Beirut", "Video tour on Instagram"],
    coverId: "sea-arch", galleryIds: ["sea-arch", "bright-living", "kitchen", "boho-bedroom"],
    pin: [33.7805, 35.4790]
  },
  {
    slug: "jiyeh-apartment",
    poster: "Apartment for sale", title: "Sea-view apartment in Jiyeh",
    deal: "sale", type: "Apartment", price: null, area: 105,
    location: "Jiyeh", region: "Chouf coast",
    highlight: "Sea and sunset view",
    summary: "105 m² in Jiyeh facing the sea and the sunset.",
    description: "A 105 m² apartment in Jiyeh looking straight out to the Mediterranean, with the sun setting over the water every evening. A smart size for a first home or a seaside investment.",
    features: ["105 m²", "Sea view", "Sunset over the water", "Near the coast road", "Video tour on Instagram"],
    coverId: "sunset-terrace", galleryIds: ["sunset-terrace", "jungle-living", "glass-bedroom", "dining"],
    pin: [33.6600, 35.4270]
  },
  {
    slug: "bchamoun-investment-land",
    poster: "Prime investment land", title: "Investment land in Bchamoun",
    deal: "sale", type: "Land", price: null, area: 1360,
    location: "Bchamoun", region: "Aley",
    highlight: "Open view down to the coast",
    summary: "1,360 m² of land in Bchamoun with an open view over the green hills to the sea.",
    description: "A 1,360 m² plot in Bchamoun with an open view over pine-covered hills down to the coast. A strong position for a residential project or a long-term investment, close to Aramoun, Choueifat and the airport road.",
    features: ["1,360 m² plot", "View down to the sea", "Green surroundings", "Close to the airport road", "Building or investment"],
    coverId: "topo-land", galleryIds: ["topo-land"],
    pin: [33.7700, 35.5300]
  },
  {
    slug: "nweiri-apartment",
    poster: "Apartment for sale", title: "Renovated apartment in Nweiri",
    deal: "sale", type: "Apartment", price: null, area: 95,
    location: "Nweiri", region: "Beirut",
    highlight: "Renovated, modern finishes",
    summary: "95 m² in Nweiri, fully renovated with modern lighting and finishes.",
    description: "A 95 m² apartment in Nweiri, renovated with modern ceilings and lighting, clean neutral finishes and a bright living and dining space. Central Beirut, ready to move into.",
    features: ["95 m²", "Fully renovated", "Modern ceiling lighting", "Ready to move in", "Video tour on Instagram"],
    coverId: "bright-living", galleryIds: ["bright-living", "art-living", "orange-lounge", "boho-bedroom"],
    pin: [33.8865, 35.4985]
  },
  {
    slug: "villa-with-pool",
    poster: "Villa for sale", title: "Villa with a private pool",
    deal: "sale", type: "Villa", price: null, area: 450, sample: true,
    location: "Aramoun hills", region: "Aley",
    highlight: "Private pool and garden",
    summary: "A 450 m² villa with a private pool and garden.",
    description: "A sample villa to show how villas appear on the site: a private pool, a landscaped garden and open living spaces.",
    features: ["450 m²", "Private pool", "Garden", "Open-plan living"],
    coverId: "pool-villa", galleryIds: ["pool-villa", "garden-villa", "modern-villa", "jungle-living"]
  }
];

window.BR_CONTACT = {
  phone: { display: "+961 81 319 319", wa: "96181319319" },
  instagram: { handle: "bilal.real.estate", url: "https://instagram.com/bilal.real.estate" },
  facebook: "https://www.facebook.com/share/1BshBugPhX/"
};

/* The "think twice" carousel from his feed, as a tap-through story. Text written for the demo;
   swap in the exact slides from his post. */
window.BR_STORY = [
  { kind: "cover", kicker: "1 of 8", title: "These signs made me", big: "think twice", sub: "before buying property" },
  { kicker: "2 of 8", title: "The title deed isn't clean", sub: "Ask for a recent property statement. Look for mortgages, seizures or shared owners before you pay a dollar." },
  { kicker: "3 of 8", title: "The price is far below the area", sub: "If it's much cheaper than everything around it, there's a reason. Find it before you sign." },
  { kicker: "4 of 8", title: "No permit, or floors that don't match it", sub: "Check the building permit and the completion certificate. A violation becomes your problem." },
  { kicker: "5 of 8", title: "Fresh paint on one wall", sub: "It can hide damp and leaks. Visit after the rain and check under the windows and in the corners." },
  { kicker: "6 of 8", title: "Nobody can answer about power and water", sub: "Ask how many amps the generator gives, the monthly cost, and where the water comes from." },
  { kicker: "7 of 8", title: "Pressure to pay a deposit today", sub: "A good deal survives a 48-hour check. Rushing you is a red flag." },
  { kicker: "8 of 8", kind: "end", title: "Not sure about a property?", sub: "Send it to me before you pay anything. I'll tell you honestly what I see." }
];
