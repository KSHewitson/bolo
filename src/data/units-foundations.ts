import { unit } from './build';

// Stage 1 (A1): first steps and the building blocks.
// Stage 2 (A1+): everyday life.
//
// Editing rule: only APPEND sentences to a unit. Ids are positional (unit-1, unit-2, ...) and
// recordings are linked to them, so reordering or deleting would mislabel recordings.

export const foundations = [
  unit({
    id: 'hello',
    stage: 's1',
    title: 'Hello & how are you',
    goal: 'Greet people, ask how they are, and say thanks and goodbye.',
    grammar: `
### Saying hello
- **nomoshkar**: polite hello and goodbye, said with hands together. Use it with elders and strangers.
- **assalamu alaikum**: the greeting among Bengali Muslims.
- With friends, people usually skip "hello" and ask **ki khobor?** ("what's the news?").

### How are you?
The verb ending changes with who "you" is. This is the most important idea in Bengali, and you meet it straight away:

| talking to… | "How are you?" |
|---|---|
| her, friends (**tumi**) | kemon acho? |
| elders, strangers (**apni**) | kemon achen? |
| close friends (**tui**) | kemon achish? |

Reply: **bhalo achi**, "I'm well" (literally "well am"). Then **tumi?** or **apni?**, "and you?"

### Thanks, please and goodbye
- **dhonnobad** means thank you, but it sounds formal. Among family a smile or **thik ache** ("OK") is normal, and over-thanking can feel distant.
- There's no everyday word for "please". Politeness comes from the **apni** verb endings and the softener **ektu** ("a little").
- For goodbye, Bengalis say **ashi**, literally "I'm coming", because saying "I'm going" feels unlucky. Reply **esho** (tumi) or **ashun** (apni).
`,
    s: [
      ['Hello (polite).', null, 'to an elder or stranger, with hands together'],
      ['How are you?', 'tumi'],
      ['How are you?', 'apni'],
      "I'm fine.",
      ["I'm fine, and you?", 'tumi'],
      "I'm very well.",
      'So-so.',
      ["What's new?", 'tumi', "the casual 'what's up?'"],
      'Thank you.',
      "It's OK. / No problem.",
      'Sorry.',
      'Yes.',
      'No.',
      ['OK, see you later.', 'tumi'],
      ["Goodbye (I'll be off).", null, "the Bengali way: 'I'll come'"],
      'Good night.',
      ['Nice to meet you.', 'apni'],
    ],
  }),

  unit({
    id: 'about-me',
    stage: 's1',
    title: 'About me',
    goal: 'Say your name, where you are from and what you do, and ask other people.',
    grammar: `
### No "am / is / are"
In simple statements Bengali leaves out the verb "to be":
- **ami Sam**: I (am) Sam
- **o amar bondhu**: he/she (is) my friend
- **eta bhalo**: this (is) good

### The verb goes last
English goes subject–verb–object. Bengali goes subject–object–**verb**:
- **ami bangla shikhchhi**: I Bengali am-learning (I'm learning Bengali)

If you remember one rule, make it this one.

### My, your
| | | my / your |
|---|---|---|
| I | ami | amar |
| you (familiar) | tumi | tomar |
| you (polite) | apni | apnar |
| you (intimate) | tui | tor |
| he / she | o | or |

- **amar naam Sam**: my name (is) Sam
- **tomar naam ki?**: your name (is) what?

The question word sits where the answer would go.

### From, in
Bengali uses *post*positions, which come after the word:
- **London theke**: from London
- **Kolkata-y**, **London-e**: in Kolkata, in London
`,
    s: [
      'My name is ___.',
      ["What's your name?", 'tumi'],
      ["What's your name?", 'apni'],
      "I'm from ___.",
      ['Where are you from?', 'apni'],
      'I live in ___.',
      "I'm a ___ (your job).",
      "I'm learning Bengali.",
      'I speak a little Bengali.',
      'My girlfriend is from Kolkata.',
      ["She's my girlfriend.", null, 'introducing her to someone'],
      "He's my friend.",
      "I'm ___ years old.",
      ['How old are you?', 'tumi'],
      'I like Bengali food.',
      ['And you?', 'apni'],
    ],
  }),

  unit({
    id: 'learning',
    stage: 's1',
    title: 'Phrases for our lessons',
    goal: 'Ask for help in Bengali, so your lessons can happen more and more in Bengali.',
    grammar: `
### Use these every lesson
The fastest way to learn is to ask your questions *in Bengali*. Use these from now on:
- **bujhlam na**: I didn't understand
- **abar bolo**: say it again
- **aste aste bolo**: say it slowly
- **___ mane ki?**: what does ___ mean?
- **bangla-y ___ ke ki bole?**: what do you call ___ in Bengali?
- **thik ache?**: is that right?

### Two kinds of "know"
- **jana**: to know a fact. **ami jani na**, I don't know.
- **chena**: to know a person or place. **ami oke chini**, I know him/her.

### Asking her to do things: the tumi form
To tell someone close to you to do something, use the bare **tumi** form: **bolo** (say), **shono** (listen), **dekho** (look), **lekho** (write). Adding **na** at the end makes it coaxing: **bolo na!**, "go on, tell me!"
`,
    s: [
      "I don't understand.",
      ['Please say it again.', 'tumi'],
      ['Please say it slowly.', 'tumi'],
      'What does ___ mean?',
      'How do you say ___ in Bengali?',
      'Is this right?',
      ['Please correct me.', 'tumi'],
      "I don't know.",
      'I forgot the word.',
      ['Write it down for me.', 'tumi'],
      "Is it 'tumi' or 'apni' here?",
      ['Test me.', 'tumi'],
      "That's hard to pronounce.",
      ['Speak to me in Bengali.', 'tumi'],
      "I'm getting better!",
    ],
  }),

  unit({
    id: 'this-that',
    stage: 's1',
    title: 'This & that',
    goal: 'Point at things, ask what they are, and say whose they are.',
    grammar: `
### This and that
| | |
|---|---|
| **eta** | this (thing) |
| **ota** | that (thing over there) |
| **sheta** | that (the one we mentioned) |
| **ekhane / okhane** | here / there |

- **eta ki?**: what's this?
- **eta cha**: this (is) tea

### -ta means "the"
Bengali has no separate word for "the". It adds **-ta** to the noun instead:
- **boi**: a book, books → **boi-ta**: the book
- **ekta boi**: a book ("one-ta book")

**-ti** does the same job but sounds softer and more formal (**meye-ti**, the girl). For plurals, add **-gulo** for things and **-ra** for people: **boi-gulo**, the books; **chhele-ra**, the boys.

### "Is not": noy
To say "X is not Y", use **noy** (for he/she/it):
- **eta amar noy**: this isn't mine

**na** is the general "no", and the "not" that goes with verbs.

### Whose: -r, -er
Add **-r** after a vowel and **-er** after a consonant:
- **ma-r**: mum's
- **Rahul-er**: Rahul's
- **kar?**: whose?
- **amar**, **tomar**: mine, yours (the same words as my, your)
`,
    s: [
      'What is this?',
      'This is tea.',
      "What's that?",
      "That's my phone.",
      ['Is this yours?', 'tumi'],
      "Yes, it's mine.",
      "No, it isn't mine.",
      'Whose bag is this?',
      "It's my mother's.",
      'The tea is hot.',
      'This book is very good.',
      "What's this called in Bengali?",
      'I want this one.',
      'Not this one, that one.',
      ['Here, take it.', 'tumi'],
      'Where is it?',
    ],
  }),

  unit({
    id: 'pronouns',
    stage: 's1',
    title: 'I, you, he, she, we, they',
    goal: 'Use every pronoun, the "my / me" forms and "am not", and choose between tumi, apni and tui.',
    grammar: `
### All the pronouns
| | familiar | polite | intimate |
|---|---|---|---|
| I | ami | | |
| we | amra | | |
| you | tumi | apni | tui |
| you all | tomra | apnara | tora |
| he / she (here) | e | ini | |
| he / she (away) | o, she | uni, tini | |
| they | ora, tara | onara | |

**There's no gender.** **o** means he *or* she. You choose a pronoun by **respect** (**uni** for parents and elders) and by **distance** (**e / ini** for this person here, **o / uni** for that person).

### Me, my
| | my | me / to me |
|---|---|---|
| ami | amar | amake |
| tumi | tomar | tomake |
| apni | apnar | apnake |
| tui | tor | toke |
| o | or | oke |
| uni | onar | onake |
| amra | amader | amader(ke) |
| ora | oder | oder(ke) |

- **ami tomake bhalobashi**: I love you (I you-to love)
- **amake dao**: give (it) to me

### "Am not" with people
| ami | tumi | apni | tui | o |
|---|---|---|---|---|
| noi | nao | non | nosh | noy |

- **ami Bangali noi**: I'm not Bengali

### Choosing tui
**tui** is for very close friends, younger siblings and teasing. It's rude with a stranger, and **apni** with your girlfriend sounds cold. When in doubt, use **tumi** with people your age and **apni** with anyone older.
`,
    s: [
      "I'm tired.",
      "We're friends.",
      ["He's her father.", null, 'polite: use uni'],
      "They're her parents.",
      ["You're very kind.", 'tumi'],
      ["You're very kind.", 'apni'],
      "I'm not Bengali.",
      "He isn't my brother, he's my friend.",
      ['This is for you.', 'tumi'],
      ['Give it to me.', 'tumi'],
      ['I like you.', 'tumi'],
      'I know her.',
      'Their house is big.',
      'Our flat is small.',
      ['Tell me.', 'tumi'],
      ['Is she your sister?', 'tumi'],
    ],
  }),

  unit({
    id: 'have',
    stage: 's1',
    title: 'Have, there is & family',
    goal: "Say what you have and don't have, what's there and where people are, and name family members.",
    grammar: `
### ache: there is, I have
Bengali says "to me there is" for "I have":
- **amar ekta bhai ache**: I have a brother (my one brother is)
- **tomar ki shomoy ache?**: do you have time?

### nei: there isn't, I don't have
- **amar gari nei**: I don't have a car
- **ekhane keu nei**: there's nobody here

### ache also means "is" (somewhere, or in a state)
- **ma bari-te ache**: Mum is at home
- **ami bhalo achi**: I'm well

The ending changes with the person:
| ami | tumi | apni | tui | o | uni |
|---|---|---|---|---|---|
| achi | acho | achen | achish | ache | achen |

### Family
| | |
|---|---|
| ma / baba | mum / dad |
| dada / didi | older brother / sister |
| bhai / bon | younger brother / sister |
| dadu / dida | mum's father / mother |
| thakurda / thakuma | dad's father / mother |
| mama / mashi | mum's brother / sister |
| kaku / pishi | dad's younger brother / dad's sister |
| jethu | dad's older brother |

The family words are precise: every aunt and uncle has a different title depending on whose side they're on.
`,
    s: [
      'I have a brother and a sister.',
      ['Do you have any brothers or sisters?', 'apni'],
      "I don't have a car.",
      ['Do you have time?', 'tumi'],
      "I don't have time now.",
      'Is there any water?',
      "There's no water.",
      ['Is your mother at home?', 'tumi'],
      "Dad isn't at home.",
      "There's a problem.",
      ['Is there a toilet here?', 'apni'],
      'I have a question.',
      ['Do you have change?', 'apni', 'small money'],
      'Her family is very big.',
      'Is everything OK?',
      "There's lots of food.",
    ],
  }),

  unit({
    id: 'present',
    stage: 's1',
    title: 'Doing things: the present',
    goal: "Say what you do and don't do, and ask what other people do, with your first verbs.",
    grammar: `
### Stem + ending
Every verb is a stem plus an ending that shows who is doing it.

| | kora (do) | khaoa (eat) | jaoa (go) |
|---|---|---|---|
| ami | kori | khai | jai |
| tumi | koro | khao | jao |
| apni | koren | khan | jan |
| tui | korish | khash | jash |
| o / she | kore | khay | jay |
| uni | koren | khan | jan |

The pattern is **-i** (I), **-o** (tumi), **-en / -n** (apni, uni), **-ish / -sh** (tui) and **-e / -y** (he/she).

Plurals borrow these forms: **amra** (we) takes the ami form, **tomra** the tumi form, **ora** the o form.

### Verb last, and "na" after it
- **ami maachh khai**: I eat fish
- **ami mangsho khai na**: I don't eat meat

### Yes/no questions: add ki
- **tumi ki maachh khao?**: do you eat fish?

Or just let your voice rise at the end: **maachh khao?**

### You "eat" drinks
Bengali uses **khaoa** for drinks too: **cha khai**, I drink tea; **jol khao**, drink some water.

### The vowel shift
Some verbs change their first vowel: **ami bujhi** but **tumi bojho** (understand), **ami likhi** but **tumi lekho** (write), **ami shuni** but **tumi shono** (listen). Your ear will learn this before your head does.

### Shortcut: English + kora
You can turn almost any English verb into Bengali by adding **kora**: **try kori**, **enjoy korchhi**, **miss kori**. Everyone in Kolkata does it.
`,
    s: [
      'I eat fish.',
      "I don't eat meat.",
      ['Do you eat fish?', 'tumi'],
      'I drink tea every morning.',
      'She drinks coffee.',
      ['Do you speak English?', 'apni'],
      'I understand a little.',
      ['What do you do (for work)?', 'apni'],
      'I work in an office.',
      ['Where do you live?', 'tumi'],
      'She works at a hospital.',
      'I watch Bengali films.',
      'I listen to Bengali songs.',
      ['Do you know this song?', 'tumi'],
      'My mother cooks very well.',
      ['What do you eat for breakfast?', 'tumi'],
    ],
  }),

  unit({
    id: 'now',
    stage: 's1',
    title: 'Right now: -chhi',
    goal: "Say what you're doing right now and what's about to happen.",
    grammar: `
### -chh-: happening now
Put **-chh-** between the stem and the ending:

| | kora | khaoa | jaoa |
|---|---|---|---|
| ami | korchhi | khachhi | jachhi |
| tumi | korchho | khachho | jachho |
| apni | korchhen | khachhen | jachhen |
| tui | korchhish | khachhish | jachhish |
| o / she | korchhe | khachhe | jachhe |

- **ki korchho?**: what are you doing?
- **ami ranna korchhi**: I'm cooking

### It can also mean the near future
As in English, it can mean something planned:
- **ami ashchhi**: I'm coming (on my way)
- **kal jachhi**: I'm going tomorrow

### Feelings right now
Bengali often uses this tense where English uses the simple present:
- **tomake miss korchhi**: I miss you
- **bujhte parchhi na**: I can't understand (right now)
`,
    s: [
      ['What are you doing?', 'tumi'],
      "I'm cooking.",
      "I'm watching TV.",
      "She's sleeping.",
      ['Where are you going?', 'tumi'],
      "I'm going home.",
      ["I'm coming!", null, 'called out from another room'],
      "It's raining.",
      ['Are you listening?', 'tumi'],
      "I'm reading a book.",
      'What are they saying?',
      ["We're waiting for you.", 'tumi'],
      'Dad is working.',
      ['Why are you laughing?', 'tumi'],
      "I'm not doing anything.",
      'The food is getting cold.',
    ],
  }),

  unit({
    id: 'questions',
    stage: 's1',
    title: 'Questions',
    goal: 'Ask who, what, where, when, why, how and how much, and understand the answers.',
    grammar: `
### Question words
| | |
|---|---|
| ki | what (and the yes/no marker) |
| ke | who |
| kothay | where |
| kokhon | when |
| keno | why |
| kemon | how (what's it like?) |
| kibhabe | how (in what way?) |
| koto | how much |
| koyta | how many, what time |
| kon | which |
| kar | whose |

### Put it where the answer goes
- **tumi kothay jachho?**: you where going?
- **ami bari jachhi**: I home going

### Tags: na? and to
- **tumi ashbe, na?**: you'll come, won't you?
- **to** adds "of course / you know": **tumi to jano**, you know that, of course

### Kolkata greetings are questions
People say hello with **kheyechho?** (have you eaten?) or **kothay jachho?** (where are you off to?). They aren't being nosy; that's just how people greet each other.
`,
    s: [
      'Who is that?',
      "That's her brother.",
      ['Where is the bathroom?', 'apni'],
      'When is the party?',
      "How's the food?",
      ['How much is this?', 'apni'],
      'How many people are coming?',
      ['Which one do you want?', 'tumi'],
      'Whose phone is ringing?',
      ['What do you want?', 'tumi'],
      ['Where is your house?', 'apni'],
      'How do I get to the station?',
      'Why not?',
      'What happened?',
      ['How long have you lived in Kolkata?', 'apni'],
      'Really?',
    ],
  }),

  unit({
    id: 'want-like-can',
    stage: 's1',
    title: 'Want, like & can',
    goal: "Say what you want, like and can do, and make and accept offers.",
    grammar: `
### chai: want
- **ami cha chai**: I want tea

To want to *do* something, use the verb's **-te** form plus **chai**:
- **ami khete chai**: I want to eat

| verb | -te form |
|---|---|
| kora (do) | korte |
| khaoa (eat) | khete |
| jaoa (go) | jete |
| asha (come) | ashte |
| dekha (see) | dekhte |
| shekha (learn) | shikhte |

### "I like" is "to me it feels good"
- **amar bhalo lage**: I like it (to-me good feels)
- **amar maachh bhalo lage**: I like fish
- **bhalo lage na**: I don't like it
- **khub bhalo lage**: I really like it

The person doing the liking takes **-r** (amar, tomar). You'll meet this "to me…" pattern again for hunger, feelings and needs.

### parbo: can
- **ami ranna korte pari**: I can cook
- **ami shatar kaatte pari na**: I can't swim
- The endings are the usual ones: **pari, paro, paren, parish, pare**

### Offering: use the future
Bengalis offer things by asking "will you…?": **cha khabe?**, will you have tea? It sounds warmer than "do you want…?".
`,
    s: [
      'I want water.',
      'I want to eat something.',
      ['Would you like some tea?', 'tumi', "Bengalis ask 'will you drink?'"],
      'I want to learn Bengali.',
      'I like fish.',
      "I don't like spicy food.",
      ['What do you like?', 'tumi'],
      'I really like Kolkata.',
      ['Can you speak slowly?', 'apni'],
      'I can cook.',
      "I can't swim.",
      ['Can I sit here?', 'apni'],
      "I can't understand.",
      'I want to go to Kolkata.',
      ['Do you like this song?', 'tumi'],
      "I don't want to go.",
      ["I'd like to meet your parents.", 'tumi'],
    ],
  }),

  unit({
    id: 'numbers',
    stage: 's1',
    title: 'Numbers, money & shopping',
    goal: 'Count, ask prices, buy things and bargain in a Kolkata market.',
    grammar: `
### 1 to 10
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|
| ek | dui | tin | char | panch | chhoy | shat | aat | noy | dosh |

Some bigger numbers: **kuri** (20), **tirish** (30), **chollish** (40), **ponchash** (50), **eksho** (100), **dusho** (200), **panchsho** (500), **hajar** (1000). Every number from 1 to 100 is a little irregular, so learn them gradually, starting with prices.

### Counting things
Before a noun, numbers take **-ta** (or **-to / -te**):
- **ekta**, **duto**, **tinte**, **charte**, **panchta**
- **duto cha**: two teas

### Money
- **taka**: rupees (in speech)
- **koto?**, **koto holo?**: how much? what does it come to?
- **eksho taka**: 100 rupees

### Bargaining
- **beshi**: too much, more. **kom**: less.
- **ektu kom korun**: make it a bit less
- **thik ache, din**: OK, I'll take it (OK, give it to me)
`,
    s: [
      'One, two, three, four, five.',
      'Six, seven, eight, nine, ten.',
      ['How much is it altogether?', 'apni'],
      ['Two teas, please.', 'apni'],
      "It's fifty rupees.",
      "That's too expensive.",
      ['Please make it a bit cheaper.', 'apni'],
      "I'll give you two hundred rupees.",
      "I'll take this one.",
      ['Do you have a smaller one?', 'apni'],
      "I'm just looking.",
      ['Can I pay by UPI?', 'apni'],
      ['Give me one kilo of fish.', 'apni'],
      ['Keep the change.', 'apni'],
      ["What's your phone number?", 'tumi'],
    ],
  }),

  // ───────────── Stage 2 ─────────────

  unit({
    id: 'places',
    stage: 's2',
    title: 'Where things are',
    goal: 'Say where things and people are, and give and follow simple directions.',
    grammar: `
### In, at: -e, -te, -y
Location is a suffix stuck onto the place:
- **bari-te**: at home
- **ghor-e**: in the room
- **Kolkata-y**: in Kolkata
- **office-e**: at the office

### Postpositions
These come *after* the noun, and the noun takes **-r / -er**:

| | |
|---|---|
| upore | on, above |
| niche | under, below |
| bhetore | inside |
| baire | outside |
| pashe | next to |
| shamne | in front of |
| pichhone | behind |
| kachhe | near |

- **tebil-er upore**: on the table
- **amar pashe**: next to me

### Directions
**dan dike** (to the right), **bam dike** (to the left), **shoja** (straight on), **kachhe** (near), **dure** (far), **ekhane** (here), **okhane** (there).
`,
    s: [
      'Where are my keys?',
      "They're on the table.",
      'The phone is in my bag.',
      'The cat is under the bed.',
      ['Sit next to me.', 'tumi'],
      ['Is it near here?', 'apni'],
      "It's very far.",
      ['Turn left.', 'apni'],
      ['Go straight, then turn right.', 'apni'],
      'The shop is in front of the station.',
      "I'm at home.",
      "She's in Kolkata now.",
      ['Wait outside.', 'tumi'],
      ['Please come inside.', 'apni'],
      ["Where's the nearest metro station?", 'apni'],
      "It's behind the house.",
    ],
  }),

  unit({
    id: 'transport',
    stage: 's2',
    title: 'Getting around Kolkata',
    goal: 'Take taxis, autos, buses and the metro, and tell people what to do.',
    grammar: `
### Telling people what to do
| | tumi | apni | tui |
|---|---|---|---|
| do | koro | korun | kor |
| go | jao | jan | ja |
| come | esho | ashun | aay |
| give | dao | din | de |
| sit | bosho | boshun | bosh |
| stop | thamo | thamun | tham |
| wait | darao | daran | dara |

With taxi drivers, shopkeepers and strangers, use the **apni** form (ending in **-un / -n**). Add **ektu** to soften it: **ektu daran**, please wait a moment.

### Getting a taxi
In Kolkata you ask *before* you get in, using the polite future: **Park Street jaben?**, will you go to Park Street?

### Don't
- **jeo na** (tumi): don't go
- **jaben na** (apni): don't go
`,
    s: [
      ['Will you go to Park Street?', 'apni', 'asking a taxi driver'],
      ['Use the meter, please.', 'apni'],
      ['Stop here.', 'apni'],
      ['Please drive a bit slower.', 'apni'],
      'How long will it take?',
      'Which bus goes to Howrah?',
      ['One ticket to Esplanade, please.', 'apni'],
      'Where should I get off?',
      ['Turn right here.', 'apni'],
      ['Wait a moment.', 'apni'],
      ['Come quickly!', 'tumi'],
      ["Don't go.", 'tumi'],
      "I'm lost.",
      'Is this the right way?',
      "Let's take an auto.",
      ['How much to the airport?', 'apni'],
    ],
  }),

  unit({
    id: 'food',
    stage: 's2',
    title: 'Food & eating',
    goal: 'Say you are hungry, order and praise food, and politely refuse seconds (and thirds).',
    grammar: `
### Hungry and thirsty: "it has come to me"
- **amar khide peyechhe**: I'm hungry (hunger has got me)
- **amar teshta peyechhe**: I'm thirsty

### Hosts ask in the future
- **ki khabe?**: what will you eat?
- **ar ektu nao** (tumi), **ar ektu nin** (apni): have a bit more

### Taste words
**jhal** (spicy), **mishti** (sweet), **nonta** (salty), **tok** (sour), **teto** (bitter), **gorom** (hot), **thanda** (cold).

To praise food: **khub bhalo hoyechhe!** (it's turned out really well!) or **darun!** (amazing!).

### Refusing more food
Saying no is an art, and you're expected to refuse once or twice:
- **na na, ar na, pet bhore gechhe**: no no, no more, I'm full
`,
    s: [
      "I'm hungry.",
      "I'm thirsty.",
      ['What will you eat?', 'tumi'],
      'The food is ready.',
      "It's delicious!",
      "It's too spicy for me.",
      ['A little more rice, please.', 'apni'],
      "No more, I'm full.",
      ['Can I have some water?', 'apni'],
      'I love fish curry.',
      'What is this dish called?',
      ['Did you cook this?', 'apni'],
      ["Come on, let's eat.", 'tumi'],
      'Is it vegetarian?',
      ['Not too spicy, please.', 'apni'],
      ['The bill, please.', 'apni'],
      "Let's have some sweets.",
    ],
  }),

  unit({
    id: 'feelings',
    stage: 's2',
    title: 'Feelings & health',
    goal: "Say how you feel, ask what's wrong, and reassure someone.",
    grammar: `
### Feelings: "to me…"
Many feelings put the person in the **amar** form:

| | |
|---|---|
| amar ghum pachhe | I'm sleepy |
| amar thanda lagchhe | I feel cold |
| amar gorom lagchhe | I feel hot |
| amar bhoy korchhe | I'm scared |
| amar matha byatha korchhe | I have a headache |
| amar mon kharap | I'm feeling down |
| amar shorir bhalo nei | I'm not well |

### Feelings with ami
- **ami klanto**: I'm tired
- **ami khub khushi**: I'm very happy
- **ami byasto**: I'm busy
- **ami rege achi**: I'm angry

### Asking
- **ki hoyechhe?**: what's wrong? (what has happened?)
- **shorir thik ache?**: are you feeling OK?
- **chinta koro na**: don't worry
`,
    s: [
      "I'm really tired today.",
      "I'm sleepy.",
      'I feel cold.',
      "I'm so happy.",
      ["What's wrong?", 'tumi'],
      "I'm not feeling well.",
      'I have a headache.',
      'My stomach hurts.',
      ['Are you angry?', 'tumi'],
      ["Don't worry.", 'tumi'],
      "I'm a bit nervous.",
      "I'm bored.",
      "I'm busy right now.",
      ['Are you OK?', 'apni'],
      'I need a doctor.',
      ['Get well soon.', 'tumi'],
    ],
  }),

  unit({
    id: 'routine',
    stage: 's2',
    title: 'Time & daily routine',
    goal: 'Tell the time, talk about your day and week, and make simple arrangements.',
    grammar: `
### Telling the time
- **koyta baje?**: what time is it? (how many is it striking?)
- **ekta baje**: it's one o'clock
- **share dosh-ta**: half past ten (**share** = plus a half)
- **sowa du-to**: quarter past two
- **pone tin-te**: quarter to three
- 1:30 and 2:30 have their own names: **der-ta** and **arai-te**

### Parts of the day
**shokal** (morning), **dupur** (midday), **bikel** (afternoon), **shondhe** (evening), **raat** (night). Add **-e** for "in the": **shokal-e**, in the morning.

### Habits use the simple present
- **ami roj shokal shat-ta-y uthi**: I get up at seven every day

### Days
| Mon | Tue | Wed | Thu | Fri | Sat | Sun |
|---|---|---|---|---|---|---|
| shombar | mongolbar | budhbar | brihoshpotibar | shukrobar | shonibar | robibar |

- **aj**: today
- **kal**: yesterday *or* tomorrow (the verb's tense tells you which)
- **porshu**: the day after tomorrow, or the day before yesterday
`,
    s: [
      'What time is it?',
      "It's half past ten.",
      'I get up at seven every day.',
      'I go to work at nine.',
      'I come home in the evening.',
      'I go to bed late.',
      ['What time do you have breakfast?', 'tumi'],
      "I'm free on Saturday.",
      'What day is it today?',
      ['See you tomorrow.', 'tumi'],
      "I'll be ten minutes late.",
      'We have dinner at nine.',
      'Every Sunday I call my parents.',
      'I shower in the morning.',
      "It's already late.",
      ['Do you work at weekends?', 'apni'],
    ],
  }),

  unit({
    id: 'family',
    stage: 's2',
    title: 'Family & describing people',
    goal: 'Talk about family members, describe people, and refer to elders respectfully.',
    grammar: `
### uni vs o
Talk *about* parents and elders with **uni** and the polite verb ending: **uni ki koren?**, what does he/she do? For friends and younger people use **o**: **o ki kore?**

### Describing people
Adjectives go before the noun and never change form:

| | |
|---|---|
| lomba | tall |
| bete | short |
| shundor | beautiful |
| mishti | sweet, cute |
| mojar | funny |
| chalak | clever |
| bhalo | nice, good |
| shanto | calm, well-behaved |

- **or bon khub mojar**: her sister is very funny

### Age
- **or boyosh koto?**: how old is he/she? (his/her age how-much?)
- **o pochish**: she's 25

### Calling people by relation
Bengalis call relatives by their relation, not their name: **mashi**, **kaku**, **dada**, **didi**. Older strangers become **dada / didi** or **kaku / mashima** too.
`,
    s: [
      'This is my mother.',
      ['Her father is a teacher.', null, 'polite: use uni'],
      ['What does your father do?', 'apni'],
      'She has two sisters.',
      'Her younger brother is very funny.',
      'My sister is very tall.',
      ['Your daughter is very sweet.', 'apni'],
      ['How old is your brother?', 'tumi'],
      "He's twenty-five.",
      'Grandma lives with us.',
      ['Are you married?', 'apni'],
      "We've been together for two years.",
      'They have one son.',
      ["He's very kind.", null, 'about an elder: use uni'],
      ['Who do you look like?', 'tumi'],
      'She looks like her mother.',
    ],
  }),

  unit({
    id: 'requests',
    stage: 's2',
    title: 'Please & requests',
    goal: 'Ask for things politely, ask people to do things, and tell people not to.',
    grammar: `
### ektu: the Bengali "please"
**ektu** means "a little", and it softens any request:
- **ektu jol din**: (please) could I have some water
- **ektu dekhun**: please have a look

### Compound verbs: dao and nao
Bengali often adds a second verb to give a request extra colour:
- **kore dao**: do it (for me)
- **bole dao**: tell (me / them)
- **kheye nao**: eat up (it's for your own good)

**dao / din** means it's done for someone else; **nao / nin** means it's done for yourself.

### Could you…?
- **apni ki … parben?**: could you …?
- **amake ektu help korte parben?**: could you help me a bit?

### Don't (tumi)
**koro na** (don't do it), **bhule jeo na** (don't forget), **rag koro na** (don't be angry).
`,
    s: [
      ['Could you help me?', 'apni'],
      ['Please give me some water.', 'apni'],
      ['Pass the salt, please.', 'tumi'],
      ['Please open the window.', 'tumi'],
      ['Turn off the light.', 'tumi'],
      ["Don't forget!", 'tumi'],
      ['Could you take a photo of us?', 'apni'],
      ['Can you write it down for me?', 'apni'],
      'Let me do it.',
      ['Wait for me.', 'tumi'],
      ['Call me when you get there.', 'tumi'],
      ["Don't be angry.", 'tumi'],
      ['Please come in and sit down.', 'apni'],
      ['Eat up!', 'tumi'],
      ['Excuse me, can I ask something?', 'apni'],
    ],
  }),
];
