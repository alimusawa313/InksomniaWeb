// The words on the three "alternative" pages: /rosebud-alternative/, /day-one-alternative/ and
// /reflection-alternative/. build-pages.mjs writes the pages and their FAQPage JSON-LD from this.
//
// Every fact about another app comes from research/W3-sources.md, checked on 2026-12-14 (address and
// what it said). Every fact about inksomnia comes from tools/faq-data.mjs and the app's own pages.
// If a fact can't be confirmed, it is not here. Prices are USD, "as of december 2026".
// [text](url) is a link. Names are written in capitals here; the pages show everything in lower case.
const SUPPORT = "https://nightline-prod.up.railway.app";

/** The inksomnia column, the same on every page. */
export const US = {
  journal: "You pick up a phone call. inksomnia rings you at the time you choose (or you start a call yourself with the dial), and you talk about your day for a few minutes. No typing, no blank page.",
  back: "By morning: cartoons, a little limerick and a song, made with AI from what you said, in one of six drawing styles. They are not drawn by hand.",
  price: "Free to download: 3 calls a week of up to 10 minutes, and one drawing a night. Plus is $2.99 a week, $8.99 a month (1 week free) or $69.99 a year (2 weeks free).",
  platforms: "iPhone, and it also runs on iPad, on iOS 18 or later. It's an App Store app, so there is no Android or web version.",
  privacy: `inksomnia keeps the words of each call, not a recording of your voice. The voice you talk to is run by Alibaba Cloud's Qwen, and the call passes through inksomnia's server. Your data is not sold or used for advertising, and you can delete your account in the app. [privacy page](${SUPPORT}/privacy)`,
};

export const ALT = {
  rosebud: {
    name: "Rosebud",
    slug: "rosebud",
    path: "/rosebud-alternative/",
    page: "alt-rosebud",
    title: "a Rosebud alternative that phones you: inksomnia",
    description: "Looking for a Rosebud alternative? inksomnia is an iPhone journal that rings you at night. You talk, no typing, and by morning it has made cartoons, a limerick and a song. Side by side, with prices as of december 2026.",
    ogTitle: "a Rosebud alternative that phones you: inksomnia",
    ogDescription: "an honest side by side: Rosebud's AI chat journal, and inksomnia, which rings you at night and draws your day by morning.",
    ogAlt: "a woman on a phone call in a moonlit room with a sleeping cat, drawn in ink-blue dots, with the words rosebud alternative",
    h1: "a Rosebud alternative that phones you.",
    opening: "Rosebud is an AI journal for iPhone, iPad and Android. You type, talk or chat back and forth, and it answers with reflections, patterns and weekly reports. It suits people who want a coach on the page to help them think things through. inksomnia does it differently: it rings you.",
    site: { label: "rosebud.app", url: "https://www.rosebud.app/" },
    art: { src: "comic-duo.webp", w: 760, h: 1013, alt: "a woman on the phone, curled up on a sofa under a big moon in the window, a cat asleep beside her, in ink-blue dots", caption: "a night in, from a call.", tape: true, tilt: "tilt-r" },
    them: {
      journal: "Type, talk, or chat back and forth with an AI that asks follow-up questions. Voice journaling has a hands-free mode and can read replies aloud. Reminders come as push notifications, or as texts in the US and Canada.",
      back: "AI reflections and summaries, patterns across your past entries, weekly reports, action items and help setting goals.",
      price: "Free to download. The paid plan, Rosebud Bloom, is $12.99 a month or $107.99 a year. Rosebud's help centre says its old free plan was retired on 30 september 2026.",
      platforms: "iPhone and iPad (iOS 16.4 or later), and Android.",
      privacy: "Rosebud says your data is encrypted in transit and at rest. Entries are stored on its servers and handled by the AI providers its policy names, including OpenAI, Anthropic and Google. Deleting your account removes your entries; backups may keep them up to 30 days.",
    },
    better: [
      "you'd rather type, or chat back and forth on screen. Rosebud is built around writing and talking with an AI. inksomnia is one call a night.",
      "you want your journal to look back for you: patterns across your entries, weekly reports, action items and help setting goals.",
      "you use Android, or an iPhone that can't run iOS 18. Rosebud runs on Android and from iOS 16.4.",
      "you're a student, or you qualify for a disability discount. Rosebud lists both on its site.",
    ],
    fits: [
      "typing at the end of a long day is the hard part, and the blank page is why you stopped. inksomnia rings you, you talk, and that's all there is to do.",
      "you'd like something to keep by morning: cartoons, a limerick and a song made from what you said, rather than summaries and action items.",
      "you want something light for the hour before sleep. inksomnia is a journal with company, not therapy.",
      "you'd like to start free: 3 calls a week cost nothing.",
    ],
    faq: [
      {
        q: "does Rosebud have voice journaling too?",
        a: ["Yes. Rosebud's help centre describes voice journaling with a hands-free mode, and it can read replies aloud in a voice you choose. The difference is how you start. Rosebud's reminders arrive as push notifications (or texts in the US and Canada), while inksomnia rings your phone like a real call at the time you pick."],
      },
      {
        q: "is inksomnia cheaper than Rosebud?",
        a: ["On the listed prices, yes. As of december 2026 Rosebud Bloom is $12.99 a month or $107.99 a year, and inksomnia Plus is $8.99 a month or $69.99 a year. inksomnia is also free to download, with 3 calls a week. The two apps give you different things, so compare what you would actually use, and check each app's own page for today's price. All prices are in US dollars."],
      },
      {
        q: "can I use inksomnia on Android or the web?",
        a: ["No. inksomnia is an iPhone app that also runs on iPad, and it needs iOS 18 or later. Rosebud is on iPhone, iPad and Android."],
      },
      {
        q: "what happens to my words in each app?",
        a: [
          `Rosebud's [privacy policy](https://help.rosebud.app/about-us/privacy-policy) says entries are encrypted in transit and at rest and stored on its servers, and it names AI providers including OpenAI, Anthropic and Google.`,
          `inksomnia keeps the words of each call, not a recording of your voice. The voice is run by Alibaba Cloud's Qwen, and the call passes through inksomnia's server. Your data is not sold or used for advertising. Its [privacy page](${SUPPORT}/privacy) has the full list. Both apps let you delete your account.`,
        ],
      },
    ],
  },

  "day-one": {
    name: "Day One",
    slug: "day-one",
    path: "/day-one-alternative/",
    page: "alt-day-one",
    title: "a Day One alternative that phones you: inksomnia",
    description: "Looking for a Day One alternative? inksomnia is an iPhone journal that rings you at night. You talk, no typing, and by morning it has made cartoons, a limerick and a song. Side by side, with prices as of december 2026.",
    ogTitle: "a Day One alternative that phones you: inksomnia",
    ogDescription: "an honest side by side: Day One's private journal for life, and inksomnia, which rings you at night and draws your day by morning.",
    ogAlt: "a woman on a phone call on a sofa with a mug and a sleeping cat, drawn in ink-blue dots, with the words day one alternative",
    h1: "a Day One alternative that phones you.",
    opening: "Day One is a journaling app for iPhone, iPad, Mac, Apple Watch, Android and the web, built to be your journal for life: private, backed up, and yours to export. It suits people who like to write, and want one safe place to keep it. inksomnia is for the nights you'd rather talk.",
    site: { label: "dayoneapp.com", url: "https://dayoneapp.com/" },
    art: { src: "classic-ink.webp", w: 800, h: 675, alt: "a woman on the phone on a sofa with a mug in her hand, a cat curled up beside her, in ink-blue dots", caption: "talking it out.", tape: true, tilt: "tilt-l" },
    them: {
      journal: "Mostly typing, with photos. On the Gold plan, Daily Chat is an AI chat that asks about your day and turns it into an entry. You start it from the Today tab, and there is an optional spoken Voice Mode.",
      back: "Your own entries, backed up, and yours to export any time. On Gold, AI features such as entry highlights, Go Deeper prompts, title suggestions, AI images and summaries across entries.",
      price: "Free to download, with unlimited entries and one photo per entry. Silver is $49.99 a year. Gold, which adds the AI features, is $74.99 a year.",
      platforms: "iPhone, iPad, Mac, Apple Watch, Android and any web browser.",
      privacy: "Offers end-to-end encryption with Day One Sync, and a passcode or biometric lock. The AI features are opt-in. Day One says AI requests aren't kept on its servers once processed, and entries aren't used to train AI models unless you give permission.",
    },
    better: [
      "you want one private place to keep years of entries and photos, with backup, end-to-end encryption and a passcode or biometric lock.",
      "you'd rather type, and add photos. Free has one photo per entry, and Silver has up to 30 media per entry.",
      "you use a Mac, Android, an Apple Watch or a browser, and want to write on any of them.",
      "you want to spend little or nothing. Free has unlimited entries, and Silver at $49.99 a year costs less than inksomnia Plus at $69.99 a year.",
      "you want to be able to export your journal any time.",
    ],
    fits: [
      "opening an app and typing is the hard part. Day One's Daily Chat needs Gold, and you start it yourself from the Today tab. inksomnia rings you at the time you pick.",
      "you'd like to talk, not type. In inksomnia the call is the whole journal, from the first ring. In Day One, voice is an optional mode inside a chat.",
      "you want the night to hand something back by morning: cartoons, a limerick and a song made from what you said.",
    ],
    faq: [
      {
        q: "does Day One have a voice or chat mode?",
        a: ["Yes, on Gold. Daily Chat is an AI chat that asks about your day and turns it into an entry, and it has an optional Voice Mode. You start it from the Today tab. inksomnia works the other way round: it rings you at the time you pick, and the call is the whole journal."],
      },
      {
        q: "is Day One free?",
        a: ["Day One is free to download, with unlimited entries, one photo per entry and no AI. As of december 2026, Silver is $49.99 a year and Gold, which adds the AI features, is $74.99 a year. inksomnia is free to download too, with 3 calls a week. Plus is $69.99 a year (2 weeks free), $8.99 a month or $2.99 a week. All prices are in US dollars."],
      },
      {
        q: "which one is more private?",
        a: [
          "It depends what you mean by private. Day One offers end-to-end encryption with Day One Sync, so if that matters most to you, Day One is the better fit.",
          `In inksomnia the call passes through inksomnia's server and an AI voice service as it happens, so it is not end-to-end encrypted. inksomnia keeps the words of each call, not a recording, and your data is not sold or used for advertising. The [privacy page](${SUPPORT}/privacy) has the full list.`,
        ],
      },
      {
        q: "can I use inksomnia on my Mac or an Android phone?",
        a: ["No. inksomnia is an iPhone app that also runs on iPad, and it needs iOS 18 or later. Day One is on iPhone, iPad, Mac, Apple Watch, Android and the web."],
      },
    ],
  },

  reflection: {
    name: "Reflection",
    slug: "reflection",
    path: "/reflection-alternative/",
    page: "alt-reflection",
    title: "a Reflection alternative that phones you: inksomnia",
    description: "Looking for a Reflection alternative? inksomnia is an iPhone journal that rings you at night. You talk, no typing, and by morning it has made cartoons, a limerick and a song. Side by side, with prices as of december 2026.",
    ogTitle: "a Reflection alternative that phones you: inksomnia",
    ogDescription: "an honest side by side: Reflection's AI journal with a coach, and inksomnia, which rings you at night and draws your day by morning.",
    ogAlt: "a woman on a phone call, lying back with a cat asleep on her legs, drawn in ink-blue dots, with the words reflection alternative",
    h1: "a Reflection alternative that phones you.",
    opening: "Reflection is an AI journaling app for iPhone, iPad, Mac, Android and the web, with a coach built in. You write, dictate or use its Voice Call, and it gives you insights, mood tracking and weekly and monthly reviews. It suits people who want a journal that talks back and shows them patterns. inksomnia is for people who want the nightly call, and the keepsake.",
    site: { label: "reflection.app", url: "https://www.reflection.app/" },
    art: { src: "girl.webp", w: 1300, h: 1054, alt: "a woman lying back on cushions with a phone to her ear and a cat asleep on her legs, in ink-blue dots", caption: "", tape: false, tilt: "tilt-r" },
    them: {
      journal: "Write in an editor, dictate, or use Voice Call, where the app answers out loud and saves the transcript. There is an AI coach to chat with, daily prompts, templates and, on Premium, 100+ guided journeys.",
      back: "Insights and mood tracking, weekly and monthly reviews, and Ask Your Journal, which lets you question your own entries.",
      price: "A Free Forever plan with unlimited entries. Premium is $11.99 a month or $99 a year in the App Store, and Reflection's site mentions a free 7-day trial. The App Store also lists lifetime Premium at $149 and $299.",
      platforms: "iPhone and iPad (iOS 15.6 or later), Mac, Android and the web, with sync.",
      privacy: "Reflection's site says entries are encrypted with AES-256 at rest and TLS in transit, are never used to train AI models (even on the free plan), and that it has no ads and never sells data. When you use its AI features, the entry you ask about is sent to its AI partners.",
    },
    better: [
      "you want a free plan with no end date. Free Forever has unlimited entries, search, and import and export.",
      "you want to track your mood, read weekly and monthly reviews, or ask your journal questions.",
      "you use Android, a Mac or the web.",
      "you like to type in an editor, use templates and guided journeys, or scan handwriting.",
      "you want a clear promise about AI training. Reflection says your entries are never used to train AI models, even on the free plan.",
      "you'd like to pay once. A lifetime Premium is listed in the App Store.",
    ],
    fits: [
      "you want a ritual at a set hour. inksomnia rings you at the time you pick. Reflection's Voice Call is one feature among an editor, a coach and reviews.",
      "you'd like cartoons, a limerick and a song by morning, rather than insights and reviews.",
      "you want it to do one thing. You talk at night, it draws, and that's all.",
    ],
    faq: [
      {
        q: "does Reflection have a voice call?",
        a: ["Yes. Reflection has a Voice Call feature where the app answers out loud and saves the transcript, next to its editor, AI coach and reviews. inksomnia is built around the call: it rings you at the time you pick, and by morning you have cartoons, a limerick and a song."],
      },
      {
        q: "how do the prices compare?",
        a: ["Reflection has a Free Forever plan, and Premium is $11.99 a month or $99 a year in the App Store, as of december 2026. inksomnia is free to download with 3 calls a week, and Plus is $2.99 a week, $8.99 a month (1 week free) or $69.99 a year (2 weeks free). All prices are in US dollars. The apps give you different things, so check each app's own page for today's price."],
      },
      {
        q: "can I use inksomnia on Android, a Mac or the web?",
        a: ["No. inksomnia is an iPhone app that also runs on iPad, and it needs iOS 18 or later. Reflection is on iPhone, iPad, Mac, Android and the web."],
      },
      {
        q: "what happens to my entries in each app?",
        a: [
          "Reflection's site says entries are encrypted at rest and in transit and are never used to train AI models, even on the free plan. When you use its AI features, the entry you ask about is sent to its AI partners.",
          `inksomnia keeps the words of each call, not a recording of your voice. The voice is run by Alibaba Cloud's Qwen, and the call passes through inksomnia's server. Your data is not sold or used for advertising, and the [privacy page](${SUPPORT}/privacy) has the full list.`,
        ],
      },
    ],
  },
};
