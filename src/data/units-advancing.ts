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
      ['What did you do yesterday?', 'kal ki korle?', 'tumi'],
      ['I went to the market yesterday.', 'ami kal bajare gelam.'],
      ['We watched a film.', 'amra ekta cinema dekhlam.'],
      ['She came late.', 'o deri kore elo.'],
      ['I ate too much.', 'ami beshi kheye fellam.'],
      ['Did you sleep well?', 'bhalo ghum holo?', 'tumi'],
      ["I didn't sleep last night.", 'kal raate ami ghumoini.'],
      ["I didn't go.", 'ami jaini.'],
      ['He called me yesterday.', 'o kal amake phone korlo.'],
      ['What happened then?', 'tarpor ki holo?'],
      ['I saw her at the party.', 'ami oke party-te dekhlam.'],
      ['We met three years ago.', 'amader tin bochhor aage alap holo.'],
      ['Did you get my message?', 'amar message pele?', 'tumi'],
      ['I forgot.', 'ami bhule gelam.'],
      ['It was really fun.', 'khub moja holo.'],
      ['Who told you?', 'tomake ke bollo?', 'tumi'],
      ['I bought a new phone.', 'ami ekta notun phone kinlam.'],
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
      ['Have you eaten?', 'kheyechho?', 'tumi'],
      ["Yes, I've eaten.", 'hya, kheyechhi.'],
      ["No, I haven't eaten yet.", 'na, ami ekhono khaini.'],
      ['Have you ever been to Kolkata?', 'apni ki kokhono kolkata gechhen?', 'apni'],
      ["I've never eaten hilsa.", 'ami kokhono ilish khaini.'],
      ["She's just arrived.", 'o ekhuni eshechhe.'],
      ["I've finished my work.", 'ami amar kaj shesh korechhi.'],
      ["I've lost my phone.", 'ami phone-ta hariye phelechhi.'],
      ['Has he left?', 'o ki chole gechhe?'],
      ["I've seen this film.", 'ami ei cinema-ta dekhechhi.'],
      ['Have you understood?', 'bujhechho?', 'tumi'],
      ["I've caught a cold.", 'amar thanda legechhe.'],
      ["I've learned a lot.", 'ami onek kichhu shikhechhi.'],
      ['The food has gone cold.', 'khabar thanda hoye gechhe.'],
      ["You've lost weight!", 'tumi roga hoye gechho!', 'tumi', "every Bengali relative's favourite comment"],
      ["I haven't heard that song.", 'ami oi gaan-ta shunini.'],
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
      ['What will you do tomorrow?', 'kal ki korbe?', 'tumi'],
      ["I'll call you tonight.", 'ami aaj raate tomake phone korbo.', 'tumi'],
      ["We'll go to Kolkata in December.", 'amra december-e kolkata jabo.'],
      ["I won't be late.", 'ami deri korbo na.'],
      ['Will you come to the party?', 'tumi party-te ashbe?', 'tumi'],
      ["She'll come on Sunday.", 'o robibar ashbe.'],
      ["I'll cook tonight.", 'aaj raate ami ranna korbo.'],
      ['What will you have?', 'ki neben?', 'apni', 'a waiter or shopkeeper asking'],
      ['When will you be back?', 'tumi kokhon phirbe?', 'tumi'],
      ["It'll rain tomorrow.", 'kal brishti hobe.'],
      ["I'll think about it.", 'ami bhebe dekhbo.'],
      ["I'll wait for you.", 'ami tomar jonno opekkha korbo.', 'tumi'],
      ["Next year I'll speak Bengali well.", 'shamner bochhor ami bhalo bangla bolbo.'],
      ['Will you help me?', 'tumi amake shahajyo korbe?', 'tumi'],
      ["I'll be there in five minutes.", 'ami panch minute-e pouchhe jabo.'],
      ['What shall we do this weekend?', 'ei weekend-e amra ki korbo?'],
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
      ['When I was little, I used to play cricket.', 'chhotobelay ami cricket kheltam.'],
      ['I used to live in ___.', 'ami ___-e thaktam.'],
      ['We used to go there every summer.', 'amra protyek gorome okhane jetam.'],
      ["I didn't know.", 'ami jantam na.'],
      ['I was at home.', 'ami bari-te chhilam.'],
      ['Where were you?', 'tumi kothay chhile?', 'tumi'],
      ['I was sleeping when you called.', 'tumi jokhon phone korle, ami ghumochhilam.', 'tumi'],
      ['What were you doing?', 'tumi ki korchhile?', 'tumi'],
      ['It was raining all day.', 'shara din brishti porchhilo.'],
      ['She used to be very shy.', 'o khub lajuk chhilo.'],
      ['I had a dog.', 'amar ekta kukur chhilo.'],
      ['My grandmother used to tell stories.', 'amar dida golpo bolten.'],
      ['We were talking about you.', 'amra tomar kotha bolchhilam.', 'tumi'],
      ['The film was very good.', 'cinema-ta khub bhalo chhilo.'],
      ['There was a lot of traffic.', 'rastay khub jam chhilo.'],
      ['Were you busy?', 'apni ki byasto chhilen?', 'apni'],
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
      ['I have to go now.', 'amake ekhon jete hobe.'],
      ['Do we have to leave early?', 'amader ki taratari berote hobe?'],
      ['You have to try this.', 'tomake eta try korte hobe.', 'tumi'],
      ['I had to work late.', 'amake deri obdhi kaj korte holo.'],
      ['I need a charger.', 'amar ekta charger lagbe.'],
      ['Do you need anything else?', 'apnar ar kichhu lagbe?', 'apni'],
      ["No, I don't need anything.", 'na, amar kichhu lagbe na.'],
      ['You should rest.', 'tomar bishram neoa uchit.', 'tumi'],
      ['What should I do?', 'ami ki korbo?'],
      ["There's no need.", 'dorkar nei.'],
      ['I have to buy a present for her mother.', 'amake or mayer jonno ekta present kinte hobe.'],
      ['We need to talk.', 'amader kotha bolte hobe.', 'tumi'],
      ["You don't have to come.", 'tomake ashte hobe na.', 'tumi'],
      ['I need to practise more.', 'amake aro practice korte hobe.'],
      ['We should leave now.', 'amader ekhon beriye pora uchit.'],
      ['You should call your mother.', 'tomar ma-ke phone kora uchit.', 'tumi'],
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
      ['Shall we go out tonight?', 'aaj raate baire jabe?', 'tumi'],
      ["Let's go to a restaurant.", 'cholo, ekta restaurant-e jai.'],
      ['How about watching a film?', 'cinema dekhle kemon hoy?'],
      ['When shall we meet?', 'kokhon dekha korbo?', 'tumi'],
      ['Where shall we meet?', 'kothay dekha korbo?', 'tumi'],
      ["I'm free tomorrow evening.", 'kal shondhe-belay ami free achi.'],
      ["I can't today. How about tomorrow?", 'aaj parbo na. kal hole kemon hoy?'],
      ['Sounds great!', 'darun hobe!'],
      ["Let's meet at seven.", 'cholo, shat-tay dekha kori.'],
      ["I'll book a table.", 'ami ekta table book kore rakhbo.'],
      ['Shall I pick you up?', 'ami ese tomake niye jabo?', 'tumi'],
      ['Who else is coming?', 'ar ke ke ashchhe?'],
      ["Let's stay at home today.", 'cholo, aaj bari-tei thaki.'],
      ["Let's do something fun this weekend.", 'ei weekend-e cholo moja kichhu kori.'],
      ['Sorry, something came up.', 'sorry, ekta kaj pore gechhe.'],
      ["Message me when you're ready.", 'redi hole amake message koro.', 'tumi'],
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
      ['Hello, aunty.', 'nomoshkar, kakima.', null, 'ask her what to call her mother'],
      ['How is your health?', 'apnar shorir kemon ache?', 'apni'],
      ["It's lovely to meet you.", 'apnar shonge dekha hoye khub bhalo laglo.', 'apni'],
      ['Your home is beautiful.', 'apnader bari khub shundor.', 'apnara'],
      ['The food is wonderful. You cook so well.', 'khabar darun hoyechhe. apni khub bhalo ranna koren.', 'apni'],
      ["No thank you, I'm full.", 'na, ar na, amar pet bhore gechhe.', 'apni'],
      ['OK, just a little.', 'achha, ektu-khani.'],
      ['Can I help?', 'ami ki kichhu shahajyo korte pari?', 'apni'],
      ["I'm learning Bengali for all of you.", 'ami apnader shobar jonno bangla shikhchhi.', 'apnara'],
      ['Please forgive my Bengali.', 'amar bhanga bhanga bangla-r jonno kichhu mone korben na.', 'apni'],
      ["I'll be off then.", 'ashi tahole.'],
      ["I'll come again.", 'abar ashbo.'],
      ['Please come and visit us.', 'amader bari-te ashben kintu.', 'apnara'],
      ['Happy birthday!', 'shubho jonmodin!'],
      ['Please bless me.', 'ashirbad korben.', 'apni', 'said with pronam'],
      ['Your daughter talks about you a lot.', 'apnar meye apnar kotha khub bole.', 'apni'],
      ['Where should I sit?', 'ami kothay boshbo?'],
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
      ["Hello, who's speaking?", 'hyalo, ke bolchhen?', 'apni'],
      ['Can I speak to ___?', '___-er shonge ektu kotha bolte pari?', 'apni'],
      ["I can't hear you.", 'tomar kotha shunte pachhi na.', 'tumi'],
      ['The signal is bad.', 'network-ta kharap.'],
      ["I'll call you back later.", 'ami pore tomake phone korchhi.', 'tumi'],
      ["Call me when you're free.", 'free hole amake phone koro.', 'tumi'],
      ['Did you see my message?', 'amar message-ta dekhechho?', 'tumi'],
      ["Why didn't you reply?", 'reply korle na keno?', 'tumi'],
      ['My phone was on silent.', 'amar phone silent-e chhilo.'],
      ["I'm in a meeting, I'll call later.", 'ami meeting-e achi, pore phone korchhi.'],
      ['Send me the photo.', 'chhobi-ta amake pathiye dao.', 'tumi'],
      ['My battery is about to die.', 'amar phone-er charge prai shesh.'],
      ["I'm on my way.", 'ami rastay achi.'],
      ['Speak a bit louder.', 'ektu jore bolo.', 'tumi'],
      ['OK, bye, talk later.', 'thik ache, bye, pore kotha hobe.', 'tumi'],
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
      ["If it rains, we'll stay home.", 'brishti hole amra bari-te thakbo.'],
      ['If you want, we can go tomorrow.', 'tumi chaile amra kal jete pari.', 'tumi'],
      ["If I have time, I'll call you.", 'shomoy pele tomake phone korbo.', 'tumi'],
      ["When I go to Kolkata, I'll eat lots of sweets.", 'kolkata gele ami onek mishti khabo.'],
      ['Tell me if you need anything.', 'kichhu lagle amake bolo.', 'tumi'],
      ["If you're tired, go to sleep.", 'klanto hole ghumiye poro.', 'tumi'],
      ["If I'd known, I would have told you.", 'jodi jantam, tomake boltam.', 'tumi'],
      ['Wash your hands before eating.', 'khaoar aage haat dhuye nao.', 'tumi'],
      ["After dinner, let's go for a walk.", 'raater khabar-er pore cholo ektu hente ashi.'],
      ['What will you do if you get the job?', 'chakri-ta pele tumi ki korbe?', 'tumi'],
      ["If it's not spicy, I'll eat it.", 'jhal na hole ami khabo.'],
      ['Call me before you leave.', 'beronor aage amake phone koro.', 'tumi'],
      ["If you don't understand, ask me.", 'na bujhle amake jiggesh koro.', 'tumi'],
      ['It would be great if you came.', 'tumi ele khub bhalo hobe.', 'tumi'],
      ['When she laughs, everyone laughs.', 'o hashle shobai hashe.'],
      ["Whenever I see you, I'm happy.", 'tomake dekhlei amar mon bhalo hoye jay.', 'tumi'],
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
      ['Me too.', 'amio.'],
      ["I want to go, but I'm tired.", 'ami jete chai, kintu ami klanto.'],
      ['Tea or coffee?', 'cha na coffee?', 'tumi'],
      ["I'm late because of the traffic.", 'jam-er jonno amar deri hoye gelo.'],
      ['It was raining, so we stayed home.', 'brishti porchhilo, tai amra bari-te thaklam.'],
      ['First we ate, then we watched a film.', 'prothome amra khelam, tarpor ekta cinema dekhlam.'],
      ["I'll call you when I get home.", 'bari giye tomake phone korbo.', 'tumi'],
      ["It's expensive, but it's worth it.", 'dami, kintu poysha ushul.'],
      ['Only a little.', 'shudhu ektu.'],
      ['I like her family, and they like me.', 'or barir lokder amar bhalo lage, ar oder-o amake bhalo lage.'],
      ["I tried, but I couldn't.", 'ami cheshta korlam, kintu parlam na.'],
      ['Eat before you go.', 'jaoar aage kheye jao.', 'tumi'],
      ["I'll do it right now.", 'ami ekhuni korchhi.'],
      ["I understand, but I can't speak well.", 'ami bujhi, kintu bhalo bolte pari na.'],
      ["Even so, I'll come.", 'tobuo ami ashbo.'],
      ['He left without saying anything.', 'o kichhu na bole chole gelo.'],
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
      ['I love you so much.', 'ami tomake khub bhalobashi.', 'tumi'],
      ['I miss you.', 'tomake miss korchhi.', 'tumi'],
      ['I was thinking about you.', 'tomar kotha bhabchhilam.', 'tumi'],
      ['You look beautiful today.', 'aaj tomake khub shundor lagchhe.', 'tumi'],
      ["I'm so lucky to have you.", 'tomake peye ami khub bhagyoban.', 'tumi'],
      ['Are you angry with me?', 'tumi ki amar opor rag korechho?', 'tumi'],
      ['Sorry, it was my mistake.', 'sorry, amar bhul hoye gechhe.'],
      ["Please don't be angry.", 'lokkhiti, rag koro na.', 'tumi'],
      ["I'm proud of you.", 'tomake niye amar khub gorbo hoy.', 'tumi'],
      ['Go on, tell me!', 'bolo na!', 'tumi'],
      ['You make me so happy.', 'tumi amake khub khushi rakho.', 'tumi'],
      ['What would I do without you?', 'tumi na thakle ami ki kortam?', 'tumi'],
      ['Sleep well.', 'bhalo kore ghumio.', 'tumi'],
      ['Have you eaten, darling?', 'kheyechho, sona?', 'tumi'],
      ["I'll always be with you.", 'ami shob shomoy tomar pashe thakbo.', 'tumi'],
      ["You're crazy!", 'tumi ekta pagol!', 'tumi', 'affectionately'],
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
      ['I think so.', 'amar to tai mone hoy.'],
      ['What do you think?', 'tomar ki mone hoy?', 'tumi'],
      ["I don't think so.", 'amar mone hoy na.'],
      ["You're right.", 'thik bolechho.', 'tumi'],
      ['I agree.', 'ami ekmot.'],
      ["I don't agree.", 'ami ekmot noi.'],
      ['Maybe.', 'hoyto.'],
      ['Of course!', 'nishchoi!'],
      ['In my opinion, the film was boring.', 'amar mote cinema-ta boring chhilo.'],
      ["I think she'll be late.", 'amar mone hoy o deri korbe.'],
      ['It depends.', 'depend kore.'],
      ["I'm not sure.", 'ami shiur na.'],
      ["That's a good idea.", 'bhalo idea.'],
      ["Honestly, I didn't like it.", 'shotti bolte, amar bhalo lageni.'],
      ['Why do you think that?', 'tomar keno emon mone hochhe?', 'tumi'],
      ["It doesn't matter.", 'kichhu jay ashe na.'],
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
      ['Kolkata is hotter than London.', 'kolkata london-er cheye gorom.'],
      ['This one is better.', 'eta beshi bhalo.'],
      ['I like fish more than chicken.', 'amar chicken-er cheye maachh beshi bhalo lage.'],
      ["She's older than me.", 'o amar cheye boro.'],
      ['Your sister is taller than you.', 'tomar bon tomar cheye lomba.', 'tumi'],
      ['This is the best sweet shop in Kolkata.', 'eta kolkatar shobcheye bhalo mishtir dokan.'],
      ['Which one is cheaper?', 'kon-ta shosta?'],
      ["It's the same.", 'ek-i rokom.'],
      ["It's different.", 'alada.'],
      ["You're just like your mother!", 'tumi ekdom tomar mayer moto!', 'tumi'],
      ['Today is less hot than yesterday.', 'aaj kal-er cheye kom gorom.'],
      ['The metro is faster than a taxi.', 'metro taxi-r cheye taratari jay.'],
      ['Who is the eldest?', 'shobcheye boro ke?'],
      ["This is the most beautiful place I've ever seen.", 'eta amar dekha shobcheye shundor jayga.'],
      ['I speak Bengali better now.', 'ami ekhon aro bhalo bangla boli.'],
      ['Nothing beats home cooking.', 'barir rannar kono tulona hoy na.'],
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
      ['Let me tell you what happened.', 'shono, ki holo bolchhi.'],
      ['First we went to the market.', 'prothome amra bajare gelam.'],
      ['Then suddenly it started raining.', 'tarpor hothat brishti shuru holo.'],
      ["We didn't have an umbrella.", 'amader kachhe chhata chhilo na.'],
      ['So we ran into a café.', 'tai amra doure ekta cafe-te dhuke porlam.'],
      ['There we met an old friend.', 'okhane ekjon purono bondhur shonge dekha holo.'],
      ['In the end, we got home very late.', 'sheshe amra onek raate bari phirlam.'],
      ['I got up, had a shower and left.', 'ami uthe, chan kore, beriye porlam.'],
      ['I was so tired, I fell asleep straight away.', 'ami eto klanto chhilam je shonge shonge ghumiye porlam.'],
      ['I fell over in the street.', 'ami rastay pore gelam.'],
      ['Guess what happened!', 'andaj koro to ki hoyechhe!', 'tumi'],
      ['It was the best day.', 'shobcheye bhalo din chhilo.'],
      ['And then what happened?', 'tarpor ki holo?', 'tumi'],
      ["That's why I was late.", 'shei jonno amar deri holo.'],
      ["You won't believe it.", 'tumi bishwash korbe na.', 'tumi'],
      ['Anyway…', 'jai hok…'],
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
      ['She said she would come.', 'o bollo je o ashbe.'],
      ['He told me to wait.', 'o amake opekkha korte bollo.'],
      ['What did she say?', 'o ki bollo?', 'tumi'],
      ['Tell him to call me.', 'oke amake phone korte bolo.', 'tumi'],
      ["Mum asked if you're coming.", 'ma jiggesh korlo tumi ashbe ki na.', 'tumi'],
      ["I heard it's going to rain.", 'shunlam brishti hobe.'],
      ["Apparently he's getting married!", 'o naki biye korchhe!'],
      ['They said the shop is closed.', 'ora bollo dokan bondho.'],
      ['I told you so!', 'bolechhilam na?', 'tumi'],
      ['Ask her what she wants.', 'oke jiggesh koro o ki chay.', 'tumi'],
      ["He asked me where I'm from.", 'o amake jiggesh korlo ami kotha theke eshechhi.'],
      ['Did you tell her?', 'tumi oke bolechho?', 'tumi'],
      ["I'll tell her you said hello.", 'oke bolbo tumi khobor niyechho.', 'tumi'],
      ['She told me not to worry.', 'o amake chinta korte mana korlo.'],
      ['Who said that?', 'eta ke bollo?'],
      ["I didn't say that!", 'ami eta bolini!'],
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
      ['Happy Durga Puja!', 'shubho sharodiya!'],
      ['Shall we go pandal-hopping tonight?', 'aaj raate thakur dekhte jabe?', 'tumi'],
      ['Which pandal is the best this year?', 'ei bochhor kon pandal-ta shobcheye bhalo?'],
      ["There's a huge crowd.", 'prochondo bhir.'],
      ["I'm wearing a new kurta.", 'ami ekta notun panjabi porechhi.'],
      ['Did you do anjali this morning?', 'aaj shokale anjali diyechho?', 'tumi'],
      ['Happy Bijoya!', 'shubho bijoya!', null, 'to elders, with pronam'],
      ['Happy Bengali New Year!', 'shubho noboborsho!'],
      ['The lights are beautiful.', 'alo-gulo khub shundor.'],
      ["Let's eat at the stalls.", 'cholo, stall theke kichhu khai.'],
      ['Puja is my favourite time of year.', 'pujo amar bochhorer shobcheye priyo shomoy.'],
      ['Will you come to Kolkata for Puja?', 'tumi pujo-y kolkata ashbe?', 'tumi'],
      ['I love the sound of the dhak.', 'dhak-er awaj amar khub bhalo lage.'],
      ['What do people eat during Puja?', 'pujo-te lokjon ki khay?'],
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
      ["Let's have phuchka!", 'cholo, phuchka khai!'],
      ['Make it extra spicy.', 'ektu beshi jhal diye din.', null, 'to the phuchka seller'],
      ['Kolkata biryani has potato in it.', 'kolkatar biryani-te alu thake.'],
      ['Which is better, roshogolla or sandesh?', 'roshogolla na shondesh, kon-ta beshi bhalo?'],
      ['Hilsa has a lot of bones.', 'ilish maachh-e onek kanta.'],
      ['I want to learn to cook fish curry.', 'ami maachher jhol ranna korte shikhte chai.'],
      ['Can you teach me to make this?', 'apni amake eta banano shikhiye deben?', 'apni'],
      ['I love mishti doi.', 'amar mishti doi khub bhalo lage.'],
      ['Two egg rolls, please.', 'duto egg roll din.'],
      ['This is too sweet for me.', 'eta amar jonno beshi mishti.'],
      ["Let's go out for biryani tonight.", 'cholo, aaj raate baire biryani khete jai.'],
      ['I eat with my hand now!', 'ami ekhon haat diye khai!'],
      ["I can't take the bones out.", 'ami kanta bachhte pari na.'],
      ["What's your favourite food?", 'tomar priyo khabar ki?', 'tumi'],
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
      ['Who do you support, Mohun Bagan or East Bengal?', 'tumi mohun bagan na east bengal?', 'tumi'],
      ['Did you watch the match?', 'khela-ta dekhechho?', 'tumi'],
      ['We won!', 'amra jitlam!'],
      ['What a goal!', 'ki goal!'],
      ['Shall we watch a Bengali film tonight?', 'aaj raate ekta bangla cinema dekhbe?', 'tumi'],
      ["I don't understand without subtitles.", 'subtitle chhara bujhte pari na.'],
      ['Sing me a song.', 'amake ekta gaan shonao.', 'tumi'],
      ["Who's your favourite singer?", 'tomar priyo shilpi ke?', 'tumi'],
      ['I love this song.', 'ei gaan-ta amar khub bhalo lage.'],
      ['What does this line mean?', 'ei line-tar mane ki?'],
      ['Have you seen any Satyajit Ray films?', 'tumi satyajit ray-er kono cinema dekhechho?', 'tumi'],
      ['Turn up the volume.', 'awaj-ta barao.', 'tumi'],
      ['Cricket is like a religion here.', 'ekhane cricket ekta dhormo-r moto.'],
      ["Let's go to the cinema.", 'cholo, hall-e cinema dekhte jai.'],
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
      ["Hey, what's up?", 'ki re, ki khobor?', 'tui'],
      ['Where have you been?', 'kothay chhili?', 'tui'],
      ['Come here!', 'ekhane ay!', 'tui'],
      ['Are you mad?', 'tui ki pagol?', 'tui'],
      ["Don't stress.", 'tension nish na.', 'tui'],
      ['Ugh, forget it!', 'dhur, chhar to!'],
      ["That's awesome!", 'darun!'],
      ["I'm feeling so lazy today.", 'aaj khub lyad lagchhe.'],
      ["Let's have an adda this evening.", 'cholo, aaj shondhe-belay adda mari.'],
      ['Stop joking.', 'yarki marish na.', 'tui'],
      ['What are you saying!', 'ki bolchhish!', 'tui', 'surprised'],
      ['Totally!', 'ekdom!'],
      ['Shut up!', 'chup kor!', 'tui', 'friendly'],
      ["That's it, enough.", 'byash, onek hoyechhe.'],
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
      ['Help!', 'bachao!'],
      ['Call a doctor!', 'daktar dakun!', 'apni'],
      ["Where's the nearest hospital?", 'shobcheye kachher hashpatal kothay?', 'apni'],
      ['I need medicine.', 'amar oshudh lagbe.'],
      ["I'm allergic to nuts.", 'amar badam-e allergy ache.'],
      ["I've lost my wallet.", 'amar manibyag hariye gechhe.'],
      ['Someone has stolen my phone.', 'keu amar phone churi korechhe.'],
      ['Please call the police.', 'police dakun.', 'apni'],
      ['I have a fever.', 'amar jor hoyechhe.'],
      ['It hurts here.', 'ekhane byatha korchhe.'],
      ['Is there a pharmacy near here?', 'kachhakachhi kono oshudher dokan ache?', 'apni'],
      ["I don't feel well, I need to sit down.", 'amar shorir bhalo lagchhe na, ektu boshte hobe.'],
      ['Be careful!', 'shabdhane theko!', 'tumi'],
      ["It's an emergency.", 'eta emergency.'],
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
      ["It's so hot today!", 'aaj ki gorom!'],
      ["It's really humid.", 'khub gumot lagchhe.'],
      ['Will it rain today?', 'aaj ki brishti hobe?'],
      ['I love the monsoon.', 'amar borsha khub bhalo lage.'],
      ["It's a bit cold this evening.", 'aaj shondhe-belay ektu thanda.'],
      ['The weather is lovely today.', 'aaj abohawa khub shundor.'],
      ['What terrible traffic!', 'ki jam!'],
      ['How is everyone at home?', 'barir shobai kemon ache?', 'apni'],
      ['How was your day?', 'tomar din kemon katlo?', 'tumi'],
      ['What are you up to these days?', 'aajkal ki korchhen?', 'apni'],
      ['Long time no see!', 'onek din por dekha!', 'tumi'],
      ['Winter in Kolkata is the best.', 'kolkatar sheet shobcheye bhalo.'],
      ['Take an umbrella.', 'chhata-ta niye jao.', 'tumi'],
      ['Where did you go on holiday?', 'apni chhutite kothay gechhilen?', 'apni'],
    ],
  }),
];
