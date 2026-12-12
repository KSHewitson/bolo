// Grammar reference pages, shown in the Grammar tab. Same markdown dialect as the unit notes.

export interface RefPage {
  id: string;
  title: string;
  summary: string;
  body: string;
}

export const REFERENCE: RefPage[] = [
  {
    id: 'sounds',
    title: 'How to read the romanisation',
    summary: 'The sounds English doesn’t have, and why her audio beats the spelling.',
    body: `
### The audio matters most
Banglish spelling is only a rough guide. There's no standard spelling, and several key Bengali sounds don't exist in English. Treat her recordings as the real thing and the spelling as a memory aid. Slow the audio to **0.5×** to hear the detail.

The spellings in the grammar notes, and the suggested Banglish on each prompt, are the app's own. Hers will differ, and hers are the ones that count.

### Vowels: short and pure
| letter | sounds like |
|---|---|
| a | 'a' in *father* (**ami**, **bhalo**) |
| o | 'o' in *hot*, or a pure 'o' as in *go* but without the glide (**kothay**, **bolo**) |
| e | 'e' in *bed*, sometimes 'a' in *cat* (**ek**; **dekha** sounds like "dækha") |
| i | a short 'ee' (**ki**, **ami**) |
| u | a short 'oo' (**tumi**) |

Bengali vowels don't glide: "e" is never "ay" and "o" is never "ow".

### Breathy consonants: kh, gh, chh, jh, th, dh, ph, bh
The **h** means a puff of breath after the sound. It is *not* English 'th' or 'ph':
- **bh** in **bhalo** is b + breath (not 'v')
- **th** in **thaka** is t + breath (not the 'th' in *thin*)
- **ph** is usually said like 'f' in Kolkata (**phone**, **phul**)

Try it with your hand in front of your mouth: you should feel air on **kh** but not on **k**.

### Two kinds of t and d
Bengali has a **dental** t and d (tongue touching the back of the top teeth; softer, like Spanish or French) and a **retroflex** T and D (tongue curled back; harder). Banglish writes both as t and d, so listen for which one she uses:
- dental: **tumi**, **tomar**, **dal**
- retroflex: the **t** in **ekta**, the **th** and **d** in **thanda**

### s is usually sh
Most Bengali s-sounds are **sh**: **shob** (all), **shundor** (beautiful), **bhalobashi** (love). A plain 's' mostly turns up in English loanwords like **station**.

### r and the flapped ṛ
**r** is a single tap of the tongue, like a Spanish r. There's also a flapped **ṛ**: the tongue curls back and flicks forward, as in **bari** (home) and **boro** (big). Ask her to say **bari** slowly.

### Nasal vowels
Some vowels are said through the nose: **panch** (five), **hya** (yes), **chad** (moon). Banglish usually ignores this, so listen for it.

### Stress and melody
Bengali puts a light stress on the **first syllable** of a word. Statements fall in pitch towards the end, and yes/no questions rise. Copying her melody matters as much as getting the individual sounds right.
`,
  },
  {
    id: 'pronouns',
    title: 'Pronouns',
    summary: 'I, you (×3), he/she, we, they, with "my" and "me" forms.',
    body: `
### Subject, my, me
| | | my | me / to me |
|---|---|---|---|
| I | ami | amar | amake |
| we | amra | amader | amader(ke) |
| you (familiar) | tumi | tomar | tomake |
| you (polite) | apni | apnar | apnake |
| you (intimate) | tui | tor | toke |
| you all (familiar) | tomra | tomader | tomader(ke) |
| you all (polite) | apnara | apnader | apnader(ke) |
| he/she (here) | e | er | eke |
| he/she (there) | o | or | oke |
| he/she (polite) | uni | onar | onake |
| they | ora | oder | oder(ke) |
| they (polite) | onara | onader | onader(ke) |

### Which "you"?
- **tumi**: her, friends your age, younger relatives. The default in this course.
- **apni**: elders, her parents, strangers, shopkeepers, taxi drivers.
- **tui**: very close friends, siblings, teasing. Rude with anyone else.

There's no grammatical gender anywhere in Bengali: **o** is he or she, and verbs never change for gender.
`,
  },
  {
    id: 'tenses',
    title: 'All the tenses',
    summary: 'Every tense of kora (to do) on one page.',
    body: `
### kora (to do), every person, every tense
| tense | ami | tumi | apni | tui | o / she |
|---|---|---|---|---|---|
| present: *I do* | kori | koro | koren | korish | kore |
| continuous: *I'm doing* | korchhi | korchho | korchhen | korchhish | korchhe |
| perfect: *I've done* | korechhi | korechho | korechhen | korechhish | korechhe |
| past: *I did* | korlam | korle | korlen | korli | korlo |
| past continuous: *I was doing* | korchhilam | korchhile | korchhilen | korchhili | korchhilo |
| past perfect: *I had done* | korechhilam | korechhile | korechhilen | korechhili | korechhilo |
| used to: *I used to do* | kortam | korte | korten | kortish | korto |
| future: *I will do* | korbo | korbe | korben | korbi | korbe |
| command: *do!* | | koro | korun | kor | koruk (let him/her) |

### Who uses which column
- **uni / tini** (polite he/she) and **apnara** use the **apni** column
- **amra** (we) uses the **ami** column
- **tomra** uses the **tumi** column; **tora** uses the **tui** column
- **ora / tara** (they) use the **o** column

### Other handy forms
| form | meaning | example |
|---|---|---|
| korte | to do | **korte chai**: I want to do |
| kore | having done | **kaj kore ashbo**: I'll come after work |
| korle | if / when (someone) does | **tumi korle**: if you do it |
| kora | doing (the noun) | **ranna kora**: cooking |
`,
  },
  {
    id: 'negatives',
    title: 'Saying no & not',
    summary: 'na, ni, nei and noy: which one, when.',
    body: `
| meaning | how | example |
|---|---|---|
| don't (now, habitually) | verb + **na** | **ami jani na**: I don't know |
| won't | future + **na** | **ami jabo na**: I won't go |
| didn't / haven't | present + **-ni** | **ami khaini**: I didn't eat / haven't eaten |
| wasn't (doing) | past + **na** | **ami ghumochhilam na**: I wasn't sleeping |
| am not (a thing) | **noi / nao / non / nosh / noy** | **eta amar noy**: it isn't mine |
| there isn't / don't have | **nei** | **shomoy nei**: there's no time |
| don't! | command + **na** | **koro na**: don't (do it) |

The trap is that "didn't" uses the **present** form plus **-ni**, not the past form: **ami gelam** (I went), but **ami jaini** (I didn't go).
`,
  },
  {
    id: 'verbs',
    title: 'Common verbs',
    summary: 'The key forms of 14 everyday verbs.',
    body: `
| verb | present (ami / tumi / o) | past | perfect | future | to … |
|---|---|---|---|---|---|
| kora (do) | kori / koro / kore | korlam | korechhi | korbo | korte |
| khaoa (eat, drink) | khai / khao / khay | khelam | kheyechhi | khabo | khete |
| jaoa (go) | jai / jao / jay | gelam | gechhi | jabo | jete |
| asha (come) | ashi / asho / ashe | elam | eshechhi | ashbo | ashte |
| hoa (be, become) | hoi / hao / hoy | holam | hoyechhi | hobo | hote |
| deoa (give) | dii / dao / dey | dilam | diyechhi | debo | dite |
| neoa (take) | nii / nao / ney | nilam | niyechhi | nebo | nite |
| dekha (see) | dekhi / dekho / dekhe | dekhlam | dekhechhi | dekhbo | dekhte |
| bola (say) | boli / bolo / bole | bollam | bolechhi | bolbo | bolte |
| shona (hear) | shuni / shono / shone | shunlam | shunechhi | shunbo | shunte |
| bojha (understand) | bujhi / bojho / bojhe | bujhlam | bujhechhi | bujhbo | bujhte |
| thaka (stay, live) | thaki / thako / thake | thaklam | thekechhi | thakbo | thakte |
| para (can) | pari / paro / pare | parlam | perechhi | parbo | parte |
| jana (know) | jani / jano / jane | janlam | jenechhi | janbo | jante |

Past, perfect and future are shown for **ami**. Change the ending for other people as in *All the tenses*.
`,
  },
  {
    id: 'to-me',
    title: '"To me…" sentences',
    summary: 'Liking, needing, feeling and having all start with amar / amake.',
    body: `
Many everyday ideas don't use "I" (**ami**) at all. They put the person in the **amar** (to me / my) or **amake** (me) form:

| Bengali | literally | meaning |
|---|---|---|
| amar bhalo lage | to me it feels good | I like it |
| amar khide peyechhe | hunger has got me | I'm hungry |
| amar ghum pachhe | sleep is coming to me | I'm sleepy |
| amar thanda lagchhe | cold is touching me | I feel cold |
| amar mone hoy | in my mind it becomes | I think |
| amar … dorkar | to me … is needed | I need … |
| amar … ache / nei | my … is / isn't | I have / don't have … |
| amar … uchit | to me … is proper | I should … |
| amake … hobe | to me … will be | I have to … |

Swap in **tomar**, **or** or **apnar** for other people: **tomar ki bhalo lage?**, what do you like?
`,
  },
  {
    id: 'endings',
    title: 'Endings & postpositions',
    summary: 'The little words that go after nouns: of, to, in, from, with, for.',
    body: `
| ending | meaning | example |
|---|---|---|
| -r / -er | 's, of | **ma-r**: mum's |
| -ke | to, the object marker | **oke dao**: give (it) to him/her |
| -e / -te / -y | in, at | **bari-te**: at home |
| -ta / -ti | the (one) | **boi-ta**: the book |
| -gulo / -ra | plural | **boi-gulo**: the books |
| theke | from | **Kolkata theke**: from Kolkata |
| diye | by, with (a tool) | **haat diye**: with the hand |
| shonge | with (a person) | **tomar shonge**: with you |
| jonno | for | **tomar jonno**: for you |
| moto | like | **tomar moto**: like you |
| cheye | than | **amar cheye**: than me |
| aage / pore | before / after | **khaoar pore**: after eating |
| kachhe | near, with (someone) | **amar kachhe**: near me, I have it |
| niye | about, with | **tomake niye**: about you |
`,
  },
  {
    id: 'method',
    title: 'How this course works',
    summary: 'Why it’s ordered the way it is, and how to use it together.',
    body: `
### What it borrows
- **CEFR-style functional order.** Survival and introductions come first, then everyday life, the tenses, real conversations and finally opinions and stories (roughly levels A1 to B1). Each unit has a "can-do" goal.
- **Building blocks, not phrasebooks.** As in Language Transfer and Michel Thomas, each unit adds one structure (an ending, a tense, a pattern) and reuses earlier pieces, so you learn to *build* sentences.
- **Spaced repetition.** As in Anki and Pimsleur, recap brings each sentence back just before you'd forget it. The ones you find hard come back sooner.

### A good lesson (30–40 min)
1. **Test** (5–10 min): she runs *Test me* on whatever the app picks.
2. **Read the grammar** for the next unit together (5 min).
3. **Record** (15–20 min): she reads each English prompt, says it naturally, corrects the app's suggested Banglish to match what she said, and records it. You repeat it after her. Skip prompts that feel unnatural, and add your own.
4. Between lessons, do **Practise** and **Listening drill** for 5–10 minutes a day.

### Tips
- Say every sentence **out loud** before you reveal the answer. Thinking it doesn't count.
- Shadow the audio: play it at 0.75×, then speak *along with* it.
- Rephrase prompts freely. The English is there to prompt her; her Bengali should be what she'd naturally say.
`,
  },
];
