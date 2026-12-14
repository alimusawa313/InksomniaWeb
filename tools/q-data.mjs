// The words on the six question pages and the /questions/ index. build-pages.mjs writes the pages from this.
//
// Every health claim has its source linked inline and recorded, with what the source said, in
// research/W4-sources.md (read on 2026-12-14). inksomnia appears once per page, in the "or let it call you"
// box near the end. [text](url) is a link. Names are written normally; the pages show everything in lower case.

const SRC = {
  nhsInsomnia: "https://www.nhs.uk/conditions/insomnia/",
  nhsSleep: "https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/",
  sleepFoundation: "https://www.sleepfoundation.org/insomnia/treatment/what-do-when-you-cant-sleep",
  medline: "https://medlineplus.gov/ency/patientinstructions/000853.htm",
  cdc: "https://www.cdc.gov/sleep/about/index.html",
  scullin: "https://pubmed.ncbi.nlm.nih.gov/29058942/",
  baylor: "https://kellercenter.hankamer.baylor.edu/news/story/2018/effects-bedtime-writing",
  scienceDaily: "https://www.sciencedaily.com/releases/2018/01/180111224021.htm",
  frattaroli: "https://doi.org/10.1037/0033-2909.132.6.823",
  baikie: "https://www.cambridge.org/core/journals/advances-in-psychiatric-treatment/article/emotional-and-physical-health-benefits-of-expressive-writing/ED2976A61F5DE56B46F07A1CE9EA9F9F",
  memory: "https://www.nature.com/articles/s41598-025-29036-9",
  memoryPmc: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12425053/",
};

/** The same two sentences close every page's call box. */
const HONEST = "inksomnia is a journal with company, not therapy, and it isn't an emergency service. If you are in danger, call your local emergency number.";

export const QUESTIONS = [
  {
    slug: "what-to-do-when-you-cant-sleep",
    h1: "what to do when you can't sleep",
    title: "what to do when you can't sleep: the 20 minute rule and more",
    description: "Can't sleep? Don't lie there fighting it. If you're still awake after about 20 minutes, get up, do something calm, and go back when sleepy. Plus what to do with a busy head, and when to see a doctor.",
    ogSub: "get up after about 20 minutes. do something calm. try again.",
    ogAlt: "a curtain drawn back on a moonlit window, drawn in ink-blue dots, with the question what to do when you can't sleep",
    art: { src: "window-moon.webp", w: 1000, h: 542, alt: "a full moon in a window with the curtain drawn back, in ink-blue dots", caption: "awake at 2am, for example.", tape: true, tilt: "tilt-l" },
    answer: [
      `Don't lie there fighting it. If you're still awake after about 20 minutes, get up, go somewhere quiet and dim, do something calm until you feel sleepy, and then go back to bed ([the NHS](${SRC.nhsSleep}), [the Sleep Foundation](${SRC.sleepFoundation})).`,
      `If trouble sleeping goes on for weeks, talk to a doctor.`,
    ],
    sections: [
      {
        id: "pressure", kicker: "first", h2: "take the pressure off.",
        blocks: [
          { p: `The hardest part of a bad night is the trying. The Sleep Foundation puts it plainly: [“you can't force yourself to sleep.”](${SRC.sleepFoundation}) It suggests that rather than worrying about sleep, you relax and focus on just lying down for 20 minutes.` },
          { p: `One small thing: stop checking the time. MedlinePlus, from the US National Library of Medicine, says [“watching the hours tick by can stress you out”](${SRC.medline}), and suggests turning the clock so you can't see it from your pillow.` },
        ],
      },
      {
        id: "rule", night: true, kicker: "the 20 minute rule", h2: "if you're still awake.",
        blocks: [
          {
            steps: [
              `lie quietly for a while. relax, and don't watch the clock.`,
              `still awake after around 20 minutes? get up and sit somewhere comfortable. that's from [the NHS](${SRC.nhsSleep}). [MedlinePlus](${SRC.medline}) says 15 minutes, so somewhere between 15 and 20 is the usual advice.`,
              `do something calm. the NHS suggests reading, breathing exercises or calming music as part of a calm routine, and the Sleep Foundation says a [relaxing activity can calm you](${SRC.sleepFoundation}) and take your mind off intrusive thoughts.`,
              `go back to bed when you feel sleepy. if you're awake again, do it again.`,
            ],
          },
          { p: `The NHS also says to try not to use phones, tablets or computers for an hour before bed, so a book or a quiet song works better than scrolling. If you'd like something gentle to do while you wait, there's a [free wind-down page](/wind-down/) here with a slow breath and three sounds.` },
        ],
      },
      {
        id: "head", kicker: "when your head is busy", h2: "write it down.",
        blocks: [
          { p: `If it's worry that keeps you up, [the NHS says](${SRC.nhsSleep}) to try making a list of things you need to do the next day before you go to sleep, and that writing down your worries can help you manage them.` },
          { p: `There's a small study behind this. In a sleep lab at Baylor University, [57 young adults](${SRC.baylor}) were asked to write either a to-do list or a list of what they'd already done before bed. [The ones who wrote a to-do list fell asleep faster](${SRC.scullin}). It was a small study of healthy young adults, and its authors say they don't know whether it would [apply to people with insomnia](${SRC.scienceDaily}). It's a cheap thing to try, though. Keep a pen and paper by the bed.` },
        ],
      },
      {
        id: "tomorrow", kicker: "for tomorrow night", h2: "small habits that help.",
        blocks: [
          { p: `[The NHS's page on insomnia](${SRC.nhsInsomnia}) lists some plain ones:` },
          { ul: [
            `get up at the same time every day, and only go to bed when you're sleepy.`,
            `don't nap in the day, and don't sleep in after a bad night.`,
            `keep tea, coffee and alcohol, and smoking, at least 6 hours before bed.`,
            `relax for at least an hour before bed, with a bath or a book. keep the bedroom dark and quiet.`,
          ] },
          { p: `The [CDC](${SRC.cdc}) says adults aged 18 to 60 need 7 or more hours of sleep a night, and the NHS describes [insomnia as regularly having problems sleeping](${SRC.nhsInsomnia}), so one bad night is not the same thing.` },
        ],
      },
      {
        id: "doctor", kicker: "worth knowing", h2: "when to see a doctor.",
        blocks: [
          { p: `Sleep trouble that goes on is worth a conversation. [The Sleep Foundation](${SRC.sleepFoundation}) says to consider seeing a doctor if you've had trouble sleeping at least three nights a week for over a month. [The NHS](${SRC.nhsInsomnia}) says to see a GP if changing your habits hasn't helped, if you've had trouble sleeping for months, or if it's affecting your daily life so much that it's hard to cope. The [CDC](${SRC.cdc}) says to talk to your healthcare provider if you have problems sleeping.` },
          { p: `This page is general information, not medical advice.` },
        ],
      },
    ],
    faq: [
      { q: "how long should I lie awake before getting up?", a: [`About 15 to 20 minutes. [The NHS](${SRC.nhsSleep}) says if you're still awake after around 20 minutes, get up and sit somewhere comfortable, and [MedlinePlus](${SRC.medline}) says 15 minutes. Go back to bed once you feel sleepy.`] },
      { q: "is it okay to use my phone when I can't sleep?", a: [`It's better not to. The NHS says to try not to use phones, tablets or computers for an hour before bed, because the blue light from screens can make it harder to fall asleep. A book, breathing exercises or calm music are its suggestions instead.`] },
      { q: "when should I see a doctor about not sleeping?", a: [`The Sleep Foundation says to consider it if you've had trouble sleeping at least three nights a week for over a month. The NHS says to see a GP if you've had trouble sleeping for months, if changing your habits hasn't helped, or if it's hard to cope in daily life.`] },
    ],
    call: `if lying there alone is the hardest part, inksomnia is an iphone app that phones you at night. you talk about your day for a few minutes, and by morning it has made cartoons, a limerick and a song from what you said. it won't fix your sleep. ${HONEST}`,
    sources: [
      ["NHS, how to fall asleep faster and sleep better", SRC.nhsSleep],
      ["NHS, insomnia", SRC.nhsInsomnia],
      ["Sleep Foundation, what to do when you can't sleep", SRC.sleepFoundation],
      ["MedlinePlus, getting a good night's sleep", SRC.medline],
      ["CDC, about sleep", SRC.cdc],
      ["Baylor University, the effects of bedtime writing", SRC.baylor],
      ["Scullin and others, 2018, Journal of Experimental Psychology: General", SRC.scullin],
    ],
    more: ["is-journaling-before-bed-good-for-you", "what-to-write-in-a-journal-before-bed"],
  },

  {
    slug: "what-to-write-in-a-journal-before-bed",
    h1: "what to write in a journal before bed",
    title: "what to write in a journal before bed: 8 prompts, in 5 minutes",
    description: "Not sure what to write before bed? Start with tomorrow's to-do list, then a few lines on today. Eight easy prompts, a 5 minute plan, and what the research does and doesn't say.",
    ogSub: "tomorrow's list, one good thing, one worry. five minutes.",
    ogAlt: "a woman on the phone in a moonlit room with a cat, in ink-blue dots, with the question what to write in a journal before bed",
    art: { src: "kitchen.webp", w: 760, h: 1013, alt: "two friends laughing over a loaf of bread in a floury kitchen, in ink-blue dots", caption: "a day worth a line.", tape: true, tilt: "tilt-r" },
    answer: [
      `Write whatever is still on your mind, in a few lines: what you need to do tomorrow, one thing from today, and one worry with a small next step.`,
      `A to-do list is a good place to start. In one small sleep-lab study, [young adults who wrote a to-do list at bedtime fell asleep faster](${SRC.baylor}) than those who wrote about what they'd already done. Five minutes is plenty.`,
    ],
    sections: [
      {
        id: "tomorrow", kicker: "start here", h2: "start with tomorrow.",
        blocks: [
          { p: `A lot of what keeps us up is unfinished business: the email we forgot, the thing to buy, the call to make. [The NHS says](${SRC.nhsSleep}) that if you often worry in bed, you can try making a list of things you need to do the next day before you go to sleep.` },
          { p: `The study behind that idea, by [Scullin and colleagues at Baylor University](${SRC.scullin}), had 57 healthy young adults write for five minutes before overnight sleep monitoring. Those who wrote a to-do list fell asleep faster than those who listed what they'd already done, and the more detailed the list, the faster they fell asleep. It was a small study, and it didn't include people with insomnia, so treat it as a nudge, not a promise.` },
          { p: `So: write the list, then draw a line under it. The point is to hand the list to the paper, so your head doesn't have to hold it.` },
        ],
      },
      {
        id: "prompts", kicker: "eight prompts", h2: "pick one or two.",
        blocks: [
          { p: `You don't need all of these. Pick the ones that fit tonight, and skip the rest.` },
          { notes: [
            "what's on my mind right now?",
            "what's the first thing i'll do tomorrow?",
            "one thing that went okay today.",
            "who did i talk to, and how did it feel?",
            "what am i worried about, and what's one small step?",
            "what am i looking forward to?",
            "something that made me smile.",
            "what do i want to put down tonight?",
          ] },
        ],
      },
      {
        id: "example", kicker: "an example, in full", h2: "what a night's entry can look like.",
        blocks: [
          { p: `Here is a whole entry, about two minutes of writing:` },
          { p: `“tomorrow: email the landlord, buy milk, call mum. today: the walk after work was nice, and the light was good. worry: the presentation. next step: practise the first slide in the morning.”` },
          { p: `That's a list, a good thing, and a worry with a step attached. Nothing in it is clever, and that's the point. It only has to get the day out of your head and onto the page.` },
          { p: `Some nights your mind will be blank. That's fine. Describe the room you're in, list three sounds you can hear, or write the last thing someone said to you. The aim isn't a good entry. It's a calm five minutes, and if you skip a night, nothing is lost. A journal that asks nothing of you is much easier to keep.` },
        ],
      },
      {
        id: "short", kicker: "keep it small", h2: "a five minute plan.",
        blocks: [
          { ol: [
            `set a timer for five minutes. when it rings, finish your sentence and stop.`,
            `write tomorrow's list first. no neat handwriting needed.`,
            `add one line about today, good or bad.`,
            `if a worry is still circling, write it, and write one small thing you could do about it.`,
            `close the book, and put it where you can't see it from the bed.`,
          ] },
          { p: `Use paper if you can. The NHS says to try not to use phones, tablets or computers for an hour before bed, and notes that blue light from screens can make it harder to fall asleep.` },
        ],
      },
      {
        id: "heavy", kicker: "go gently", h2: "if what you're writing is heavy.",
        blocks: [
          { p: `Writing about painful things can stir them up. A review by [Baikie and Wilhelm](${SRC.baikie}) says expressive writing is generally linked with an immediate increase in negative feelings, though the authors say the short-term distress doesn't seem to be a longer-term risk, and that it shouldn't replace medical or psychological treatment.` },
          { p: `The research doesn't tell us when in the evening is best. It's a reasonable idea (our suggestion, not a finding) to do the heavier writing earlier in the evening and keep the last few lines for something lighter, like tomorrow's list and one good thing. If a feeling is too big for a notebook, it's worth telling someone you trust, or a doctor.` },
          { p: `If you'd rather talk than write, see [how to journal if you hate writing](/how-to-journal-if-you-hate-writing/).` },
        ],
      },
    ],
    call: `if you'd rather talk your day through than write it, inksomnia is an iphone app that phones you at night. you talk for a few minutes, and by morning it has made cartoons, a limerick and a song from what you said. ${HONEST}`,
    sources: [
      ["NHS, how to fall asleep faster and sleep better", SRC.nhsSleep],
      ["Scullin and others, 2018, Journal of Experimental Psychology: General", SRC.scullin],
      ["Baylor University, the effects of bedtime writing", SRC.baylor],
      ["Baikie and Wilhelm, 2005, Advances in Psychiatric Treatment", SRC.baikie],
    ],
    more: ["is-journaling-before-bed-good-for-you", "how-to-journal-if-you-hate-writing"],
  },

  {
    slug: "how-to-journal-if-you-hate-writing",
    h1: "how to journal if you hate writing",
    title: "how to journal if you hate writing: 6 ways with almost no writing",
    description: "Hate writing? You can still keep a journal. Write one line, make a list, send yourself a voice note, or snap a photo with three words. Six easy ways, and how little is enough.",
    ogSub: "one line. a list. a voice note. no blank page.",
    ogAlt: "two friends laughing in a kitchen, in ink-blue dots, with the question how to journal if you hate writing",
    art: { src: "comic-duo.webp", w: 760, h: 1013, alt: "a woman on the phone on a sofa under a big moon, a cat asleep beside her, in ink-blue dots", caption: "talking counts.", tape: true, tilt: "tilt-r" },
    answer: [
      `Make it small, and make it something other than writing. Write one line instead of a page, make a list, or say it out loud into a voice note.`,
      `You don't need nice sentences, a pretty notebook or a long time: in one sleep study, people wrote for just five minutes ([Scullin and colleagues, 2018](${SRC.scullin})).`,
    ],
    sections: [
      {
        id: "why", kicker: "first", h2: "why it feels like homework.",
        blocks: [
          { p: `Most people who hate journaling don't hate their own days. They hate the blank page, the feeling that it has to be good, and the guilt of the notebook they stopped using in February. So the fix isn't more discipline. It's a smaller job.` },
          { p: `It also helps to remember what a journal is for. It isn't to impress anyone. It's so that future you can remember what happened, and a line is enough for that.` },
        ],
      },
      {
        id: "ways", kicker: "six ways", h2: "journaling with almost no writing.",
        blocks: [
          { ul: [
            `<strong>one line.</strong> “today: long meeting, lunch with sam, tired.” that counts.`,
            `<strong>three things.</strong> three short bullets: what happened, what felt good, what's next.`,
            `<strong>sentence starters.</strong> “today i felt...”, “i'm glad that...”, “tomorrow i'll...”. finish one.`,
            `<strong>a photo and three words.</strong> take a picture of something from your day and write three words under it.`,
            `<strong>a voice note.</strong> press record and say what happened, for two minutes. you can say a lot in two minutes. see [what is voice journaling](/what-is-voice-journaling/).`,
            `<strong>a doodle.</strong> a face, a weather sign, a cup of tea. a drawing is an entry, too.`,
          ] },
        ],
      },
      {
        id: "sheet", moment: "sheet", kicker: "an example", h2: "what a small entry looks like.",
        blocks: [
          { p: `This is a whole entry. It took about a minute.` },
          { sheet: [
            "tuesday. long day, too many emails.",
            "best bit: lunch outside with sam.",
            "tomorrow: send the invoice first.",
          ] },
        ],
      },
      {
        id: "enough", kicker: "how little is enough", h2: "you can start tiny.",
        blocks: [
          { p: `Researchers who study “expressive writing” often ask people to write for [15 to 20 minutes, on 3 to 5 occasions](${SRC.baikie}). That's a research method, and you don't have to copy it. In the Baylor bedtime study, people [wrote for five minutes](${SRC.scullin}), and the people who wrote a to-do list fell asleep faster than those who listed what they'd already done.` },
          { p: `Neither study tells us the smallest amount that helps, and they weren't studying people like you in particular. What we can say, as a suggestion rather than a finding, is that a small entry you'll actually make beats a big plan you'll drop by Thursday.` },
        ],
      },
      {
        id: "bad", kicker: "if it's the pressure", h2: "if you think you're bad at it.",
        blocks: [
          { p: `A lot of people who hate writing are really worried about doing it badly: the spelling, the handwriting, the feeling that it's meant to be profound. Nobody is going to read this. A journal is allowed to be messy, repetitive and boring, and most good ones are.` },
          { p: `If the worry won't go away, try writing badly on purpose. Spell things wrong, write in fragments, use all caps, draw an arrow instead of a sentence. Once the rules are gone, the page stops being a test.` },
          { p: `And on the days when you truly have nothing to say, try one of these:` },
          { ul: [
            `what did i eat, and what did i think of it?`,
            `what's one thing i'm glad is over?`,
            `what's one small thing i want tomorrow?`,
          ] },
        ],
      },
      {
        id: "start", kicker: "make it easy", h2: "three tricks for sticking with it.",
        blocks: [
          { ol: [
            `<strong>pin it to something you already do.</strong> after you brush your teeth, or when the kettle's on.`,
            `<strong>lower the bar.</strong> one word counts. a day with no entry doesn't cancel the others.`,
            `<strong>keep the tool close.</strong> a notebook on the pillow, or a voice memo one tap from your lock screen.`,
          ] },
          { p: `And if it still feels like homework, stop calling it journaling. Call it “telling someone about my day”, and tell it to a voice note, a friend or a pet.` },
        ],
      },
    ],
    call: `if you'd like someone to tell it to, inksomnia is an iphone app that phones you at night. you pick up and talk for a few minutes, with no typing, and by morning it has made cartoons, a limerick and a song from what you said. ${HONEST}`,
    sources: [
      ["Baylor University, the effects of bedtime writing", SRC.baylor],
      ["Scullin and others, 2018, Journal of Experimental Psychology: General", SRC.scullin],
      ["Baikie and Wilhelm, 2005, Advances in Psychiatric Treatment", SRC.baikie],
    ],
    more: ["what-is-voice-journaling", "what-to-write-in-a-journal-before-bed"],
  },

  {
    slug: "what-is-voice-journaling",
    h1: "what is voice journaling?",
    title: "what is voice journaling? how it works and how to start",
    description: "Voice journaling is keeping a journal by talking instead of writing: a voice memo, a dictation app or a conversation. What it is, how to start in two minutes, and what to know about privacy.",
    ogSub: "a journal you talk. how it works, and how to start.",
    ogAlt: "a woman lying back with a phone to her ear and a cat on her legs, in ink-blue dots, with the question what is voice journaling",
    art: { src: "girl.webp", w: 1300, h: 1054, alt: "a woman lying back on cushions with a phone to her ear and a cat asleep on her legs, in ink-blue dots", caption: "", tape: false, tilt: "tilt-r" },
    answer: [
      `Voice journaling means keeping a journal by talking instead of writing. You speak about your day into a voice memo, a dictation app or a phone call, and you keep the audio or the transcript.`,
      `It's the same habit as a written journal, with your voice in place of a pen.`,
    ],
    sections: [
      {
        id: "how", kicker: "how it works", h2: "three ways to do it.",
        blocks: [
          { ul: [
            `<strong>a voice memo.</strong> the recorder on your phone. you talk, it saves the audio, and you can listen back.`,
            `<strong>dictation.</strong> you talk, and software turns your words into text in a notes app or journal. you end up with something you can read and search.`,
            `<strong>a conversation.</strong> you talk to someone or something that talks back: a friend, or an app that asks questions or calls you.`,
          ] },
          { p: `All three get the day out of your head. They differ in what you're left with, and in who or what hears you.` },
        ],
      },
      {
        id: "good", kicker: "when it helps", h2: "what it's good for.",
        blocks: [
          { ul: [
            `when typing or handwriting feels slow, or you hate writing (see [how to journal if you hate writing](/how-to-journal-if-you-hate-writing/)).`,
            `at night, when you're too tired to hold a pen.`,
            `on a walk, or in the car, when your hands are busy.`,
            `when you think better out loud.`,
          ] },
          { p: `It's less good in a shared room, or on a train, where you'd rather not be overheard. A quiet corner or a short walk fixes that.` },
        ],
      },
      {
        id: "start", moment: "flow", kicker: "two minutes", h2: "how to start tonight.",
        blocks: [
          { flow: [
            ["step one", "pick a moment", "the same one each day helps: in bed, or on the sofa after dinner."],
            ["step two", "press record", "or start dictating. begin with “today...” and see where it goes."],
            ["step three", "talk for two to five minutes", "the good bits, the awkward bits, who you talked to. don't tidy it up."],
            ["step four", "stop, and leave it", "you don't have to listen back. if you do, once a week is plenty."],
          ] },
        ],
      },
      {
        id: "tips", kicker: "a few small habits", h2: "tips for better recordings.",
        blocks: [
          { ul: [
            `<strong>say the date first.</strong> “it's tuesday the 14th.” it makes the recording easy to find later.`,
            `<strong>talk to someone.</strong> picture a friend, or the version of you in ten years. it's easier than talking to a microphone.`,
            `<strong>don't edit.</strong> if you lose your thread, say “anyway” and carry on. nobody is grading it.`,
            `<strong>keep it short.</strong> two to five minutes is enough. set a timer if you tend to ramble.`,
            `<strong>name and back up your files.</strong> voice memos pile up fast, and a date in the name saves a lot of hunting.`,
          ] },
          { p: `If you're stuck for something to say, start with “today i...” and finish the sentence out loud. Or answer one question: what was the best moment, what was the hardest, and who did you talk to?` },
        ],
      },
      {
        id: "know", kicker: "before you begin", h2: "what to know first.",
        blocks: [
          { p: `<strong>privacy.</strong> your voice is personal. Before you use an app, check what it does with your audio: whether it keeps the recording or only a transcript, where it goes, and how to delete it. Reading the app's privacy page takes a few minutes.` },
          { p: `<strong>what the research says.</strong> The studies we read for these pages were about writing. [Baikie and Wilhelm's review](${SRC.baikie}) describes the “expressive writing paradigm”, and the [Baylor bedtime study](${SRC.baylor}) had people write lists. So we can't tell you from them that talking has the same effects as writing. What we can say is that voice journaling is a way to do the same thing, putting your day into words, in a way some people find easier. That last part is our view, not a finding.` },
          { p: `<strong>it isn't treatment.</strong> A journal, spoken or written, is not a substitute for medical or psychological care. Baikie and Wilhelm say expressive writing [should not replace appropriate treatment](${SRC.baikie}).` },
        ],
      },
    ],
    faq: [
      { q: "is voice journaling as good as writing?", a: [`Nobody can say yet. The research we read for this page, including [Baikie and Wilhelm's review](${SRC.baikie}) and the [Baylor bedtime study](${SRC.baylor}), was about writing, so it doesn't tell us whether speaking has the same effects. For many people the best journal is simply the one they'll keep up.`] },
      { q: "do I need an app for voice journaling?", a: ["No. The voice recorder that came with your phone is enough. Dictation and journaling apps add things like transcripts and reminders, and some can reply."] },
      { q: "is voice journaling private?", a: ["It depends on how you do it. A voice memo stays on your phone unless you share or back it up. An app may send your voice to its servers, or to other services, so check its privacy page for what it keeps and how to delete it."] },
    ],
    call: `inksomnia is one way to journal by voice: an iphone app that phones you at the time you pick. you talk about your day for a few minutes, and by morning it has made cartoons, a limerick and a song from what you said. it keeps the words of your call, not a recording of your voice. ${HONEST}`,
    sources: [
      ["Baikie and Wilhelm, 2005, Advances in Psychiatric Treatment", SRC.baikie],
      ["Baylor University, the effects of bedtime writing", SRC.baylor],
    ],
    more: ["how-to-journal-if-you-hate-writing", "is-journaling-before-bed-good-for-you"],
  },

  {
    slug: "is-journaling-before-bed-good-for-you",
    h1: "is journaling before bed good for you?",
    title: "is journaling before bed good for you? what the research says",
    description: "Is journaling before bed good for you? Probably a little, for some people. What the studies found, what they can't tell us, who might want to skip it, and a gentle way to try it for a week.",
    ogSub: "what the research says, and what it can't tell us.",
    ogAlt: "a curtain drawn back on a moonlit window, in ink-blue dots, with the question is journaling before bed good for you",
    art: { src: "classic-ink.webp", w: 800, h: 675, alt: "a woman on the phone on a sofa with a mug in her hand, a cat curled up beside her, in ink-blue dots", caption: "winding down.", tape: true, tilt: "tilt-l" },
    answer: [
      `Probably a little, for some people. Across 146 studies, writing about personal and meaningful topics had a [small positive effect on average](${SRC.frattaroli}), and one small study found that a bedtime to-do list helped young adults [fall asleep faster](${SRC.scullin}).`,
      `But the evidence is limited, journaling isn't a treatment, and it doesn't suit everyone.`,
    ],
    sections: [
      {
        id: "pair", moment: "pair", kicker: "in short", h2: "what we know and don't.",
        blocks: [
          { pair: {
            found: {
              title: "what studies found",
              items: [
                `a meta-analysis of [146 studies](${SRC.frattaroli}) found a small, positive and significant average effect (r = .075) of writing about personal and meaningful topics.`,
                `[Baikie and Wilhelm](${SRC.baikie}) report that people who write this way generally have better physical and psychological outcomes than those who write about neutral topics, with the emotional findings “not as robust or as consistent”.`,
                `in a sleep lab, [57 young adults](${SRC.baylor}) who wrote a to-do list at bedtime fell asleep faster than those who wrote about completed tasks.`,
                `[the NHS](${SRC.nhsSleep}) suggests a list of tomorrow's jobs, and writing down worries, to help you manage them.`,
              ],
            },
            unknown: {
              title: "what they can't tell us",
              items: [
                `the bedtime study was small and used healthy young adults. its authors say [they don't know](${SRC.scienceDaily}) if it applies to people with insomnia.`,
                `the average effect across studies is small, so don't expect a big change.`,
                `writing is generally linked with an [immediate increase in negative feelings](${SRC.baikie}), though the authors say this doesn't seem to be a longer-term risk.`,
                `the studies we read were about writing, not speaking, and none was about journaling in bed on a screen.`,
              ],
            },
          } },
        ],
      },
      {
        id: "kinds", kicker: "not all journaling is the same", h2: "which kind are we talking about?",
        blocks: [
          { p: `“Journaling” covers different things, and the research on each is different. Much of it is about <em>expressive writing</em>, where people write about personal and meaningful, often stressful, experiences. [Baikie and Wilhelm](${SRC.baikie}) describe the usual method as writing for 15 to 20 minutes on 3 to 5 occasions. That is a long way from a quick note before bed.` },
          { p: `The bedtime evidence we found is about something simpler. In the Baylor study, people wrote for five minutes before sleep, and the question was whether a to-do list or a list of finished tasks helped them [fall asleep faster](${SRC.scullin}). So when someone says “journaling helps you sleep”, it's worth asking which kind they mean. What the studies support is narrower: writing down what you need to do tomorrow may help some people drift off sooner.` },
          { p: `A third kind, keeping a gratitude or “good things” list, is popular. We didn't find a source we could read and check for its effect on sleep, so we aren't making a claim about it here.` },
        ],
      },
      {
        id: "skip", kicker: "not for everyone", h2: "when it might not help.",
        blocks: [
          { p: `If journaling at night leaves you more awake or more upset, stop, or move it to earlier in the evening. That's our suggestion, not a research finding. The research doesn't tell us the best time of day.` },
          { p: `And if you can't sleep for weeks, a journal isn't the answer. [The NHS](${SRC.nhsInsomnia}) says to see a GP if changing your sleeping habits hasn't helped or you've had trouble sleeping for months, and the [Sleep Foundation](${SRC.sleepFoundation}) says to consider seeing a doctor if you've had trouble sleeping at least three nights a week for over a month. Baikie and Wilhelm say writing [should not replace appropriate treatment](${SRC.baikie}).` },
        ],
      },
      {
        id: "week", kicker: "if you'd like to try", h2: "a gentle week.",
        blocks: [
          { ol: [
            `choose five minutes, and a time that's at least a little before lights out.`,
            `write tomorrow's list, then one good thing from today. that's all.`,
            `use paper. [the NHS](${SRC.nhsSleep}) says to try not to use phones, tablets or computers for an hour before bed.`,
            `after a week, ask yourself whether you fall asleep more easily, or whether it makes no difference. if it doesn't help, drop it. no guilt.`,
          ] },
          { p: `For more ideas, see [what to write in a journal before bed](/what-to-write-in-a-journal-before-bed/). On a night when you can't sleep at all, our [wind-down page](/wind-down/) offers a slow breath and three sounds, free.` },
        ],
      },
    ],
    faq: [
      { q: "how long before bed should I journal?", a: [`The studies we read don't give an ideal time. In the Baylor study, people wrote for five minutes at bedtime. The NHS suggests relaxing for at least an hour before bed, so many people write a little earlier in the evening.`] },
      { q: "should I journal on my phone?", a: [`The NHS says to try not to use phones, tablets or computers for an hour before bed, and notes that blue light from screens can make it harder to fall asleep. Paper avoids that.`] },
      { q: "can journaling replace treatment for insomnia?", a: [`No. Baikie and Wilhelm say expressive writing should not replace appropriate medical or psychological treatment, and the NHS says to see a GP if changing your habits hasn't helped or you've had trouble sleeping for months.`] },
    ],
    call: `if talking is easier than writing, inksomnia is an iphone app that phones you at night. you talk for a few minutes, and by morning it has made cartoons, a limerick and a song from what you said. it isn't a sleep treatment. ${HONEST}`,
    sources: [
      ["Frattaroli, 2006, Psychological Bulletin: experimental disclosure and its moderators", SRC.frattaroli],
      ["Baikie and Wilhelm, 2005, Advances in Psychiatric Treatment", SRC.baikie],
      ["Scullin and others, 2018, Journal of Experimental Psychology: General", SRC.scullin],
      ["Baylor University, the effects of bedtime writing", SRC.baylor],
      ["ScienceDaily, the Baylor study release", SRC.scienceDaily],
      ["NHS, how to fall asleep faster and sleep better", SRC.nhsSleep],
      ["NHS, insomnia", SRC.nhsInsomnia],
      ["Sleep Foundation, what to do when you can't sleep", SRC.sleepFoundation],
    ],
    more: ["what-to-write-in-a-journal-before-bed", "what-to-do-when-you-cant-sleep"],
  },

  {
    slug: "how-to-remember-your-days",
    h1: "how to remember your days",
    title: "how to remember your days: a small habit that keeps them",
    description: "Days blur together. To remember yours, capture one small thing each day (a line, a photo or a voice note) and look back each week. What to write, and why the different days stick best.",
    ogSub: "one small thing a day, and a look back on sundays.",
    ogAlt: "a paper plane and a moon drawn in ink-blue dots, with the question how to remember your days",
    art: { src: "lamp-wall.webp", w: 1300, h: 812, alt: "a pool of lamplight on a wall, drawn in ink-blue dots", caption: "one small thing, in the lamplight.", tape: true, tilt: "tilt-r" },
    answer: [
      `Capture one small thing each day (a line, a photo or a voice note), ideally the same evening while it's fresh, and look back over your week on Sunday.`,
      `Most days feel alike and blur together, so write down what was different: in a recent diary study, [events people labelled “new” were remembered more vividly](${SRC.memoryPmc}) than routine ones.`,
    ],
    sections: [
      {
        id: "why", kicker: "why days blur", h2: "most days look the same.",
        blocks: [
          { p: `Mornings, commutes, meals and screens repeat, so on a normal day there's little for your memory to hold on to. When you look back at a month, the blur is the sameness.` },
          { p: `A 2025 study in [Scientific Reports](${SRC.memory}) had young adults keep a daily diary, and tested their memory of the events later. The events they'd labelled as new were [remembered with greater vividness](${SRC.memoryPmc}) than the periodic, routine ones. It was a small study, and it's one study, so take it as a hint about where to look, not a rule.` },
        ],
      },
      {
        id: "ways", moment: "cards", kicker: "four small habits", h2: "pick one to begin.",
        blocks: [
          { cards: [
            ["inkBottle", "one line a day", "who, where, one detail. “rain. sam's birthday. the cake leaned.”"],
            ["weatherSun", "a photo a day", "one picture, with three words under it so you remember why."],
            ["speaker", "a voice note", "two minutes, said out loud, on the walk home or in bed."],
            ["star", "a sunday look-back", "five minutes with the week's lines. pick the one you love."],
          ] },
        ],
      },
      {
        id: "put", kicker: "what to put in", h2: "write what was different.",
        blocks: [
          { p: `Ask one question: <em>what was different today?</em> A conversation, a place you hadn't been, a bit of news, a joke that landed. If today really was the same as yesterday, write that, and one tiny detail: the colour of the sky, what you ate, a thing someone said.` },
          { ul: [
            `<strong>a name.</strong> who you were with.`,
            `<strong>a place.</strong> where you were.`,
            `<strong>one detail.</strong> a smell, a sentence, a feeling.`,
            `<strong>the date.</strong> so future you can find it.`,
          ] },
          { p: `A few lines in that spirit: “rain all day. lunch with priya, who's moving to leeds. the soup was too salty.” Or: “first cold morning. my breath showed. bought gloves.” Or even: “nothing happened. but the bus driver sang.” Each one takes ten seconds, and each one will bring the day back in a way “fine, busy” never will.` },
        ],
      },
      {
        id: "past", kicker: "for the days already gone", h2: "if you're starting late.",
        blocks: [
          { p: `You can rebuild some of the days you've already lived. This isn't something a study told us. It's a practical trick, and it works because your phone has been quietly keeping notes for you.` },
          { ul: [
            `scroll your camera roll for last week, and write a line for each day that has a photo.`,
            `open your calendar and look at what you did: meetings, trips, birthdays.`,
            `skim your messages for the day something happened.`,
          ] },
          { p: `Then try your first real entry tonight: three lines about today, with who, where and one detail. If the first one feels clumsy, that's normal. By the end of the week you'll have seven small days to look back on.` },
        ],
      },
      {
        id: "keep", kicker: "keep it findable", h2: "one place, and a look-back.",
        blocks: [
          { p: `A pile of scattered notes, photos and voice memos is hard to love. Pick one home for your entries (a notebook, a notes app, a journal app) and put the date on each one.` },
          { p: `Then look back. Once a week, read the week's lines. Once a month, pick a favourite. Looking back is what makes a pile of notes feel like your days, and it takes about five minutes. If you only keep one habit from this page, keep that one.` },
          { p: `And be kind to yourself about gaps. Missing three days doesn't undo the others. Write what you remember, and carry on.` },
        ],
      },
    ],
    call: `if you'd like it done for you, inksomnia is an iphone app that phones you at night. you talk about your day for a few minutes, and by morning it has made cartoons, a limerick and a song from what you said, so each night is waiting in the morning. ${HONEST}`,
    sources: [
      ["Scientific Reports, 2025: rich autobiographical memory benefits from both novelty and similarity to other daily experiences", SRC.memory],
      ["the same study's PMC copy", SRC.memoryPmc],
    ],
    more: ["how-to-journal-if-you-hate-writing", "what-is-voice-journaling"],
  },
];

export const BY_SLUG = Object.fromEntries(QUESTIONS.map((q) => [q.slug, q]));
