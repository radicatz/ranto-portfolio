import type { CaseStudy, Picture, Theme } from "./types";

import cover from "@/assets/images/work/smf/cover.jpg";
import smfLogo from "@/assets/images/work/smf/smf-logo.svg";
import dsLogo from "@/assets/images/work/smf/ds-logo.svg";
import empowerLogo from "@/assets/images/work/smf/empower-logo.png";
import batik from "@/assets/images/work/smf/batik-tile.svg";
import portrait from "@/assets/images/work/smf/portrait.jpg";
import phone from "@/assets/images/work/smf/phone.png";
import dsStory1 from "@/assets/images/work/smf/ds-story-1.jpg";
import dsStory2 from "@/assets/images/work/smf/ds-story-2.jpg";
import dsStory3 from "@/assets/images/work/smf/ds-story-3.jpg";
import dsStory4 from "@/assets/images/work/smf/ds-story-4.jpg";
import dsStory5 from "@/assets/images/work/smf/ds-story-5.jpg";
import feed11 from "@/assets/images/work/smf/ds-feed-1-1.jpg";
import feed12 from "@/assets/images/work/smf/ds-feed-1-2.jpg";
import feed13 from "@/assets/images/work/smf/ds-feed-1-3.jpg";
import feed14 from "@/assets/images/work/smf/ds-feed-1-4.jpg";
import feed21 from "@/assets/images/work/smf/ds-feed-2-1.jpg";
import feed22 from "@/assets/images/work/smf/ds-feed-2-2.jpg";
import feed23 from "@/assets/images/work/smf/ds-feed-2-3.jpg";
import feed24 from "@/assets/images/work/smf/ds-feed-2-4.jpg";
import feed31 from "@/assets/images/work/smf/ds-feed-3-1.jpg";
import feed32 from "@/assets/images/work/smf/ds-feed-3-2.jpg";
import feed33 from "@/assets/images/work/smf/ds-feed-3-3.jpg";
import feed34 from "@/assets/images/work/smf/ds-feed-3-4.jpg";
import feed41 from "@/assets/images/work/smf/ds-feed-4-1.jpg";
import feed42 from "@/assets/images/work/smf/ds-feed-4-2.jpg";
import feed43 from "@/assets/images/work/smf/ds-feed-4-3.jpg";
import feed44 from "@/assets/images/work/smf/ds-feed-4-4.jpg";
import feed51 from "@/assets/images/work/smf/ds-feed-5-1.jpg";
import feed52 from "@/assets/images/work/smf/ds-feed-5-2.jpg";
import feed53 from "@/assets/images/work/smf/ds-feed-5-3.jpg";
import feed54 from "@/assets/images/work/smf/ds-feed-5-4.jpg";
import feed61 from "@/assets/images/work/smf/ds-feed-6-1.jpg";
import feed62 from "@/assets/images/work/smf/ds-feed-6-2.jpg";
import feed63 from "@/assets/images/work/smf/ds-feed-6-3.jpg";
import feed64 from "@/assets/images/work/smf/ds-feed-6-4.jpg";
import polaroid1 from "@/assets/images/work/smf/polaroid-1.jpg";
import polaroid2 from "@/assets/images/work/smf/polaroid-2.jpg";
import polaroid3 from "@/assets/images/work/smf/polaroid-3.jpg";
import polaroid4 from "@/assets/images/work/smf/polaroid-4.jpg";
import polaroid5 from "@/assets/images/work/smf/polaroid-5.jpg";
import polaroid6 from "@/assets/images/work/smf/polaroid-6.jpg";
import watercolor from "@/assets/images/work/smf/watercolor.webp";
import post1 from "@/assets/images/work/smf/eh-post-1.jpg";
import post2 from "@/assets/images/work/smf/eh-post-2.jpg";
import post3 from "@/assets/images/work/smf/eh-post-3.jpg";
import post4 from "@/assets/images/work/smf/eh-post-4.jpg";
import post5 from "@/assets/images/work/smf/eh-post-5.jpg";
import post6 from "@/assets/images/work/smf/eh-post-6.jpg";
import ehStory11 from "@/assets/images/work/smf/eh-story-1-1.jpg";
import ehStory12 from "@/assets/images/work/smf/eh-story-1-2.jpg";
import ehStory21 from "@/assets/images/work/smf/eh-story-2-1.jpg";
import ehStory22 from "@/assets/images/work/smf/eh-story-2-2.jpg";
import ehStory31 from "@/assets/images/work/smf/eh-story-3-1.jpg";
import ehStory32 from "@/assets/images/work/smf/eh-story-3-2.jpg";
import ehStory33 from "@/assets/images/work/smf/eh-story-3-3.jpg";
import ehStory34 from "@/assets/images/work/smf/eh-story-3-4.jpg";
import doodleShop from "@/assets/images/work/smf/doodle-shop.svg";
import doodleSocial from "@/assets/images/work/smf/doodle-social.svg";
import doodleIdeas from "@/assets/images/work/smf/doodle-ideas.svg";
import doodleShare from "@/assets/images/work/smf/doodle-share.svg";

// Source: Figma "Projects" page, component "DS Modest - Overview" (1815:2852), eight frames.
// Copy is a draft based on the original Figma text; check it before launch.

// SMF olive, darkened where it is used for small text so it stays readable on white.
const white: Theme = { bg: "#ffffff", text: "#1c1c1c", accent: "#6f6833" };
// DS Modest: soft window light, with the brand gold deepened for text.
const mist: Theme = { bg: "#fafbfd", text: "#1c1c1c", accent: "#86690f" };
// Empower Her: Lavender Blush with Penn Red highlights, from its style sheet.
const blush: Theme = { bg: "#fef2f4", text: "#101023", accent: "#a21011" };
const pennRed: Theme = { bg: "#a21011", text: "#ffffff", accent: "#fef2f4" };
// The SMF logo's letters are cut out of the circle, so the closing band needs a light background.
const cream: Theme = { bg: "#f4f1e6", text: "#1c1c1c", accent: "#6f6833" };

const feed = (alts: string[], pics: Picture["src"][]): Picture[] => pics.map((src, i) => ({ src, alt: alts[i] }));

export const smf: CaseStudy = {
  cover: {
    src: cover,
    alt: "A woman in a beige DS Modest dress with a blush-pink hijab whose long end flies out across a bright studio",
    // Keep the model in frame when a phone crops the wide photo.
    position: "12% 50%",
  },

  intro: {
    lead: [
      "SMF (PT Suminar Margaria Fashindo) calls itself an exploratory workshop of ideas: a holding company built on constant design innovation and creative expression, making up-to-date, good-value products without giving up quality.",
      "As a full-time graphic designer, I kept the visual identity consistent for its fashion brand, DS Modest, and for the community it started, DS Empower Her, from Instagram feeds and stories to the visual style itself.",
    ],
    facts: [
      { label: "Company", value: "PT Suminar Margaria Fashindo" },
      { label: "Role", value: "Graphic designer, full-time" },
      { label: "Brands", value: "DS Modest, DS Empower Her" },
      { label: "Scope", value: "Visual identity, social media content" },
    ],
  },

  sections: [
    {
      kind: "brands",
      theme: white,
      heading: {
        eyebrow: "The house",
        title: "One house, two voices",
        body: "SMF runs businesses in retail, fashion, logistics, manufacturing, hotels and restaurants. On the fashion side it speaks through two names, and each needed a look of its own that still felt like family.",
      },
      ribbon: batik,
      parent: { src: smfLogo, alt: "SMF logo: lowercase smf in white inside an olive circle" },
      brands: [
        {
          logo: { src: dsLogo, alt: "DS Modest logo: interlocking gold D and S" },
          name: "DS Modest",
          text: "A Muslim fashion label for modern, modest everyday wear.",
        },
        {
          logo: { src: empowerLogo, alt: "Empower Her logo, the O drawn as a pink flower" },
          name: "DS Empower Her",
          text: "The community DS Modest created for women to grow, learn and connect.",
        },
      ],
    },
    {
      kind: "spotlight",
      theme: mist,
      reverse: true,
      logo: { src: dsLogo, alt: "DS Modest" },
      heading: {
        eyebrow: "DS Modest",
        title: "Modest, modern, made to be seen",
        body: "For DS Modest, I shaped an Instagram content strategy around the designs themselves. The visuals show modest fashion as elegant and easy to wear, pairing trend-forward styling with the brand's values of authenticity and inclusivity.",
      },
      picture: { src: portrait, alt: "Portrait of a model in a pale grey hijab and white blouse, in soft window light" },
    },
    {
      kind: "stories",
      theme: white,
      heading: {
        eyebrow: "Instagram stories",
        title: "Small rituals, one story at a time",
        body: "From mood board to final post, stories kept the conversation going around the New Ultrafine Paris collection: a hijab-care tip, a colour hint, a question box, a behind-the-scenes peek and a poll.",
      },
      phone: {
        frame: { src: phone, alt: "" },
        profile: { handle: "ds.modest", avatar: { src: dsLogo, alt: "" } },
      },
      sets: [
        [
          { src: dsStory1, alt: "Story “Morning!”: a weekend hijab-care tip for the New Ultrafine Paris, with a model in a blush hijab" },
          { src: dsStory2, alt: "Story “Hint”: a peachy colour teaser with a Beige, Apricot or Sand poll over boxed hijabs" },
          { src: dsStory3, alt: "Story with a question box: “Got questions about the Worry Free Hijab Series?”" },
          { src: dsStory4, alt: "Story: a camera filming the photo shoot, asking “Are you ready to see the behind-the-scenes?”" },
          { src: dsStory5, alt: "Story poll: “Which one do you like from our peach to brown New Ultrafine Paris?” over four hanging hijabs" },
        ],
      ],
    },
    {
      kind: "feed",
      theme: mist,
      heading: {
        eyebrow: "Instagram feed",
        title: "A feed in soft neutrals",
        body: "Product spotlights, lifestyle shoots and Reels covers, curated to lift engagement and drive traffic. Every post keeps the same soft palette and window light, so the grid reads as one collection; each square here plays through the posts that filled it.",
      },
      cells: [
        feed(
          [
            "“Unveil: the perfect hijab colour for your season”, with hijabs hanging in a row of colours",
            "Blush Ultrafine hijab folded in its grey DS Modest box",
            "Grey Ultrafine hijab draped over its box",
            "Two models, one in beige and one in white hijabs",
          ],
          [feed11, feed12, feed13, feed14],
        ),
        feed(
          [
            "Two smiling models in blush hijabs",
            "Two models in beige and white hijabs, heads together",
            "Two models in mauve and taupe hijabs",
            "“Worry Free Hijab Series”: Ultrafine hijabs knotted on a rail in a row of colours",
          ],
          [feed21, feed22, feed23, feed24],
        ),
        feed(
          [
            "Close-up of blush and mauve hijabs with the gold DS pin",
            "DS Modest boxes in grey, blush and mauve, seen from above",
            "A stack of folded hijabs in pinks, greys and creams",
            "A model adjusting a white hijab",
          ],
          [feed31, feed32, feed33, feed34],
        ),
        feed(
          [
            "Two models laughing in lilac hijabs and white outfits",
            "A model smiling in a lilac hijab",
            "Two models in blush and rose hijabs",
            "A model in a pale grey hijab and white blouse",
          ],
          [feed41, feed42, feed43, feed44],
        ),
        feed(
          [
            "A tall stack of folded hijabs in every colour of the range",
            "Close-up of a white hijab with the gold DS pin",
            "A model in a peach hijab",
            "“Easy to care, light to wear”: a grey hijab with the DS logo",
          ],
          [feed51, feed52, feed53, feed54],
        ),
        feed(
          [
            "Two models in grey and silver hijabs",
            "Two models in grey hijabs, laughing",
            "Blush hijab in its Ultrafine box",
            "Two models in white and pink hijabs",
          ],
          [feed61, feed62, feed63, feed64],
        ),
      ],
    },
    {
      kind: "polaroids",
      theme: blush,
      logo: { src: empowerLogo, alt: "Empower Her" },
      heading: {
        eyebrow: "DS Empower Her",
        title: "A community, not just a feed",
        body: "Empower Her is a supportive space where women come together to grow, learn and become the best versions of themselves. I built its Instagram from educational posts, inspirational quotes and community highlights, so members feel seen and encouraged.",
      },
      decor: [{ src: doodleShop, corner: "top-right", size: 220, inset: true }],
      photos: [
        { src: polaroid1, alt: "A speaker in pink presenting “Why personal finance is important” to an audience" },
        { src: polaroid3, alt: "A woman in a blush hijab speaking into a microphone" },
        { src: polaroid2, alt: "Four women in pink hijabs posing together at an Empower Her event" },
        { src: polaroid4, alt: "A host in a floral shirt and pink hijab with a microphone" },
        { src: polaroid5, alt: "A smiling guest holding up a gift beside flowers and gift bags" },
      ],
    },
    {
      kind: "identity",
      theme: blush,
      heading: {
        eyebrow: "Visual identity",
        title: "Warm, handmade, personal",
        body: "The style borrows from a scrapbook, so the feed feels made by a friend rather than a brand: photos cut out with watercolour edges or printed like instant photos, headlines on tilted red highlights and doodles in the margins.",
      },
      decor: [{ src: doodleSocial, corner: "top-left", size: 280, inset: true }],
      cutout: { src: watercolor, alt: "Two women in hijabs walking with shopping bags, cut out with watercolour edges" },
      print: { src: polaroid6, alt: "A speaker in a pink blazer laughing, printed as an instant photo" },
      notes: [
        { label: "Subject", value: "Women and community activity" },
        { label: "Imagery", value: "Watercolour cut-outs and photo-frame prints" },
        { label: "Headlines", value: "PP Editorial New, on tilted highlights" },
        { label: "Body text", value: "Gotham" },
        { label: "Details", value: "Hand-drawn doodles and note-style callouts" },
      ],
      palette: [
        { name: "Penn Red", hex: "#A21011" },
        { name: "September Pink", hex: "#E6AFAC" },
        { name: "Lavender Blush", hex: "#FEF2F4" },
      ],
    },
    {
      kind: "posts",
      theme: blush,
      heading: {
        eyebrow: "Instagram feed",
        title: "Travel, her way",
        body: "A travel series of carousels, quizzes and a live-session flyer, each built on watercolour cut-outs with a red highlight on the words that matter. Hover over a post to see all of it.",
      },
      decor: [
        { src: doodleShare, corner: "bottom-right", size: 220, inset: true },
        { src: doodleIdeas, corner: "bottom-left", size: 260, inset: true },
      ],
      posts: [
        { src: post1, alt: "Carousel cover “5 Top Destinations for Solo Female Travelers”: a collage of waterfalls, towers, mountains and temples" },
        { src: post2, alt: "Carousel cover “Must-Follow Indonesian Travel YouTubers You Need to Check Out”, with video stills as prints" },
        { src: post3, alt: "Carousel cover “5 Perfect Short Getaways from Jakarta” over a watercolour-edged waterfall" },
        { src: post4, alt: "Flyer for the Instagram Live “Making Your Ultimate Travel Game Plan” with guest Ajhy Ayna, 24 October 2024" },
        { src: post5, alt: "Quiz post “Psikologi Healing: Pantai vs Gunung”, beach or mountain, which suits you?" },
        { src: post6, alt: "Post “Planner or Free Spirit?”: two travellers hanging from a train handle, asking which type you are" },
      ],
    },
    {
      kind: "stories",
      theme: blush,
      heading: {
        eyebrow: "Instagram stories",
        title: "Quizzes, polls and quick tips",
        body: "Stories invited the community to join in: a quiz about which city is called Serambi Mekkah, a pick-your-travel-essentials poll and midweek tips for a short holiday. Tap a story to skip ahead.",
      },
      decor: [{ src: doodleSocial, corner: "bottom-right", size: 260, inset: true }],
      sets: [
        [
          { src: ehStory11, alt: "Quiz Time story: “Which city is known as Serambi Mekkah?” with Palembang, Makassar and Banda Aceh as answers" },
          { src: ehStory12, alt: "The Answer story: Banda Aceh, with a short note on why it carries the name" },
        ],
        [
          { src: ehStory21, alt: "Poll story “Choose the accessories you must bring when travelling”: sunnies, earphones, hat and jewellery" },
          { src: ehStory22, alt: "Poll story “Choose your must-have travel essentials”: travel pillow, charger, camera and tumbler" },
        ],
        [
          { src: ehStory31, alt: "Midweek travel tips story: three tips for a short holiday, over a watercolour beach cove" },
          { src: ehStory32, alt: "Tip 1, “Pilih tempat destinasi yang dekat”: pick a destination close to home" },
          { src: ehStory33, alt: "Tip 2, “Bawa barang seperlunya”: pack only what you need, with two women carrying DS Modest bags" },
          { src: ehStory34, alt: "Tip 3, “Fokus ke relaksasi”: focus on relaxing, with a woman resting outdoors" },
        ],
      ],
    },
    {
      kind: "statement",
      theme: pennRed,
      eyebrow: "The result",
      text: "The content built a real sense of community. Empower Her became a trusted space for personal growth, and DS Modest grew closer to the women who wear it.",
      decor: [{ src: doodleIdeas, corner: "top-right", size: 260, inset: true }],
    },
  ],

  outro: {
    theme: cream,
    logo: { src: smfLogo, alt: "SMF logo" },
    devices: [
      { src: feed11, alt: "DS Modest post “Unveil: the perfect hijab colour for your season”" },
      { src: post6, alt: "Empower Her post “Planner or Free Spirit?”" },
    ],
  },
};
