import type { CaseStudy, Picture, Theme } from "./types";

import cover from "@/assets/images/work/enine/cover.jpg";
import logo from "@/assets/images/work/enine/enine-logo.svg";
import viPoster from "@/assets/images/work/enine/vi-poster.jpg";
import viXbanner from "@/assets/images/work/enine/vi-xbanner.jpg";
import viShopee from "@/assets/images/work/enine/vi-shopee.jpg";
import hlMotor from "@/assets/images/work/enine/hl-motor-listrik.jpg";
import hlSepeda from "@/assets/images/work/enine/hl-sepeda-listrik.jpg";
import hlHappy from "@/assets/images/work/enine/hl-happy-customer.jpg";
import hlFunRide from "@/assets/images/work/enine/hl-fun-ride.jpg";
import hlFormulaE from "@/assets/images/work/enine/hl-formula-e.jpg";
import hlRessa from "@/assets/images/work/enine/hl-ressa.jpg";
import hlOki from "@/assets/images/work/enine/hl-oki.jpg";
import hlAdinda from "@/assets/images/work/enine/hl-adinda.jpg";
import hlAldi from "@/assets/images/work/enine/hl-aldi.jpg";
import hlAndi from "@/assets/images/work/enine/hl-andi.jpg";
import hlReisa from "@/assets/images/work/enine/hl-reisa.jpg";
import hlJenny from "@/assets/images/work/enine/hl-jenny.jpg";
import hlInabuyer from "@/assets/images/work/enine/hl-inabuyer.jpg";
import hlEnineTalk from "@/assets/images/work/enine/hl-enine-talk.jpg";
import hlPurwokerto from "@/assets/images/work/enine/hl-purwokerto.jpg";
import hlEprix from "@/assets/images/work/enine/hl-road-to-eprix.jpg";
import igMockup from "@/assets/images/work/enine/ig-mockup.webp";
import tiktokMockup from "@/assets/images/work/enine/tiktok-mockup.webp";
import youtubeMockup from "@/assets/images/work/enine/youtube-mockup.webp";
import igPage from "@/assets/images/work/enine/ig-page.jpg";
import tiktokPage from "@/assets/images/work/enine/tiktok-page.jpg";
import youtubePage from "@/assets/images/work/enine/youtube-page.jpg";
import catalogue from "@/assets/images/work/enine/catalogue.jpg";
import brochure from "@/assets/images/work/enine/brochure.webp";
import stand from "@/assets/images/work/enine/stand.webp";
import xbanner1 from "@/assets/images/work/enine/xbanner-1.jpg";
import xbanner2 from "@/assets/images/work/enine/xbanner-2.jpg";
import xbanner3 from "@/assets/images/work/enine/xbanner-3.jpg";
import xbanner4 from "@/assets/images/work/enine/xbanner-4.jpg";
import xbanner5 from "@/assets/images/work/enine/xbanner-5.jpg";
import banner1 from "@/assets/images/work/enine/banner-1.jpg";
import banner2 from "@/assets/images/work/enine/banner-2.jpg";
import banner3 from "@/assets/images/work/enine/banner-3.jpg";
import banner4 from "@/assets/images/work/enine/banner-4.jpg";
import banner5 from "@/assets/images/work/enine/banner-5.jpg";
import banner6 from "@/assets/images/work/enine/banner-6.jpg";
import product1 from "@/assets/images/work/enine/product-1.jpg";
import product2 from "@/assets/images/work/enine/product-2.jpg";
import product3 from "@/assets/images/work/enine/product-3.jpg";
import product4 from "@/assets/images/work/enine/product-4.jpg";
import product5 from "@/assets/images/work/enine/product-5.jpg";
import product6 from "@/assets/images/work/enine/product-6.jpg";
import product7 from "@/assets/images/work/enine/product-7.jpg";
import product8 from "@/assets/images/work/enine/product-8.jpg";
import event1 from "@/assets/images/work/enine/event-1.jpg";
import event2 from "@/assets/images/work/enine/event-2.jpg";
import event3 from "@/assets/images/work/enine/event-3.jpg";
import event4 from "@/assets/images/work/enine/event-4.jpg";
import event5 from "@/assets/images/work/enine/event-5.jpg";
import event6 from "@/assets/images/work/enine/event-6.jpg";
import event7 from "@/assets/images/work/enine/event-7.jpg";
import event8 from "@/assets/images/work/enine/event-8.jpg";
import event9 from "@/assets/images/work/enine/event-9.jpg";
import reel1 from "@/assets/images/work/enine/reel-1.jpg";
import reel2 from "@/assets/images/work/enine/reel-2.jpg";
import reel3 from "@/assets/images/work/enine/reel-3.jpg";
import webMobile from "@/assets/images/work/enine/web-mobile.webp";
import webDesktop from "@/assets/images/work/enine/web-desktop.webp";
import collabEvents1 from "@/assets/images/work/enine/collab-events-1.jpg";
import collabEvents2 from "@/assets/images/work/enine/collab-events-2.jpg";
import collabEvents3 from "@/assets/images/work/enine/collab-events-3.jpg";
import collabEvents4 from "@/assets/images/work/enine/collab-events-4.jpg";
import collabEvents5 from "@/assets/images/work/enine/collab-events-5.jpg";
import collabEvents6 from "@/assets/images/work/enine/collab-events-6.jpg";
import collabReisa1 from "@/assets/images/work/enine/collab-reisa-1.jpg";
import collabReisa2 from "@/assets/images/work/enine/collab-reisa-2.jpg";
import collabReisa3 from "@/assets/images/work/enine/collab-reisa-3.jpg";
import collabAdinda1 from "@/assets/images/work/enine/collab-adinda-1.jpg";
import collabAdinda2 from "@/assets/images/work/enine/collab-adinda-2.jpg";
import collabAdinda3 from "@/assets/images/work/enine/collab-adinda-3.jpg";
import collabAldi1 from "@/assets/images/work/enine/collab-aldi-1.jpg";
import collabAldi2 from "@/assets/images/work/enine/collab-aldi-2.jpg";
import collabAldi3 from "@/assets/images/work/enine/collab-aldi-3.jpg";
import collabAndi1 from "@/assets/images/work/enine/collab-andi-1.jpg";
import collabAndi2 from "@/assets/images/work/enine/collab-andi-2.jpg";
import collabAndi3 from "@/assets/images/work/enine/collab-andi-3.jpg";
import collabJenny1 from "@/assets/images/work/enine/collab-jenny-1.jpg";
import collabJenny2 from "@/assets/images/work/enine/collab-jenny-2.jpg";
import collabJenny3 from "@/assets/images/work/enine/collab-jenny-3.jpg";
import collabOkie1 from "@/assets/images/work/enine/collab-okie-1.jpg";
import collabOkie2 from "@/assets/images/work/enine/collab-okie-2.jpg";
import collabOkie3 from "@/assets/images/work/enine/collab-okie-3.jpg";
import collabRessa1 from "@/assets/images/work/enine/collab-ressa-1.jpg";
import collabRessa2 from "@/assets/images/work/enine/collab-ressa-2.jpg";
import collabRessa3 from "@/assets/images/work/enine/collab-ressa-3.jpg";

// Source: Figma "Projects" page, frame "Enine" (1127:1638): Overview, Visual Identity, Social Media,
// Brand Collaterals, Photography, Videography, Collaboration and Website Design.
// Links on the social handles, video covers and website mockups are the ones set in the Figma prototype.
// Copy is a draft based on the original Figma text; check it before launch.

// Enine red is #E82629; for text and small labels it is deepened so it stays readable.
const white: Theme = { bg: "#ffffff", text: "#1c1c1c", accent: "#c8161d" };
const mist: Theme = { bg: "#f4f4f4", text: "#1c1c1c", accent: "#c8161d" };
const night: Theme = { bg: "#141414", text: "#ffffff", accent: "#ff6b6b" };
const red: Theme = { bg: "#da1c24", text: "#ffffff", accent: "#ffffff" };

const set = (alts: string[], pics: Picture["src"][]): Picture[] => pics.map((src, i) => ({ src, alt: alts[i] }));

export const enine: CaseStudy = {
  cover: {
    src: cover,
    alt: "A yellow Enine T1 and a blue-and-yellow SE-8S on a red background bursting with light, beside the glowing Enine logo",
    // On a phone, keep the scooters and the logo between them in frame.
    position: "38% 50%",
  },

  intro: {
    lead: [
      "Enine is the electric vehicle brand of PT Ninetology Indonesia, a manufacturer that wants to help build Indonesia's electric vehicle ecosystem and lead it. With a wide range of models, fair prices and after-sales service behind it, Enine set out to be the partner that helps people switch from petrol to electric. Its rallying cry: Beralih ke Enine, switch to Enine.",
      "As its full-time graphic designer, I built the visual identity for the young brand and carried it into everything it put out: social media, print and point-of-sale collaterals, product and event photography, video, celebrity collaborations and a website design.",
    ],
    facts: [
      { label: "Company", value: "PT Ninetology Indonesia" },
      { label: "Role", value: "Graphic designer, full-time" },
      { label: "When", value: "May 2023 – May 2024" },
      { label: "Scope", value: "Identity, social, print, photo, video, web" },
    ],
  },

  sections: [
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Visual identity",
        title: "Red, bright and electric",
        body: "Enine speaks to women in the middle-to-upper market. Red leads the identity, for action, strength, energy, passion and importance, while light lines, glows and gradients make it feel modern and electric. The same look runs from Instagram highlight covers to a Shopee storefront; scroll the store to see all of it.",
      },
      highlights: set(
        [
          "Highlight cover: Motor Listrik, electric motorbikes",
          "Highlight cover: Sepeda Listrik, electric bikes",
          "Highlight cover: Happy Customer",
          "Highlight cover: Fun Ride with Aismoli",
          "Highlight cover: Formula E",
          "Highlight cover: Enine × Ressa Herlambang",
          "Highlight cover: Enine × Oki Agustina",
          "Highlight cover: Enine × Adinda Azani",
          "Highlight cover: Enine × Aldi Taher",
          "Highlight cover: Enine × Andi Soraya",
          "Highlight cover: Enine × Dr. Reisa",
          "Highlight cover: Enine × Jenny Cortez",
          "Highlight cover: Inabuyer",
          "Highlight cover: Enine Talk",
          "Highlight cover: Purwokerto",
          "Highlight cover: Road to E-Prix",
        ],
        [hlMotor, hlSepeda, hlHappy, hlFunRide, hlFormulaE, hlRessa, hlOki, hlAdinda, hlAldi, hlAndi, hlReisa, hlJenny, hlInabuyer, hlEnineTalk, hlPurwokerto, hlEprix],
      ),
      tiles: [
        {
          span: 4,
          label: "Price list post",
          picture: {
            src: viPoster,
            alt: "“Promo Greget” price list: the T1 at 8,499 jt and the SE-8S at 3,249 jt above a grid of every model and its price",
          },
        },
        {
          span: 3,
          label: "X-banner",
          picture: {
            src: viXbanner,
            alt: "“Subsidi 7 jt” X-banner: light instalments with no down payment, up to 1 jt off and a free raincoat, with two white bikes",
          },
        },
        {
          span: 5,
          label: "Shopee Mall store",
          window: 0.6,
          page: {
            src: viShopee,
            alt: "Enine Indonesia's official Shopee Mall store: a 4.4 sale banner, the whole range on a red stage and rows of product listings",
          },
        },
      ],
    },
    {
      kind: "accounts",
      theme: mist,
      heading: {
        eyebrow: "Social media content",
        title: "One look on every feed",
        body: "Instagram, TikTok and YouTube shared the same red system: product reels, promos, customer handovers and celebrity visits. Switch between the accounts, scroll through each profile, or open the live one from its handle.",
      },
      accounts: [
        {
          network: "Instagram",
          handle: "@eninemotor",
          url: "https://www.instagram.com/eninemotor/",
          mockup: { src: igMockup, alt: "Phone showing the @eninemotor Instagram profile, with red highlight covers and a grid of product posts" },
          page: {
            src: igPage,
            alt: "The @eninemotor Instagram profile: Enine Indonesia, electric vehicle dealership, 2,111 followers, highlight covers and a grid of product and promo posts",
          },
        },
        {
          network: "TikTok",
          handle: "@enineindonesia",
          url: "https://www.tiktok.com/@enineindonesia",
          mockup: { src: tiktokMockup, alt: "Phone showing the @enineindonesia TikTok profile and its grid of videos" },
          page: { src: tiktokPage, alt: "The @enineindonesia TikTok profile: 62K followers and 111.2K likes, with a grid of short videos" },
        },
        {
          network: "YouTube",
          handle: "@enineindonesia",
          url: "https://www.youtube.com/@enineindonesia",
          mockup: { src: youtubeMockup, alt: "Phone showing the Enine Indonesia YouTube channel and its video thumbnails" },
          page: {
            src: youtubePage,
            alt: "The Enine Indonesia YouTube channel: a banner of the range and video thumbnails, including the Enine Jalan Jalan series with guest stars",
          },
        },
      ],
    },
    {
      kind: "board",
      theme: white,
      heading: {
        eyebrow: "Brand collaterals",
        title: "From the showroom to the roadside",
        body: "The same red system, scaled for print: a product catalogue, a brochure, X-banners for dealers and expos, roadside banners and an acrylic table stand for the Ramadan promo. The banners change on their own, as they do in the Figma prototype.",
      },
      tiles: [
        { span: 8, label: "Catalogue", picture: { src: catalogue, alt: "Open Enine product catalogue showing the range of bikes and scooters with their specifications" } },
        {
          span: 4,
          label: "X-banner",
          frames: set(
            [
              "X-banner “Subsidi 7 jt” with partner logos and two white bikes",
              "X-banner “Subsidi 7 jt”: light instalments, no down payment, up to 1 jt off",
              "X-banner: electric bikes from 2 jt, electric motorbikes from 7 jt",
              "White X-banner listing the T1, V-3S, V-5 and N-1 with their features",
              "White X-banner listing the SE-5S, SE-8S and the NE series with their features",
            ],
            [xbanner1, xbanner2, xbanner3, xbanner4, xbanner5],
          ),
        },
        { span: 3, label: "Brochure", cutout: true, picture: { src: brochure, alt: "Two Enine brochure pages listing electric motorbikes with prices and a QR code" } },
        {
          span: 6,
          label: "Banner",
          frames: set(
            [
              "Roadside banner “Promo Lebaran 2024” with Adira finance and 200 free gifts",
              "Banner “Limited Time Offer”: the SE-8S from Rp 2.XXX.XXX",
              "Banner: electric bikes from 2 jt and electric motorbikes from 7 jt, with 300 free gifts",
              "Banner “Sobat Expo Lebaran 2024” with Adira finance",
              "Banner “Promo Lebaran 2024” in a second layout, with 200 free gifts",
              "Banner: electric bikes from 2 jt",
            ],
            [banner1, banner2, banner3, banner4, banner5, banner6],
          ),
        },
        { span: 3, label: "Acrylic stand", cutout: true, picture: { src: stand, alt: "Acrylic table stand with the Ramadan promo price list, lit from below" } },
      ],
    },
    {
      kind: "gallery",
      theme: night,
      heading: {
        eyebrow: "Photography",
        title: "Every detail, every launch",
        body: "Studio shots show each bike clean on white, down to the switches and the tail light; event photos catch the expos, talk shows and test rides. Pick an album, then a thumbnail to see it large.",
      },
      albums: [
        {
          label: "Product",
          photos: set(
            [
              "The white NE-1 electric bike with a front basket, in the studio",
              "The NE-1's handlebars, round headlight and seat from the front",
              "Side detail of the NE-1: the Enine logo, the red stripes and the rear hub motor",
              "Close-up of the NE-1's hub motor and rear suspension",
              "The NE-1's handlebar and digital display from the rider's seat",
              "Close-up of a handlebar grip with a red power switch",
              "Close-up of the handlebar controls: light, horn and indicator switches",
              "The NE-1 from behind, with its red tail light and the Enine logo",
            ],
            [product1, product2, product3, product4, product5, product6, product7, product8],
          ),
        },
        {
          label: "Event",
          photos: set(
            [
              "A mint Enine scooter on show at a mall exhibition",
              "Racing simulators set up at the Road to E-Prix esports stand",
              "A visitor trying a racing simulator at the Road to E-Prix stand",
              "The Enine team in red on stage after a talk show",
              "Two women posing for phone cameras at an Enine stand",
              "Smiling visitors trying Enine scooters at an expo",
              "Indonesia's Deputy Minister of Trade, Jerry Sambuaga, speaking at the EV Expo",
              "A woman test-riding a white Enine scooter between traffic cones",
              "Guests in suits gathered around the bikes at the Enine stand",
            ],
            [event1, event2, event3, event4, event5, event6, event7, event8, event9],
          ),
        },
      ],
    },
    {
      kind: "reels",
      theme: white,
      heading: {
        eyebrow: "Videography",
        title: "Short, loud and very red",
        body: "Reels gave each bike a personality: the NE-1 as cool, modern and current; a day out on the NE series; and a joke about how much fuss a petrol motorbike can be. Click a cover to watch the video where it was posted.",
      },
      reels: [
        {
          title: "Enine NE-1: kece, modern, kekinian",
          source: "Instagram",
          url: "https://www.instagram.com/p/C4uTgBBLK-u/",
          cover: { src: reel1, alt: "Reel cover: a rider on a grey NE-1 in a red-toned street, titled “Enine NE-1, kece, modern, kekinian”" },
        },
        {
          title: "A day with the NE series",
          source: "Google Drive",
          url: "https://drive.google.com/file/d/1mNgfhjn8dVPY6dxtzrkN3660giLyhPER/view?usp=sharing",
          cover: { src: reel2, alt: "Video still: two riders on red NE bikes at a drive-through on a rainy day, titled “Enine, a day with NE series”" },
        },
        {
          title: "Si paling ribet bawa motor",
          source: "Instagram",
          url: "https://www.instagram.com/p/C5QUKW-vQaB/",
          cover: { src: reel3, alt: "Reel cover: two young men wrestling with a mint scooter, titled “Si paling ribet bawa motor”" },
        },
      ],
    },
    {
      kind: "people",
      theme: mist,
      heading: {
        eyebrow: "Collaboration",
        title: "Familiar faces on Enine",
        body: "Celebrities and creators took home their own Enine bikes and shared them with their followers, and each handover became content. Each tile plays through its photos, one after another.",
      },
      people: [
        {
          name: "Events",
          photos: set(
            [
              "Two guests posing in front of rows of Enine scooters at an ITC mall showroom",
              "Guests and the Enine team in red looking over the bikes at the opening",
              "A guest in a red shirt trying an Enine scooter, surrounded by visitors",
              "Two visitors on an Enine scooter, one making a finger-heart",
              "A talk show on the Enine stage at ITC, with the audience watching",
              "A host and a guest on the talk show stage",
            ],
            [collabEvents1, collabEvents2, collabEvents3, collabEvents4, collabEvents5, collabEvents6],
          ),
        },
        {
          name: "Dr. Reisa",
          photos: set(
            [
              "Dr. Reisa and a friend sitting on a white Enine bike in front of a house",
              "Dr. Reisa and her friend on the white Enine bike, smiling",
              "Dr. Reisa and her friend on the white Enine bike, laughing",
            ],
            [collabReisa1, collabReisa2, collabReisa3],
          ),
        },
        {
          name: "Adinda Azani",
          photos: set(
            [
              "Adinda Azani and a friend beside a newly unwrapped white Enine bike on a garden drive",
              "Adinda Azani posing on the lawn with the Enine team",
              "Adinda Azani and a member of the Enine team, thumbs up",
            ],
            [collabAdinda1, collabAdinda2, collabAdinda3],
          ),
        },
        {
          name: "Aldi Taher",
          photos: set(
            [
              "Aldi Taher and his family unwrapping a white Enine scooter",
              "Aldi Taher and the Enine team waving beside the white scooter",
              "Aldi Taher and the Enine team, thumbs up beside the white scooter",
            ],
            [collabAldi1, collabAldi2, collabAldi3],
          ),
        },
        {
          name: "Andi Soraya",
          photos: set(
            [
              "Andi Soraya unwrapping a pink Enine bike in her driveway",
              "Andi Soraya and the Enine team with the pink bike, thumbs up",
              "Andi Soraya, her family and the Enine team with the pink bike",
            ],
            [collabAndi1, collabAndi2, collabAndi3],
          ),
        },
        {
          name: "Jenny Cortez",
          photos: set(
            [
              "Jenny Cortez and her daughter unwrapping a mint Enine bike",
              "Jenny Cortez riding the mint Enine bike with her daughter on the back",
              "Jenny Cortez, her family and the Enine team with the mint bike outdoors",
            ],
            [collabJenny1, collabJenny2, collabJenny3],
          ),
        },
        {
          name: "Okie Agustina ft Kiesha Alvaro",
          photos: set(
            [
              "Okie Agustina and Kiesha Alvaro with the Enine team and a bike still in its wrapping",
              "Unwrapping a blue Enine bike in the courtyard",
              "Okie Agustina, Kiesha Alvaro and the Enine team with the blue bike",
            ],
            [collabOkie1, collabOkie2, collabOkie3],
          ),
        },
        {
          name: "Ressa Herlambang",
          photos: set(
            [
              "Ressa Herlambang and the Enine team, thumbs up, at night",
              "Ressa Herlambang trying his Enine scooter, its headlight on",
              "The Enine team filming the handover in a lobby at night",
            ],
            [collabRessa1, collabRessa2, collabRessa3],
          ),
        },
      ],
    },
    {
      kind: "devices",
      theme: white,
      heading: {
        eyebrow: "Website design",
        title: "A showroom in your pocket",
        body: "A website design for mobile and desktop that puts each bike front and centre: a big model name, a short pitch and an order button always in reach. Click either device to try the Figma prototype.",
      },
      screens: [
        {
          label: "Mobile",
          url: "https://www.figma.com/proto/01fq5bVUnqTCoC3PALGsau/Website-Enine?page-id=76%3A3774&type=design&node-id=76-3775&viewport=240%2C497%2C0.06&t=dSt1zlNcCwqOuW5E-1&scaling=scale-down&mode=design",
          picture: { src: webMobile, alt: "Phone showing the Enine website: the sage-green V5 Lit under “Inovasi Bergerak Maju”, with Order Now buttons" },
        },
        {
          label: "Desktop",
          url: "https://www.figma.com/proto/01fq5bVUnqTCoC3PALGsau/Website-Enine?page-id=0%3A1&type=design&node-id=1-2&viewport=240%2C497%2C0.06&t=lKF7QAyzsAvYmcNV-1&scaling=scale-down&mode=design",
          picture: { src: webDesktop, alt: "Laptop showing the Enine website: the M1 scooter beside the headline “Akselerasi dengan Listrik”" },
        },
      ],
    },
    {
      kind: "statement",
      // Dark, so it doesn't run into the red closing band below.
      theme: night,
      eyebrow: "The result",
      text: "In two months, Enine's Instagram gained more than 2,000 followers, and the brand looked like itself wherever people met it, from a dealer's X-banner to a celebrity's feed.",
    },
  ],

  outro: {
    theme: red,
    logo: { src: logo, alt: "Enine logo" },
    devices: [
      { src: reel1, alt: "Enine NE-1 reel cover" },
      { src: reel3, alt: "“Si paling ribet bawa motor” reel cover" },
    ],
  },
};
