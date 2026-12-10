'use client';
/* Affluent Hub — the jungle site. Page logic (scroll story, frame playback, living stills, routing).
   Ported from the single-file site by port/gen.py; the template lives in View.jsx. */
import React from 'react';
import Lenis from 'lenis';
import View from './View';
import IntroFilm from './IntroFilm';

var WA_NUMBER = '918779777421';
/* contact form → email. The site is a static export (no server), so a relay posts the form to this inbox.
   After the first real submission FormSubmit emails this address once to confirm; click Activate in that email.
   Afterwards you can swap MAIL_TO in FORM_URL for the random alias FormSubmit gives you, so the address stays out of the page code. */
var MAIL_TO = 'connect@afluenthub.com';
/* where contact-form messages are delivered (sent in the background; the visitor stays on the page) */
var FORM_TO = 'affluenthub001@gmail.com';
var FORM_URL = 'https://formsubmit.co/ajax/' + FORM_TO;
/* Branded "New Contact Submission" email: paste the Google Apps Script web-app URL (ends in /exec) here.
   Setup is in contact-email/README.md. While this is empty the form falls back to FormSubmit above. */
var MAIL_SCRIPT = '';
function mailTo(subject, body) { return 'mailto:' + MAIL_TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body); }
function waTo(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
function seqKill(Q) {
  if (!Q) return;
  Q.dead = true;
  if (Q.bm) { for (var k in Q.bm) { try { Q.bm[k].close(); } catch (err) {} } Q.bm = {}; }
}

export default class Site extends React.Component {
  D() {
    if (!this._d) this._d = {
      ASSETS: {"lionVid": "/assets/img/lionVid.mp4", "lionVidM": "/assets/img/lionVidM.mp4", "valleyVid": "/assets/img/valleyVid.mp4", "lionStart": "/assets/img/lionStart.webp", "lionStartM": "/assets/img/lionStartM.webp", "lionEnd": "/assets/img/lionEnd.webp", "lionEndM": "/assets/img/lionEndM.webp", "portrait": "/assets/img/portrait.webp", "portraitM": "/assets/img/portraitM.webp", "eagle": "/assets/img/eagle.webp", "eagleM": "/assets/img/eagleM.webp", "fox": "/assets/img/fox.webp", "foxM": "/assets/img/foxM.webp", "peacock": "/assets/img/peacock.webp", "peacockM": "/assets/img/peacockM.webp", "elephant": "/assets/img/elephant.webp", "elephantM": "/assets/img/elephantM.webp", "monkeys": "/assets/img/monkeys.webp", "monkeysM": "/assets/img/monkeysM.webp", "deer": "/assets/img/deer.webp", "deerM": "/assets/img/deerM.webp", "tiger": "/assets/img/tiger.webp", "tigerM": "/assets/img/tigerM.webp", "owl": "/assets/img/owl.webp", "owlM": "/assets/img/owlM.webp", "croc": "/assets/img/croc.webp", "crocM": "/assets/img/crocM.webp", "valley": "/assets/img/valley.webp", "valleyM": "/assets/img/valleyM.webp", "clearing": "/assets/img/clearing.webp", "clearingM": "/assets/img/clearingM.webp", "canopy": "/assets/img/canopy.webp", "canopyM": "/assets/img/canopyM.webp", "felled": "/assets/img/felled.webp", "felledM": "/assets/img/felledM.webp", "ambient": "/assets/img/ambient.mp4", "dm_lionEnd": "/assets/img/dm_lionEnd.webp", "dm_eagle": "/assets/img/dm_eagle.webp", "dm_fox": "/assets/img/dm_fox.webp", "dm_peacock": "/assets/img/dm_peacock.webp", "dm_elephant": "/assets/img/dm_elephant.webp", "dm_monkeys": "/assets/img/dm_monkeys.webp", "dm_deer": "/assets/img/dm_deer.webp", "dm_tiger": "/assets/img/dm_tiger.webp", "dm_owl": "/assets/img/dm_owl.webp", "dm_croc": "/assets/img/dm_croc.webp", "dm_portrait": "/assets/img/dm_portrait.webp", "dm_canopy": "/assets/img/dm_canopy.webp", "dm_clearing": "/assets/img/dm_clearing.webp", "s_lion": "/assets/img/s_lion.mp4", "s_lionM": "/assets/img/s_lionM.mp4", "plate": "/assets/img/plate.webp", "plateM": "/assets/img/plateM.webp", "cubSheet": "/assets/img/cubSheet.webp"},

      WA: 'https://wa.me/918779777421?text=' + encodeURIComponent('Hi Affluent Hub, I would like to book a strategy call.'),

      ANIMALS: [
        { key: 'lion', proofH: 'The 6-step method', proofT: 'Six steps from discovery to optimisation. One senior strategist per account, no handoffs.', slug: 'strategy', animal: 'The Lion', service: 'Brand and growth strategy', short: 'brand strategy', cta: 'Explore brand strategy',
          img: 'portrait', still: 'lionEnd', pos: '70% 40%', tile: '70% 40%',
          alt: 'A male lion resting on a mossy rock, looking calmly into the camera',
          msg: 'Real growth is never accidental. It takes vision, intelligence, and the courage to lead.',
          list: ['Brand identity', 'Growth strategy', 'Positioning and messaging', 'Market and competitor research', 'Go-to-market planning', 'Marketing audits'],
          wild: 'This forest is our home. We want our children to inherit a living jungle, not an empty landscape. Protect the trees that protect us all.',
          wildShort: 'Protect the trees that protect us all.' },
        { key: 'eagle', proofH: 'Google, Meta and LinkedIn', proofT: 'Bids, audiences and creatives optimised by hand every week. A 35% average ROAS lift within 90 days.', slug: 'performance-marketing', animal: 'The Eagle', service: 'Performance marketing', short: 'performance marketing', cta: 'Explore performance marketing',
          img: 'eagle', pos: '24% 40%', tile: '24% 40%',
          alt: 'An eagle perched on a mossy branch above a misty rainforest at sunrise',
          msg: 'Great campaigns do more than attract attention. They find the right audience, identify opportunity, and turn visibility into measurable action.',
          list: ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'Campaign strategy', 'Retargeting', 'Conversion optimisation', 'Advertising analytics'],
          wild: 'From above, every tree is part of a greater picture. When one disappears, the whole landscape changes. Protect the forests that give wildlife a home.',
          wildShort: 'When one tree disappears, the whole landscape changes.' },
        { key: 'fox', proofH: 'Zero black boxes', proofT: 'Live dashboards and full ownership of your ad accounts. No hidden fees, ever.', slug: 'ai-automation', animal: 'The Fox', service: 'AI automation', short: 'AI automation', cta: 'Discover AI automation',
          img: 'fox', pos: '82% 55%', tile: '82% 55%',
          alt: 'A fox stepping through a dark forest lit by fireflies',
          msg: 'Work smarter. Respond faster. Eliminate repetitive tasks. Build systems that allow your team to focus on what matters.',
          list: ['AI workflow automation', 'n8n and Make integrations', 'AI agents', 'Lead qualification', 'CRM automation', 'Automated reporting', 'Intelligent customer journeys'],
          wild: 'Intelligence means thinking beyond today. Leave room for the next generation of life to grow, explore, and thrive.',
          wildShort: 'Leave room for the next generation of life to grow, explore, and thrive.' },
        { key: 'peacock', proofH: 'Built in-house', proofT: 'Every creative, line of copy and landing page is made by our own team. No outsourcing.', slug: 'creative', animal: 'The Peacock', service: 'Creative and brand storytelling', short: 'creative', cta: 'Explore Creative Studio',
          img: 'peacock', pos: '20% 50%', tile: '20% 50%',
          alt: 'A peacock with its tail fanned in a shaft of forest sunlight',
          msg: 'Attention is earned through creativity. Give your audience something beautiful, meaningful, and impossible to ignore.',
          list: ['UGC content', 'CGI videos', 'AI-generated videos', 'Creative direction', 'Brand films', 'Social media content', 'Visual storytelling'],
          wild: 'Our colours, our feathers, our lives — nature created this beauty. Protect the habitats that allow the world’s wonders to exist.',
          wildShort: 'Protect the habitats that allow the world’s wonders to exist.' },
        { key: 'elephant', proofH: 'Keywords that compound', proofT: 'Researched, high-intent keyword lists built around how your buyers actually search, not just what is popular.', slug: 'seo', animal: 'The Elephant', service: 'SEO and organic growth', short: 'organic growth', cta: 'Discover organic growth',
          img: 'elephant', pos: '72% 55%', tile: '72% 55%',
          alt: 'An elephant walking along a misty forest path between tall trees',
          msg: 'Lasting growth is built over time. Strong foundations, useful content, and consistent strategy create momentum that compounds.',
          list: ['Search engine optimisation', 'Technical SEO', 'Content strategy', 'Google Business Profile', 'Local SEO', 'Organic visibility', 'Authority building'],
          wild: 'We remember the paths our ancestors walked. Will our children still have forests to walk through? Protect the ancient trees and the habitats that sustain us.',
          wildShort: 'Will our children still have forests to walk through?' },
        { key: 'monkeys', proofH: 'Lifestyle that converts', proofT: 'Lifestyle and nature-led creatives on Meta for The Berries for Birds and other brands.', slug: 'social-media', animal: 'The Monkeys', service: 'Social media and community', short: 'social media', cta: 'Explore social media',
          img: 'monkeys', pos: '26% 45%', tile: '26% 45%',
          alt: 'A family of langur monkeys grooming each other on a branch in the canopy',
          msg: 'People connect with people, not just brands. Build conversations, create communities, and give your audience a reason to return.',
          list: ['Social media management', 'Instagram marketing', 'Community engagement', 'Content calendars', 'Influencer campaigns', 'Social media strategy'],
          wild: 'Our forest is where our families live, play, and grow. Please do not destroy the trees that give us a home.',
          wildShort: 'Please do not destroy the trees that give us a home.' },
        { key: 'deer', proofH: 'Zero wait time', proofT: 'Every lead called within the hour, then nurtured on WhatsApp and calls. A 10 to 15% site-to-lead rate, varying by campaign.', slug: 'lead-generation', animal: 'The Deer', service: 'Lead generation', short: 'lead generation', cta: 'Explore lead generation',
          img: 'deer', pos: '84% 50%', tile: '84% 50%',
          alt: 'A spotted deer stag standing in golden morning light at the edge of the forest',
          msg: 'Reaching more people is only the beginning. The real opportunity is guiding the right prospects toward meaningful action.',
          list: ['Lead generation', 'Landing pages', 'Lead qualification', 'Conversion funnels', 'CRM integration', 'WhatsApp lead journeys', 'Customer acquisition strategy'],
          wild: 'We do not ask for your cities or your possessions. We ask for a place to live. Leave the forests standing so our young can grow up free.',
          wildShort: 'Leave the forests standing so our young can grow up free.' },
        { key: 'tiger', proofH: 'From first ad to site visit', proofT: 'Launch campaigns, NRI reach across the Gulf and qualified site-visit bookings for developers, run as one funnel and tracked to the booking.', slug: 'real-estate', animal: 'The Tiger', service: 'Real estate marketing', short: 'real estate', cta: 'Explore real estate marketing',
          img: 'tiger', pos: '20% 55%', tile: '20% 55%',
          alt: 'A tiger walking through tall golden grass at the edge of the jungle',
          msg: 'A home is the biggest decision most people ever make. We find serious buyers, earn their trust early, and bring them to the site visit ready to talk.',
          list: ['Project launch campaigns', 'Pre-launch and EOI campaigns', 'Site-visit lead generation', 'NRI and Gulf buyer campaigns', 'Walkthrough films and 3D tours', 'Channel partner marketing', 'Lead qualification and CRM follow-up'],
          wild: 'Every forest lost takes away part of our future. We are not here to harm you. Give us the space to live, and let our children inherit a world where tigers still roam.',
          wildShort: 'Let our children inherit a world where tigers still roam.' },
        { key: 'owl', proofH: 'Every rupee, every week', proofT: 'Weekly performance reviews with full budget transparency and live dashboards.', slug: 'analytics', animal: 'The Owl', service: 'Data and analytics', short: 'analytics', cta: 'Explore analytics',
          img: 'owl', pos: '72% 45%', tile: '72% 45%',
          alt: 'An eagle-owl watching from an ancient branch at dusk',
          msg: 'Numbers tell a story. Understand what works, discover what does not, and make your next decision with greater clarity.',
          list: ['Marketing analytics', 'Attribution', 'Performance dashboards', 'Funnel analysis', 'Audience insights', 'AI-assisted reporting', 'Strategic optimisation'],
          wild: 'The forest speaks in ways you may not hear. Every disappearing species, every silent branch, and every lost tree tells a story. Listen before it is too late.',
          wildShort: 'Every lost tree tells a story. Listen before it is too late.' },
        { key: 'croc', proofH: 'Pages that convert the click', proofT: 'Landing pages built in-house for every campaign, so Google and Meta clicks turn into enquiries and sales.', slug: 'web-development', animal: 'The Crocodile', service: 'Websites and conversion', short: 'web experiences', cta: 'Explore web experiences',
          img: 'croc', pos: '22% 62%', tile: '22% 62%',
          alt: 'A crocodile resting on a riverbank in the morning mist',
          msg: 'Your website should do more than look good. It should communicate clearly, build trust, and make the next step effortless.',
          list: ['Website design and development', 'Landing pages', 'Conversion rate optimisation', 'Project and property microsites', 'AI-assisted web development', 'Website performance', 'Technical integrations'],
          wild: 'Rivers, wetlands, trees, and wildlife belong to one living system. Protect one part, and you help protect the whole.',
          wildShort: 'Protect one part, and you help protect the whole.' }
      ],

      FILM: {
        lion: { ox: '24%', cap: 'r' }, eagle: { ox: '60%', cap: 'l' }, fox: { ox: '60%', cap: 'l' }, peacock: { ox: '84%', cap: 'l' }, elephant: { ox: '28%', cap: 'r' },
        monkeys: { ox: '55%', cap: 'l' }, deer: { ox: '64%', cap: 'l' }, tiger: { ox: '80%', cap: 'l' }, owl: { ox: '26%', cap: 'r' }, croc: { ox: '40%', cap: 'r' }
      },

      STILL: {
        lion: { ax: '62%', ay: '45%', cap: 'l' }, eagle: { ax: '24%', ay: '40%', cap: 'r' }, fox: { ax: '82%', ay: '55%', cap: 'l' }, peacock: { ax: '20%', ay: '50%', cap: 'r' },
        elephant: { ax: '72%', ay: '52%', cap: 'l' }, monkeys: { ax: '26%', ay: '42%', cap: 'r' }, deer: { ax: '84%', ay: '50%', cap: 'l' }, tiger: { ax: '20%', ay: '52%', cap: 'r' },
        owl: { ax: '72%', ay: '42%', cap: 'l' }, croc: { ax: '22%', ay: '60%', cap: 'r' }
      },

      CUB: {"n": 40, "cols": 8, "rows": 5, "w": 380, "h": 247, "ar": 1.5385, "crop": [0.1892, 0.0065, 1.0, 0.9489]},

      SEQ: {"lionD": {"n": 97, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/lionD_00.webp", "/assets/frames/lionD_01.webp", "/assets/frames/lionD_02.webp", "/assets/frames/lionD_03.webp", "/assets/frames/lionD_04.webp", "/assets/frames/lionD_05.webp", "/assets/frames/lionD_06.webp", "/assets/frames/lionD_07.webp", "/assets/frames/lionD_08.webp", "/assets/frames/lionD_09.webp", "/assets/frames/lionD_10.webp"]}, "lionM": {"n": 97, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/lionM_00.webp", "/assets/frames/lionM_01.webp", "/assets/frames/lionM_02.webp", "/assets/frames/lionM_03.webp", "/assets/frames/lionM_04.webp", "/assets/frames/lionM_05.webp", "/assets/frames/lionM_06.webp", "/assets/frames/lionM_07.webp", "/assets/frames/lionM_08.webp", "/assets/frames/lionM_09.webp", "/assets/frames/lionM_10.webp"]}, "valD": {"n": 54, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/valD_00.webp", "/assets/frames/valD_01.webp", "/assets/frames/valD_02.webp", "/assets/frames/valD_03.webp", "/assets/frames/valD_04.webp", "/assets/frames/valD_05.webp"]}, "valM": {"n": 54, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/valM_00.webp", "/assets/frames/valM_01.webp", "/assets/frames/valM_02.webp", "/assets/frames/valM_03.webp", "/assets/frames/valM_04.webp", "/assets/frames/valM_05.webp"]}, "c_crocD": {"n": 54, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_crocD_00.webp", "/assets/frames/c_crocD_01.webp", "/assets/frames/c_crocD_02.webp", "/assets/frames/c_crocD_03.webp", "/assets/frames/c_crocD_04.webp", "/assets/frames/c_crocD_05.webp"]}, "c_crocM": {"n": 54, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_crocM_00.webp", "/assets/frames/c_crocM_01.webp", "/assets/frames/c_crocM_02.webp", "/assets/frames/c_crocM_03.webp", "/assets/frames/c_crocM_04.webp", "/assets/frames/c_crocM_05.webp"]}, "c_deerD": {"n": 56, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_deerD_00.webp?v=5", "/assets/frames/c_deerD_01.webp?v=5", "/assets/frames/c_deerD_02.webp?v=5", "/assets/frames/c_deerD_03.webp?v=5", "/assets/frames/c_deerD_04.webp?v=5", "/assets/frames/c_deerD_05.webp?v=5", "/assets/frames/c_deerD_06.webp?v=5"], "ci": 0.168}, "c_deerM": {"n": 56, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_deerM_00.webp?v=5", "/assets/frames/c_deerM_01.webp?v=5", "/assets/frames/c_deerM_02.webp?v=5", "/assets/frames/c_deerM_03.webp?v=5", "/assets/frames/c_deerM_04.webp?v=5", "/assets/frames/c_deerM_05.webp?v=5", "/assets/frames/c_deerM_06.webp?v=5"], "ci": 0.168}, "c_eagleD": {"n": 74, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_eagleD_00.webp?v=5", "/assets/frames/c_eagleD_01.webp?v=5", "/assets/frames/c_eagleD_02.webp?v=5", "/assets/frames/c_eagleD_03.webp?v=5", "/assets/frames/c_eagleD_04.webp?v=5", "/assets/frames/c_eagleD_05.webp?v=5", "/assets/frames/c_eagleD_06.webp?v=5", "/assets/frames/c_eagleD_07.webp?v=5", "/assets/frames/c_eagleD_08.webp?v=5"], "ci": 0.334}, "c_eagleM": {"n": 74, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_eagleM_00.webp?v=5", "/assets/frames/c_eagleM_01.webp?v=5", "/assets/frames/c_eagleM_02.webp?v=5", "/assets/frames/c_eagleM_03.webp?v=5", "/assets/frames/c_eagleM_04.webp?v=5", "/assets/frames/c_eagleM_05.webp?v=5", "/assets/frames/c_eagleM_06.webp?v=5", "/assets/frames/c_eagleM_07.webp?v=5", "/assets/frames/c_eagleM_08.webp?v=5"], "ci": 0.334}, "c_elephantD": {"n": 54, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_elephantD_00.webp?v=5", "/assets/frames/c_elephantD_01.webp?v=5", "/assets/frames/c_elephantD_02.webp?v=5", "/assets/frames/c_elephantD_03.webp?v=5", "/assets/frames/c_elephantD_04.webp?v=5", "/assets/frames/c_elephantD_05.webp?v=5"]}, "c_elephantM": {"n": 54, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_elephantM_00.webp?v=5", "/assets/frames/c_elephantM_01.webp?v=5", "/assets/frames/c_elephantM_02.webp?v=5", "/assets/frames/c_elephantM_03.webp?v=5", "/assets/frames/c_elephantM_04.webp?v=5", "/assets/frames/c_elephantM_05.webp?v=5"]}, "c_foxD": {"n": 66, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_foxD_00.webp?v=5", "/assets/frames/c_foxD_01.webp?v=5", "/assets/frames/c_foxD_02.webp?v=5", "/assets/frames/c_foxD_03.webp?v=5", "/assets/frames/c_foxD_04.webp?v=5", "/assets/frames/c_foxD_05.webp?v=5", "/assets/frames/c_foxD_06.webp?v=5", "/assets/frames/c_foxD_07.webp?v=5"], "ci": 0.323}, "c_foxM": {"n": 66, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_foxM_00.webp?v=5", "/assets/frames/c_foxM_01.webp?v=5", "/assets/frames/c_foxM_02.webp?v=5", "/assets/frames/c_foxM_03.webp?v=5", "/assets/frames/c_foxM_04.webp?v=5", "/assets/frames/c_foxM_05.webp?v=5", "/assets/frames/c_foxM_06.webp?v=5", "/assets/frames/c_foxM_07.webp?v=5"], "ci": 0.323}, "c_lionD": {"n": 64, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_lionD_00.webp?v=7", "/assets/frames/c_lionD_01.webp?v=7", "/assets/frames/c_lionD_02.webp?v=7", "/assets/frames/c_lionD_03.webp?v=7", "/assets/frames/c_lionD_04.webp?v=7", "/assets/frames/c_lionD_05.webp?v=7", "/assets/frames/c_lionD_06.webp?v=7", "/assets/frames/c_lionD_07.webp?v=7"], "ci": 0.28}, "c_lionM": {"n": 64, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_lionM_00.webp?v=7", "/assets/frames/c_lionM_01.webp?v=7", "/assets/frames/c_lionM_02.webp?v=7", "/assets/frames/c_lionM_03.webp?v=7", "/assets/frames/c_lionM_04.webp?v=7", "/assets/frames/c_lionM_05.webp?v=7", "/assets/frames/c_lionM_06.webp?v=7", "/assets/frames/c_lionM_07.webp?v=7"], "ci": 0.28}, "c_monkeysD": {"n": 54, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_monkeysD_00.webp?v=5", "/assets/frames/c_monkeysD_01.webp?v=5", "/assets/frames/c_monkeysD_02.webp?v=5", "/assets/frames/c_monkeysD_03.webp?v=5", "/assets/frames/c_monkeysD_04.webp?v=5", "/assets/frames/c_monkeysD_05.webp?v=5"]}, "c_monkeysM": {"n": 54, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_monkeysM_00.webp?v=5", "/assets/frames/c_monkeysM_01.webp?v=5", "/assets/frames/c_monkeysM_02.webp?v=5", "/assets/frames/c_monkeysM_03.webp?v=5", "/assets/frames/c_monkeysM_04.webp?v=5", "/assets/frames/c_monkeysM_05.webp?v=5"]}, "c_owlD": {"n": 74, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_owlD_00.webp?v=5", "/assets/frames/c_owlD_01.webp?v=5", "/assets/frames/c_owlD_02.webp?v=5", "/assets/frames/c_owlD_03.webp?v=5", "/assets/frames/c_owlD_04.webp?v=5", "/assets/frames/c_owlD_05.webp?v=5", "/assets/frames/c_owlD_06.webp?v=5", "/assets/frames/c_owlD_07.webp?v=5", "/assets/frames/c_owlD_08.webp?v=5"], "ci": 0.345}, "c_owlM": {"n": 74, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_owlM_00.webp?v=5", "/assets/frames/c_owlM_01.webp?v=5", "/assets/frames/c_owlM_02.webp?v=5", "/assets/frames/c_owlM_03.webp?v=5", "/assets/frames/c_owlM_04.webp?v=5", "/assets/frames/c_owlM_05.webp?v=5", "/assets/frames/c_owlM_06.webp?v=5", "/assets/frames/c_owlM_07.webp?v=5", "/assets/frames/c_owlM_08.webp?v=5"], "ci": 0.345}, "c_peacockD": {"n": 76, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_peacockD_00.webp?v=5", "/assets/frames/c_peacockD_01.webp?v=5", "/assets/frames/c_peacockD_02.webp?v=5", "/assets/frames/c_peacockD_03.webp?v=5", "/assets/frames/c_peacockD_04.webp?v=5", "/assets/frames/c_peacockD_05.webp?v=5", "/assets/frames/c_peacockD_06.webp?v=5", "/assets/frames/c_peacockD_07.webp?v=5", "/assets/frames/c_peacockD_08.webp?v=5"], "ci": 0.168}, "c_peacockM": {"n": 76, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_peacockM_00.webp?v=5", "/assets/frames/c_peacockM_01.webp?v=5", "/assets/frames/c_peacockM_02.webp?v=5", "/assets/frames/c_peacockM_03.webp?v=5", "/assets/frames/c_peacockM_04.webp?v=5", "/assets/frames/c_peacockM_05.webp?v=5", "/assets/frames/c_peacockM_06.webp?v=5", "/assets/frames/c_peacockM_07.webp?v=5", "/assets/frames/c_peacockM_08.webp?v=5"], "ci": 0.168}, "c_tigerD": {"n": 63, "w": 1280, "h": 720, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_tigerD_00.webp?v=5", "/assets/frames/c_tigerD_01.webp?v=5", "/assets/frames/c_tigerD_02.webp?v=5", "/assets/frames/c_tigerD_03.webp?v=5", "/assets/frames/c_tigerD_04.webp?v=5", "/assets/frames/c_tigerD_05.webp?v=5", "/assets/frames/c_tigerD_06.webp?v=5"], "ci": 0.135}, "c_tigerM": {"n": 63, "w": 432, "h": 768, "cols": 3, "rows": 3, "ids": ["/assets/frames/c_tigerM_00.webp?v=5", "/assets/frames/c_tigerM_01.webp?v=5", "/assets/frames/c_tigerM_02.webp?v=5", "/assets/frames/c_tigerM_03.webp?v=5", "/assets/frames/c_tigerM_04.webp?v=5", "/assets/frames/c_tigerM_05.webp?v=5", "/assets/frames/c_tigerM_06.webp?v=5"], "ci": 0.135}},

      CH: {"lion": {"cap": "l", "top": 1}, "eagle": {"cap": "l", "wtop": 1}, "fox": {"cap": "l"}, "peacock": {"cap": "l"}, "elephant": {"cap": "l", "top": 1, "wtop": 1}, "monkeys": {"cap": "l", "top": 1}, "deer": {"cap": "l", "top": 1}, "tiger": {"cap": "l", "top": 1, "narrow": 1}, "owl": {"cap": "l"}, "croc": {"cap": "l"}},

      LIVE: {"lionEnd": {"fx": {"rays": 0.9, "motes": 0.7, "fog": 0.35, "wind": 0.8, "breathe": 1, "tint": [1, 0.84, 0.58], "mist": [0.55, 0.62, 0.5], "dapple": 0.8}}, "eagle": {"fx": {"fog": 0.9, "rays": 0.55, "wind": 0.7, "breathe": 0.5, "motes": 0.25, "tint": [1, 0.78, 0.52], "mist": [0.95, 0.8, 0.64]}}, "fox": {"fx": {"fog": 0.5, "flies": 1, "wind": 0.5, "breathe": 0.7, "tint": [0.75, 0.95, 0.6], "mist": [0.3, 0.42, 0.38], "dapple": 0.3}}, "peacock": {"fx": {"rays": 0.85, "motes": 0.8, "wind": 0.8, "breathe": 0.5, "fog": 0.25, "tint": [1, 0.86, 0.55], "mist": [0.4, 0.5, 0.38], "dapple": 0.7}}, "elephant": {"fx": {"rays": 1, "motes": 0.9, "fog": 0.45, "wind": 0.6, "breathe": 0.9, "tint": [1, 0.9, 0.7], "mist": [0.7, 0.74, 0.66], "dapple": 0.8}}, "monkeys": {"fx": {"rays": 0.45, "wind": 1, "breathe": 0.8, "motes": 0.5, "tint": [1, 0.9, 0.62], "mist": [0.7, 0.75, 0.5], "dapple": 0.6}}, "deer": {"fx": {"rays": 0.9, "motes": 0.8, "wind": 0.8, "breathe": 0.7, "fog": 0.3, "tint": [1, 0.86, 0.56], "mist": [0.7, 0.68, 0.5], "dapple": 0.8}}, "tiger": {"fx": {"fog": 0.6, "wind": 1, "breathe": 1, "flies": 0.25, "rays": 0.2, "tint": [1, 0.82, 0.5], "mist": [0.36, 0.5, 0.48], "dapple": 0.5}}, "owl": {"fx": {"fog": 0.65, "flies": 0.35, "wind": 0.6, "breathe": 0.7, "tint": [0.8, 0.9, 1], "mist": [0.45, 0.56, 0.62]}}, "croc": {"fx": {"water": [1, 0.5, 0.44], "fog": 0.7, "rays": 0.3, "breathe": 0.25, "wind": 0.6, "tint": [1, 0.9, 0.7], "mist": [0.8, 0.82, 0.74], "dapple": 0.4}, "fc": 0.36}, "portrait": {"fx": {"rays": 0.5, "motes": 0.5, "wind": 0.7, "breathe": 1, "tint": [1, 0.86, 0.6], "dapple": 0.5}, "z0": 0.1, "z1": 0.0}, "canopy": {"fx": {"fog": 0.8, "rays": 0.8, "motes": 0.3, "wind": 0.5, "tint": [1, 0.78, 0.5], "mist": [1, 0.8, 0.62]}, "z0": 0.22, "z1": 0.0}, "clearing": {"fx": {"rays": 0.6, "motes": 0.6, "wind": 0.9, "breathe": 1, "dapple": 0.8, "fog": 0.2, "tint": [1, 0.86, 0.58], "mist": [0.75, 0.72, 0.55]}, "z0": 0.08, "z1": 0.0}},

      META: {"lionEnd": {"c": [0.739, 0.446], "b": [0.62, 0.023, 0.867, 0.891], "zd": 0.294, "sun": [0.667, 0.0], "lum": 0.68}, "eagle": {"c": [0.197, 0.374], "b": [0.009, 0.095, 0.385, 0.664], "zd": 0.537, "sun": [0.956, 0.162], "lum": 0.92}, "fox": {"c": [0.711, 0.457], "b": [0.616, 0.262, 0.794, 0.706], "zd": 0.231, "sun": [0.323, 0.0], "lum": 0.25}, "peacock": {"c": [0.131, 0.588], "b": [0.0, 0.169, 0.426, 0.972], "zd": 0.706, "sun": [0.296, 0.0], "lum": 0.52}, "elephant": {"c": [0.699, 0.53], "b": [0.596, 0.271, 0.819, 0.843], "zd": 0.31, "sun": [0.326, 0.0], "lum": 0.85}, "monkeys": {"c": [0.277, 0.459], "b": [0.056, 0.097, 0.462, 0.998], "zd": 0.643, "sun": [0.999, 0.0], "lum": 0.77}, "deer": {"c": [0.79, 0.506], "b": [0.663, 0.185, 0.896, 0.766], "zd": 0.329, "sun": [0.749, 0.0], "lum": 0.75}, "tiger": {"c": [0.221, 0.483], "b": [0.116, 0.19, 0.327, 0.898], "zd": 0.561, "sun": [0.012, 0.31], "lum": 0.53}, "owl": {"c": [0.745, 0.45], "b": [0.608, 0.116, 0.863, 0.87], "zd": 0.51, "sun": [0.184, 0.0], "lum": 0.35}, "croc": {"c": [0.218, 0.529], "b": [0.0, 0.41, 0.49, 0.634], "zd": 0.224, "sun": [0.637, 0.0], "lum": 0.72}, "portrait": {"c": [0.718, 0.485], "b": [0.449, 0.0, 0.977, 0.998], "zd": 0.447, "sun": [0.561, 0.498], "lum": 0.53}, "canopy": {"c": [0.5, 0.5], "zd": 0.239, "sun": [0.736, 0.275], "lum": 0.83}, "clearing": {"c": [0.802, 0.374], "b": [0.642, 0.13, 0.999, 0.572], "zd": 0.38, "sun": [0.151, 0.208], "lum": 0.62}, "felled": {"c": [0.5, 0.5], "zd": 0.239, "sun": [0.333, 0.0], "lum": 0.82}, "valley": {"c": [0.5, 0.5], "zd": 0.224, "sun": [0.676, 0.0], "lum": 0.9}},

      /* the little ones from the hero-next site, each with the sign it carries */
      KIDS: {
        lion: { baked: true, still: '/assets/kids/lion-still.webp?v=5', src: '/assets/kids/kid-cub.webp', w: 310, h: 560, alt: 'A lion cub carrying a wooden sign that reads Save the forest, it’s my home.' },
        eagle: { baked: true, still: '/assets/kids/eagle-still.webp?v=3', src: '/assets/kids/kid-eaglet.webp', w: 640, h: 433, alt: 'An eaglet carrying a wooden sign that reads Trees give us oxygen. Protect them.' },
        elephant: { baked: true, still: '/assets/kids/elephant-still.webp?v=3', src: '/assets/kids/kid-calf.webp', w: 337, h: 560, alt: 'An elephant calf carrying a wooden sign that reads Trees give us oxygen and clean air.' },
        croc: { src: '/assets/kids/kid-croc.webp', w: 640, h: 376, alt: 'A baby crocodile carrying a wooden sign that reads Amazon: the lungs of the Earth.' },
        fox: { baked: true, still: '/assets/kids/fox-still.webp?v=3', src: '/assets/kids/kid-fox.webp', w: 417, h: 560, alt: 'A fox kit carrying a wooden sign that reads Leave room for us to grow.' },
        peacock: { baked: true, still: '/assets/kids/peacock-still.webp?v=3', src: '/assets/kids/kid-peacock.webp', w: 355, h: 560, alt: 'A peachick carrying a wooden sign that reads Protect our habitat.' },
        monkeys: { baked: true, still: '/assets/kids/monkeys-still.webp?v=3', src: '/assets/kids/kid-monkeys.webp', w: 358, h: 560, alt: 'A baby langur holding a wooden sign that reads Please don’t destroy our home.' },
        deer: { baked: true, still: '/assets/kids/deer-still.webp?v=3', src: '/assets/kids/kid-deer.webp', w: 347, h: 560, alt: 'A spotted fawn carrying a wooden sign that reads Leave the forests standing.' },
        tiger: { baked: true, still: '/assets/kids/tiger-still.webp?v=3', src: '/assets/kids/kid-tiger.webp', w: 413, h: 560, alt: 'A tiger cub carrying a wooden sign that reads Let tigers still roam.' },
        owl: { baked: true, still: '/assets/kids/owl-still.webp?v=3', src: '/assets/kids/kid-owl.webp', w: 343, h: 560, alt: 'An owlet carrying a wooden sign that reads Listen before it’s too late.' }
      },

      LOGOS: [
        ['/assets/logos/the-berries-for-birds.png', 'The Berries for Birds', 1.25], ['/assets/logos/smart-agro.png', 'Smart Agro', 0.85], ['/assets/logos/luxofy.png', 'Luxofy', 1.05],
        ['/assets/logos/tribe-group.png', 'Tribe Group', 0.9], ['/assets/logos/atmos.png', 'ATMOS', 1.1], ['/assets/logos/prime-living.png', 'Prime Living', 0.85],
        ['/assets/logos/sobha-realty.png', 'Sobha Realty', 1], ['/assets/logos/godrej-properties.png', 'Godrej Properties', 0.85], ['/assets/logos/ditya-construction.png', 'Ditya Construction', 1.15],
        ['/assets/logos/the-adwaith-by-sanjeevini.png', 'The Adwaith by Sanjeevini', 1.1], ['/assets/logos/ranav-group.png', 'Ranav Group', 1.2], ['/assets/logos/jaydeep-group.png', 'Jaydeep Group', 1.1],
        ['/assets/logos/nandivardhan-group.png', 'Nandivardhan Group', 1.15], ['/assets/logos/jangid-group.png', 'Jangid Group', 1.15], ['/assets/logos/nava-nithya-elite.png', 'Nava Nithya Elite', 1.15],
        ['/assets/logos/balaji-constructions.png', 'Balaji Constructions', 1.25], ['/assets/logos/sapthagiri-developers.png', 'Sapthagiri Developers', 1.2], ['/assets/logos/best-properties.png', 'Best Properties', 1.35],
        ['/assets/logos/prestige-group.png', 'Prestige Group', 1.35], ['/assets/logos/lodha.png', 'Lodha', 0.85], ['/assets/logos/damac.png', 'DAMAC', 0.62]
      ],

      CASES: [
        { client: 'Lending platform', ind: 'Fintech · Lending', intro: 'A digital lending brand (name withheld).',
          challenge: 'Bring in more qualified borrowers for the same spend.',
          strategy: 'A campaign strategy and a full budget audit.',
          execution: 'A clear plan for what to cut, what to scale, and where to move budget.',
          metric: '', metricT: '', outcome: 'Outcome to be confirmed by the client.' },
        { client: 'Luxofy', ind: 'Real estate · Luxury', intro: 'Concierge to luxury realty.',
          challenge: 'Reach high-net-worth buyers for luxury homes and turn enquiries into closed deals.',
          strategy: 'Google and Meta campaigns built around high-net-worth buyers.',
          execution: 'Every lead was called and messaged on WhatsApp by our team, working alongside Luxofy’s sales desk.',
          metric: '₹30 Cr', metricT: 'Closed in a single month', outcome: 'Closed sales, not just enquiries.' },
        { client: 'Beauty and fragrance brands', ind: 'Consumer brands · Beauty', intro: 'Lipstick, perfume and haircare (names withheld).',
          challenge: 'Give every product a video ad that stops the scroll on Instagram and Meta.',
          strategy: 'Short vertical video ads, one concept per product, in AI-generated and shot-footage formats.',
          execution: 'Scripts, visuals, edit and sound made in-house by our creative team.',
          metric: '', metricT: '', outcome: 'Outcome to be confirmed by the client.' },
        { client: 'The Berries for Birds', ind: 'Consumer brands · Nature products', intro: 'Lifestyle and nature-led creative.',
          challenge: 'Make a nature-led product feel like part of everyday life on Meta.',
          strategy: 'Lifestyle and UGC-style creatives built for the Meta feed.',
          execution: 'Concepts, scripts and edits produced in-house by our creative team.',
          metric: '', metricT: '', outcome: 'Outcome to be confirmed by the client.' }
      ]
    };
    return this._d;
  }

  setState(p, cb) {
    var patch = typeof p === 'function' ? p(this.state, this.props) : p;
    Object.assign(this.state, patch);
    return super.setState(patch, cb);
  }

  render() {
    return <View v={this.renderVals()} />;
  }

  constructor(props) {
    super(props);
    var r = this.parseRoute(typeof location !== 'undefined' ? location.pathname : (props.path || '/'));
    this.state = { live: false, decided: false, reduce: false, vh: 900, route: r.r, sub: r.s, sent: false, sentWa: '', sentName: '', sentMail: '', sending: false, mailOk: true, menuOpen: false, sound: false, heroFail: false, heroStage: 0, heroPlaying: false, mono: false };
    this.hiRamp = 0;   /* 0 → 1 load-in of the hero headline now that the page opens straight on the lion */
    this.el = {};
    this.rf = {};
    var self = this;
    ['root', 'dust', 'veil', 'nav', 'trail', 'hero', 'heroVid', 'philoVid', 'eco', 'cons', 'final', 'form', 'svcSel', 'speak', 'film', 'rail', 'railN', 'railFill', 'railName', 'marq1', 'marq2', 'filmGl', 'speakGl', 'finalGl', 'ctaGl', 'say', 'cub', 'cubArt', 'heroRail', 'heroSeq', 'philoSeq', 'filmSeq', 'mono', 'monoCv'].forEach(function (n) {
      self.rf[n] = function (e) { self.el[n] = e; };
    });
    this.vals = new WeakMap();
    this.L = { rv: [], prl: [], trail: [], links: [], fvs: [], caps: [], wilds: [], dots: [], cnts: [], marq: [], dls: [], sls: [] };
    this.filmAct = -1;
    this.lvs = {};
    this.mx = 0;
    this.svel = 0;
    this.sm = { active: false, target: 0 };
    this.onMove = this.onMove.bind(this);
    this.onWheel = this.onWheel.bind(this);
    this.raf = 0;
    this.lastT = 0;
    this.lastY = -1;
    this.dirty = true;
    this.vol = 0;
    this.volMod = 1;
    this.dust = null;
    this.loop = this.loop.bind(this);
    this.kick = this.kick.bind(this);
    this.onScroll = this.onScroll.bind(this);
    this.onResize = this.onResize.bind(this);
    this.onClickCap = this.onClickCap.bind(this);
    this.onPop = this.onPop.bind(this);
    this.onKey = this.onKey.bind(this);
    this.onVis = this.onVis.bind(this);
    this.onSubmit = this.onSubmit.bind(this);
    this.toggleSound = this.toggleSound.bind(this);
    this.toggleMenu = function () { self.setMenu(!self.state.menuOpen); };
    this.closeMenu = function () { self.setMenu(false); };
    this.fern = this.makeFern();
  }

  /* ---------- routing ---------- */

  parseRoute(h) {
    h = h || '';
    var home = { r: 'home', s: '' };
    if (h.indexOf('#/') === 0) h = h.slice(1);
    if (h.charAt(0) !== '/') return home;
    var parts = h.slice(1).split(/[?#]/)[0].split('/').filter(Boolean);
    var p0 = (parts[0] || '').toLowerCase(), p1 = (parts[1] || '').toLowerCase();
    if (!p0) return home;
    if (p0 === 'case-studies') p0 = 'work';
    if (p0 === 'services') {
      if (p1 && !this.D().ANIMALS.some(function (a) { return a.slug === p1; })) return { r: 'lost', s: '' };
      return { r: 'services', s: p1 };
    }
    if (p0 === 'contact') return { r: 'contact', s: p1 };
    if (['work', 'about', 'insights', 'privacy'].indexOf(p0) >= 0 && !p1) return { r: p0, s: '' };
    return { r: 'lost', s: '' };
  }

  navigate(href) {
    var R = this.parseRoute(href);
    if (href.length > 1 && href.charAt(href.length - 1) !== '/' && href.indexOf('?') < 0 && href.indexOf('#') < 0) href += '/';
    try { if (location.pathname !== href) history.pushState(null, '', href); } catch (err) {}
    this.transition(R);
  }

  onPop() {
    this.transition(this.parseRoute(location.hash.indexOf('#/') === 0 ? location.hash : location.pathname));
  }

  transition(R) {
    var self = this;
    if (R.r === this.state.route && R.s === this.state.sub) {
      this.setMenu(false);
      if (R.s && R.r === 'services') this.scrollToId('svc-' + R.s); else this.smoothTop();
      return;
    }
    var fast = !this.state.live || this.state.reduce;
    if (this.el.veil) this.el.veil.classList.add('on');
    clearTimeout(this.tRoute);
    this.tRoute = setTimeout(function () {
      if (self.dead) return;
      window.__ahMonoDone = true;
      self.setState({ route: R.r, sub: R.s, sent: false, sentWa: '', menuOpen: false, mono: false });
    }, fast ? 0 : 420);
  }

  afterRoute() {
    var self = this, R = this.state;
    this.unlockScroll();
    if (R.route === 'services' && R.sub) {
      var el = document.getElementById('svc-' + R.sub);
      this.jumpTo(el ? el.getBoundingClientRect().top + this.scroller().scrollTop - 64 : 0);
    } else this.jumpTo(0);
    if (this.el.svcSel) this.el.svcSel.value = R.route === 'contact' && R.sub && this.D().ANIMALS.some(function (a) { return a.slug === R.sub; }) ? R.sub : '';
    var titles = { home: 'Affluent Hub — Digital Marketing Agency for India and the Gulf', services: 'Services — Affluent Hub', work: 'Case studies — Affluent Hub', about: 'About us — Affluent Hub', insights: 'Insights — Affluent Hub', contact: 'Contact — Affluent Hub', privacy: 'Privacy and terms — Affluent Hub', lost: 'Page not found — Affluent Hub' };
    if (R.route === 'services' && R.sub) { var a = this.D().ANIMALS.filter(function (x) { return x.slug === R.sub; })[0]; if (a) titles.services = a.service + ' — Affluent Hub'; }
    if (this.state.live) { try { document.title = titles[R.route] || titles.home; } catch (err) {} }
    this.measure();
    if (R.route === 'home' && R.mono) this.startMono(); else { this.stopMono(); this.monoPreOff(); }
    if (R.route === 'home') this.startHero(); else { this.stopHero(); if (this.state.heroPlaying) this.setState({ heroPlaying: false }); }
    var main = document.getElementById('main');
    if (main && this.routed) { main.setAttribute('tabindex', '-1'); try { main.focus({ preventScroll: true }); } catch (err) {} }
    this.routed = true;
    setTimeout(function () { if (self.el.veil) self.el.veil.classList.remove('on'); }, 40);
  }

  scrollToId(id) {
    this.sm.active = false;
    var el = document.getElementById(id);
    if (!el) return;
    var y = el.getBoundingClientRect().top + this.scroller().scrollTop;
    if (id === 'top') y += this.walkHold();
    if (this.state.reduce || !this.state.live) this.jumpTo(y); else this.scrollToY(y);
    if (id === 'main') { el.setAttribute('tabindex', '-1'); try { el.focus({ preventScroll: true }); } catch (err) {} }
  }

  smoothTop() {
    if (this.state.reduce || !this.state.live) this.jumpTo(0); else this.scrollToY(0);
  }

  onClickCap(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a || !this.el.root || !this.el.root.contains(a)) return;
    var beat = a.getAttribute('data-beat');
    if (beat) { e.preventDefault(); this.gotoBeat(parseInt(beat, 10)); return; }
    var go = a.getAttribute('data-go');
    var href = a.getAttribute('href') || '';
    if (go) {
      e.preventDefault(); this.setMenu(false);
      this.scrollToId(go); return;
    }
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    if (href.indexOf('#/') === 0) href = href.slice(1);
    if (href.charAt(0) === '/' && href.charAt(1) !== '/' && href.indexOf('/assets/') !== 0) { e.preventDefault(); this.setMenu(false); this.navigate(href); }
  }

  onKey(e) {
    this.sm.active = false;
    if (e.key === 'Escape' && this.state.menuOpen) this.setMenu(false);
  }

  setMenu(open) {
    if (open === this.state.menuOpen) return;
    if (open) { try { document.documentElement.style.overflow = 'hidden'; } catch (err) {} if (this.lenis) this.lenis.stop(); }
    else this.unlockScroll();
    this.setState({ menuOpen: open });
  }

  unlockScroll() { try { document.documentElement.style.overflow = ''; } catch (err) {} if (this.lenis) this.lenis.start(); }

  /* ---------- lifecycle ---------- */

  wantLive() {
    if (this.props.motion === false) return false;
    var h = window.innerHeight, w = window.innerWidth;
    return !(h > 1800 && h > w);
  }

  componentDidMount() {
    var self = this;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var live = this.wantLive();
    try { this.heroSeen = window.sessionStorage.getItem('ahj-hero') === '1'; } catch (err) { this.heroSeen = false; }
    this.lastW = window.innerWidth;
    /* the golden intro film plays first on a fresh visit to the home page (?intro=0 skips it, ?intro=1 forces it) */
    var qs = location.search || '';
    var wantMono = live && !reduce && this.state.route === 'home' && !window.__ahMonoDone && !location.hash && qs.indexOf('intro=0') < 0 &&
      (qs.indexOf('intro=1') >= 0 || (window.pageYOffset || 0) < 60);
    if (!wantMono) this.monoPreOff();
    this.setState({ live: live, decided: true, reduce: reduce, vh: live ? Math.round(window.innerHeight) : 900, mono: wantMono });
    if (live && !reduce) this.startLenis();
    if (location.hash.indexOf('#/') === 0) { var legacy = location.hash.slice(1); try { history.replaceState(null, '', legacy); } catch (err) {} this.transition(this.parseRoute(legacy)); }
    document.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
    window.addEventListener('resize', this.onResize);
    window.addEventListener('popstate', this.onPop);
    window.addEventListener('hashchange', this.onPop);
    window.addEventListener('keydown', this.onKey);
    document.addEventListener('click', this.onClickCap, true);
    document.addEventListener('visibilitychange', this.onVis);
    this.fine = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    if (this.fine) {
      document.addEventListener('mousemove', this.onMove, { passive: true });
      /* smooth scrolling is handled by Lenis (see startLenis) */
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!self.dead) self.measure(); });
    this.t1 = setTimeout(function () { self.measure(); }, 700);
    this.t2 = setTimeout(function () { self.measure(); }, 2600);
  }

  componentDidUpdate(prevProps) {
    if (prevProps && prevProps.motion !== this.props.motion) {
      var live = this.wantLive();
      if (live !== this.state.live) { this.setState({ live: live, vh: live ? Math.round(window.innerHeight) : 900 }); return; }
    }
    if (this.state.mono && (!this.state.live || this.state.reduce)) { this.stopMono(); this.monoPreOff(); this.setState({ mono: false }); return; }
    this.vals = new WeakMap();
    var key = this.state.route + '/' + this.state.sub + '/' + this.state.decided;
    if (key !== this.routeKey) { this.routeKey = key; this.afterRoute(); return; }
    this.measure();
  }

  componentWillUnmount() {
    this.dead = true;
    this.stopMono();
    if (this.lenis) { try { this.lenis.destroy(); } catch (err) {} this.lenis = null; }
    document.removeEventListener('scroll', this.onScroll, { capture: true });
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('popstate', this.onPop);
    window.removeEventListener('hashchange', this.onPop);
    window.removeEventListener('keydown', this.onKey);
    document.removeEventListener('click', this.onClickCap, true);
    document.removeEventListener('visibilitychange', this.onVis);
    document.removeEventListener('mousemove', this.onMove);
    window.removeEventListener('wheel', this.onWheel);
    (this.L.fvs || []).forEach(function (v) { if (v.pause) { try { v.pause(); } catch (err) {} } });
    if (this.raf) cancelAnimationFrame(this.raf);
    var lk = Object.keys(this.lvs || {});
    for (var li = 0; li < lk.length; li++) this.lvKill(lk[li]);
    [this.t1, this.t2, this.tRoute, this.ht0, this.ht1, this.ht2, this.ht3].forEach(function (t) { if (t) clearTimeout(t); });
    this.unlockScroll();
    if (this.aud) { try { this.aud.pause(); this.aud.removeAttribute('src'); this.aud.load(); } catch (err) {} this.aud = null; }
  }

  onScroll() { this.kick(); }

  onVis() { if (!document.hidden) { this.lastT = 0; this.kick(); } }

  onResize() {
    var w = window.innerWidth, h = Math.round(window.innerHeight);
    var live = this.wantLive();
    var wChanged = Math.abs(w - this.lastW) > 2;
    this.lastW = w;
    var vh = live ? h : 900;
    this.sizeDust();
    if (live !== this.state.live || wChanged || Math.abs(vh - this.state.vh) > 140) this.setState({ live: live, vh: vh });
    else this.measure();
  }

  /* scroll distance over which the walk-through dissolves into the hero (the hero holds its first frame) */
  /* scroll distance over which the intro film cross-fades into the hero (matches .mono + .hero in globals.css) */
  monoFade() { return Math.round((this.state.vh || 900) * 0.6); }

  walkHold() {
    if (typeof document === 'undefined') return 0;
    var mo = document.getElementById('intro');
    if (mo && this.el.hero && mo.nextElementSibling === this.el.hero) return this.monoFade();   /* the hero holds its first frame while the intro fades into it */
    var w = document.getElementById('walk');
    return w && w.classList.contains('walk-on') && this.el.hero && w.nextElementSibling === this.el.hero ? this.state.vh : 0;
  }

  scroller() { return document.scrollingElement || document.documentElement; }

  startLenis() {
    if (this.lenis || typeof window === 'undefined') return;
    try {
      this.lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.9, touchMultiplier: 1, smoothWheel: true, anchors: false, allowNestedScroll: true });
    } catch (err) { this.lenis = null; }
  }

  scrollToY(y) {
    if (this.lenis) { this.lenis.scrollTo(y, { duration: 1.25, easing: function (t) { return 1 - Math.pow(1 - t, 3); } }); return; }
    this.scroller().scrollTo({ top: y, behavior: 'smooth' });
  }

  jumpTo(y) {
    if (this.lenis) { this.lenis.scrollTo(Math.max(0, y), { immediate: true, force: true }); return; }
    var html = document.documentElement, prev = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    this.scroller().scrollTop = Math.max(0, y);
    html.style.scrollBehavior = prev;
  }

  put(el, prop, val) {
    if (!el) return;
    var m = this.vals.get(el);
    if (!m) { m = {}; this.vals.set(el, m); }
    if (m[prop] === val) return;
    m[prop] = val;
    el.style.setProperty(prop, val);
  }

  cls(el, name, on) {
    if (el && el.classList.contains(name) !== on) el.classList.toggle(name, on);
  }

  /* ---------- hero ---------- */

  storyOn() {
    var A = this.D().ASSETS;
    return !!(this.state.decided && this.state.live && !this.state.reduce && A.s_lion);
  }

  startStory() {
    var self = this, v = this.el.heroVid;
    var portrait = window.innerWidth / Math.max(1, window.innerHeight) < 0.9;
    if (this.seqData('lion')) this.scrub = null;
    else {
      this.scrub = { v: null, t: 0, ready: false, dur: 0, src: v.getAttribute(portrait ? 'data-scrub-sm' : 'data-scrub-lg') || v.getAttribute('data-scrub-lg') };
      this.attachScrub(v);
    }
    var seen = this.heroSeen;
    try { window.sessionStorage.setItem('ahj-hero', '1'); } catch (err) {}
    this.heroSeen = true;
    this.hiRamp = 0; this.hiT0 = 0;
    if (this.state.mono) this.heroPending = true;   /* the intro plays first: the headline arrives as the hero scrolls in */
    else if (seen) { this.heroTo(1); this.ht2 = setTimeout(function () { self.heroTo(2); }, 600); }
    else if (this.walkHold()) this.heroPending = true;
    else {
      this.ht1 = setTimeout(function () { self.heroTo(1); }, 250);
      this.ht2 = setTimeout(function () { self.heroTo(2); }, 1500);
    }
  }

  attachScrub(v) {
    var self = this, sc = this.scrub;
    if (!sc || !v) return;
    sc.v = v;
    sc.ready = false;
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.preload = 'auto';
    try { v.pause(); } catch (err) {}
    function ready() {
      if (self.dead || self.scrub !== sc || sc.v !== v) return;
      var sk = v.seekable;
      if ((!sk || !sk.length || sk.end(0) < 1) && !sc.blobTried && typeof fetch === 'function') {
        // the server did not allow seeking: load the whole file into memory instead
        sc.blobTried = true;
        fetch(sc.src).then(function (r) { return r.blob(); }).then(function (b) {
          if (self.dead || self.scrub !== sc) return;
          sc.src = URL.createObjectURL(b);
          self.attachScrub(sc.v);
        }).catch(function () { if (!self.dead) self.setState({ heroFail: true }); });
        return;
      }
      sc.ready = true;
      sc.dur = v.duration || 8;
      try { v.currentTime = sc.t; } catch (err) {}
      if (!self.state.heroPlaying) self.setState({ heroPlaying: true });
      self.kick();
    }
    if (!v.__ahjScrub) {
      v.__ahjScrub = 1;
      v.addEventListener('seeked', function () { self.kick(); });
      v.addEventListener('error', function () { if (!self.dead && self.scrub && self.scrub.v === v) self.setState({ heroFail: true }); });
    }
    if (v.getAttribute('src') !== sc.src) { v.setAttribute('src', sc.src); try { v.load(); } catch (err) {} }
    if (v.readyState >= 2) ready(); else v.addEventListener('loadeddata', ready, { once: true });
  }

  scrubStep(dt) {
    var sc = this.scrub;
    if (!sc) return false;
    var cur = this.el.heroVid;
    if (cur && cur !== sc.v) this.attachScrub(cur);
    if (!sc.ready || !sc.v || !sc.v.isConnected) return false;
    var target = (this.heroVP || 0) * Math.max(0, sc.dur - 0.06);
    var k = 1 - Math.exp(-dt * 9);
    sc.t += (target - sc.t) * k;
    if (Math.abs(target - sc.t) < 0.003) sc.t = target;
    var v = sc.v, moving = sc.t !== target;
    if (!v.seeking && Math.abs(v.currentTime - sc.t) > 0.03) {
      try { v.currentTime = sc.t; } catch (err) {}
      moving = true;
    }
    return moving || v.seeking;
  }

  startHero() {
    var self = this, hero = this.el.hero, v = this.el.heroVid;
    this.stopHero();
    if (!hero) return;
    var anim = this.state.live && !this.state.reduce;
    if (anim && v && !this.state.heroFail && this.storyOn()) { this.startStory(); return; }
    this.scrub = null;
    if (!anim || !v || this.state.heroFail) { this.heroTo(2); return; }
    var seen = this.heroSeen;
    try { window.sessionStorage.setItem('ahj-hero', '1'); } catch (err) {}
    this.heroSeen = true;
    if (seen) this.heroTo(2); else if (this.state.heroStage) this.setState({ heroStage: 0 });
    var portrait = window.innerWidth / Math.max(1, window.innerHeight) < 0.9;
    var src = v.getAttribute(portrait ? 'data-src-sm' : 'data-src-lg');
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    if (src && v.getAttribute('src') !== src) v.setAttribute('src', src);
    var started = false;
    function stage(a, b) {
      self.ht1 = setTimeout(function () { self.heroTo(1); }, a);
      self.ht2 = setTimeout(function () { self.heroTo(2); }, b);
    }
    function go() {
      if (started || self.dead) return;
      started = true;
      clearTimeout(self.ht0);
      if (!self.state.heroPlaying) self.setState({ heroPlaying: true });
      if (!seen) stage(900, 4600);
    }
    function fail() {
      if (self.dead || started) return;
      clearTimeout(self.ht0);
      self.setState({ heroFail: true, heroStage: 2, heroPlaying: false });
    }
    v.addEventListener('playing', go, { once: true });
    v.addEventListener('error', fail, { once: true });
    try { v.currentTime = 0; } catch (err) {}
    var pr = v.play();
    if (pr && pr.catch) pr.catch(function (err) { if (!err || err.name !== 'AbortError') fail(); });
    if (!seen) this.ht0 = setTimeout(function () { if (!started) stage(0, 1800); }, 2400);
  }

  /* ---------- intro film ---------- */

  monoPreOff() {
    try { document.documentElement.classList.remove('mono-pre'); } catch (err) {}
  }

  startMono() {
    var self = this, cv = this.el.monoCv;
    if (!cv) { this.monoPreOff(); return; }
    this.stopMono();
    var portrait = window.innerWidth / Math.max(1, window.innerHeight) < 0.9;
    var film = new IntroFilm(cv, {
      count: 96,
      portrait: portrait,
      dir: portrait ? '/intro/m/' : '/intro/d/',
      max: portrait ? 36 : 26,
      onReady: function () { self.dirty = true; self.kick(); setTimeout(function () { self.monoPreOff(); }, 60); }
    });
    film.onDecoded = function () { self.kick(); };
    cv.__film = film;   /* handy in the console: $0.__film */
    this.film = film;
    clearTimeout(this.tMono);
    this.tMono = setTimeout(function () { self.monoPreOff(); }, 1800);   /* never leave the page hidden if the first frame is slow */
    this.dirty = true;
    this.kick();
  }

  stopMono() {
    clearTimeout(this.tMono);
    if (this.film) { this.film.dispose(); this.film = null; }
  }

  heroTo(n) {
    if (!this.dead && this.state.heroStage < n) { this.setState({ heroStage: n }); this.kick(); }
  }

  stopHero() {
    this.heroPending = false;
    [this.ht0, this.ht1, this.ht2].forEach(function (t) { if (t) clearTimeout(t); });
  }

  /* ---------- sound ---------- */

  getAudio() {
    if (!this.aud && typeof Audio !== 'undefined') {
      var src = this.D().ASSETS.ambient;
      if (!src) return null;
      this.aud = new Audio(src);
      this.aud.loop = true;
      this.aud.preload = 'auto';
      this.aud.volume = 0;
    }
    return this.aud || null;
  }

  toggleSound() {
    var a = this.getAudio(), on = !this.state.sound;
    if (a && on) {
      try { a.volume = this.state.reduce ? 0.5 : Math.max(0.001, this.vol); } catch (err) {}
      var pr = a.play();
      if (pr && pr.catch) { var self = this; pr.catch(function () { if (!self.dead) self.setState({ sound: false }); }); }
    }
    if (a && !on && this.state.reduce) { try { a.pause(); } catch (err) {} this.vol = 0; }
    this.setState({ sound: on });
    this.lastT = 0;
    this.kick();
  }

  audioStep(dt) {
    var a = this.aud;
    if (!a) return false;
    var target = this.state.sound ? 0.55 * this.volMod : 0;
    if (Math.abs(target - this.vol) < 0.012) {
      this.vol = target;
      if (!this.state.sound && !a.paused) { try { a.pause(); } catch (err) {} }
      try { a.volume = this.vol; } catch (err) {}
      return false;
    }
    this.vol += (target - this.vol) * Math.min(1, dt * 2.2);
    try { a.volume = Math.max(0, Math.min(1, this.vol)); } catch (err) {}
    return true;
  }

  /* ---------- dust ---------- */

  sizeDust() {
    var c = this.el.dust;
    if (!c || !this.dust) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(window.innerWidth * dpr);
    c.height = Math.round(window.innerHeight * dpr);
    this.dust.dpr = dpr;
  }

  initDust() {
    var c = this.el.dust;
    if (!c || this.dust || !c.getContext) return;
    var n = window.innerWidth <= 860 ? 18 : 42, ps = [];
    for (var i = 0; i < n; i++) ps.push({ x: Math.random(), y: Math.random(), r: 0.5 + Math.random() * 1.3, s: 0.006 + Math.random() * 0.016, ph: Math.random() * 6.28, a: 0.18 + Math.random() * 0.42 });
    this.dust = { ctx: c.getContext('2d'), ps: ps, dpr: 1, skip: false };
    this.sizeDust();
  }

  drawDust(now, dt) {
    var D = this.dust;
    if (!D || !D.ctx) return;
    D.skip = !D.skip;
    if (D.skip) return;
    var c = this.el.dust, ctx = D.ctx, W = c.width, H = c.height, t = now / 1000;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < D.ps.length; i++) {
      var p = D.ps[i];
      p.y -= p.s * dt * 2;
      if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
      var x = (p.x + Math.sin(t * 0.25 + p.ph) * 0.012) * W, y = p.y * H;
      var tw = 0.55 + 0.45 * Math.sin(t * 1.3 + p.ph * 3);
      ctx.globalAlpha = p.a * tw;
      ctx.fillStyle = '#e4cc95';
      ctx.beginPath();
      ctx.arc(x, y, p.r * D.dpr, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ---------- frame loop ---------- */

  kick() {
    if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this.loop);
  }

  loop(now) {
    this.raf = 0;
    if (this.dead) return;
    var dt = this.lastT ? Math.min(0.05, (now - this.lastT) / 1000) : 0.016;
    this.lastT = now;
    var anim = this.state.live && !this.state.reduce;
    var more = false;
    if (this.sm.active) { if (this.smoothStep(dt)) more = true; }
    var y = this.scroller().scrollTop;
    var v = (y - (this.prevY == null ? y : this.prevY)) / Math.max(dt, 0.001);
    this.prevY = y;
    this.svel = this.svel * 0.86 + v * 0.14;
    if (this.state.heroStage >= 1 && this.hiRamp < 1 && !this.hiWait) {
      if (!this.hiT0) this.hiT0 = now;
      this.hiRamp = Math.min(1, (now - this.hiT0) / 2400);   /* wall-clock, so a slow first frame cannot stretch it */
      this.dirty = true; more = true;
    }
    if (y !== this.lastY || this.dirty) { this.frame(y); this.dirty = false; }
    if (anim && this.dust) { this.drawDust(now, dt); more = true; }
    if (anim && this.L.marq.length) { this.tickMarquee(dt); more = true; }
    if (this.tickCounters(now)) more = true;
    if (this.livingStep(now, dt)) more = true;
    if (anim && this.scrubStep(dt)) more = true;
    if (this.film && this.film.step(dt)) more = true;
    if (this.seqStep(dt)) more = true;
    if (anim && this.filmSeqStep(dt)) more = true;
    if (this.audioStep(dt)) more = true;
    if (more && !document.hidden) this.raf = requestAnimationFrame(this.loop);
  }

  measure() {
    var E = this.el, L = this.L;
    var root = E.root;
    if (!root) return;
    function all(sel, r) { r = r || root; return Array.prototype.slice.call(r.querySelectorAll(sel)); }
    L.rv = all('.rv');
    L.prl = all('.prl');
    L.trailSecs = all('[data-trail]');
    L.links = E.trail ? all('a', E.trail) : [];
    L.dls = E.speak ? all('.dl', E.speak) : [];
    L.sls = E.say ? all('.sl', E.say) : [];
    L.fvs = E.film ? all('.fv', E.film) : [];
    L.caps = E.film ? all('.cap', E.film) : [];
    L.wilds = E.film ? all('.cap-wild', E.film) : [];
    L.dots = E.rail ? all('a[data-beat]', E.rail) : [];
    L.marq = [E.marq1, E.marq2].filter(function (m) { return !!m; }).map(function (m) { return { el: m, w: Math.max(1, m.scrollWidth / 2) }; });
    var anim = this.state.live && !this.state.reduce;
    var old = L.cnts || [];
    L.cnts = all('.cnt').map(function (el) {
      var prev = old.filter(function (o) { return o.el === el; })[0];
      if (prev) return prev;
      var to = parseFloat(el.getAttribute('data-to')), pre = el.getAttribute('data-pre') || '';
      var item = { el: el, to: to, pre: pre, fin: el.textContent, t0: 0, done: !anim || isNaN(to) };
      if (!item.done) el.textContent = pre + '0';
      return item;
    });
    L.foot = root.querySelector('.foot');
    this.vals = new WeakMap();
    this.dirty = true;
    if (anim) this.initDust();
    if (!anim) this.settle();
    this.refreshBeat();
    this.lastT = 0;
    this.kick();
  }

  settle() {
    var L = this.L;
    L.rv.forEach(function (el) { el.classList.add('in'); });
    (L.cnts || []).forEach(function (c) { c.done = true; c.el.textContent = c.fin; });
    (L.dls || []).forEach(function (d) { d.classList.add('on'); });
    if (this.el.speak) this.el.speak.classList.add('done');
    if (this.el.final) this.el.final.classList.add('on');
    if (this.el.eco) this.el.eco.classList.add('in');
    if (this.el.hero && this.state.heroStage < 2) this.heroTo(2);
  }

  frame(y) {
    var E = this.el, L = this.L, self = this;
    var vh = window.innerHeight, mob = window.innerWidth <= 860;
    var anim = this.state.live && !this.state.reduce;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ss(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
    var wk = document.getElementById('walk');
    var inWalk = !!(wk && wk.classList.contains('walk-on') && wk.getBoundingClientRect().bottom > vh * 2 + 2);

    // nav
    if (E.nav) {
      if (!this.state.menuOpen && this.lastY >= 0) {
        if (y > this.lastY + 4 && y > vh * 0.6) this.cls(E.nav, 'hide', true);
        else if (y < this.lastY - 4 || y < 80) this.cls(E.nav, 'hide', false);
      }
      if (this.state.menuOpen) this.cls(E.nav, 'hide', false);
      this.cls(E.nav, 'solid', y > 30 && !inWalk);
    }
    this.lastY = y;

    // reveal
    for (var i = 0; i < L.rv.length; i++) {
      var el = L.rv[i];
      if (el.classList.contains('in')) continue;
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add('in');
    }
    if (E.eco && !E.eco.classList.contains('in') && E.eco.getBoundingClientRect().top < vh * 0.65) E.eco.classList.add('in');

    if (!anim) return;

    // intro film
    if (E.mono && this.film) {
      var mr = E.mono.getBoundingClientRect();
      /* the visitor scrolls the film; its last stretch cross-fades straight into the lion hero (pinned underneath),
         so the page comes to rest on the hero with no dark gap */
      var mfade = this.monoFade(), mend = Math.max(1, mr.height - vh - mfade), mpx = -mr.top;
      var mp = clamp(mpx / mend);
      var near = mr.bottom > -vh * 0.6 && mr.top < vh * 1.2;
      this.film.setVisible(near);
      if (near) {
        var cw = E.monoCv.clientWidth, ch = E.monoCv.clientHeight;
        this.film.size(cw, ch, Math.min(window.devicePixelRatio || 1, cw > 1500 ? 1 : 1.5));
        this.film.set(mp);
      }
      this.put(E.mono, '--mt', (1 - ss(0.0, 0.05, mp)).toFixed(3));        /* headline */
      this.put(E.mono, '--mc', (1 - ss(0, 0.04, mp)).toFixed(3));            /* scroll cue */
      this.put(E.mono, '--mf', '0');
      this.put(E.mono, '--mo', (1 - ss(mend, mend + mfade, mpx)).toFixed(3));   /* cross-fade into the hero */
      this.put(E.mono, '--ms', (1 - ss(0.85, 0.98, mp)).toFixed(3));          /* skip button */
    }

    // hero
    if (E.hero && E.hero.classList.contains('story')) {
      var hr = E.hero.getBoundingClientRect();
      var hold = this.walkHold();
      var hs = clamp((-hr.top - hold) / Math.max(1, hr.height - vh - hold));
      /* after the intro, the headline waits until the film has fully faded and the visitor is on the lion,
         then builds in (kicker, each headline line, the rest); scrolling back into the intro rewinds it so it plays again */
      var landed = hold ? -hr.top >= hold * 0.94 : hr.top < vh * 0.4;
      if (hold) {
        if (!landed) { this.hiWait = true; if (-hr.top < hold * 0.5 && this.hiRamp > 0) { this.hiRamp = 0; this.hiT0 = 0; } }
        else if (this.hiWait) { this.hiWait = false; this.hiT0 = 0; this.kick(); }
      } else this.hiWait = false;
      if (this.heroPending && landed) {
        this.heroPending = false;
        this.ht1 = setTimeout(function () { self.heroTo(1); }, 120);
        this.ht2 = setTimeout(function () { self.heroTo(2); }, 1150);
      }
      this.heroVP = clamp((hs - 0.02) / 0.52);
      /* the headline arrives with the lion (not on a timer) and stays while it walks, then leaves as the lion starts to speak */
      var tp = (-hr.top - hold) / vh;
      var hi = Math.max(ss(0.02, 0.62, tp), ss(0, 1, this.hiRamp));   /* in on load, and still scroll-driven if the person is already scrolled */
      var hc = hi * (1 - ss(0.36, 0.47, hs));
      this.put(E.hero, '--hi', hi.toFixed(3));
      this.put(E.hero, '--hc', hc.toFixed(3));
      this.put(E.hero, '--ho', ss(0.36, 0.47, hs).toFixed(3));
      this.put(E.hero, '--hz', ss(0.52, 1, hs).toFixed(3));
      this.put(E.hero, '--hr', hs.toFixed(4));
      this.put(E.hero, '--sy', ss(0.5, 0.56, hs).toFixed(3));
      this.cls(E.hero, 'past-copy', hs > 0.4);
      if (hs > 0.004 && this.state.heroStage < 2) this.heroTo(2);
      var nl = L.sls.length, shownL = -1;
      if (nl) {
        shownL = hs < 0.53 ? -1 : Math.min(nl - 1, Math.floor((hs - 0.53) / 0.085));
        for (var si = 0; si < nl; si++) { this.cls(L.sls[si], 'on', si <= shownL); this.cls(L.sls[si], 'past', si < shownL); }
      }
      if (E.cub) {
        var cpr = clamp((hs - 0.8) / 0.15);
        var CB = this.D().CUB;
        this.cls(E.cub, 'on', hs > 0.79);
        this.cls(E.cub, 'talk', cpr > 0.72);
        this.cls(E.hero, 'cub-up', hs > 0.79);
        if (E.cubArt && CB) {
          var fi = Math.min(CB.n - 1, Math.round(cpr * (CB.n - 1)));
          var cx = fi % CB.cols, cyy = Math.floor(fi / CB.cols);
          this.put(E.cubArt, '--cbp', (CB.cols > 1 ? cx / (CB.cols - 1) * 100 : 0).toFixed(4) + '% ' + (CB.rows > 1 ? cyy / (CB.rows - 1) * 100 : 0).toFixed(4) + '%');
          this.put(E.cubArt, '--cx', ((1 - ss(0, 0.55, cpr)) * 115).toFixed(2) + '%');
        }
      }
    } else if (E.hero) {
      var htop = -E.hero.getBoundingClientRect().top;
      this.put(E.hero, '--hp', clamp(htop / vh).toFixed(3));
      if (htop > 60 && this.state.heroStage < 2) this.heroTo(2);
    }

    // parallax blocks
    for (var j = 0; j < L.prl.length; j++) {
      var p = L.prl[j], r = p.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      this.put(p, '--p', clamp((vh - r.top) / (vh + r.height)).toFixed(4));
    }

    // lion speaks: pinned subtitles on desktop, reveal-on-view on phones
    if (E.speak && L.dls.length) {
      var kr = E.speak.getBoundingClientRect();
      if (kr.bottom > -50 && kr.top < vh + 50) {
        if (mob) {
          for (var di = 0; di < L.dls.length; di++) if (!L.dls[di].classList.contains('on') && L.dls[di].getBoundingClientRect().top < vh * 0.88) L.dls[di].classList.add('on');
          this.cls(E.speak, 'done', kr.bottom < vh * 1.05);
        } else {
          var ks = clamp(-kr.top / Math.max(1, kr.height - vh));
          this.put(E.speak, '--sp', ks.toFixed(4));
          var shown = ks < 0.02 && kr.top > vh * 0.35 ? -1 : Math.min(L.dls.length - 1, Math.floor(ks / 0.17));
          for (var dj = 0; dj < L.dls.length; dj++) { this.cls(L.dls[dj], 'on', dj <= shown); this.cls(L.dls[dj], 'past', dj < shown); }
          this.cls(E.speak, 'done', ks > 0.72);
        }
      }
    }

    this.filmFrame(vh, mob);

    // count-ups start when visible
    for (var ci = 0; ci < L.cnts.length; ci++) {
      var cc = L.cnts[ci];
      if (!cc.done && !cc.t0 && cc.el.getBoundingClientRect().top < vh * 0.85) { cc.t0 = performance.now(); this.kick(); }
    }

    // conservation interlude
    var mod = 1;
    if (E.cons) {
      var cr = E.cons.getBoundingClientRect();
      if (cr.bottom > -50 && cr.top < vh + 50) {
        var c = clamp(-cr.top / Math.max(1, cr.height - vh));
        var t2 = ss(0.55, 0.75, c), cb = ss(0.4, 0.65, c);
        this.put(E.cons, '--c', c.toFixed(4));
        this.put(E.cons, '--t1', (1 - ss(0.33, 0.48, c)).toFixed(3));
        this.put(E.cons, '--t2', t2.toFixed(3));
        this.put(E.cons, '--cb', cb.toFixed(3));
        this.cls(E.cons, 'second', t2 > 0.5);
        if (cr.top < vh * 0.5 && cr.bottom > vh * 0.5 && cb < 0.5) mod = 0.3;
      }
    }
    this.volMod = mod;

    // final scene
    if (E.final) {
      var fr = E.final.getBoundingClientRect();
      if (fr.bottom > -50 && fr.top < vh + 50) {
        var f = clamp((vh - fr.top) / Math.max(1, fr.height));
        this.put(E.final, '--f', f.toFixed(4));
        this.put(E.final, '--fo', ss(0.42, 0.72, f).toFixed(3));
        this.cls(E.final, 'on', f > 0.45);
      }
    }

    // philosophy video
    var pv = E.philoVid;
    if (E.philoSeq) {
      var phr = E.philoSeq.parentNode.getBoundingClientRect();
      this.philoP = clamp((vh - phr.top) / (vh + phr.height));
    }
    if (pv && !this.seqData('val')) {
      var pr = pv.getBoundingClientRect();
      if (pr.top < vh * 2.5 && !pv.getAttribute('src')) { pv.muted = true; pv.setAttribute('src', pv.getAttribute('data-src')); }
      var vis = pr.top < vh && pr.bottom > 0;
      if (vis && pv.paused && pv.getAttribute('src')) { var pp = pv.play(); if (pp && pp.catch) pp.catch(function () {}); }
      else if (!vis && !pv.paused) pv.pause();
    }

    // journey trail
    if (E.trail && L.links.length) {
      var act = -1;
      for (var m = 0; m < L.trailSecs.length; m++) {
        var ts = L.trailSecs[m];
        if (ts.getBoundingClientRect().top <= vh * 0.5) act = parseInt(ts.getAttribute('data-trail'), 10);
      }
      for (var q = 0; q < L.links.length; q++) this.cls(L.links[q], 'on', q === act);
      var footTop = L.foot ? L.foot.getBoundingClientRect().top : 1e9;
      this.cls(E.trail, 'on', !mob && y > vh * 0.6 && footTop > vh * 0.7 && !this.filmVis && !inWalk);
    }
  }

  /* ---------- living stills (component side) ---------- */

  sceneFor(sk, extra) {
    var D = this.D(), A = D.ASSETS;
    var dm = A['dm_' + sk];
    if (!dm || !A[sk]) return null;
    var L = D.LIVE[sk] || {};
    return Object.assign({ img: A[sk], dm: dm, meta: D.META[sk] || {}, fx: L.fx || {}, z0: L.z0, z1: L.z1, fc: L.fc, fit: true }, extra || {});
  }

  beatScene(j) {
    var D = this.D(), a = D.ANIMALS[j - 1];
    if (!a || D.ASSETS['v_' + a.key] || this.seqData('c_' + a.key)) return null;
    var st = D.STILL[a.key] || {};
    return this.sceneFor(a.still || a.img, { ox: (parseFloat(st.ax) || 50) / 100, ph: j * 1.7 });
  }

  lvKill(k) {
    var R = this.lvs && this.lvs[k];
    if (!R) return;
    this.lvMem = this.lvMem || {};
    this.lvMem[k] = R.cur ? { key: R.cur.key, t0: R.cur.t0 } : null;
    R.destroy();
    delete this.lvs[k];
    if (k === 'film' && this.el.film) this.el.film.classList.remove('gl');
    if (R.host) R.host.classList.remove('gl');
    if (R.canvas) R.canvas.classList.remove('on');
  }

  lvMake(k, cv, host) {
    var self = this;
    var R = this.LV().create(cv, { mode: k === 'film' ? 'emerge' : 'scroll', onLost: function () { self.lvFail = true; self.lvKill(k); }, onFail: function () { self.lvFail = true; self.kick(); } });
    if (!R) { this.lvFail = true; return null; }
    this.lvMem = this.lvMem || {};
    R.resume = this.lvMem[k] || null;
    R.kick = this.kick;
    R.host = host;
    this.lvs[k] = R;
    cv.classList.add('on');
    if (k === 'film') {
      if (this.filmAct > 0) R.setScene(this.beatScene(this.filmAct));
      var first = this.beatScene(Math.max(1, this.filmAct + 1));
      if (first) R.preload(first);
    } else if (k === 'speak') R.setScene(this.sceneFor('portrait', { ox: 0.7 }));
    else if (k === 'cta') R.setScene(this.sceneFor('clearing', { ox: 0.7 }));
    else R.setScene(this.sceneFor('canopy', { oy: 0.85, fit: false }));
    return R;
  }

  livingStep(now, dt) {
    var E = this.el, self = this;
    if (location.protocol === 'file:') return false;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    var anim = this.state.live && !this.state.reduce && this.state.route === 'home';
    var defs = [
      ['film', E.filmGl, E.film, E.film],
      ['speak', E.speakGl, E.speak, E.speakGl ? E.speakGl.parentNode : null],
      ['final', E.finalGl, E.final, E.finalGl ? E.finalGl.parentNode : null],
      ['cta', E.ctaGl, E.ctaGl ? E.ctaGl.parentNode : null, E.ctaGl ? E.ctaGl.parentNode : null]
    ];
    if (!anim || this.lvFail) { defs.forEach(function (d) { self.lvKill(d[0]); }); return false; }
    var vh = window.innerHeight, more = false;
    var k = Math.min(1, dt * 2.5);
    this.pX = (this.pX || 0) + ((this.ptrX || 0) - (this.pX || 0)) * k;
    this.pY = (this.pY || 0) + ((this.ptrY || 0) - (this.pY || 0)) * k;
    for (var i = 0; i < defs.length; i++) {
      var key = defs[i][0], cv = defs[i][1], sec = defs[i][2], host = defs[i][3];
      var R = this.lvs[key];
      if (R && (R.canvas !== cv || !R.canvas.isConnected)) { this.lvKill(key); R = null; }
      if (!cv || !sec || !cv.isConnected) continue;
      var r = sec.getBoundingClientRect();
      if (!R) {
        if (r.top < vh * 1.6 && r.bottom > -vh * 0.6) R = this.lvMake(key, cv, host);
        if (!R) { if (this.lvFail) return false; continue; }
      }
      if (key === 'film') this.cls(sec, 'gl', true);
      else if (R.drawn && host) this.cls(host, 'gl', true);
      if (r.top >= vh || r.bottom <= 0) continue;
      var inp = { px: this.fine ? this.pX : 0, py: this.fine ? this.pY : 0, dt: dt, g: (window.scrollY || 0) / 420 };
      if (key === 'film') {
        var fspan = Math.max(1, sec.offsetHeight - vh);
        var fk = clamp(-r.top / fspan) * 11;
        var fa = this.filmAct > 0 ? this.filmAct : 0;
        inp.t = fa > 0 ? clamp(fk - (fa - 0.2)) * 7.5 : 0;
      }
      if (key === 'speak') inp.prog = sec.offsetHeight > vh * 1.2 ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh - r.top) / (vh + r.height));
      else if (key === 'final') inp.prog = clamp((vh - r.top) / Math.max(1, r.height));
      else if (key === 'cta') inp.prog = clamp((vh - r.top) / (vh + r.height));
      if (R.render(now, inp)) more = true;
    }
    return more;
  }

  /* ---------- scroll-scrubbed frame sequences (sprite sheets) ---------- */

  seqData(key) {
    var S = this.D().SEQ;
    if (!S) return null;
    var portrait = window.innerWidth / Math.max(1, window.innerHeight) < 0.9;
    return S[key + (portrait ? 'M' : 'D')] || S[key + 'D'] || null;
  }

  seqMake(name, key, cv) {
    if (!cv) return null;
    var Q = this.seqMakeQ(key);
    if (!Q) return null;
    Q.name = name; Q.cv = cv; Q.ctx = cv.getContext('2d');
    this.seqs[name] = Q;
    return Q;
  }

  seqMakeQ(key) {
    var d = this.seqData(key);
    if (!d) return null;
    var Q = { key: key, d: d, cv: null, ctx: null, sheets: [], loaded: [], f: -1, drawn: '', shown: false, inflight: 0, next: 0 };
    var n = d.ids.length, order = [0], seen = { 0: 1 };
    for (var stride = Math.max(1, Math.ceil(n / 2)); ; stride = Math.ceil(stride / 2)) {
      for (var i = 0; i < n; i += stride) if (!seen[i]) { seen[i] = 1; order.push(i); }
      if (stride === 1) break;
    }
    Q.order = order;
    this.seqPump(Q);
    return Q;
  }

  seqBlit(ctx, Q, f, W, H, alpha, fitTop) {
    var d = Q.d, n = d.n;
    f = Math.max(0, Math.min(n - 1, f));
    var fl = Math.floor(f), t = f - fl;
    var fa = this.seqFrame(Q, fl), fb = null;
    if (fa && t > 0.04 && fl + 1 < n) fb = this.seqFrame(Q, fl + 1);
    if (!fa) { fa = this.seqNear(Q, Math.round(f)); t = 0; }
    if (!fa) return false;
    var ca = W / H, fra = d.w / d.h, sw = d.w, sh = d.h, ox = 0, oy = 0, dx = 0, dy = 0, dw = W, dh = H;
    if (fitTop && ca < fra * 0.94) {
      // tall phone screen: show the whole frame width, near the top, and let the caption sit below
      dh = Math.round(W / fra); dy = Math.round(Math.max(0, Math.min(H - dh, H * 0.09)));
    } else if (ca > fra * 1.03) {
      // wide screen: never crop heads, wings or signs off. Show the whole picture, fitted to the height above the
      // bottom bar and aligned right (the caption sits on the left), over a soft blurred fill of the same scene.
      return this.seqBlitWide(ctx, d, fa, fb, t, W, H, alpha);
    } else if (ca > fra) { sh = d.w / ca; oy = (d.h - sh) / 2; } else { sw = d.h * ca; ox = (d.w - sw) / 2; }
    ctx.imageSmoothingQuality = 'high';
    ctx.globalAlpha = alpha;
    ctx.drawImage(fa.img, fa.sx + ox, fa.sy + oy, sw, sh, dx, dy, dw, dh);
    if (fb) { ctx.globalAlpha = alpha * t; ctx.drawImage(fb.img, fb.sx + ox, fb.sy + oy, sw, sh, dx, dy, dw, dh); }
    ctx.globalAlpha = 1;
    return true;
  }

  seqBlitWide(ctx, d, fa, fb, t, W, H, alpha) {
    var fra = d.w / d.h;
    var ah = Math.max(2, H - Math.round(H * 0.07));          /* area above the bottom bar (.film .lbox, 7% of the height) */
    var dw = Math.min(W, Math.round(ah * fra)), dh = Math.round(dw / fra), dx = W - dw;
    // soft fill: the frame squeezed into a tiny canvas and stretched back up is a cheap, smooth blur
    var B = this._wideBg || (this._wideBg = document.createElement('canvas'));
    if (B.width !== 64) { B.width = 64; B.height = 36; }
    var bx = B.getContext('2d');
    bx.imageSmoothingEnabled = true; bx.imageSmoothingQuality = 'high';
    bx.globalAlpha = 1;
    bx.drawImage(fa.img, fa.sx, fa.sy, d.w, d.h, 0, 0, 64, 36);
    var ca = W / H, bh = 64 / ca;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.globalAlpha = alpha;
    ctx.drawImage(B, 0, Math.max(0, (36 - bh) / 2), 64, Math.min(36, bh), 0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,' + (0.28 * alpha).toFixed(3) + ')';
    ctx.fillRect(0, 0, W, H);
    // the sharp picture, with its left edge faded into the fill so there is no seam
    var F = this._wideFg || (this._wideFg = document.createElement('canvas'));
    if (F.width !== dw || F.height !== dh) { F.width = dw; F.height = dh; }
    var fx = F.getContext('2d');
    fx.globalCompositeOperation = 'source-over';
    fx.globalAlpha = 1;
    fx.clearRect(0, 0, dw, dh);
    fx.imageSmoothingQuality = 'high';
    fx.drawImage(fa.img, fa.sx, fa.sy, d.w, d.h, 0, 0, dw, dh);
    if (fb) { fx.globalAlpha = t; fx.drawImage(fb.img, fb.sx, fb.sy, d.w, d.h, 0, 0, dw, dh); fx.globalAlpha = 1; }
    if (dx > 2) {
      var fe = Math.min(dw * 0.22, Math.max(80, dx * 0.9));
      var g = fx.createLinearGradient(0, 0, fe, 0);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)');
      fx.globalCompositeOperation = 'destination-in';
      fx.fillStyle = g;                 /* one fill over the whole picture: the gradient stays opaque past its end */
      fx.fillRect(0, 0, dw, dh);
      fx.globalCompositeOperation = 'source-over';
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(F, dx, 0);
    ctx.globalAlpha = 1;
    return true;
  }

  seqSize(cv) {
    var cw = cv.clientWidth, ch = cv.clientHeight;
    if (!cw || !ch) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = Math.round(cw * dpr), H = Math.round(ch * dpr);
    var maxPx = 5.2e6;
    if (W * H > maxPx) { var kk = Math.sqrt(maxPx / (W * H)); W = Math.round(W * kk); H = Math.round(H * kk); }
    var changed = cv.width !== W || cv.height !== H;
    if (changed) { cv.width = W; cv.height = H; }
    return { W: W, H: H, changed: changed };
  }

  filmSeqStep(dt) {
    var E = this.el, cv = E.filmSeq, film = E.film, self = this;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ss(a, b, v) { var x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); }
    this.filmQs = this.filmQs || {};
    function dropAll() { Object.keys(self.filmQs).forEach(function (c) { seqKill(self.filmQs[c]); }); self.filmQs = {}; }
    if (!cv || !film || !cv.isConnected || !this.D().SEQ) { dropAll(); return false; }
    var vh = window.innerHeight, fr = film.getBoundingClientRect();
    if (!(fr.top < vh * 2 && fr.bottom > -vh)) { dropAll(); this.filmSig = ''; return false; }
    var span = Math.max(1, film.offsetHeight - vh);
    var k = clamp(-fr.top / span) * 11;
    var j = k < 0.8 ? 0 : Math.min(10, Math.floor(k - 0.8) + 1);
    var lp = j > 0 ? clamp(k - (j - 0.2)) : 0;
    var A = this.D().ANIMALS;
    function keyOf(c) { var a = A[c - 1]; return a ? 'c_' + a.key : null; }
    var keep = {};
    [j - 1, j, j + 1, j === 0 ? 1 : -1].forEach(function (c) { if (c >= 1 && c <= 10 && self.seqData(keyOf(c))) keep[c] = 1; });
    Object.keys(this.filmQs).forEach(function (c) { if (!keep[c]) { seqKill(self.filmQs[c]); delete self.filmQs[c]; } });
    Object.keys(keep).forEach(function (c) { if (!self.filmQs[c]) self.filmQs[c] = self.seqMakeQ(keyOf(+c)); });
    this.cls(film, 'seqmode', !!this.seqData(keyOf(Math.max(1, j))));
    if (fr.top >= vh || fr.bottom <= 0) return false;
    var sz = this.seqSize(cv);
    if (!sz) return false;
    if (sz.changed) this.filmSig = '';
    var Q = this.filmQs[j], P = this.filmQs[j - 1], moving = false;
    if (Q) {
      var target = Math.round(clamp(lp / 0.84) * (Q.d.n - 1));
      if (Q.f < 0 || Q.j !== j) { Q.f = target; Q.j = j; }
      Q.f += (target - Q.f) * (1 - Math.exp(-dt * 11));
      if (Math.abs(target - Q.f) < 0.01) Q.f = target;
      moving = Q.f !== target;
    }
    var alpha = j > 0 ? ss(0, 0.09, lp) : 0;
    if (film.getAttribute('data-ch') !== String(j)) film.setAttribute('data-ch', String(j));
    this.put(film, '--kp', (Q ? Q.f / Math.max(1, Q.d.n - 1) : 0).toFixed(4));
    this.put(film, '--ka', alpha.toFixed(3));
    var loadSig = (Q ? (Q.rev || 0) : '') + '/' + (P ? (P.rev || 0) : '');
    var sig = j + ':' + (Q ? Math.round(Q.f * 60) : -1) + ':' + Math.round(alpha * 200) + ':' + loadSig + ':' + sz.W + 'x' + sz.H;
    if (sig === this.filmSig) return moving;
    var ctx = cv.getContext('2d');
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, sz.W, sz.H);
    var tall = sz.W / sz.H < 0.75;
    if (alpha < 1 && P) this.seqBlit(ctx, P, P.d.n - 1, sz.W, sz.H, 1, tall);
    if (Q && alpha > 0) this.seqBlit(ctx, Q, Q.f, sz.W, sz.H, alpha, tall);
    this.filmSig = sig;
    if (!cv.classList.contains('on')) cv.classList.add('on');
    return moving;
  }

  /* Frame sheets are fetched once as compressed files, then decoded off the main thread
     (createImageBitmap) only around the frame on screen: the sheet in use and its neighbours.
     Sheets further away are closed again, so a 4K sequence never sits fully decoded in memory —
     that is what used to make long scrolls stutter. */
  seqPump(Q) {
    var self = this;
    if (Q.dead) return;
    var d = Q.d, per = d.cols * d.rows, ns = d.ids.length;
    Q.blobs = Q.blobs || [];
    Q.bm = Q.bm || {};
    Q.dec = Q.dec || {};
    Q.fin = Q.fin || 0;
    var canBitmap = typeof createImageBitmap === 'function' && typeof fetch === 'function' && !Q.legacy;

    if (!canBitmap) {
      // old browsers: plain images, all sheets
      while (Q.inflight < 3 && Q.next < Q.order.length) {
        (function (si) {
          Q.inflight++;
          var img = new Image();
          img.decoding = 'async';
          img.onload = function () {
            var done = function () {
              Q.inflight--;
              if (Q.dead) return;
              Q.sheets[si] = img; Q.loaded[si] = true; Q.drawn = ''; Q.rev = (Q.rev || 0) + 1;
              self.kick();
              self.seqPump(Q);
            };
            if (img.decode) img.decode().then(done, done); else done();
          };
          img.onerror = function () { Q.inflight--; if (!Q.dead) self.seqPump(Q); };
          img.src = d.ids[si];
        })(Q.order[Q.next++]);
      }
      return;
    }

    // 1. download the compressed sheets in the background (nearest to the playhead first)
    var at = Q.at == null ? 0 : Q.at, cs = Math.max(0, Math.min(ns - 1, Math.floor(at / per)));
    while (Q.inflight < 3 && Q.fin < ns) {
      var pick = -1;
      for (var r = 0; r < ns && pick < 0; r++) {
        var a = cs + r, b = cs - r;
        if (a < ns && Q.blobs[a] === undefined) pick = a;
        else if (b >= 0 && Q.blobs[b] === undefined) pick = b;
      }
      if (pick < 0) break;
      (function (si) {
        Q.inflight++;
        Q.blobs[si] = null;
        fetch(d.ids[si]).then(function (res) { if (!res.ok) throw new Error('http ' + res.status); return res.blob(); }).then(function (bl) {
          Q.inflight--; Q.fin++;
          if (Q.dead) return;
          Q.blobs[si] = bl;
          self.seqPump(Q);
        }).catch(function () {
          Q.inflight--; Q.fin++;
          if (Q.dead) return;
          Q.blobs[si] = false;
          if (Q.fin >= ns && !Q.bmCount) { Q.legacy = true; Q.next = 0; self.seqPump(Q); return; }
          self.seqPump(Q);
        });
      })(pick);
    }

    // 2. decode only the sheets around the playhead; close the rest
    if (Q.idle) return;
    var want = {};
    want[cs] = 1;
    if (cs + 1 < ns) want[cs + 1] = 1;
    if (cs - 1 >= 0) want[cs - 1] = 1;
    for (var k in Q.bm) {
      var kk = +k;
      if (Math.abs(kk - cs) > 2) {
        try { Q.bm[k].close(); } catch (err) {}
        delete Q.bm[k];
        Q.sheets[kk] = null; Q.loaded[kk] = false; Q.drawn = ''; Q.rev = (Q.rev || 0) + 1;
      }
    }
    var busy = 0;
    for (var q in Q.dec) if (Q.dec[q]) busy++;
    var order = [cs, cs + 1, cs - 1];
    for (var oi = 0; oi < order.length && busy < 2; oi++) {
      var si = order[oi];
      if (!want[si] || Q.bm[si] || Q.dec[si] || !Q.blobs[si]) continue;
      busy++;
      (function (si) {
        Q.dec[si] = true;
        createImageBitmap(Q.blobs[si]).then(function (bmp) {
          Q.dec[si] = false;
          if (Q.dead || Q.idle) { try { bmp.close(); } catch (err) {} return; }
          var c2 = Math.floor((Q.at == null ? 0 : Q.at) / per);
          if (Math.abs(si - c2) > 2) { try { bmp.close(); } catch (err) {} self.seqPump(Q); return; }
          Q.bm[si] = bmp; Q.sheets[si] = bmp; Q.loaded[si] = true; Q.drawn = ''; Q.rev = (Q.rev || 0) + 1;
          Q.bmCount = (Q.bmCount || 0) + 1;
          self.kick();
          self.seqPump(Q);
        }, function () {
          Q.dec[si] = false;
          if (Q.dead) return;
          Q.blobs[si] = false;
          self.seqPump(Q);
        });
      })(si);
    }
  }

  /* free the decoded sheets of a sequence that is far off screen (the downloads are kept) */
  seqTrim(Q) {
    if (!Q || Q.idle) return;
    Q.idle = true;
    if (Q.bm) {
      for (var k in Q.bm) { try { Q.bm[k].close(); } catch (err) {} Q.sheets[+k] = null; Q.loaded[+k] = false; }
      Q.bm = {};
    }
    Q.drawn = '';
  }

  seqFrame(Q, i) {
    var d = Q.d, per = d.cols * d.rows, si = Math.floor(i / per);
    if (Q.at !== i || Q.idle) {
      var old = Q.at == null ? -1 : Math.floor(Q.at / per);
      Q.at = i;
      if (Q.idle) { Q.idle = false; this.seqPump(Q); }
      else if (old !== si) this.seqPump(Q);
    }
    if (!Q.loaded[si]) return null;
    var k = i - si * per;
    return { img: Q.sheets[si], sx: (k % d.cols) * d.w, sy: Math.floor(k / d.cols) * d.h };
  }

  seqNear(Q, i) {
    var n = Q.d.n, per = Q.d.cols * Q.d.rows;
    for (var r = 0; r < n; r++) {
      var ia = Math.max(0, i - r), ib = Math.min(n - 1, i + r);
      if (Q.loaded[Math.floor(ia / per)]) { var k = ia % per; return { img: Q.sheets[Math.floor(ia / per)], sx: (k % Q.d.cols) * Q.d.w, sy: Math.floor(k / Q.d.cols) * Q.d.h }; }
      if (Q.loaded[Math.floor(ib / per)]) { var k2 = ib % per; return { img: Q.sheets[Math.floor(ib / per)], sx: (k2 % Q.d.cols) * Q.d.w, sy: Math.floor(k2 / Q.d.cols) * Q.d.h }; }
    }
    return null;
  }

  seqDraw(Q, target, dt) {
    var d = Q.d, n = d.n;
    if (Q.f < 0) Q.f = target;
    Q.f += (target - Q.f) * (1 - Math.exp(-dt * 11));
    if (Math.abs(target - Q.f) < 0.01) Q.f = target;
    var cv = Q.cv, cw = cv.clientWidth, ch = cv.clientHeight;
    if (!cw || !ch) return false;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = Math.round(cw * dpr), H = Math.round(ch * dpr);
    var maxPx = 5.2e6;
    if (W * H > maxPx) { var kk = Math.sqrt(maxPx / (W * H)); W = Math.round(W * kk); H = Math.round(H * kk); }
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; Q.drawn = ''; }
    var fl = Math.max(0, Math.min(n - 1, Math.floor(Q.f))), t = Math.max(0, Math.min(1, Q.f - fl));
    var sig = Math.round(Q.f * 60) + ':' + W + 'x' + H;
    if (sig === Q.drawn) return Q.f !== target;
    var fa = this.seqFrame(Q, fl), fb = null;
    if (fa && t > 0.04 && fl + 1 < n) fb = this.seqFrame(Q, fl + 1);
    if (!fa) { fa = this.seqNear(Q, Math.round(Q.f)); t = 0; }
    if (!fa) return true;
    var ca = W / H, fra = d.w / d.h, sw = d.w, sh = d.h, ox = 0, oy = 0;
    if (ca > fra) { sh = d.w / ca; oy = (d.h - sh) / 2; } else { sw = d.h * ca; ox = (d.w - sw) / 2; }
    var ctx = Q.ctx;
    ctx.globalAlpha = 1;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(fa.img, fa.sx + ox, fa.sy + oy, sw, sh, 0, 0, W, H);
    if (fb) { ctx.globalAlpha = t; ctx.drawImage(fb.img, fb.sx + ox, fb.sy + oy, sw, sh, 0, 0, W, H); ctx.globalAlpha = 1; }
    Q.drawn = sig;
    if (!Q.shown) { Q.shown = true; cv.classList.add('on'); }
    return Q.f !== target;
  }

  seqStep(dt) {
    var E = this.el, self = this, more = false;
    this.seqs = this.seqs || {};
    var anim = this.state.live && !this.state.reduce && this.state.route === 'home';
    var defs = [['hero', E.heroSeq, 'lion', this.heroVP || 0], ['philo', E.philoSeq, 'val', this.philoP || 0]];
    if (!anim) {
      Object.keys(this.seqs).forEach(function (k) { seqKill(self.seqs[k]); });
      this.seqs = {};
      return false;
    }
    var vh = window.innerHeight;
    for (var i = 0; i < defs.length; i++) {
      var name = defs[i][0], cv = defs[i][1], key = defs[i][2], p = defs[i][3];
      var Q = this.seqs[name];
      if (Q && Q.d !== this.seqData(key)) { seqKill(Q); delete this.seqs[name]; Q = null; }
      if (Q && Q.cv !== cv) {
        if (cv && cv.isConnected) { Q.cv = cv; Q.ctx = cv.getContext('2d'); Q.drawn = ''; Q.shown = false; }
        else { seqKill(Q); delete this.seqs[name]; Q = null; }
      }
      if (!cv || !cv.isConnected) continue;
      var host = cv.parentNode, r = host.getBoundingClientRect();
      if (Q && (r.top > vh * 3 || r.bottom < -vh * 1.5)) { this.seqTrim(Q); continue; }
      if (!Q) {
        if (r.top < vh * 2.5 && r.bottom > -vh) Q = this.seqMake(name, key, cv);
        if (!Q) continue;
      }
      if (r.top >= vh || r.bottom <= 0) continue;
      if (this.seqDraw(Q, Math.max(0, Math.min(1, p)) * (Q.d.n - 1), dt)) more = true;
    }
    return more;
  }

  /* ---------- living stills: depth-parallax WebGL ---------- */

  LV() {
    if (this._lv) return this._lv;
    var VS = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
    var FS = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform sampler2D uImg,uDM;',
      'uniform vec4 uCrop,uFx,uFx2;',
      'uniform vec2 uPx,uCam,uA,uFoot,uSun,uAsp;',
      'uniform vec3 uTint,uMist;',
      'uniform float uG,uZoom,uZf,uSub,uBr,uFocus,uBlur,uLb,uLs,uAlpha,uIA,uDap;',
      'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
      'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}',
      'float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}',
      'void main(){',
      '  vec2 p=uCrop.xy+vUv*uCrop.zw;',
      '  vec2 s=p;vec4 dm;',
      '  for(int i=0;i<4;i++){',
      '    dm=texture2D(uDM,s);',
      '    float z=1.+uZoom*(.3+.7*dm.r);',
      '    vec2 q=uA+(p-uA-uCam*(dm.r-uZf))/z;',
      '    float m=dm.g;',
      '    q=uFoot+(q-uFoot)/vec2(1.+m*(uSub+uBr*.3),1.+m*(uSub+uBr));',
      '    s=q;',
      '  }',
      '  dm=texture2D(uDM,s);',
      '  float m=dm.g,d=dm.r;',
      '  if(uFx.w>0.){',
      '    vec2 w=vec2(vn(s*vec2(5.,3.)+vec2(uG*.42,uG*.13)),vn(s*vec2(4.,6.)+vec2(7.-uG*.23,uG*.31)))-.5;',
      '    w+=.5*(vec2(vn(s*vec2(13.,9.)+uG*.9),vn(s*vec2(11.,14.)-uG*.8))-.5);',
      '    s+=w*dm.b*uFx.w*.0042*(.35+d);',
      '  }',
      '  if(uFx2.x>0.){',
      '    float wk=smoothstep(uFx2.z,uFx2.z+.05,s.y)*smoothstep(uFx2.w,uFx2.w+.08,s.x)*(1.-m)*uFx2.x;',
      '    s+=vec2(sin(s.y*260.+uG*2.2)*.0011,sin(s.x*60.+s.y*42.+uG*1.5)*.0016)*wk;',
      '  }',
      '  vec3 col;',
      '  if(uBlur>.25){',
      '    float coc=min(abs(d-uFocus)*uBlur*1.6,uBlur);',
      '    vec3 acc=vec3(0.);',
      '    for(int i=0;i<16;i++){float fi=float(i);float r=sqrt((fi+.5)/16.)*coc;float a=fi*2.39996;acc+=texture2D(uImg,s+vec2(cos(a),sin(a))*r*uPx).rgb;}',
      '    col=acc/16.;',
      '  } else col=texture2D(uImg,s).rgb;',
      '  col*=mix(uLb,uLs,m);',
      '  if(uDap>0.){float dp=fbm(s*vec2(7.,5.)+vec2(uG*.11,-uG*.07));col*=1.+(dp-.5)*.3*uDap*(1.-m*.7)*(.35+.65*d);}',
      '  if(uFx.x>0.){',
      '    float n=fbm(s*vec2(1.8,3.6)+vec2(uG*.03,uG*.008));',
      '    float n2=fbm(s*vec2(4.5,8.)+vec2(-uG*.045,uG*.01));',
      '    float den=uFx.x*pow(1.-d,1.25)*smoothstep(.32,.9,n*.75+n2*.45)*(1.-m*.9);',
      '    col=mix(col,uMist*uLb,clamp(den*.62,0.,.72));',
      '  }',
      '  float ray=0.;',
      '  if(uFx.y>0.){',
      '    vec2 v=(s-uSun)*vec2(uIA,1.);',
      '    float L=length(v);',
      '    float an=atan(v.x,v.y);',
      '    float st=vn(vec2(an*10.,uG*.09))*vn(vec2(an*27.+3.,uG*.06+5.));',
      '    ray=pow(st,1.7)*exp(-L*1.1)*smoothstep(.04,.38,L)*uFx.y*(1.-.55*d)*uLb;',
      '    col+=uTint*ray*.5*(1.-m*.55);',
      '  }',
      '  if(uFx2.y>0.){',
      '    vec2 q=vUv*uAsp*16.;q.y+=uG*.16;q.x+=sin(uG*.12+q.y*.35)*.35;',
      '    vec2 id=floor(q),f=fract(q)-.5;float hh=h21(id);',
      '    if(hh>.5){vec2 o=(vec2(h21(id+3.1),h21(id+7.7))-.5)*.55+.12*vec2(sin(uG*.7+hh*30.),cos(uG*.5+hh*20.));',
      '      float b=smoothstep(.075,0.,length(f-o))*(.45+.55*sin(uG*1.4+hh*40.));',
      '      col+=uTint*b*uFx2.y*(.12+ray*5.)*.7*uLb;}',
      '  }',
      '  if(uFx.z>0.){',
      '    for(int i=0;i<12;i++){',
      '      float fi=float(i);',
      '      vec2 b=vec2(.05+.9*h21(vec2(fi,1.3)),.38+.55*h21(vec2(fi,7.1)));',
      '      b+=.04*vec2(sin(uG*(.25+.2*h21(vec2(fi,2.)))+fi),cos(uG*(.2+.2*h21(vec2(fi,3.)))+fi*1.7));',
      '      float bl=pow(.5+.5*sin(uG*(1.1+h21(vec2(fi,5.)))+fi*2.3),3.);',
      '      vec2 dv=(s-b)*vec2(uIA,1.);float dd=dot(dv,dv);',
      '      col+=vec3(.82,1.,.48)*(exp(-dd*14000.)*1.3+exp(-dd*900.)*.22)*bl*uFx.z*uLb;',
      '    }',
      '  }',
      '  gl_FragColor=vec4(col*uAlpha,uAlpha);',
      '}'
    ].join('\n');

    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ss(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
    function eo(v) { v = clamp(v); return 1 - Math.pow(1 - v, 3); }

    function create(canvas, opt) {
      opt = opt || {};
      var attrs = { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
      var gl = null;
      try { gl = canvas.getContext('webgl', attrs) || canvas.getContext('experimental-webgl', attrs); } catch (err) { gl = null; }
      if (!gl) return null;
      function sh(type, src) {
        var o = gl.createShader(type);
        gl.shaderSource(o, src);
        gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { try { console.warn(gl.getShaderInfoLog(o)); } catch (err) {} return null; }
        return o;
      }
      var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
      if (!vs || !fs) return null;
      var pr = gl.createProgram();
      gl.attachShader(pr, vs); gl.attachShader(pr, fs);
      gl.bindAttribLocation(pr, 0, 'p');
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
      gl.useProgram(pr);
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      var U = {};
      ['uImg', 'uDM', 'uCrop', 'uFx', 'uFx2', 'uPx', 'uCam', 'uA', 'uFoot', 'uSun', 'uAsp', 'uTint', 'uMist', 'uG', 'uZoom', 'uZf', 'uSub', 'uBr', 'uFocus', 'uBlur', 'uLb', 'uLs', 'uAlpha', 'uIA', 'uDap'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
      gl.uniform1i(U.uImg, 0);
      gl.uniform1i(U.uDM, 1);
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      var R = {
        canvas: canvas, gl: gl, mode: opt.mode || 'emerge', cur: null, prev: null, want: null, tex: {}, order: [], lost: false,
        q: 1, slow: 0, drawn: false, onLost: opt.onLost || null, onReady: opt.onReady || null, onFail: opt.onFail || null
      };

      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (R.dead) return; R.lost = true; if (R.onLost) R.onLost(); }, false);

      function tex(url) {
        var t = R.tex[url];
        if (t) { var i = R.order.indexOf(url); if (i >= 0) R.order.splice(i, 1); R.order.push(url); return t; }
        t = R.tex[url] = { url: url, ready: false, failed: false, t: null, w: 1, h: 1 };
        R.order.push(url);
        var img = new Image();
        img.decoding = 'async';
        img.onload = function () {
          if (R.lost || R.dead) return;
          var o = gl.createTexture();
          gl.activeTexture(gl.TEXTURE2);
          gl.bindTexture(gl.TEXTURE_2D, o);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch (err) { t.failed = true; if (R.onFail) R.onFail(); return; }
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          t.t = o; t.w = img.naturalWidth || 1; t.h = img.naturalHeight || 1; t.ready = true; R.dirty = true;
          if (R.kick) R.kick();
        };
        img.onerror = function () { t.failed = true; if (R.onFail && !R.dead) R.onFail(); };
        img.src = url;
        // keep at most 8 scenes worth of textures on the GPU
        while (R.order.length > 16) {
          var old = R.order.shift(), ot = R.tex[old];
          if (ot && ot.t && !inUse(old)) { gl.deleteTexture(ot.t); delete R.tex[old]; } else if (ot) { R.order.push(old); break; }
        }
        return t;
      }
      function inUse(url) {
        return [R.cur, R.prev, R.want].some(function (s) { return s && s.sc && (s.sc.img === url || s.sc.dm === url); });
      }

      R.preload = function (sc) { if (sc && !R.lost) { tex(sc.img); tex(sc.dm); } };

      R.setScene = function (sc) {
        var curKey = R.want ? R.want.key : (R.cur ? R.cur.key : null);
        var key = sc ? sc.img : null;
        if (key === curKey) return;
        if (!sc) { R.want = null; if (R.cur) { R.prev = R.cur; R.prev.out = -1; R.cur = null; } return; }
        R.want = { key: key, sc: sc };
        tex(sc.img); tex(sc.dm);
      };

      R.size = function () {
        var cw = canvas.clientWidth, ch = canvas.clientHeight;
        if (!cw || !ch) return false;
        var dpr = Math.min(window.devicePixelRatio || 1, 1.5) * R.q;
        var w = Math.round(cw * dpr), h = Math.round(ch * dpr);
        var maxPx = 2.2e6 * R.q;
        if (w * h > maxPx) { var k = Math.sqrt(maxPx / (w * h)); w = Math.round(w * k); h = Math.round(h * k); }
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        R.cssW = cw; R.cssH = ch;
        return true;
      };

      function drawScene(S, now, g, inp, alpha) {
        var sc = S.sc, ti = R.tex[sc.img], td = R.tex[sc.dm];
        if (!ti || !td || !ti.ready || !td.ready) return;
        var t = S.tt != null ? S.tt : now - S.t0, M = sc.meta || {}, F = sc.fx || {};
        var W = canvas.width, H = canvas.height;
        var ca = R.cssW / R.cssH, ia = ti.w / ti.h, os = sc.os || 1.045;
        var cw = 1, ch = 1;
        if (ca >= ia) ch = ia / ca; else cw = ca / ia;
        cw /= os; ch /= os;
        var ox = sc.ox == null ? 0.5 : sc.ox, oy = sc.oy == null ? 0.5 : sc.oy;
        var c = M.c || [0.5, 0.5], b = M.b || [c[0] - 0.1, c[1] - 0.2, c[0] + 0.1, c[1] + 0.3];
        var cx = (1 - cw) * ox, cy = (1 - ch) * oy;
        if (sc.fit !== false && cw < 0.8) { var fx0 = Math.max(0, Math.min(1 - cw, (sc.fc == null ? c[0] : sc.fc) - cw / 2)); cx = cx + (fx0 - cx) * ss(0.8, 0.45, cw); }
        var zf = M.zd == null ? 0.5 : M.zd;
        var amp = sc.amp == null ? 1 : sc.amp;
        var dpr = W / R.cssW;
        var zoom, sub = 0, br = 0, focus = zf, blur = 0, lb = 1, ls = 1, a = 1;
        var cam0 = 0.011 * amp * Math.sin(g * 0.21 + (sc.ph || 0)), cam1 = 0.006 * amp * Math.sin(g * 0.16 + 1.3 + (sc.ph || 0));
        cam0 += (inp.px || 0) * 0.016 * amp; cam1 += (inp.py || 0) * 0.01 * amp;
        if (R.mode === 'emerge') {
          zoom = 0.015 + 0.05 * eo(t / 3.4) + 0.035 * clamp((t - 3) / 26);
          sub = -0.07 * (1 - eo((t - 0.2) / 2.6));
          focus = zf + (0.02 - zf) * (1 - ss(0.3, 2.2, t));
          blur = 11 * dpr * (1 - ss(1.3, 2.9, t));
          lb = 0.28 + 0.72 * ss(0, 1.5, t);
          ls = 0.05 + 0.95 * ss(0.55, 2.5, t);
          a = ss(0, 0.75, t);
          var ramp = ss(0.4, 2.6, t);
          cam0 *= ramp; cam1 *= ramp;
        } else {
          var p = clamp(inp.prog || 0);
          var z0 = sc.z0 == null ? 0.12 : sc.z0, z1 = sc.z1 == null ? 0.02 : sc.z1;
          zoom = z0 + (z1 - z0) * p;
          a = ss(0, 0.6, t);
        }
        br = (F.breathe || 0) * 0.0052 * Math.sin(g * 1.52 + (sc.ph || 0)) * ss(1.5, 3.5, R.mode === 'emerge' ? t : 9);
        a *= alpha;
        if (a <= 0.002) return;
        var gl2 = gl;
        gl2.activeTexture(gl2.TEXTURE0); gl2.bindTexture(gl2.TEXTURE_2D, ti.t);
        gl2.activeTexture(gl2.TEXTURE1); gl2.bindTexture(gl2.TEXTURE_2D, td.t);
        gl2.uniform4f(U.uCrop, cx, cy, cw, ch);
        gl2.uniform2f(U.uPx, cw / W, ch / H);
        gl2.uniform2f(U.uCam, cam0, cam1);
        gl2.uniform2f(U.uA, 0.5 + (c[0] - 0.5) * 0.5, 0.5 + (c[1] - 0.5) * 0.5);
        gl2.uniform2f(U.uFoot, (b[0] + b[2]) / 2, b[3]);
        var sun = F.sun || M.sun || [0.5, 0];
        gl2.uniform2f(U.uSun, sun[0], sun[1]);
        gl2.uniform2f(U.uAsp, W / H, 1);
        var tn = F.tint || [1, 0.86, 0.62], mi = F.mist || [0.62, 0.7, 0.66];
        gl2.uniform3f(U.uTint, tn[0], tn[1], tn[2]);
        gl2.uniform3f(U.uMist, mi[0], mi[1], mi[2]);
        gl2.uniform4f(U.uFx, F.fog || 0, F.rays || 0, F.flies || 0, F.wind || 0);
        var wt = F.water || [0, 1, 1];
        gl2.uniform4f(U.uFx2, wt[0], F.motes || 0, wt[1], wt[2]);
        gl2.uniform1f(U.uG, g);
        gl2.uniform1f(U.uZoom, zoom);
        gl2.uniform1f(U.uZf, zf);
        gl2.uniform1f(U.uSub, sub);
        gl2.uniform1f(U.uBr, br);
        gl2.uniform1f(U.uFocus, focus);
        gl2.uniform1f(U.uBlur, blur);
        gl2.uniform1f(U.uLb, lb);
        gl2.uniform1f(U.uLs, ls);
        gl2.uniform1f(U.uAlpha, a);
        gl2.uniform1f(U.uIA, ia);
        gl2.uniform1f(U.uDap, F.dapple || 0);
        gl2.drawArrays(gl2.TRIANGLES, 0, 3);
        R.drawn = true;
      }

      R.render = function (nowMs, inp) {
        if (R.lost || R.dead) return false;
        if (!R.size()) return false;
        var now = nowMs / 1000;
        if (R.t00 == null) R.t00 = now;
        var g = inp.g != null ? inp.g : now - R.t00;
        var sig = [Math.round(g * 400), inp.t == null ? -1 : Math.round(inp.t * 400), Math.round((inp.prog || 0) * 2000), Math.round((inp.px || 0) * 500), Math.round((inp.py || 0) * 500), canvas.clientWidth, canvas.clientHeight].join(',');
        if (R.want) {
          var ti = R.tex[R.want.sc.img], td = R.tex[R.want.sc.dm];
          if (ti && td && ti.ready && td.ready) {
            if (R.cur) { R.prev = R.cur; R.prev.out = now; }
            var rs = R.resume && R.resume.key === R.want.key && now - R.resume.t0 < 600 ? R.resume.t0 : now;
            R.cur = { key: R.want.key, sc: R.want.sc, t0: rs };
            R.resume = null;
            R.want = null;
            if (R.onReady) R.onReady(R.cur.sc);
          } else if ((ti && ti.failed) || (td && td.failed)) R.want = null;
        }
        if (R.cur && inp.t != null) R.cur.tt = inp.t;
        var fading = !!R.want || (R.prev && (!R.cur || R.cur.tt == null)) || (R.cur && R.cur.tt == null && now - R.cur.t0 < 1);
        if (!fading && sig === R.sig && !R.dirty) return false;
        R.sig = sig; R.dirty = false;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        var t0 = performance.now();
        if (R.prev) {
          var pa = 1;
          if (R.prev.out === -1) R.prev.out = now;
          var since = now - R.prev.out;
          pa = R.cur ? (R.cur.tt != null ? (R.cur.tt > 0.9 ? 0 : 1) : (since > 1.1 ? 0 : 1)) : 1 - ss(0, 0.8, since);
          if (pa <= 0) R.prev = null; else drawScene(R.prev, now, g, inp, pa);
        }
        if (R.cur) drawScene(R.cur, now, g, inp, 1);
        // adaptive quality: drop resolution if frames are slow
        var dt = inp.dt || 0.016;
        if (dt > 0.034) R.slow++; else if (R.slow > 0) R.slow -= 0.25;
        if (R.slow > 40 && R.q > 0.55) { R.q *= 0.8; R.slow = 0; }
        return fading || !!R.prev;
      };

      R.destroy = function () {
        R.dead = true;
        try { Object.keys(R.tex).forEach(function (k) { if (R.tex[k].t) gl.deleteTexture(R.tex[k].t); }); } catch (err) {}
        R.tex = {};
        try { var ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext(); } catch (err) {}
      };
      return R;
    }

    this._lv = { create: create };
    return this._lv;
  }


  /* ---------- the film ---------- */

  filmFrame(vh, mob) {
    var E = this.el, F = E.film;
    if (!F) return;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ss(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
    var r = F.getBoundingClientRect();
    var span = Math.max(1, r.height - vh), B = 11;
    var k = clamp(-r.top / span) * B;
    var near = r.top < vh * 1.6 && r.bottom > -vh * 0.5;
    var vis = r.top < vh && r.bottom > 0;
    if (near && this.L.fvs[0] && this.L.fvs[0].tagName === 'VIDEO') this.loadV(this.L.fvs[0]);
    /* "the pack": the ten cards deal in once the section pins, hold, then scatter as the first animal steps out */
    var ie = clamp(k / 0.34), io = 1 - ss(0.46, 0.78, k);
    this.put(F, '--ie', ie.toFixed(3));
    this.put(F, '--io', io.toFixed(3));
    this.put(F, '--iy', (1 - io).toFixed(3));
    this.cls(F, 'pack-live', ie > 0.85 && io > 0.6);
    this.put(F, '--fp', clamp(k / 0.9).toFixed(3));
    var act = k < 0.8 ? 0 : Math.min(10, Math.floor(k - 0.8) + 1);
    this.filmVis = vis && r.top <= 0 && r.bottom >= vh;
    if (!vis) {
      if (!this.filmOff) { this.filmOff = true; this.L.fvs.forEach(function (v) { if (v.tagName === 'VIDEO' && !v.paused) v.pause(); }); }
      return;
    }
    if (this.filmOff) {
      this.filmOff = false;
      var cur = this.L.fvs[this.filmAct - 1];
      if (cur && cur.tagName === 'VIDEO' && cur.classList.contains('on') && !cur.ended) { var pr = cur.play(); if (pr && pr.catch) pr.catch(function () {}); }
    }
    if (act !== this.filmAct) this.setBeat(act);
    this.capSync(k, act);
  }

  /* captions are driven by scroll so each one arrives with its animal and leaves as the animal leaves */
  capSync(k, act) {
    var L = this.L, self = this;
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function ss(a, b, v) { var t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); }
    var lp = act > 0 ? clamp(k - (act - 0.2)) : 0;
    var out = act < 10 ? 1 - ss(0.86, 0.97, lp) : 1;
    var A = this.D().ANIMALS, an = act > 0 ? A[act - 1] : null, sq = an && this.D().SEQ ? this.D().SEQ['c_' + an.key + 'D'] : null;
    var ci = sq && sq.ci != null ? sq.ci : 0.03;           /* the caption starts once the animal is walking in, not before */
    var wa = Math.min(ci + 0.37, 0.62);
    var cv = act > 0 ? ss(ci, ci + 0.14, lp) * out : 0;
    var wv = act > 0 ? ss(wa, wa + 0.16, lp) * out : 0;
    L.caps.forEach(function (c) { self.put(c, '--cv', (parseInt(c.getAttribute('data-k'), 10) === act ? cv : 0).toFixed(3)); });
    L.wilds.forEach(function (c) { self.put(c, '--cv', (parseInt(c.getAttribute('data-k'), 10) === act ? wv : 0).toFixed(3)); });
  }

  loadV(v) {
    if (!v || v.tagName !== 'VIDEO' || v.getAttribute('src')) return;
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('src', v.getAttribute('data-src'));
    v.setAttribute('preload', 'auto');
    if (!v.__ahj) { v.__ahj = 1; v.addEventListener('ended', function () { v.classList.add('hold'); }); }
  }

  setBeat(j) {
    var L = this.L, self = this, F = this.el.film;
    var prev = this.filmAct;
    this.filmAct = j;
    L.fvs.forEach(function (v, i) {
      var isVid = v.tagName === 'VIDEO';
      if (i + 1 === j) {
        if (isVid) {
          self.loadV(v);
          v.classList.remove('hold');
          v.classList.add('on');
          try { v.currentTime = 0; } catch (err) {}
          var pr = v.play();
          if (pr && pr.catch) pr.catch(function () { v.classList.add('hold'); });
        } else {
          v.classList.remove('out');
          v.classList.remove('on');
          void v.offsetWidth;
          v.classList.add('on');
        }
      } else if (v.classList.contains('on')) {
        v.classList.remove('on');
        if (isVid) {
          setTimeout(function () { if (!v.classList.contains('on')) { try { v.pause(); } catch (err) {} v.classList.remove('hold'); } }, 950);
        } else {
          v.classList.add('out');
          setTimeout(function () { v.classList.remove('out'); }, 950);
        }
      }
    });
    if (j >= 1 && j < L.fvs.length) this.loadV(L.fvs[j]);
    var LR = this.lvs && this.lvs.film;
    if (LR) {
      LR.setScene(j > 0 ? this.beatScene(j) : null);
      var nx = this.beatScene(j + 1);
      if (nx) LR.preload(nx);
    }
    if (F && j > 0 && j !== prev) { F.classList.remove('sweep'); void F.offsetWidth; F.classList.add('sweep'); }
    this.applyBeatUI(j);
  }

  applyBeatUI(j) {
    var L = this.L, E = this.el, self = this;
    L.caps.forEach(function (c) { self.cls(c, 'on', parseInt(c.getAttribute('data-k'), 10) === j); });
    L.wilds.forEach(function (c) { self.cls(c, 'on', parseInt(c.getAttribute('data-k'), 10) === j); });
    L.dots.forEach(function (d) { self.cls(d, 'on', parseInt(d.getAttribute('data-beat'), 10) === j); });
    if (E.railN) E.railN.textContent = (j < 10 ? '0' : '') + Math.max(1, j);
    if (E.railFill) E.railFill.style.setProperty('--rf', (j / 10).toFixed(2));
    if (E.railName) { var cap = L.caps[j - 1], h = cap ? cap.querySelector('.cap-h') : null; E.railName.textContent = h ? h.textContent : ''; }
    if (E.film) {
      this.cls(E.film, 'playing', j > 0);
      var cp = L.caps[j - 1];
      this.cls(E.film, 'side-l', !!cp && cp.classList.contains('cap-l'));
      this.cls(E.film, 'side-r', !!cp && cp.classList.contains('cap-r'));
    }
  }

  refreshBeat() {
    var j = this.filmAct;
    if (j < 0) return;
    var v = this.L.fvs[j - 1];
    if (v && !v.classList.contains('on')) {
      if (v.tagName === 'VIDEO') {
        this.loadV(v);
        v.classList.add('on');
        if (v.paused && !v.ended) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      } else v.classList.add('on');
    }
    this.applyBeatUI(j);
  }

  gotoBeat(j) {
    var F = this.el.film;
    if (!F) return;
    this.sm.active = false;
    var vh = window.innerHeight, S = this.scroller();
    var top = F.getBoundingClientRect().top + S.scrollTop;
    var span = Math.max(1, F.offsetHeight - vh);
    var y = top + ((j + 0.1) / 11) * span;
    if (this.state.reduce || !this.state.live) this.jumpTo(y); else this.scrollToY(y);
  }

  /* ---------- motion helpers ---------- */

  onWheel(e) {
    if (!this.state.live || this.state.reduce || e.ctrlKey || e.defaultPrevented || this.state.menuOpen) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var t = e.target;
    if (t && t.closest && t.closest('textarea, select, .menu')) return;
    e.preventDefault();
    var S = this.scroller(), max = S.scrollHeight - window.innerHeight;
    var d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1);
    if (!this.sm.active) this.sm.target = S.scrollTop;
    this.sm.target = Math.max(0, Math.min(max, this.sm.target + d));
    this.sm.active = true;
    this.lastT = 0;
    this.kick();
  }

  smoothStep(dt) {
    var S = this.scroller(), cur = S.scrollTop, t = this.sm.target;
    var next = cur + (t - cur) * (1 - Math.exp(-dt * 9));
    if (Math.abs(t - next) < 0.6) { next = t; this.sm.active = false; }
    this.jumpTo(next);
    return this.sm.active;
  }

  tickMarquee(dt) {
    var L = this.L;
    this.mx += dt * (36 + Math.min(900, Math.abs(this.svel)) * 0.2);
    if (L.marq[0]) { var w0 = L.marq[0].w; this.put(L.marq[0].el, 'transform', 'translate3d(' + (-(this.mx % w0)).toFixed(1) + 'px,0,0)'); }
    if (L.marq[1]) { var w1 = L.marq[1].w; this.put(L.marq[1].el, 'transform', 'translate3d(' + (-(w1 - (this.mx % w1))).toFixed(1) + 'px,0,0)'); }
  }

  tickCounters(now) {
    var busy = false;
    (this.L.cnts || []).forEach(function (c) {
      if (c.done || !c.t0) return;
      var t = Math.min(1, (now - c.t0) / 1600), e = 1 - Math.pow(1 - t, 3);
      c.el.textContent = c.pre + Math.round(c.to * e);
      if (t >= 1) { c.done = true; c.el.textContent = c.fin; } else busy = true;
    });
    return busy;
  }

  onMove(e) {
    this.ptrX = e.clientX / Math.max(1, window.innerWidth) * 2 - 1;
    this.ptrY = e.clientY / Math.max(1, window.innerHeight) * 2 - 1;
    if (this.film) { this.film.pointer(this.ptrX, this.ptrY); this.kick(); }
    var t = e.target && e.target.closest ? e.target.closest('.mag') : null;
    if (this.magEl && this.magEl !== t) { this.magEl.style.transform = ''; this.magEl = null; }
    if (!t || this.state.reduce) return;
    var r = t.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    t.style.transform = 'translate(' + (dx * 0.22).toFixed(1) + 'px,' + (dy * 0.32).toFixed(1) + 'px)';
    this.magEl = t;
  }

  /* ---------- form ---------- */

  onSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    var self = this, f = this.el.form;
    if (!f || this.state.sending) return;
    if (f.checkValidity && !f.checkValidity()) { if (f.reportValidity) f.reportValidity(); return; }
    function g(n) { var x = f.elements[n]; return x && x.value ? String(x.value).trim() : ''; }
    var sel = f.elements.service, svcT = sel && sel.selectedIndex > 0 ? sel.options[sel.selectedIndex].text : '';
    var lines = ['Hi Affluent Hub, I would like to book a strategy call.', 'Name: ' + g('name'), 'Phone: ' + g('phone')];
    if (g('email')) lines.push('Email: ' + g('email'));
    if (g('company')) lines.push('Company: ' + g('company'));
    if (svcT) lines.push('Interested in: ' + svcT);
    if (g('budget')) lines.push('Monthly budget: ' + g('budget'));
    if (g('message')) lines.push('Goal: ' + g('message'));
    var first = g('name').split(' ')[0];
    var wa = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
    var mail = 'mailto:' + FORM_TO + '?subject=' + encodeURIComponent('Strategy call request from ' + g('name')) + '&body=' + encodeURIComponent(lines.slice(1).join('\n'));
    /* hidden honeypot: a person never fills it, a bot does. Show the normal thank-you and send nothing. */
    if (g('_honey')) { this.setState({ sent: true, mailOk: true, sentName: first, sentWa: wa, sentMail: mail }); return; }
    var body = { name: g('name'), phone: g('phone') };
    if (g('email')) body.email = g('email');
    if (g('company')) body.company = g('company');
    body.service = svcT || 'Not specified';
    body.budget = g('budget') || 'Not specified';
    if (g('message')) body.message = g('message');
    try { body.page = location.href; } catch (err) {}
    var viaScript = !!MAIL_SCRIPT;
    if (!viaScript) { body._subject = 'New Contact Submission from ' + g('name'); body._template = 'table'; body._captcha = 'false'; }
    var done = false, ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tm = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    function fin(ok) {
      if (done) return;
      done = true; clearTimeout(tm);
      if (self.dead) return;
      /* sent: thank-you on the same page. Not sent: keep the form and what was typed, show an error, let them press Send again.
         Nothing ever opens WhatsApp or an email app. */
      if (ok) self.setState({ sending: false, sent: true, mailOk: true, sendErr: false, sentName: first, sentWa: wa, sentMail: mail });
      else self.setState({ sending: false, sendErr: true });
    }
    this.setState({ sending: true, sendErr: false });
    try {
      /* the Apps Script takes text/plain (no CORS preflight) and answers {ok:true}; FormSubmit takes JSON and answers {success:"true"} */
      fetch(viaScript ? MAIL_SCRIPT : FORM_URL, { method: 'POST', headers: viaScript ? { 'Content-Type': 'text/plain;charset=utf-8' } : { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
        .then(function (r) { return r.json().then(function (j) { return !!(r.ok && j && (viaScript ? j.ok === true : String(j.success) === 'true')); }, function () { return false; }); })
        .then(fin, function () { fin(false); });
    } catch (err) { fin(false); }
  }

  /* ---------- art ---------- */

  makeFern() {
    function n(v) { return Math.round(v * 10) / 10; }
    var d = 'M108 460C104 330 104 180 118 12L122 12C110 180 110 330 114 460Z';
    var steps = 20;
    for (var i = 1; i < steps; i++) {
      var t = i / steps, y = 450 - t * 432, x = 111 + Math.sin(t * 2.4) * 6;
      var len = (1 - t) * 92 + 14, lift = len * 0.42, w = len * 0.16 + 3;
      [-1, 1].forEach(function (sg) {
        var ex = x + sg * len, ey = y - lift;
        d += 'M' + n(x) + ' ' + n(y) + 'Q' + n(x + sg * len * 0.45) + ' ' + n(y - lift * 0.2 - w) + ' ' + n(ex) + ' ' + n(ey) + 'Q' + n(x + sg * len * 0.5) + ' ' + n(y - lift * 0.35 + w) + ' ' + n(x) + ' ' + n(y + 5) + 'Z';
      });
    }
    return d;
  }

  /* ---------- render ---------- */

  waLinks() {
    var R = this.state.route, page = {
      home: 'Hi Affluent Hub, I would like to talk about growing my business.',
      services: 'Hi Affluent Hub, I would like to know more about your services.',
      work: 'Hi Affluent Hub, I saw your case studies and would like results like these.',
      about: 'Hi Affluent Hub, I would like to talk to your team.',
      insights: 'Hi Affluent Hub, I would like to talk to your team.',
      contact: 'Hi Affluent Hub, I would like to book a strategy call.',
      privacy: 'Hi Affluent Hub, I have a question for your team.',
      lost: 'Hi Affluent Hub, I would like to talk to your team.'
    };
    return {
      main: waTo('Hi Affluent Hub, I would like to book a strategy call.'),
      walk: waTo('Hi Affluent Hub, I just walked through your jungle and would like to talk about growing my business.'),
      hero: waTo('Hi Affluent Hub, I would like to talk about growing my business.'),
      trust: waTo('Hi Affluent Hub, I would like to grow like the brands you work with.'),
      philo: waTo('Hi Affluent Hub, I would like to talk about a growth plan for my business.'),
      eco: waTo('Hi Affluent Hub, I would like to see how your full growth ecosystem would work for us.'),
      results: waTo('Hi Affluent Hub, I saw your results and would like to talk.'),
      why: waTo('Hi Affluent Hub, I would like to talk about working together.'),
      cons: waTo('Hi Affluent Hub, I would like to talk to your team.'),
      final: waTo('Hi Affluent Hub, I would like to book a strategy call.'),
      page: waTo(page[R] || page.lost)
    };
  }

  renderVals() {
    var self = this, S = this.state, A = this.D().ASSETS;
    var route = S.route;
    function img(k) { return A[k] || ''; }
    var anim = S.decided && S.live && !S.reduce;

    var animals = this.D().ANIMALS.map(function (a, i) {
      var n = (i + 1 < 10 ? '0' : '') + (i + 1);
      return Object.assign({}, a, {
        n: n, sid: 'svc-' + a.slug, href: '/services/' + a.slug + '/', contactHref: '/contact/' + a.slug + '/',
        imgL: img(a.img), imgM: img(a.img + 'M'), posTile: a.tile
      });
    });

    var D = this.D();
    var beasts = animals.map(function (a, i) {
      var vid = img('v_' + a.key), hasVid = !!vid;
      var f = hasVid ? (D.FILM[a.key] || { ox: '50%', cap: 'l' }) : (D.STILL[a.key] || { ax: '50%', ay: '50%', cap: 'l' });
      var capL = f.cap !== 'r';
      var capTop = false;
      if (D.CH && D.CH[a.key] && D.SEQ && D.SEQ['c_' + a.key + 'D']) { capL = D.CH[a.key].cap !== 'r'; capTop = !!D.CH[a.key].top; }
      var stillKey = a.still || a.img;
      return {
        k: String(i + 1), n: a.n, key: a.key, proofH: a.proofH, proofT: a.proofT, animal: a.animal, service: a.service, short: a.short, cta: a.cta, msg: a.msg, wildShort: a.wildShort,
        chips: a.list.slice(0, 5), href: a.href, alt: a.alt,
        hasVid: hasVid, noVid: !hasVid, vid: vid,
        still: img(stillKey), stillM: img(stillKey + 'M') || img(stillKey),
        ox: hasVid ? f.ox : (f.ax || '50%'), ax: f.ax || '50%', ay: f.ay || '50%',
        capCls: 'cap ' + (capL ? 'cap-l' : 'cap-r') + (capTop ? ' cap-top' : '') + (D.CH && D.CH[a.key] && D.CH[a.key].narrow ? ' cap-narrow' : ''), wildCls: 'cap-wild ' + (capL ? 'wr' : 'wl') + (D.CH && D.CH[a.key] && D.CH[a.key].wtop ? ' wtop' : ''),
        kid: D.KIDS[a.key] && !D.KIDS[a.key].baked ? D.KIDS[a.key].src : '', kidAlt: D.KIDS[a.key] ? D.KIDS[a.key].alt : '',
        gridImg: (D.KIDS[a.key] && D.KIDS[a.key].still) || img(stillKey + 'M') || img(stillKey),
        contactHref: a.contactHref,
        /* "the pack" cards that open the specialists film: index, and where the animal sits in its picture */
        pi: i, pkx: ({ lion: '48%', eagle: '60%', fox: '72%', peacock: '52%', elephant: '55%', monkeys: '62%', deer: '60%', tiger: '62%', owl: '62%' })[a.key] || (a.tile ? a.tile.split(' ')[0] : '50%'),
        wa: waTo('Hi Affluent Hub, I would like to talk about ' + a.service.toLowerCase() + '.'),
        mail: mailTo('Enquiry about ' + a.service, 'Hi Affluent Hub, I would like to talk about ' + a.service.toLowerCase() + '.')
      };
    });

    var services = animals.map(function (a) {
      return { sid: a.sid, n: a.n, animal: a.animal, service: a.service, short: a.short, msg: a.msg, list: a.list, wild: a.wild, img: a.imgL, imgM: a.imgM, alt: a.alt, posTile: a.tile, contactHref: a.contactHref, cta: a.cta, wa: waTo('Hi Affluent Hub, I would like to talk about ' + a.service.toLowerCase() + '.'), mail: mailTo('Enquiry about ' + a.service, 'Hi Affluent Hub, I would like to talk about ' + a.service.toLowerCase() + '.') };
    });

    var trail = [
      { id: 'top', t: 'The entrance' }, { id: 'welcome', t: 'Our promise' }, { id: 'philosophy', t: 'How we work' }, { id: 'film', t: 'The specialists' },
      { id: 'approach', t: 'The ecosystem' }, { id: 'results', t: 'Results' }, { id: 'why', t: 'Why us' }, { id: 'conservation', t: 'Our planet' },
      { id: 'contact-cta', t: 'Your next move' }, { id: 'final', t: 'The future' }
    ];

    function logoRow(list) {
      var out = list.map(function (l) { return { src: l[0], alt: l[1], h: Math.round(40 * l[2]) + 'px' }; });
      return out.concat(out.map(function (o) { return { src: o.src, alt: '', h: o.h }; }));
    }

    var lionLines = [
      'Growth you can see, not just hear about.',
      'We don’t sell impressions or promises. We build campaigns that bring in real enquiries, and we show you exactly where every one came from.',
      'Every lead gets a call within the hour. Every rupee is visible on a live dashboard. One senior strategist owns your account, with no juniors and no handoffs.',
      'Give us 90 days. On average, our clients get 35% more back from every rupee they spend on ads.'
    ].map(function (t, i) { return { t: t, i: String(i), cls: 'dl' }; });

    var finalWords = 'Our future is a world that grows without destroying what matters.'.split(' ').map(function (t, i) { return { t: t, i: String(i) }; });

    var cols = ['#7fa37a', '#c9a45c', '#a9c79a', '#8fb3a0', '#d8c08a', '#6f9a7e'];
    var streams = [
      ['Strategy', 'Where to play'], ['Creative', 'What to say'], ['Advertising', 'Who sees it'], ['Automation', 'How fast we reply'], ['Analytics', 'What really worked'], ['Conversion', 'Who says yes']
    ].map(function (s, i) {
      var x = 110 + i * 196, mx = 600 + (x - 600) * 0.28, ex = 600 + (x - 600) * 0.16;
      return { t: s[0], sub: s[1], x: x, c: cols[i], dl: (i * -0.37).toFixed(2) + 's', d: 'M' + x + ' 74C' + x + ' 250 ' + mx + ' 300 ' + n2(mx) + ' 380S' + n2(ex) + ' 440 ' + n2(ex) + ' 452' };
    });
    function n2(v) { return Math.round(v * 10) / 10; }

    var stats = [
      { v: '150', pre: '', to: 150, u: '+', t: 'Brands that handed us their growth, from Mumbai to Dubai' },
      { v: '₹200', pre: '₹', to: 200, u: ' Cr+', t: 'In client sales that began with one of our campaigns' },
      { v: '35', pre: '', to: 35, u: '%', t: 'More back from every ad rupee, on average, inside 90 days' },
      { v: '1', pre: '', to: 1, u: ' hr', t: 'The longest a new enquiry waits before we pick up the phone' }
    ].map(function (s, i) { s.d = (i * 0.08) + 's'; return s; });

    var cases = this.D().CASES.map(function (c, i) { return Object.assign({}, c, { hasMetric: !!c.metric, noMetric: !c.metric, d: (i * 0.1) + 's' }); });

    var why = [
      { animal: 'The Fox', t: 'AI-powered execution', p: 'Automation answers, qualifies and follows up on leads in seconds, and AI speeds up research, creative and reporting.' },
      { animal: 'The Peacock', t: 'Creative-first strategy', p: 'Work that earns attention because it is worth looking at, built around a plan rather than a trend.' },
      { animal: 'The Owl', t: 'Data-driven decisions', p: 'Tracking set up properly from day one, live dashboards, and honest reporting on what is and isn’t working.' },
      { animal: 'The Monkeys', t: 'Integrated marketing and automation', p: 'Strategy, creative, media, automation and web under one roof, all working from the same plan.' },
      { animal: 'The Deer', t: 'Measurable business outcomes', p: 'We report on qualified leads, sales and revenue. Likes are not a business result.' },
      { animal: 'The Lion', t: 'Tailored, never one-size-fits-all', p: 'Every plan starts with your numbers and your market, then decides where the money should go.' }
    ].map(function (w, i) { w.n = '0' + (i + 1); w.d = (i % 3) * 0.08 + 's'; return w; });

    var values = [
      { animal: 'The Monkeys', img: img('monkeysM'), pos: '26% 45%', t: 'Collaboration', p: 'We work as one team with yours, sharing the plan, the numbers and the credit.' },
      { animal: 'The Fox and the Owl', img: img('owlM'), pos: '72% 45%', t: 'Intelligence', p: 'AI and data help us move faster, but judgement decides where to go.' },
      { animal: 'The Peacock', img: img('peacockM'), pos: '20% 50%', t: 'Creativity', p: 'Work that earns attention because it is worth looking at.' },
      { animal: 'The Elephant', img: img('elephantM'), pos: '72% 55%', t: 'Responsible growth', p: 'Growth that lasts, built without cutting corners or burning trust.' }
    ];

    var team = ['Founder and CEO', 'Head of Performance Marketing', 'Creative Director', 'Head of AI and Automation'].map(function (r) { return { role: r }; });

    var articles = [
      { by: 'Analytics', img: img('owlM'), pos: '72% 45%', t: 'Working title: what to track before you spend a rupee on ads', p: 'Article to be written by the Affluent Hub team.' },
      { by: 'AI automation', img: img('foxM'), pos: '82% 55%', t: 'Working title: answering every lead in under a minute', p: 'Article to be written by the Affluent Hub team.' },
      { by: 'Performance marketing', img: img('eagleM'), pos: '24% 40%', t: 'Working title: when to scale a campaign, and when to stop', p: 'Article to be written by the Affluent Hub team.' },
      { by: 'SEO', img: img('elephantM'), pos: '72% 55%', t: 'Working title: getting found in AI search results', p: 'Article to be written by the Affluent Hub team.' },
      { by: 'Lead generation', img: img('deerM'), pos: '84% 50%', t: 'Working title: why cheap leads are often the most expensive', p: 'Article to be written by the Affluent Hub team.' },
      { by: 'Real estate marketing', img: img('tigerM'), pos: '20% 55%', t: 'Working title: why most property leads never turn into site visits', p: 'Article to be written by the Affluent Hub team.' }
    ];

    /* Home first, so there is always a way back to the start (on the home page it scrolls to the top) */
    var navItems = [['home', 'Home'], ['services', 'Services'], ['work', 'Case studies'], ['about', 'About'], ['insights', 'Insights'], ['contact', 'Contact']].map(function (n) {
      var on = route === n[0];
      return { href: n[0] === 'home' ? '/' : '/' + n[0] + '/', t: n[1], cls: on ? 'on' : '', cur: on ? 'page' : 'false' };
    });

    var svcOptions = [{ v: '', t: 'Choose a service' }].concat(animals.map(function (a) { return { v: a.slug, t: a.service }; })).concat([{ v: 'not-sure', t: 'Not sure yet' }]);

    var useEnd = (S.decided && !anim) || S.heroFail;
    var story = anim && !S.heroFail && !!A.s_lion;

    return {
      rootCls: 'jg' + (S.decided ? (S.live ? ' is-live' : ' is-static') : '') + (S.reduce ? ' reduce' : ''),
      vhpx: S.vh + 'px',
      rf: this.rf,
      A: A,
      heroCls: 'hero' + (story ? ' story' : '') + (S.heroPlaying ? ' playing' : '') + (S.heroStage >= 1 ? ' s1' : '') + (S.heroStage >= 2 ? ' s2' : ''),
      storyMode: story,
      mono: !!S.mono && anim,
      speakMode: !story,
      hasCub: story && !!A.cubSheet && !!this.D().CUB,
      cubBs: this.D().CUB ? (this.D().CUB.cols * 100) + '% ' + (this.D().CUB.rows * 100) + '%' : '100% 100%',
      cubAr: this.D().CUB ? String(this.D().CUB.ar) : '1.5',
      heroPoster: useEnd ? img('lionEnd') : img('lionStart'),
      heroPosterM: useEnd ? img('lionEndM') : img('lionStartM'),
      heroMedia: S.decided && !S.live ? 'not all' : '(max-aspect-ratio: 9/10)',
      fernPath: this.fern,
      navItems: navItems,
      sndCls: 'snd' + (S.sound ? ' on' : ''),
      sndPressed: S.sound ? 'true' : 'false',
      sndLabel: S.sound ? 'Turn jungle sound off' : 'Turn jungle sound on',
      sndText: S.sound ? 'Sound on' : 'Sound off',
      toggleSound: this.toggleSound,
      toggleMenu: this.toggleMenu,
      closeMenu: this.closeMenu,
      menuOpen: S.menuOpen,
      menuClosed: !S.menuOpen,
      menuCls: 'menu' + (S.menuOpen ? ' open' : ''),
      menuLabel: S.menuOpen ? 'Close menu' : 'Open menu',
      menuExp: S.menuOpen ? 'true' : 'false',
      relayName: MAIL_SCRIPT ? 'Google Apps Script (a Google service)' : 'FormSubmit (formsubmit.co)',
      isHome: route === 'home',
      isServices: route === 'services',
      isWork: route === 'work',
      isAbout: route === 'about',
      isInsights: route === 'insights',
      isContact: route === 'contact',
      isPrivacy: route === 'privacy',
      isLost: route === 'lost',
      trail: trail,
      services: services,
      heroWords: [{ t: 'Affluent', i: 0 }, { t: 'Hub', i: 1, br: true }, { t: 'AI', i: 2 }, { t: 'Marketing', i: 3, br: true }, { t: 'Agency', i: 4 }],
      proof: [{ v: '150+', t: 'brands grown' }, { v: '₹200 Cr+', t: 'in client sales driven' }, { v: '35%', t: 'more return on ad spend' }],
      logos1: logoRow(D.LOGOS.slice(0, 11)),
      logos2: logoRow(D.LOGOS.slice(11)),
      lionLines: lionLines,
      finalWords: finalWords,
      beasts: beasts,
      kids: Object.keys(D.KIDS).filter(function (k) { return !D.KIDS[k].baked; }).map(function (k) { return Object.assign({ key: k }, D.KIDS[k]); }),
      filmMode: !S.decided || anim,
      gridMode: S.decided && !anim,
      filmPlate: img('plate') || img('valley'),
      streams: streams,
      stats: stats,
      casesTop: cases.slice(0, 3),
      cases: cases,
      why: why,
      values: values,
      team: team,
      articles: articles,
      svcOptions: svcOptions,
      footSvc: animals.slice(1, 7).map(function (a) { return { href: a.href, t: a.service }; }),
      waLink: this.D().WA,
      wa: this.waLinks(),
      walkLive: !!(S.decided && S.live),
      walkReduce: !!S.reduce,
      sent: S.sent,
      notSent: !S.sent,
      sentWa: S.sentWa,
      sentMail: S.sentMail,
      sending: S.sending,
      sendLabel: S.sending ? 'Sending…' : 'Send and book my call',
      mailFail: S.sent && !S.mailOk,
      sendErr: !!S.sendErr,
      sentText: S.mailOk ? 'Your details have reached our team. A strategist will call you to set up your free strategy session.' : 'We could not send your details by email just now. Send them to us on WhatsApp instead, or email us directly.',
      sentWaCls: S.mailOk ? 'btn-line' : 'btn-gold',
      sentWaLabel: S.mailOk ? 'Also message us on WhatsApp' : 'Send on WhatsApp',
      sentTitle: S.mailOk ? (S.sentName ? 'Thank you, ' + S.sentName + '.' : 'Thank you.') : (S.sentName ? 'Almost there, ' + S.sentName + '.' : 'Almost there.'),
      onSubmit: this.onSubmit
    };
  }
}
