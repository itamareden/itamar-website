import type { ChallengeContent } from ".";
import { STAND_IN_AUDIO, STAND_IN_VIDEO } from "./stand-in-media";

// Draft copy, to be refined.
export const en: ChallengeContent = {
  settings: {
    mode: "email",
    startDate: null,
    whatsappUrl: "",
  },
  hero: {
    eyebrow: "Free meditation challenge · 5 days",
    heading: { title: "Five days.", emphasis: "A moment for you." },
    text: "Start moving in a direction that feels good.\nA short daily practice to come back to yourself.",
    imageAlt: "Itamar meditating on a rock by a forest stream",
    facts: [
      { value: "5", label: "days" },
      { value: "15", label: "minutes a day" },
      { value: "Free", label: "no cost at all" },
      { value: "Any level", label: "new or experienced" },
      { value: "Anywhere", label: "computer or phone" },
      { value: "Guided", label: "guided meditations" },
    ],
  },
  group: {
    starts: "The group challenge starts",
    startsSoon: "The next group challenge starts soon",
    startsHeading: (date) => ({ title: "We start on", emphasis: date }),
    countdown: (days) =>
      days === 0 ? "We start today!" : days === 1 ? "We start tomorrow!" : `${days} days to go`,
    soonHeading: { title: "The next group", emphasis: "starts soon" },
    meta: "Free · a new guided meditation every morning",
    button: "Join the WhatsApp group",
    steps: [
      { title: "Join the group", text: "Tap the button and join the WhatsApp group, which supports you throughout the challenge." },
      { title: "Get ready", text: "Before day 1, two short videos: getting to know each other, and tips for sitting comfortably in meditation." },
      { title: "Get the day's link", text: "Each morning I post a link to that day's practice in the group." },
      { title: "Practise", text: "A short video, a guided meditation, and small tips to carry into the rest of your day." },
    ],
  },
  email: {
    title: "Join me on the journey",
    meta: "Free · a few minutes a day",
    emailLabel: "Your email address",
    emailPlaceholder: "Your email address",
    button: "Count me in!",
    note: "One email a day, for five days. Unsubscribe any time.",
    newsletter: "I'd also like occasional updates from Itamar",
    success: "The welcome email is on its way. Check your inbox (sometimes it lands in spam).",
    failed: "Something went wrong and your sign-up wasn't sent. Please try again in a moment, or if it still doesn't work, write to me at itamar@itamareden.love.",
    steps: [
      { title: "Sign up", text: "Leave your email, and the welcome email arrives right away." },
      { title: "Get ready", text: "Before day 1, two short videos: getting to know each other, and tips for sitting comfortably in meditation." },
      { title: "Get the day's link", text: "Each morning for five days, a link to that day's practice arrives in your inbox." },
      { title: "Practise", text: "A short video, a guided meditation, and small tips to carry into the rest of your day." },
    ],
  },
  isThisYou: {
    heading: { title: "Sound", emphasis: "familiar?" },
    items: [
      "Your days are full, and there's hardly a moment that's just yours",
      "Your thoughts keep racing, even when you try to rest",
      "You used to meditate, but the practice got lost in the daily routine",
      "You'd like to start a practice, but don't know where to begin",
      "You reach for your phone in every spare moment, even when what you really wanted was a little quiet",
    ],
    text: "If you found yourself in one of these lines, **this challenge is for you.**",
  },
  note: {
    heading: { title: "In the end, meditation is", emphasis: "a matter of momentum." },
    text: [
      "Look, friends, just between us, most of you have probably heard quite a bit about meditation, and maybe even tried to practise a few times. But something still didn't click. It hasn't become part of your life yet. And that's quite natural. The beginning is the challenging part.",
      "As with many things in life, meditation asks us to create some positive movement: to start practising every day, and cross a certain threshold where it begins to feel more natural. And yes, **even fun!**",
      "That's really why I'm running this challenge. To help you start creating that movement, so that meditation doesn't stay something you know you should do, but **becomes something you really want to do.**",
    ],
    closing:
      "A daily meditation practice may be the greatest gift you can give yourself. And I say this from experience: it's truly worth it!",
  },
  takeaways: {
    kicker: "What you'll take from the challenge",
    heading: { title: "Tools", emphasis: "for everyday life" },
    text: "Discover how to bring more moments of presence into everyday life, with simple practices you can come back to long after the challenge is over.",
    items: [
      { label: "Breath", text: "Using your breath to bring more calm into everyday life" },
      { label: "Body", text: "Listening to your body and noticing what you feel and need" },
      { label: "Thoughts", text: "Making a little space from your thoughts, so not every thought runs you" },
      { label: "Movement", text: "Shaking off tension and stuckness with movement and sound, even in a minute" },
      { label: "Letting go", text: "Letting go of the struggle with what is, and meeting life with more ease" },
    ],
  },
  how: { kicker: "How it works", heading: { title: "Simple,", emphasis: "one day at a time" } },
  guide: {
    kicker: "Who's guiding",
    heading: { title: "Nice to", emphasis: "meet you" },
    text: [
      "Hi, I'm Itamar. I guide meditation, breathwork and movement, and I accompany people on a journey of empowerment and connection with themselves.",
      "My first encounter with meditation was in 2013, when my neck locked up badly. In the first days every movement hurt, and a few months went by before it fully let go. It was as if my body was saying out loud what I didn't want to hear: that I was holding a lot of tension inside.",
      "I didn't really understand what meditation was or what I was supposed to do, but I knew I needed a change, so I was willing to try. Honestly, it didn't last long. I practised a few times, but something didn't click, and it became something I did only rarely.",
      "A few years later, in 2018, I had an anxiety attack that shook me. It came out of nowhere, it was very frightening, and all I wanted was for it never to come back. And just like in 2013, life decided a change was needed, only this time it was far more fundamental.",
      "On the advice of a very dear woman who was guiding me at the time, I started practising every day. What began as 10 minutes a day became a practice that is still with me today, one that has given me so much and changed the way I see myself and the world. Today there is more quiet in my experience. Challenging thoughts still come, but they have less of a hold on me, and I know how to come back to presence.",
      "It's funny to say it now, but that anxiety attack was one of the best things that ever happened to me. What was then the most frightening thing I had ever been through became something I'm deeply grateful for.",
      "Back then I didn't understand much about meditation. I discovered the \"how\" and the \"why\" by trying things out, and I would have loved someone to guide me at the start. That's where this challenge comes from: to give you a simple, pleasant start, with guidance and a little company along the way. An invitation to begin right now, out of curiosity. It's so much more fun that way.",
    ],
    link: "My full story",
    imageAlt: "Itamar smiling",
  },
  misconceptions: {
    kicker: "Let's clear things up",
    heading: { title: "Common beliefs", emphasis: "that might hold you back" },
    items: [
      {
        myth: "You need to stop thinking",
        truth: "In meditation, there's no need to stop your thoughts. Thoughts are part of meditation: sometimes they settle and sometimes they keep running. The moment you notice you've been swept away by a thought is already a moment of awareness, and from there you can gently come back.",
      },
      {
        myth: "I'm not the meditating type",
        truth: "You don't need to be a monk or an especially calm person to meditate. Even if you're restless, curious or sceptical, you can find the meditation that suits you. Meditation can also be done in movement or through dance. As you try things out, you'll discover what works for you.",
      },
      {
        myth: "I don't have time to meditate",
        truth: "You can start with a few minutes a day. There's no need to wait for a particularly free moment; you can pick a small moment in the morning or evening and dedicate it to yourself. Over time, that moment can become something you look forward to.",
      },
      {
        myth: "If I didn't feel anything, I failed",
        truth: "In meditation there's no such thing as success or failure. Sometimes there's quiet or a special feeling, and sometimes it seems as if not much happened. There's no particular experience you need to reach. Over time, this attitude can help us meet life with more acceptance and ease.",
      },
      {
        myth: "Meditation is too spiritual for me",
        truth: "You can come to meditation out of simple curiosity: getting to know your body, noticing your thoughts and discovering what happens when you pause for a moment. You're welcome to bring your own beliefs and questions, and see for yourself what you find.",
      },
      {
        myth: "You have to sit in a certain posture",
        truth: "Comfort comes first. You can sit on a cushion, a chair, or even meditate in movement.",
      },
    ],
  },
  faq: {
    title: "Common questions",
    items: [
      { question: "What language is the challenge in?", answer: "English. All the challenge content, including the videos, guided meditations and group, is in English.", mode: "group" },
      { question: "What language is the challenge in?", answer: "English. All the challenge content, including the videos and guided meditations, is in English.", mode: "email" },
      { question: "When is the best time to practise?", answer: "Whenever suits you! Morning, evening or any other moment when you have a little time for yourself. Mornings and evenings can be especially lovely for meditation, but what matters most is finding a time that works for you." },
      { question: "What if I miss a day?", answer: "That's fine, it can happen. Simply pick up where you left off, when you're able to. Of course it's worth trying to keep up a daily rhythm, because the idea is to build momentum and bring meditation into our lives as a habit." },
      { question: "Do I need to prepare anything?", answer: "Just find a quiet corner where you can enjoy a few minutes without interruptions. It's worth having a cushion, mat or chair that's comfortable to sit on. Headphones can make the experience even better, but they're completely optional." },
      { question: "Is the challenge also for people who are experienced in meditation?", answer: "Of course! Even if you already have some meditation experience, the challenge can be a chance to discover new approaches, go deeper into the experience or get a little nudge back into practice." },
      { question: "Can I take part in the challenge without sharing in the group?", answer: "Absolutely. You can simply receive the content and practise in your own time, without sharing or replying. Each day there will be a short window for questions and sharing, and the rest of the time the group will be closed to messages. You can also mute notifications and check in whenever it suits you.", mode: "group" },
      { question: "When does each email arrive?", answer: "The welcome email arrives right after you sign up, and on each of the next five days an email arrives at 6:00 in the morning, with the link to that day's practice.", mode: "email" },
      { question: "What if unpleasant emotions come up during meditation?", answer: "That's natural and can happen. Meditation sometimes brings us face to face with emotions and sensations that aren't always pleasant to meet. If that happens, you can open your eyes, breathe, take a break and continue when you feel ready. And if you'd like to share or ask for advice, you can always write to me." },
      { question: "Is meditation suitable during a time of anxiety or crisis?", answer: "Meditation can help us deal with stress and anxiety and develop more stability and calm, but it isn't a replacement for professional care. If you're going through an emotionally challenging time, it's worth consulting a professional and checking which path is right for you at the moment." },
    ],
  },
  closing: {
    heading: { title: "Ready to", emphasis: "begin?" },
    text: "Five days, about fifteen minutes each.",
  },
  practice: {
    kicker: "5-Day Challenge",
    day: "Day",
    dayOfTotal: (day, total) => `Day ${day} of ${total}`,
    progressLabel: "Challenge progress",
    dayDone: "completed",
    dayNotDone: "not completed yet",
    dayComplete: "Day complete. Well done.",
    videoHeading: "Before we begin",
    closingVideoHeading: "Before we part",
    meditationHeading: "Today's meditation",
    forTheDayHeading: "Take the experience with you into your day",
    untilTomorrow: "Until tomorrow",
    nextNote: "Tomorrow's practice will be sent to you in the morning.",
    player: {
      play: "Play",
      pause: "Pause",
      back: "Back 10 seconds",
      forward: "Forward 10 seconds",
      seek: "Position in the meditation",
    },
  },
  welcome: {
    heading: { title: "Welcome,", emphasis: "I'm glad you're here." },
    text: [
      "Hi, and welcome to the meditation challenge!",
      "I'm so happy you're here, and that you've chosen to give yourself the time and space for this journey. Sometimes a few minutes a day can open up new possibilities and bring real change into our lives.",
      "Before we begin, take a moment to sit back and watch the two videos below. In the first we'll get to know each other a little, and in the second we'll talk about a few things that will help you approach your meditation practice.",
      "Below the videos you'll also find a few small suggestions to help you prepare for the challenge.",
      "It's so good to have you here. Let's begin",
    ],
    videos: [
      { heading: "Introduction", title: "Nice to meet you", playbackId: STAND_IN_VIDEO },
      { heading: "How to meditate", title: "Tips for sitting comfortably in meditation", playbackId: STAND_IN_VIDEO },
    ],
    prepare: {
      heading: "How to prepare for the journey",
      items: [
        {
          title: "Find your corner",
          text: [
            "Look for a quiet, pleasant place where you can take a few minutes for yourself. If you can, practise in the same place throughout the challenge. Over time it can become a familiar spot that invites you to pause and reconnect with yourself.",
          ],
        },
        {
          title: "Make yourself comfortable",
          text: [
            "You can sit on a cushion, a mat or a chair. Find a position that feels comfortable and that you can stay in for a few minutes without effort. No special posture is needed, just a place where you can feel at ease.",
          ],
        },
        {
          title: "Take a moment to set an intention",
          text: [
            "Before setting out, you might pause and ask yourself: what would I like to meet or discover on this journey? Perhaps there's something you'd like to bring into your life, or simply a wish to give yourself a little more time.",
            "**An intention has power.** It can remind us why we chose to set out, and help us return to it even on busy days. If you like, light a candle or some incense, sit with your intention for a few moments, and even write it down.",
          ],
        },
      ],
    },
    nextNote: "Your first day's practice will be sent to you in the morning.",
  },
  days: {
    "day-1-breath": {
      title: "Breath",
      text: [
        "We begin our journey with the breath, something so basic to our lives that we hardly ever stop to notice it.",
        "Today we'll use the breath as an anchor, a way to come back to this moment and be a little more present with what's happening inside us. And perhaps we'll discover that even something as simple and familiar as the breath can open a door to a different experience.",
        "Before we begin, watch the short introduction video, then find yourself a quiet corner and a position that feels comfortable. You're welcome to use headphones if you like.",
        "And when you're ready, simply give yourself a few minutes to be with your breath, with curiosity and without expectations, and see what happens when we just pause for a moment and listen.",
      ],
      video: { title: "The breath as an anchor to this moment", playbackId: STAND_IN_VIDEO },
      meditation: { title: "Breath meditation", src: STAND_IN_AUDIO },
      forTheDay: [
        "Pause once or twice during the day, take three slow breaths, and notice how it feels.",
        "Notice your breath in small moments throughout the day: before a meal, while scrolling on your phone or waiting in a queue. Does it change from one time to the next? How does it feel in different moments?",
      ],
    },
    "day-2-body-sensations": {
      title: "Body sensations",
      text: [
        "Our journey continues. Yesterday our anchor was the breath, and today we'll explore another one: the body.",
        "Our body is so much more than we usually think. It can be our compass, help us listen to what's happening inside us, and open a door to knowing ourselves more deeply and living with more freedom.",
        "Before we begin, watch the short introduction video, then find yourself a quiet corner and a position that feels comfortable. You're welcome to use headphones if you like.",
        "And when you're ready, give yourself a few minutes to turn your attention inward and listen to the sensations in your body. Put your expectations aside and come and enjoy.",
      ],
      video: { title: "The body as an inner compass", playbackId: STAND_IN_VIDEO },
      meditation: { title: "Meditation: Body sensations", src: STAND_IN_AUDIO },
      forTheDay: [
        "Pause a few times during the day and turn your attention to your body. What are you feeling right now? Which sensations can you notice?",
        "While scrolling on your phone, watching TV or just before a meal, stop for a moment and notice your body. Are there sensations you hadn't noticed before?",
        "Take a moment during the day to thank your body for everything it allows you to do. You can actually talk to it and say thank you, or simply pause for a moment and feel grateful.",
      ],
    },
    "day-3-observing-thoughts": {
      title: "Observing thoughts",
      text: [
        "We've already reached day three of our journey, and today we'll explore another part of our inner world: our thoughts.",
        "We all know those moments when our thoughts sweep us away, into stories about the past, plans for the future or all sorts of other places, and sometimes we don't even notice it's happening.",
        "Today we'll try to meet our thoughts a little differently. Instead of being carried away by them or trying to change them, we'll simply watch them with curiosity, without resistance. Like a guest who comes to visit, we can let a thought arrive, stay as long as it likes, and continue on its way.",
        "Before we begin, watch the short introduction video, then find yourself a quiet corner and a position that feels comfortable. You're welcome to use headphones if you like.",
        "And when you're ready, give yourself a few minutes to watch your thoughts, without trying to control them or change anything. **Just like sitting in a cinema, come with curiosity to see what film your mind is making for you today, and let it entertain you.**",
      ],
      video: { title: "Meeting your thoughts with curiosity", playbackId: STAND_IN_VIDEO },
      meditation: { title: "Meditation: Observing thoughts", src: STAND_IN_AUDIO },
      forTheDay: [
        "Pause once or twice during the day and simply watch the thoughts that come up. Without trying to change them or follow them, just notice what's going through your mind for a few moments.",
        "If you notice a challenging thought, try pausing for a moment, taking a breath, feeling your body and simply allowing the thought to be there, without resisting it. How does it feel when you don't try to push it away?",
        "From time to time, see if you can notice how your thoughts affect the way you feel. Does a certain thought bring up an emotion, or a sensation in your body? Simply notice the connection between them, without trying to change anything.",
      ],
    },
    "day-4-movement-meditation": {
      title: "Movement meditation",
      text: [
        "We're already more than halfway through the journey, and it's a good time to pause and thank ourselves for keeping going, and for the time we're giving ourselves to look inward. Each day we meet another small part of our inner world, and today we'll open a door to one more way of exploring it.",
        "For the past three days we've meditated sitting still, which of course has its benefits. Today we'll explore how we can stay connected to ourselves while moving. Sometimes it's after we've moved the body and made some sound that it becomes easier to sit quietly and listen inward.",
        "We'll do most of today's meditation standing, so find a spacious spot where you can move freely.",
        "Before we begin, watch the short introduction video. You're welcome to use headphones if you like.",
        "I invite you to come open to whatever wants to arise. And most importantly, come and enjoy!",
      ],
      video: { title: "Staying connected, even in movement", playbackId: STAND_IN_VIDEO },
      meditation: { title: "Movement meditation", src: STAND_IN_AUDIO },
      forTheDay: [
        "If you feel stuck, stressed, uncomfortable or any other unpleasant sensation during the day, try pausing for a moment and shaking your body for a minute. If you feel like it, you can make some sound too. Notice how you feel before and after.",
        "Once or twice during the day, take a deep breath, and as you exhale simply let out a sound and gently shake your body a little. Notice how you feel before and after.",
      ],
    },
    "day-5-letting-go": {
      title: "Letting go",
      text: [
        "We've reached the last day of the challenge, and our journey is nearing its end. Well done!",
        "Over the past four days we've explored different ways to deepen our connection with ourselves. Through the breath, the body, watching our thoughts directly and movement, we got to know the world inside us a little better.",
        "And today I'd like to invite you to explore one more thing. Something that may sound simple, but isn't always easy for us to do: **letting go**.",
        "We're used to trying to understand, plan, solve and change. Even when we do stop to meditate, sometimes we still expect something to happen: to feel different, to manage to relax, or to reach some kind of insight. As if even in these moments there's something we need to do or achieve.",
        "But what happens when we put all of that down for a moment? When we're not trying to get anywhere, not looking for a particular experience, and don't need this moment to be any different from what it is?",
        "That's exactly what we'll explore today. We'll put our expectations aside and simply let go of all effort.\nNothing needs to change. Everything can stay exactly as it is.",
        "Before we begin, watch the short introduction video, then find yourself a quiet corner and a position that feels comfortable. We'll do today's meditation sitting, and you're welcome to use headphones if you like.",
      ],
      video: { title: "Letting things simply be", playbackId: STAND_IN_VIDEO },
      meditation: { title: "Meditation: Letting go", src: STAND_IN_AUDIO },
      forTheDay: [
        {
          title: "Say yes to what's here",
          text: [
            "Once or twice during the day, pause for a moment and simply notice what you're feeling. What's alive in me right now?",
            "Then see if you're willing to let everything that's alive in you stay as it is for a few moments, without trying to change a thing. You can even say to yourself: \"I say yes to this.\" How does that feel?",
          ],
        },
        {
          title: "Let go of the need to change things",
          text: [
            "If you notice an unpleasant feeling during the day, or a situation you wish were different, perhaps while queuing at the supermarket or stuck in traffic, try pausing for a moment to see what happens when you don't rush to change it. Just for a few moments, let things be as they are. What do you discover?",
          ],
        },
        {
          title: "Be willing not to know",
          text: [
            "Notice if during the day you're trying to find an answer, solve something or work out how things will unfold. Try letting go of the need to know, even for a few moments, and simply be with what's here right now, without looking for an answer. Perhaps even leave the clock alone and don't check the time. How does it feel when you don't need to know?",
          ],
        },
      ],
    },
  },
  finale: {
    teaser: {
      kicker: "The final chapter",
      text: "A short video from me about what we went through together, and where you can go from here.",
      button: "A few closing words",
    },
    progressLabel: "End of the journey",
    heading: { title: "Closing", emphasis: "thoughts" },
    text: [
      "So that's it, we've reached the end of our challenge.",
      "I want to say well done for making it all the way here, and for choosing to give yourself this time. It's not something to take for granted.",
      "I invite you to keep the movement we've created here going, and to take it with you into everyday life, at a pace that feels right for you.",
      "To pause for a breath in the middle of a busy day. To notice a thought without being swept away by it. To move your body when you feel stuck. To discover what happens when we loosen our grip a little and simply trust.",
      "You don't need to wait for your next meditation to meet yourself. The chance to pause, listen and be a little closer to ourselves is there even in the simplest moments of the day.",
      "Slowly, step by step, and suddenly... **transformation!**",
      "So a huge thank you for joining me on this journey. I'm so glad you were here, and I hope you keep discovering, exploring and, above all, enjoying the way ❤️",
    ],
    video: { title: "Keeping the movement going", playbackId: STAND_IN_VIDEO },
    share: {
      heading: "Would you like to share your experience?",
      invite: "Your thoughts matter to me, and I'd love to hear how the journey was for you.",
      toggle: "Write to me",
      text: "Three short questions. Answer only what you feel like.",
      dayQuestion: "Which day spoke to you most?",
      takeAway: "What are you taking with you from the challenge?",
      improve: "What would you change or improve in the challenge?",
      name: "Name (optional)",
      email: "Email (optional, if you'd like me to reply)",
      button: "Send",
      close: "Not now",
      success: "Thank you so much for sharing!",
      successText: "I read every message, and if you left your details, I'll get back to you.",
      failed: "Something went wrong and your message wasn't sent. Please try again in a moment.",
    },
    continue: {
      heading: { title: "The journey", emphasis: "continues" },
      name: "Itamar Eden",
      role: "Meditation, breath and movement",
      imageAlt: "Itamar Eden",
      note: [
        "It was an honour to walk with you through these five days. Truly.",
        "If you'd like to keep going and go deeper, I'd love to meet you, one to one or in group sessions, online or in person.",
      ],
      primary: "Book a short intro call",
      secondary: "Free meditations",
    },
    socialHeading: "Stay in touch",
  },
};
