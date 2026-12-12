import { unit } from './build';

// Stage 3 (A2): past & future. Stage 4 (A2+): real conversations.
// Stage 5 (B1): opinions & stories. Bonus: any time.
// Editing rule: only APPEND sentences to a unit (ids are positional).

export const advancing = [
  unit({
    id: 'past',
    stage: 's3',
    title: 'Yesterday: the simple past',
    goal: "Say what you did, what happened, and what you didn't do.",
    grammar: `
### -l-: the finished past
| | kora | khaoa | jaoa | asha |
|---|---|---|---|---|
| ami | korlam | khelam | gelam | elam |
| tumi | korle | khele | gele | ele |
| apni | korlen | khelen | gelen | elen |
| tui | korli | kheli | geli | eli |
| o / she | korlo | khelo | gelo | elo |

**jaoa** (go) and **asha** (come) are irregular: their past stems are **gel-** and **el-**.

### "Didn't" is the present + -ni
For "didn't", Bengali takes the **present** form and adds **-ni**:
- **ami jaini**: I didn't go
- **o koreni**: he didn't do it
- **tumi khaoni?**: you didn't eat?

### Time words
**kal** (yesterday), **ager shoptahe** (last week), **gato bochhor** (last year), **aage** (before, ago): **tin bochhor aage**, three years ago.

### holo: happened, became
- **ki holo?**: what happened?
- **khub moja holo**: it was great fun
`,
    s: [
      ['What did you do yesterday?', 'tumi'],
      'I went to the market yesterday.',
      'We watched a film.',
      'She came late.',
      'I ate too much.',
      ['Did you sleep well?', 'tumi'],
      "I didn't sleep last night.",
      "I didn't go.",
      'He called me yesterday.',
      'What happened then?',
      'I saw her at the party.',
      'We met three years ago.',
      ['Did you get my message?', 'tumi'],
      'I forgot.',
      'It was really fun.',
      ['Who told you?', 'tumi'],
      'I bought a new phone.',
    ],
  }),

  unit({
    id: 'perfect',
    stage: 's3',
    title: 'Have you eaten? The perfect',
    goal: "Talk about what you've done, haven't done yet, and have ever or never done.",
    grammar: `
### -echh-: done, and it matters now
| | kora | khaoa | jaoa | asha |
|---|---|---|---|---|
| ami | korechhi | kheyechhi | gechhi | eshechhi |
| tumi | korechho | kheyechho | gechho | eshechho |
| apni | korechhen | kheyechhen | gechhen | eshechhen |
| tui | korechhish | kheyechhish | gechhish | eshechhish |
| o / she | korechhe | kheyechhe | gechhe | eshechhe |

**kheyechho?** (have you eaten?) is the Kolkata way of saying "how are you?". If you can say it, people will love it.

### Not yet: present + -ni
- **ami ekhono khaini**: I haven't eaten yet
- **o ekhono asheni**: he hasn't come yet

So **-ni** covers both "didn't" and "haven't". Context does the rest.

### Ever, never
- **tumi kokhono Darjeeling gechho?**: have you ever been to Darjeeling?
- **ami kokhono jaini**: I've never been

### For things that just happened
Kolkata speech uses this tense a lot for recent events: **ami ekhuni eshechhi**, I've just arrived.
`,
    s: [
      ['Have you eaten?', 'tumi'],
      "Yes, I've eaten.",
      "No, I haven't eaten yet.",
      ['Have you ever been to Kolkata?', 'apni'],
      "I've never eaten hilsa.",
      "She's just arrived.",
      "I've finished my work.",
      "I've lost my phone.",
      'Has he left?',
      "I've seen this film.",
      ['Have you understood?', 'tumi'],
      "I've caught a cold.",
      "I've learned a lot.",
      'The food has gone cold.',
      ["You've lost weight!", 'tumi', "every Bengali relative's favourite comment"],
      "I haven't heard that song.",
    ],
  }),

  unit({
    id: 'future',
    stage: 's3',
    title: 'Tomorrow & plans: the future',
    goal: 'Talk about plans and predictions, and make polite offers.',
    grammar: `
### -b-: will
| | kora | khaoa | jaoa | asha |
|---|---|---|---|---|
| ami | korbo | khabo | jabo | ashbo |
| tumi | korbe | khabe | jabe | ashbe |
| apni | korben | khaben | jaben | ashben |
| tui | korbi | khabi | jabi | ashbi |
| o / she | korbe | khabe | jabe | ashbe |

- **kal ki korbe?**: what will you do tomorrow?
- **ami tomake phone korbo**: I'll call you

### Won't
Just add **na**: **ami jabo na**, I won't go.

### The polite future
The future is how you offer things and ask politely:
- **cha khaben?**: will you have some tea?
- **ki neben?**: what will you have? (in shops and cafés)

### Shall I? Shall we?
- **ki korbo?**: what shall I do?
- **cholo, jai**: come on, let's go
`,
    s: [
      ['What will you do tomorrow?', 'tumi'],
      ["I'll call you tonight.", 'tumi'],
      "We'll go to Kolkata in December.",
      "I won't be late.",
      ['Will you come to the party?', 'tumi'],
      "She'll come on Sunday.",
      "I'll cook tonight.",
      ['What will you have?', 'apni', 'a waiter or shopkeeper asking'],
      ['When will you be back?', 'tumi'],
      "It'll rain tomorrow.",
      "I'll think about it.",
      ["I'll wait for you.", 'tumi'],
      "Next year I'll speak Bengali well.",
      ['Will you help me?', 'tumi'],
      "I'll be there in five minutes.",
      'What shall we do this weekend?',
    ],
  }),

  unit({
    id: 'past-habit',
    stage: 's3',
    title: 'Used to, was doing & was',
    goal: 'Describe your childhood, past habits, and what was going on at a given moment.',
    grammar: `
### -t-: used to
| | kora | khaoa | jaoa |
|---|---|---|---|
| ami | kortam | khetam | jetam |
| tumi | korte | khete | jete |
| apni | korten | kheten | jeten |
| tui | kortish | khetish | jetish |
| o / she | korto | kheto | jeto |

- **chhotobelay ami cricket kheltam**: as a child I used to play cricket
- **ami jantam na**: I didn't know (you'll use this one constantly)

### -chhil-: was doing
| ami | tumi | apni | tui | o |
|---|---|---|---|---|
| korchhilam | korchhile | korchhilen | korchhili | korchhilo |

- **tumi jokhon phone korle, ami ghumochhilam**: when you called, I was sleeping

### chhilo: was, had
This is the past of **ache**:

| ami | tumi | apni | tui | o |
|---|---|---|---|---|
| chhilam | chhile | chhilen | chhili | chhilo |

- **ami bari-te chhilam**: I was at home
- **amar ekta kukur chhilo**: I had a dog
`,
    s: [
      'When I was little, I used to play cricket.',
      'I used to live in ___.',
      'We used to go there every summer.',
      "I didn't know.",
      'I was at home.',
      ['Where were you?', 'tumi'],
      ['I was sleeping when you called.', 'tumi'],
      ['What were you doing?', 'tumi'],
      'It was raining all day.',
      'She used to be very shy.',
      'I had a dog.',
      'My grandmother used to tell stories.',
      ['We were talking about you.', 'tumi'],
      'The film was very good.',
      'There was a lot of traffic.',
      ['Were you busy?', 'apni'],
    ],
  }),

  unit({
    id: 'must',
    stage: 's3',
    title: 'Have to, need & should',
    goal: 'Say what you have to do, what you need, and what someone should do.',
    grammar: `
### Have to: amake … hobe
Obligation puts the person in the **-ke** form:
- **amake jete hobe**: I have to go (to-me to-go will-be)
- **tomake ashte hobe**: you have to come
- **amake jete holo**: I had to go

### Need: dorkar, lagbe
- **amar ekta charger dorkar**: I need a charger
- **ar kichhu lagbe?**: need anything else? (every shopkeeper's line)
- **lagbe na**: I don't need it, no thanks

### Should: uchit
- **tomar ektu ghumono uchit**: you should get some sleep
- **amar ki kora uchit?**: what should I do?

### No need
- **dorkar nei**: there's no need
- **chinta korar kichhu nei**: there's nothing to worry about
`,
    s: [
      'I have to go now.',
      'Do we have to leave early?',
      ['You have to try this.', 'tumi'],
      'I had to work late.',
      'I need a charger.',
      ['Do you need anything else?', 'apni'],
      "No, I don't need anything.",
      ['You should rest.', 'tumi'],
      'What should I do?',
      "There's no need.",
      'I have to buy a present for her mother.',
      ['We need to talk.', 'tumi'],
      ["You don't have to come.", 'tumi'],
      'I need to practise more.',
      'We should leave now.',
      ['You should call your mother.', 'tumi'],
    ],
  }),

  // ───────────── Stage 4 ─────────────

  unit({
    id: 'plans',
    stage: 's4',
    title: 'Making plans',
    goal: 'Suggest things to do, agree on a time and place, and accept or decline.',
    grammar: `
### Let's: cholo + verb
- **cholo baire jai**: let's go out
- **cholo kheye ashi**: let's go and eat
- **cholo** (tumi), **cholun** (apni), **chol** (tui)

### "How about…?": -le kemon hoy?
- **cinema dekhle kemon hoy?**: how about watching a film? (if we watch a film, how is it?)

### Saying yes and no
- **thik ache**: OK
- **darun!**: great!
- **aj hobe na**: today won't work
- **aj parbo na**: I can't today
- **onno din?**: another day?

### Meeting up
**dekha kora** means to meet: **kokhon dekha korbo?**, when shall we meet?
`,
    s: [
      ['Shall we go out tonight?', 'tumi'],
      "Let's go to a restaurant.",
      'How about watching a film?',
      ['When shall we meet?', 'tumi'],
      ['Where shall we meet?', 'tumi'],
      "I'm free tomorrow evening.",
      "I can't today. How about tomorrow?",
      'Sounds great!',
      "Let's meet at seven.",
      "I'll book a table.",
      ['Shall I pick you up?', 'tumi'],
      'Who else is coming?',
      "Let's stay at home today.",
      "Let's do something fun this weekend.",
      'Sorry, something came up.',
      ["Message me when you're ready.", 'tumi'],
    ],
  }),

  unit({
    id: 'her-family',
    stage: 's4',
    title: 'Meeting her family',
    goal: 'Be a polite, charming guest: greet elders, compliment the food, and leave the Bengali way.',
    grammar: `
### apni all the way
With her parents, aunts, uncles and older relatives, use **apni**: verbs ending in **-en / -n**, requests ending in **-un / -n**, and **apnar** for "your". When you talk *about* them, say **uni**, never **o**.

### What to call them
Ask her. Many Kolkata families are happy with **kaku / kakima** (uncle / aunty). Some prefer **mesho / mashima**, and close families may even say **baba / ma**.

### Be ready for these
- **pronam**: touching an elder's feet when you arrive and at festivals. They bless you in return.
- **ashi tahole**: "I'll be off then" (literally "I'll come then"). Never just say "I'm going".
- You'll be fed far too much. Refuse once, then give in: **achha, ektu**, OK, just a little.
- **apnader** is "your" for the whole family: **apnader bari khub shundor**, your home is lovely.
`,
    s: [
      ['Hello, aunty.', null, 'ask her what to call her mother'],
      ['How is your health?', 'apni'],
      ["It's lovely to meet you.", 'apni'],
      ['Your home is beautiful.', 'apnara'],
      ['The food is wonderful. You cook so well.', 'apni'],
      ["No thank you, I'm full.", 'apni'],
      'OK, just a little.',
      ['Can I help?', 'apni'],
      ["I'm learning Bengali for all of you.", 'apnara'],
      ['Please forgive my Bengali.', 'apni'],
      "I'll be off then.",
      "I'll come again.",
      ['Please come and visit us.', 'apnara'],
      'Happy birthday!',
      ['Please bless me.', 'apni', 'said with pronam'],
      ['Your daughter talks about you a lot.', 'apni'],
      'Where should I sit?',
    ],
  }),

  unit({
    id: 'phone',
    stage: 's4',
    title: 'Phone calls & messages',
    goal: 'Answer the phone, handle bad lines, and talk about messages.',
    grammar: `
### Answering
- **hyalo?**: hello? (only on the phone)
- **ke bolchhen?**: who's speaking? (who is saying?)
- **ami ___ bolchhi**: this is ___ (I ___ am saying)

### English + kora, again
Phone life runs on English nouns plus **kora**: **phone kora**, **message kora**, **video call kora**, **reply kora**, **forward kora**.

### karon: because
- **dhorte parini, karon meeting-e chhilam**: I couldn't pick up because I was in a meeting
`,
    s: [
      ["Hello, who's speaking?", 'apni'],
      ['Can I speak to ___?', 'apni'],
      ["I can't hear you.", 'tumi'],
      'The signal is bad.',
      ["I'll call you back later.", 'tumi'],
      ["Call me when you're free.", 'tumi'],
      ['Did you see my message?', 'tumi'],
      ["Why didn't you reply?", 'tumi'],
      'My phone was on silent.',
      "I'm in a meeting, I'll call later.",
      ['Send me the photo.', 'tumi'],
      'My battery is about to die.',
      "I'm on my way.",
      ['Speak a bit louder.', 'tumi'],
      ['OK, bye, talk later.', 'tumi'],
    ],
  }),

  unit({
    id: 'if-when',
    stage: 's4',
    title: 'If & when',
    goal: 'Talk about conditions, possibilities, and what happens before and after.',
    grammar: `
### -le: "if" or "when" (the easy way)
Add **-le** to the stem. It never changes for the person:
**korle** (if … do), **khele** (if … eat), **gele** (if … go), **ele** (if … come), **hole** (if … is)
- **brishti hole amra bari-te thakbo**: if it rains, we'll stay home
- **tumi ele bhalo hobe**: it'll be nice if you come
- **Kolkata gele**: when (you) go to Kolkata

### jodi … tahole: if … then
- **jodi tumi chao, tahole jabo**: if you want, (then) we'll go

### jokhon … tokhon: when … then
- **jokhon ami chhoto chhilam, tokhon …**: when I was small, (then) …

### Imagining: would
Use the **-tam** (used to) form on both sides:
- **jodi jantam, tomake boltam**: if I'd known, I'd have told you

### Before and after
- **jaoar aage**: before going
- **khaoar pore**: after eating
`,
    s: [
      "If it rains, we'll stay home.",
      ['If you want, we can go tomorrow.', 'tumi'],
      ["If I have time, I'll call you.", 'tumi'],
      "When I go to Kolkata, I'll eat lots of sweets.",
      ['Tell me if you need anything.', 'tumi'],
      ["If you're tired, go to sleep.", 'tumi'],
      ["If I'd known, I would have told you.", 'tumi'],
      ['Wash your hands before eating.', 'tumi'],
      "After dinner, let's go for a walk.",
      ['What will you do if you get the job?', 'tumi'],
      "If it's not spicy, I'll eat it.",
      ['Call me before you leave.', 'tumi'],
      ["If you don't understand, ask me.", 'tumi'],
      ['It would be great if you came.', 'tumi'],
      'When she laughs, everyone laughs.',
      ["Whenever I see you, I'm happy.", 'tumi'],
    ],
  }),

  unit({
    id: 'linking',
    stage: 's4',
    title: 'Linking ideas',
    goal: 'Join short sentences into longer ones with and, but, because, so and then.',
    grammar: `
### Joining words
| | |
|---|---|
| ar, ebong | and |
| kintu | but |
| ba, othoba | or |
| karon | because |
| tai | so |
| tarpor | then, after that |
| jodio | although |
| tobuo | even so |
| shudhu | only |

### Small endings with big jobs
- **-o** means also, too: **amio**, me too; **ajo**, today too
- **-i** means exactly, only (emphasis): **ekhuni**, right now; **amii**, I myself

### -e: "having done"
Instead of saying "and then", Bengali chains actions with the **-e** form: **kheye** (having eaten), **giye** (having gone), **kore** (having done), **dekhe** (having seen).
- **bari giye phone korbo**: I'll call when I get home (home having-gone call will-do)
- **kheye jao**: eat before you go. Every Bengali mother says it.
`,
    s: [
      'Me too.',
      "I want to go, but I'm tired.",
      ['Tea or coffee?', 'tumi'],
      "I'm late because of the traffic.",
      'It was raining, so we stayed home.',
      'First we ate, then we watched a film.',
      ["I'll call you when I get home.", 'tumi'],
      "It's expensive, but it's worth it.",
      'Only a little.',
      'I like her family, and they like me.',
      "I tried, but I couldn't.",
      ['Eat before you go.', 'tumi'],
      "I'll do it right now.",
      "I understand, but I can't speak well.",
      "Even so, I'll come.",
      'He left without saying anything.',
    ],
  }),

  unit({
    id: 'love',
    stage: 's4',
    title: 'Love & us',
    goal: 'Say how you feel about her, make up after a disagreement, and be sweet in Bengali.',
    grammar: `
### Saying how you feel
- **ami tomake bhalobashi**: I love you
- **tomake miss korchhi**: I miss you
- **tomar kotha bhabchhilam**: I was thinking about you

### Particles that change the mood
- **na** at the end pleads or teases: **bolo na!**, oh go on, tell me!
- **to** adds "come on / after all": **ami to achi**, I'm here, aren't I?
- **sona** ("gold") is a classic term of endearment

### Making up
- **sorry, amar bhul hoye gechhe**: sorry, my mistake
- **rag korechho?**: are you angry (with me)?
- **rag koro na**: don't be angry
`,
    s: [
      ['I love you so much.', 'tumi'],
      ['I miss you.', 'tumi'],
      ['I was thinking about you.', 'tumi'],
      ['You look beautiful today.', 'tumi'],
      ["I'm so lucky to have you.", 'tumi'],
      ['Are you angry with me?', 'tumi'],
      'Sorry, it was my mistake.',
      ["Please don't be angry.", 'tumi'],
      ["I'm proud of you.", 'tumi'],
      ['Go on, tell me!', 'tumi'],
      ['You make me so happy.', 'tumi'],
      ['What would I do without you?', 'tumi'],
      ['Sleep well.', 'tumi'],
      ['Have you eaten, darling?', 'tumi'],
      ["I'll always be with you.", 'tumi'],
      ["You're crazy!", 'tumi', 'affectionately'],
    ],
  }),

  // ───────────── Stage 5 ─────────────

  unit({
    id: 'opinions',
    stage: 's5',
    title: 'Opinions',
    goal: 'Say what you think, ask for opinions, and agree or disagree politely.',
    grammar: `
### "To me it seems"
- **amar mone hoy**: I think (in my mind it becomes)
- **tomar ki mone hoy?**: what do you think?
- **amar mone hoy na**: I don't think so
- **amar mone holo**: I felt, I thought (at the time)

### je: that
- **amar mone hoy je o deri korbe**: I think (that) she'll be late

**je** is often dropped in speech, just like English "that".

### Agreeing and disagreeing
- **thik bolechho**: you're right (you've said it right)
- **ami ekmot**: I agree
- **ami ekmot noi**: I don't agree
- **hote pare**: maybe, could be
- **nishchoi**: of course
- **shotti bolte**: honestly, to tell the truth
`,
    s: [
      'I think so.',
      ['What do you think?', 'tumi'],
      "I don't think so.",
      ["You're right.", 'tumi'],
      'I agree.',
      "I don't agree.",
      'Maybe.',
      'Of course!',
      'In my opinion, the film was boring.',
      "I think she'll be late.",
      'It depends.',
      "I'm not sure.",
      "That's a good idea.",
      "Honestly, I didn't like it.",
      ['Why do you think that?', 'tumi'],
      "It doesn't matter.",
    ],
  }),

  unit({
    id: 'comparing',
    stage: 's5',
    title: 'Comparing',
    goal: 'Compare people, places and things, and pick the best.',
    grammar: `
### More than: -er cheye, -er theke
Put **-er cheye** (or **-er theke**) after the thing you're comparing with. The adjective itself doesn't change:
- **Kolkata London-er cheye gorom**: Kolkata is hotter than London (Kolkata London-than hot)
- Add **beshi** (more) or **kom** (less) when you need to: **eta otar cheye beshi bhalo**

### The most: shobcheye
- **shobcheye bhalo**: the best (than-all good)
- **shobcheye boro**: the biggest

### Like, same, different
- **tomar moto**: like you
- **ek-i**: the same
- **alada**: different
`,
    s: [
      'Kolkata is hotter than London.',
      'This one is better.',
      'I like fish more than chicken.',
      "She's older than me.",
      ['Your sister is taller than you.', 'tumi'],
      'This is the best sweet shop in Kolkata.',
      'Which one is cheaper?',
      "It's the same.",
      "It's different.",
      ["You're just like your mother!", 'tumi'],
      'Today is less hot than yesterday.',
      'The metro is faster than a taxi.',
      'Who is the eldest?',
      "This is the most beautiful place I've ever seen.",
      'I speak Bengali better now.',
      'Nothing beats home cooking.',
    ],
  }),

  unit({
    id: 'storytelling',
    stage: 's5',
    title: 'Telling a story',
    goal: 'Tell a story about something that happened, with a beginning, middle and end.',
    grammar: `
### Sequencing words
**prothome** (first), **tarpor** (then), **tokhon** (at that point), **hothat** (suddenly), **sheshe** (in the end), **shei jonno** (that's why), **jai hok** (anyway).

### Chain actions with -e
- **ami uthe, chan kore, beriye porlam**: I got up, had a shower and left (I having-got-up, having-bathed, set-off)

### Compound verbs: completely, suddenly
A second verb (**jaoa**, **pora**, **fela**) adds a sense of completion or suddenness:
- **pore gelam**: I fell over
- **bhule gelam**: I completely forgot
- **ghumiye porlam**: I fell asleep
- **kheye fellam**: I ate it all up

### The storyteller's present
For drama, people often switch to the present tense in the middle of a story: **tarpor o bole…**, so then she says…
`,
    s: [
      'Let me tell you what happened.',
      'First we went to the market.',
      'Then suddenly it started raining.',
      "We didn't have an umbrella.",
      'So we ran into a café.',
      'There we met an old friend.',
      'In the end, we got home very late.',
      'I got up, had a shower and left.',
      'I was so tired, I fell asleep straight away.',
      'I fell over in the street.',
      ['Guess what happened!', 'tumi'],
      'It was the best day.',
      ['And then what happened?', 'tumi'],
      "That's why I was late.",
      ["You won't believe it.", 'tumi'],
      'Anyway…',
    ],
  }),

  unit({
    id: 'reported',
    stage: 's5',
    title: 'What people said',
    goal: 'Pass on what someone said or asked, and share news and gossip.',
    grammar: `
### "Said that": bollo (je) …
- **o bollo je o ashbe**: she said (that) she'd come

Bengali often just quotes directly: **o bollo, "ami ashbo"**, she said "I'll come". Unlike English, the tense stays as it was spoken.

### "Asked whether": ki na
- **ma jiggesh korlo tumi ashbe ki na**: Mum asked whether you're coming (or not)

### "Tell someone to": -te bolo
- **oke ashte bolo**: tell him to come
- **amake opekkha korte bollo**: he told me to wait

### "Apparently": naki
- **o naki biye korchhe!**: apparently he's getting married!
`,
    s: [
      'She said she would come.',
      'He told me to wait.',
      ['What did she say?', 'tumi'],
      ['Tell him to call me.', 'tumi'],
      ["Mum asked if you're coming.", 'tumi'],
      "I heard it's going to rain.",
      "Apparently he's getting married!",
      'They said the shop is closed.',
      ['I told you so!', 'tumi'],
      ['Ask her what she wants.', 'tumi'],
      "He asked me where I'm from.",
      ['Did you tell her?', 'tumi'],
      ["I'll tell her you said hello.", 'tumi'],
      'She told me not to worry.',
      'Who said that?',
      "I didn't say that!",
    ],
  }),

  // ───────────── Bonus topics ─────────────

  unit({
    id: 'puja',
    stage: 'bonus',
    title: 'Durga Puja & festivals',
    goal: 'Join in at Puja, give festival greetings, and talk about the celebrations.',
    grammar: `
### Festival words
- **pujo**: puja, as Kolkata says it. "Durga Pujo" is *the* festival.
- **pandal**: the temporary temples built all over the city
- **thakur dekha**: pandal-hopping (literally "seeing the gods")
- **anjali**: the morning flower offering
- **dhak**: the big drums
- **Bijoya**: the last day. Elders get **pronam**; friends get hugs and sweets. **shubho Bijoya!**
- **Poila Boishakh**: Bengali New Year. **shubho noboborsho!**
- **Eid Mubarak**, **shubho Dipaboli**, **Merry Christmas**: Kolkata celebrates them all
`,
    s: [
      'Happy Durga Puja!',
      ['Shall we go pandal-hopping tonight?', 'tumi'],
      'Which pandal is the best this year?',
      "There's a huge crowd.",
      "I'm wearing a new kurta.",
      ['Did you do anjali this morning?', 'tumi'],
      ['Happy Bijoya!', null, 'to elders, with pronam'],
      'Happy Bengali New Year!',
      'The lights are beautiful.',
      "Let's eat at the stalls.",
      'Puja is my favourite time of year.',
      ['Will you come to Kolkata for Puja?', 'tumi'],
      'I love the sound of the dhak.',
      'What do people eat during Puja?',
    ],
  }),

  unit({
    id: 'food-plus',
    stage: 'bonus',
    title: 'Bengali food & sweets',
    goal: 'Know your phuchka from your sandesh, and talk about Bengali food like a local.',
    grammar: `
### What to order
| | |
|---|---|
| machher jhol | light fish curry |
| ilish, chingri | hilsa, prawns |
| kosha mangsho | slow-cooked spicy mutton |
| luchi | puffed fried bread |
| aloo posto | potatoes with poppy seeds |
| shukto | bitter-sweet mixed vegetables |
| bhaat, dal | rice, lentils |
| mishti doi | sweet set yoghurt |
| roshogolla, sandesh | the two famous sweets |
| phuchka | Kolkata's pani puri |
| jhalmuri | spicy puffed rice |
| kathi roll | the original wrap |

A traditional meal comes in order: **shukto** (bitter) → **dal** → **bhaja** (fried things) → fish or meat → **chutney** → **mishti** (sweets).

### Eating with your hand
Bengalis eat rice and fish with the right hand. Picking out fish bones (**kanta bachha**) is a skill everyone will want to watch you try.
`,
    s: [
      "Let's have phuchka!",
      ['Make it extra spicy.', null, 'to the phuchka seller'],
      'Kolkata biryani has potato in it.',
      'Which is better, roshogolla or sandesh?',
      'Hilsa has a lot of bones.',
      'I want to learn to cook fish curry.',
      ['Can you teach me to make this?', 'apni'],
      'I love mishti doi.',
      'Two egg rolls, please.',
      'This is too sweet for me.',
      "Let's go out for biryani tonight.",
      'I eat with my hand now!',
      "I can't take the bones out.",
      ["What's your favourite food?", 'tumi'],
    ],
  }),

  unit({
    id: 'media',
    stage: 'bonus',
    title: 'Football, films & music',
    goal: 'Chat about matches, films and songs.',
    grammar: `
### Talking about sport
- **khela**: a game, a match. **khela dekha**: to watch a match.
- **jitlam!**, **harlam**: we won! we lost
- Kolkata football: **Mohun Bagan** vs **East Bengal** is the derby that divides families

### Films and songs
- **gaan**: song. **gaan gaoa**: to sing.
- **Rabindrasangeet**: Tagore's songs, which everyone knows
- **Satyajit Ray**: the city's great film director
- **line-tar mane ki?**: what does that line mean?
`,
    s: [
      ['Who do you support, Mohun Bagan or East Bengal?', 'tumi'],
      ['Did you watch the match?', 'tumi'],
      'We won!',
      'What a goal!',
      ['Shall we watch a Bengali film tonight?', 'tumi'],
      "I don't understand without subtitles.",
      ['Sing me a song.', 'tumi'],
      ["Who's your favourite singer?", 'tumi'],
      'I love this song.',
      'What does this line mean?',
      ['Have you seen any Satyajit Ray films?', 'tumi'],
      ['Turn up the volume.', 'tumi'],
      'Cricket is like a religion here.',
      "Let's go to the cinema.",
    ],
  }),

  unit({
    id: 'slang',
    stage: 'bonus',
    title: 'Slang & banter (tui)',
    goal: 'Banter with her friends in casual Kolkata Bengali.',
    grammar: `
### tui verb endings
| | present | past | future | command |
|---|---|---|---|---|
| kora | korish | korli | korbi | kor |
| jaoa | jash | geli | jabi | ja |
| asha | ashish | eli | ashbi | aay |

- **ki korchhish?**: what are you up to?
- **kothay geli?**: where did you go?

### Kolkata words
| | |
|---|---|
| ki re! | hey! (to a friend) |
| dhur! | ugh, whatever |
| byas | that's it, enough |
| fatafati | awesome |
| lyadh | laziness (very Kolkata) |
| adda | a long, aimless chat with friends (a Kolkata institution) |
| chap nish na | don't stress (don't take the pressure) |
| pagol naki? | are you mad? |
| ekdom | totally |

Ask her before you try any rude words. Things that sound funny can land badly.
`,
    s: [
      ["Hey, what's up?", 'tui'],
      ['Where have you been?', 'tui'],
      ['Come here!', 'tui'],
      ['Are you mad?', 'tui'],
      ["Don't stress.", 'tui'],
      'Ugh, forget it!',
      "That's awesome!",
      "I'm feeling so lazy today.",
      "Let's have an adda this evening.",
      ['Stop joking.', 'tui'],
      ['What are you saying!', 'tui', 'surprised'],
      'Totally!',
      ['Shut up!', 'tui', 'friendly'],
      "That's it, enough.",
    ],
  }),

  unit({
    id: 'emergency',
    stage: 'bonus',
    title: 'Health & emergencies',
    goal: 'Get help, explain a health problem, and deal with lost or stolen things.',
    grammar: `
### Key words
**daktar** (doctor), **hashpatal** (hospital), **oshudh** (medicine), **jor** (fever), **byatha** (pain), **police**, **bipod** (danger, emergency).
- **bachao!**: help! (save me!)
- **ekhane byatha korchhe**: it hurts here
- **amar ___-e allergy ache**: I'm allergic to ___

In an emergency, use **apni** with everyone and keep it simple: short sentences get understood.
`,
    s: [
      'Help!',
      ['Call a doctor!', 'apni'],
      ["Where's the nearest hospital?", 'apni'],
      'I need medicine.',
      "I'm allergic to nuts.",
      "I've lost my wallet.",
      'Someone has stolen my phone.',
      ['Please call the police.', 'apni'],
      'I have a fever.',
      'It hurts here.',
      ['Is there a pharmacy near here?', 'apni'],
      "I don't feel well, I need to sit down.",
      ['Be careful!', 'tumi'],
      "It's an emergency.",
    ],
  }),

  unit({
    id: 'weather',
    stage: 'bonus',
    title: 'Weather & small talk',
    goal: 'Make small talk about the weather, the traffic and how everyone is.',
    grammar: `
### Weather words
**gorom** (hot), **thanda** (cold), **brishti** (rain), **rod** (sunshine), **megh** (clouds), **jhor** (storm), **gumot** (humid and stuffy, Kolkata's favourite complaint).

Seasons: **grishmo** (summer), **borsha** (monsoon), **shorot** (autumn, Puja time), **sheet** (winter), **boshonto** (spring).

### Small talk starters
- the weather: **ki gorom!**, it's so hot!
- the traffic: **ki jam!**, what a jam!
- the family: **barir shobai kemon ache?**, how is everyone at home?
- **onek din por dekha!**: long time no see!
`,
    s: [
      "It's so hot today!",
      "It's really humid.",
      'Will it rain today?',
      'I love the monsoon.',
      "It's a bit cold this evening.",
      'The weather is lovely today.',
      'What terrible traffic!',
      ['How is everyone at home?', 'apni'],
      ['How was your day?', 'tumi'],
      ['What are you up to these days?', 'apni'],
      ['Long time no see!', 'tumi'],
      'Winter in Kolkata is the best.',
      ['Take an umbrella.', 'tumi'],
      ['Where did you go on holiday?', 'apni'],
    ],
  }),
];
