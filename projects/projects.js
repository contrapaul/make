/* ============================================================
   contrapaul / make — /projects data
   Add a project by appending an entry to PROJECTS (any order —
   the timeline sorts itself and extends to cover new dates).

   Each entry:
     title:       string  (required)
     date:        "YYYY-MM" (required — month the project landed)
     cover:       image path (optional — striped slot shows if missing)
     images:      array of extra image paths (optional — delete freely)
     description: string (required)
     links:       array of { label, url } (optional — delete freely)

   Life events (milestones, talks, etc.) — same timeline, styled as
   a dark marker card instead of a project card:
     type:  "event"  (switches on the alternate styling)
     tag:   string (optional — short label like "TALK" or
            "MILESTONE"; defaults to "MILESTONE")
     cover / images: optional, same as above — omit both for a
            plain text marker with no photo
   ============================================================ */

const PROJECTS = [
  {
    title: "Placeholder- so much more to come",
    date: "2026-08",
    cover: "../images/projects/project-one.webp",
    images: [
      "../images/projects/project-one-2.webp",
      "../images/projects/project-one-3.webp",
    ],
    description: "Placeholder description for the most recent project. A couple of sentences about what it is, why it exists, and what was learned building it.",
    links: [
      { label: "Write-up", url: "#" },
      { label: "Files", url: "#" },
    ],
  },
  {
    type: "event",
    tag: "career",
    title: "Begin Teaching DP Design Technology",
    date: "2025-08",
    description: "My first cohort of DP Design started, along with very little curriculum, due to a total overhaul by IB. It's been a delight to teach, and a fun challenge to build curriculum.",
  },
  {
    type: "event",
    tag: "Presentation",
    title: "AI for Students",
    date: "2025-01",
    description: "I delivered a presentation at EDTechGZ 2025 proposing a framework for teaching students how to use AI effectively and responsibly.",
  },
  {
    title: "Set Design and Props for Shrek: The Musical",
    date: "2020-04",
    cover: "../images/projects/shrek.webp",
    images: ["../images/projects/shrekset1.webp", "../images/projects/shrek.webp", "../images/projects/shrek2.webp", "../images/projects/shrek3.webp", "../images/projects/shrek4.webp", "../images/projects/shrek5.webp", "../images/projects/crown1.webp", "../images/projects/crown2.webp", "../images/projects/shrek6.webp", "../images/projects/gingerbreadman1.webp", "../images/projects/gingerbreadman2.webp", "../images/projects/nose1.webp", "../images/projects/nose2.webp"],
    description: "The final musical at Virginia's school before we moved to China. This was absolutely packed with setpieces, props, and costumes. Highlights include Prince Humperdink's legs, a Gingerbread Man that has removable limbs, and an extendable Pinocchio nose.",
    links: [{ label: "Write-up", url: "#" }],
  },
  {
    type: "event",
    tag: "Moving",
    title: "Moved to China",
    date: "2019-08",
    description: "Something of a notable, important event. Perhaps second only to marriage.",
  },
  {
    type: "event",
    tag: "Marriage",
    title: "Married my Best Friend",
    date: "2019-05",
    cover: "../images/projects/wedding1.webp",
    images: ["../images/projects/wedding2.webp", "../images/projects/wedding3.webp", "../images/projects/wedding4.webp"],
    description: "And many years later she's still the greatest thing to ever happen to me. As a DIY-focused couple Virginia and I felt that producing loads of the decor and 'stuff' needed for our wedding would be a great way to communicate who we were to our friends and family. It also was a great way to save so much money. Among other things, I created table runners, charcuterie boards, wooden table numbers, a photo backdrop, an EL wire sign, a ceremony backdrop (with a huge time-saving assist from my dad), and GoPro cages that were passed around.",
  },
  {
    title: "Urbangrl Renovations",
    date: "2019-01",
    cover: "../images/projects/desk.webp",
    description: "I worked with a new business in downtown Winston-Salem to apply some graphics, design and produce merchandise displays, and build them a checkout counter. They also carried my products once open.",
  },
  {
    title: "Set Design for Seussical",
    date: "2018-10",
    cover: "../images/projects/seussical1.webp",
    images: ["../images/projects/seussical2.webp", "../images/projects/seussical3.webp", "../images/projects/seussical4.webp"],
    description: "A whimsical build for a primary school production of Seussical.",
    links: [{ label: "Write-up", url: "#" }],
  },
  {
    title: "Apartment Upgrades",
    date: "2018-09",
    cover: "../images/projects/firststreet1.webp",
    description: "Our beloved Loft apartment was being sold as a Condo, and for much more than we could afford. As a result we moved a short distance away and worked to make our new space feel more like the old one. In hindsight, this is pretty silly- because it was only a couple months before a decision to move to China. Building this window shelf wasn't so bad, but painting the cabinets in the Kitchen and bathrooms probably didn't need to happen.",
  },
  {
    title: "Camel City Sound Studio Buildout",
    date: "2018-06",
    cover: "../images/projects/soundboard1.webp",
    images: ["../images/projects/soundboard2.webp", "../images/projects/soundpanel.webp", "../images/projects/soundpanel2.webp"],
    description: "I assisted in the buildout of a new recording studio in the same building where my workshop was located. I produced 6 acoustic panels, installed a streaming camera system, sewed acoustic curtains, painted, and more.",
  },
  {
    title: "Annie: Set Design",
    date: "2018-04",
    cover: "../images/projects/annie1.webp",
    images: ["/images/projects/annie3.webp", "/images/projects/annie2.webp", "/images/projects/annie1.webp"],
    description: "I created a full set for a middle school production of Annie. The set involved modular and 'permanent' elements, and repurposed some things from the Princess Bride set.",
  },
  {
    title: "Warehouse Projects",
    date: "2018-04",
    cover: "../images/projects/donut1.webp",
    images: ["../images/projects/donut2.webp", "../images/projects/donut3.webp", "../images/projects/donut4.webp", "../images/projects/donut5.webp"],
    description: "A selection of some of the products I created while working in the warehouse. Among these is a commissioned set of screen printed bags with the shape of North Carolina on it (gotta love a land-mass!).",
  },
  {
    title: "A New Home for Wax + Cloth",
    date: "2018-03",
    cover: "../images/projects/warehouse.webp",
    images: ["../images/projects/shelves.webp"],
    description: "I briefly moved my workspace to a corner of a warehouse near my apartment. I created these shelves for the space. It wasn't glamorous, but it did help build a connection that would lead to my next headquarters.",
  },
  {
    title: "A Selvage Denim Quilt",
    date: "2018-02",
    cover: "../images/projects/denimquilt.webp",
    description: "Inspired by quilts and blankets at the Durham Hotel which were crafted by Raleigh Denim, I used my own remnants to create a very heavy quilt for our home.",
  },
  {
    title: "'4 Generations' Bags",
    date: "2017-11",
    cover: "../images/projects/bagsladder.webp",
    images: ["../images/projects/baglabel.webp", "../images/projects/custombaginterior.webp"],
    description: "A client provided me with deadstock fabric from the mill where her grandmother and father worked, met, and fell in love. I created 4 unique bags and labels using this fabric for the grandmother, the client's mother, the client, and her daughter.",
  },
  {
    title: "Drip Painted Shoes",
    date: "2017-09",
    cover: "../images/projects/shoes1.webp",
    description: "Inspired by some very expensive shoes by Maison Martin Margiela I replicated the effect on some of my own trainers. I miss these shoes.",
  },
  {
    title: "Nerf Blaster Rebuild",
    date: "2017-08",
    cover: "../images/projects/nerfblaster1.webp",
    description: "A heavily customized Nerf Stryfe, built for my wife's Firefly cosplay at DragonCon is 2017.",
  },
  {
    title: "Firefly Pistol Prop",
    date: "2017-08",
    cover: "../images/projects/pistol1.webp",
    images: ["../images/projects/pistol2.webp"],
    description: "A scratch-built prop using MDF, wood, and a few other bits, created for my costume at DragonCon 2017.",
  },
  {
    title: "Wooden Horde Shield",
    date: "2017-06",
    cover: "../images/projects/shieldmike.webp",
    images: ["../images/projects/shieldmike1.webp", "../images/projects/shieldmike2.webp", "../images/projects/shieldmike.webp"],
    description: "A wedding gift for my best friend Mike.",
  },
  {
    title: "Desk Chair Rebuilt",
    date: "2017-05",
    cover: "../images/projects/chairdone1.webp",
    images: ["/images/projects/chairfront.webp", "/images/projects/chairwood.webp", "/images/projects/chairback.webp", "/images/projects/chairdone1.webp", "/images/projects/chairdone2.webp"],
    description: "I purchased an old office chair from Habitat Restore for $5 to attempt a redesign. I stripped it to the plywood frame, paired it with a newer base and casters from a ruined chair, and created new cushions. I wanted to leave wood visible, and added leather to the armrests rather than add new padding.",
  },
  {
    title: "Waxed Canvas Paintbrush Roll",
    date: "2017-02",
    cover: "../images/projects/brushroll1.webp",
    images: ["../images/projects/brushroll2.webp"],
    description: "I started painting Warhammer miniatures again after a break, and was inspired by tool rolls to create a rugged way to transport my brushes. They mostly lived at home though.",
  },
  {
    title: "Poplar Headboard with Integrated Lighting",
    date: "2016-09",
    cover: "../images/projects/headboard1.webp",
    images: ["../images/projects/bed1.webp", "../images/projects/bed2.webp"],
    description: "This headboard with integrated illuminated shelves was a lengthy but very satisfying project. I ripped down 3/4 inch poplar planks to produce the slats, and routed a channel in the shelves to house IKEA lights. The shelves required a lot of additional work to hide seams, but the results looked great.",
  },
  {
    title: "Live-edge Maple Coffee Table",
    date: "2016-08",
    cover: "../images/projects/coffeetablecover.webp",
    images: ["../images/projects/coffeetable.webp"],
    description: "After moving in with my future wife, I endeavored to create several pieces of furniture for our larger place. This live-edge ambrosia maple coffee table is deceptively simple, but has been sanded and polished to a brilliant lustre. In my opinion. I used toothpicks to fill worm holes (The source of the striations) and installed powdercoated steel hairpin legs.",
  },
  {
    title: "Waxed Canvas Market Bag",
    date: "2016-06",
    cover: "../images/projects/shopbag.webp",
    description: "A waxed canvas bag intended to resemble the classic brown paper grocery bag. Very strong, and ultimately a popular addition to the collection. We still use this specific bag more than 10 years later.",
  },
  {
    title: "Burgatorium Set",
    date: "2016-04",
    cover: "../images/projects/burgatorium.webp",
    description: "One of the first major set projects I assisted in creating. I produced spray paint burger stencils to decorate the walls, designed the Burgatorium logo and menu, and assembled the set.",
  },
  {
    title: "Star Wars Cosmetics Bag",
    date: "2015-12",
    cover: "../images/projects/swbag.webp",
    images: ["../images/projects/swbag.webp"],
    description: "2 cosmetics bags I created after seeing the Force Awakens. A fun experiment with color, laser printing, and wax.",
    links: [{ label: "Write-up", url: "#" }],
  },
  {
    title: "Pollock-Inspired Paintings",
    date: "2015-07",
    cover: "../images/projects/apartment.webp",
    images: ["../images/projects/pollock1.webp", "../images/projects/pollock2.webp", "../images/projects/pollock3.webp"],
    description: "After moving to Winston-Salem I found a great loft apartment and set out to create furniture and artwork for my new place. I produced 4 paintings directly inspired by the works of Jackson Pollock- including the same canvas (hardboard) and similar paints. I created similar works in 2021, and set up a summer camp workshop for students to produce their own in 2022. One painting was given to a friend, and 3 are now permanently displayed at my parents' house.",
  },
  {
    title: "Assorted Furniture",
    date: "2015-07",
    cover: "../images/projects/furniture2.webp",
    images: ["../images/projects/furniture1.webp", "../images/projects/shavingstand.webp"],
    description: "A selection of furniture created for my first loft apartment, and later used in the second. These were intended to be built for as little money as possible, and while I'd later convert to using hardwoods for furniture, these mostly feature ripped down 2x8 lumber.",
  },
  {
    type: "event",
    tag: "Moving",
    title: "Moved to Winston-Salem",
    date: "2015-06",
    description: "Placeholder milestone card — swap in a real talk, launch, or life event. Renders as a dark marker instead of a project card; delete the cover/images lines entirely for a plain text-only version.",
  },
  {
    title: "Waxed Canvas Lunchbags",
    date: "2014-08",
    cover: "../images/projects/lunchbags.webp",
    images: ["../images/projects/furniture1.webp"],
    description: "A selection of furniture created for my first loft apartment, and later used in the second. These were intended to be built for as little money as possible, and while I'd later convert to using hardwoods for furniture, these mostly feature ripped down 2x8 lumber.",
  },
  {
    title: "Two-tone Backpack",
    date: "2014-06",
    cover: "../images/projects/jan20142.webp",
    images: ["../images/projects/jan2014.webp"],
    description: "I produced a handful of customizable bags- offering customers the chance to choose upper and lower colors, and to decide if they wanted a waxed base. Dropped in favor of the easier to produce 'daypack' a few months later.",
  },
  {
    title: "Spring Collection: 2014",
    date: "2014-04",
    cover: "../images/projects/spring2014.webp",
    images: ["../images/projects/doppkits.webp"],
    description: "My first 'capsule collection', consisting of backpacks, keychains, dopp kits, and tote bags. Also the last 'collection' under the 'contrapaul' name, as I'd rebrand in September 2014.",
  },
  {
    title: "Festival Packs Collaboration",
    date: "2014-02",
    cover: "../images/projects/billionaires.webp",
    images: ["../images/projects/billion2.webp"],
    description: "A friend of mine operated Billionaires Apparel, an 'underground' clothing brand and commissioned 9 backpacks after I produced a sample as a gift. 3 were black/purple, 3 black/neon blue, and 3 black/lime green.",
  },
  {
    title: "Accessory Bags",
    date: "2013-11",
    cover: "../images/projects/nov2013.webp",
    description: "As things ramped up with contrapaul (the brand) I churned out a ton of simple bags, as practice and as a cheap item that helped fund materials.",
    links: [{ label: "Write-up", url: "#" }],
  },
  {
    title: "Backpack #3",
    date: "2013-09",
    cover: "../images/projects/sep2013.webp",
    images: ["../images/projects/sep20132.webp"],
    description: "The third backpack I created- 2 colors of canvas combined with a leather carabiner clip (I've forgotten the oficial name of the square patch). This is the real origin of me thinking I'd produce bags to sell.",
  },
  {
    title: "Backpack #2",
    date: "2013-08",
    cover: "../images/projects/bp2aug2013.webp",
    description: "Immediately after finishing my first backpack I dove into a second project to address the many issues I identified.",
  },
  {
    title: "Backpack #1",
    date: "2013-08",
    cover: "../images/projects/bpaug2013.webp",
    description: "After a couple projects I was ready to try making a backpack, and this is the result. All things considered it turned out pretty great.",
  },
  {
    title: "Jacket",
    date: "2013-03",
    cover: "../images/projects/jacketmar2013.webp",
    description: "My first sewing machine project. Fleece knit material and a broadcloth liner- not a great combo, but featured an assymetrical zip and a novel 'X' pattern integrating pockets.",
  },
  {
    title: "Tabletop Terrain",
    date: "2003-11",
    cover: "../images/projects/lotrsbg.webp",
    description: "My parents gave me the Two Towers starter set for the Lord of the Rings Strategy Battle Game on Christmas 2002. Much of 2003 was spent building terrain, painting models, and rolling dice. I'm not entirely sure who's in the middle of the photo, but that's me on the right- with terrible half-bleached hair, and my brother is on the left. There's a lot of hot glue, foamboard, and spray paint among the models on that table.",
  },
  {
    title: "First Proper Costume",
    date: "2003-10",
    cover: "../images/projects/rohan.webp",
    description: "Halloween 2003 was 34 days ahead of Return of the King's release date, and I couldn't possibly have been more excited. I created a rider of rohan costume (with some sewing help from mom). I modified a plastic construction helmet, made a faux-enamel brooch, forged a wooden sword, and cobbled together other bits and pieces. If you didn't know that I was homeschooled, you do now!",
  },
];
