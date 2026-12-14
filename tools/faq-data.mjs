// The questions on /faq/. Every answer comes from the app, its server or its legal pages:
//   call, dial, missed calls and cancelling: the help page (Backend/public/support.html)
//   data and deleting: the privacy page; AI and age: the terms page
//   free and plus limits: Backend/src/plusAccess.js, ScribblePlusCopy.swift, the terms
//   drawing styles: ScribbleArtStyle.swift; iPad and iOS 18: the Xcode project settings
// An answer is a list of paragraphs; [text](url) is a link. The page and its FAQPage JSON-LD are
// both written from this list, so their words match exactly.
const SUPPORT = "https://nightline-prod.up.railway.app";

export const FAQ = [
  {
    q: "how does the call work?",
    a: ["At the time you pick, inksomnia rings your phone like a real call. You pick up and talk for a few minutes about your day: the good bits, the awkward bits, the person who made you laugh. There's no typing and no blank page. The voice is an AI, and it remembers what you told it last time. When you hang up, it gets drawing."],
  },
  {
    q: "what if I miss the call?",
    a: ["You can start a call yourself whenever you like, with the dial on the home screen. If your phone didn't ring at all, check that inksomnia may send notifications (your phone's Settings, then inksomnia, then Notifications), that a call time is set (under you, then when i call), and that your phone has signal or wi-fi."],
  },
  {
    q: "can I call it myself?",
    a: ["Yes. The dial on the home screen starts a call whenever you like, as well as the call that comes at your time. If the line drops, inksomnia tries to pick it up again for a moment. Nothing you said is lost: your night is still drawn from what was heard."],
  },
  {
    q: "how long is a call?",
    a: ["Without Plus you get 3 calls a week, and a call can last up to 10 minutes. With Plus you can have a call every night, up to 30 minutes. A very short call may not give inksomnia enough to draw."],
  },
  {
    q: "is it therapy?",
    a: ["No. inksomnia is a journal with company, not therapy. It isn't medical advice and it isn't an emergency service. If you are in danger or thinking about hurting yourself, call your local emergency number now. The app also lists help lines under you, then \"need to talk to someone?\"."],
  },
  {
    q: "what does it make from my call?",
    a: ["Cartoons, a little limerick and a song, made from what you said. They are made overnight and arrive in the morning, so they're waiting when you wake up. Keep the ones you love and say \"nope\" to the ones you don't."],
  },
  {
    q: "which drawing styles are there?",
    a: ["Six: pen and ink, comic book, watercolour, kids' book, newspaper strip and pixel art. Without Plus you get one drawing a night, in pen and ink. With Plus you get two drawings a night, in any style."],
  },
  {
    q: "who draws the pictures?",
    a: ["They are made with AI from what you said on the call, and checked by people. They are not drawn by hand, and they can still be wrong, odd or not to your taste. Tell the app what you think with a reaction, and inksomnia will do better."],
  },
  {
    q: "what happens to my recordings and data?",
    a: [
      "inksomnia keeps the words of each call, not a recording of your voice. During a call, the voice you talk to is run by Alibaba Cloud's Qwen, so it hears the call as it happens, and the call passes through inksomnia's server on its way. Parts of the words, or ideas taken from them, go to AI services that draw pictures and write verses and songs.",
      `Your data is not sold or used for advertising, and it is kept until you delete your account. The full list is on the [privacy page](${SUPPORT}/privacy).`,
    ],
  },
  {
    q: "can friends see my journal?",
    a: ["No. Friends only ever see what you choose to send them. They can see your inksomnia name, your streak and which recent nights you called. If someone is unkind, \"more\" on a friend's page lets you report, unfriend or block them."],
  },
  {
    q: "can I delete my account?",
    a: ["Yes, in the app: you, then delete account. Your account, calls, drawings, friends and chats are erased, usually within a few minutes. Backups may hold copies for up to 30 days."],
  },
  {
    q: "does it work on iPad?",
    a: ["Yes. inksomnia is made for iPhone and also runs on iPad. It's an iOS app from the App Store, and it needs iOS 18 or later."],
  },
  {
    q: "how much does it cost?",
    a: ["inksomnia is free to download, and free gets you 3 calls a week. Plus is optional: $2.99 a week, $8.99 a month with 1 week free, or $69.99 a year (about $5.83 a month) with 2 weeks free. See the [pricing page](/pricing/) for what Plus adds."],
  },
  {
    q: "how do I cancel Plus?",
    a: ["Plus is bought through Apple, so you cancel with Apple: open Settings, tap your name, then Subscriptions. Do it at least 24 hours before it renews. You can also use \"manage or cancel\" on the plus page in the app. For a refund, ask Apple at reportaproblem.apple.com. If Plus doesn't show after you paid, tap \"restore\" on the plus page."],
  },
];
