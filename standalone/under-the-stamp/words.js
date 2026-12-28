// x and y are measured in pixels on the clockwise card. In each word,
// 'traces' records what can still be read when the proposed completions
// are hidden. Punctuation and accent restoration are editorial.
const manuscript=[
 [8,39,[
  ["Hogy","that",16,116,"The beginning is rubbed. The small oval and the two descending strokes fit -ogy. The opening “Hogy …” makes the next two lines a request to forgive the writer for asking about Magda.","…ogy"],
  ["Magda","given name",117,263,"The first capital has two high strokes. The card shows the descending g and the upright of d, and the stamp adds the final rounded a. This is the clearest occurrence of Magda. Compare the shorter letter spacing on line 9.",null,7,41],
  ["után","about",274,391,"On the stamp the low opening and final n follow Magda. In “Magda után érdeklődöm” the writer is asking after Magda. The accent is editorial.",null,13,42]
 ]],
 [41,70,[
  ["érdeklődöm,","I’m asking",11,290,"The card preserves the opening and the tall strokes near the middle. Follow the stamp to see the rounded ending at the right. The phrase starts with “Magda után” on the line above."],
  ["kérlek,","please",296,403,"The k at each end is most visible on the stamp. A second “Kérlek” begins the request on the last line."]
 ]],
 [71,96,[
  ["ne","don’t",12,70,"The card carries both small letters at the left. Read this negative with the following verb."],
  ["haragudj,","be angry",77,298,"A tall stroke follows ne. The stamp supplies the middle arches. At the right the long tail of j drops into line 4. The phrase “ne haragudj” asks the reader not to be angry."],
  ["mert","because",304,402,"The last four letters are clearest on the stamp. They introduce the explanation that runs into line 5."]
 ]],
 [96,124,[
  ["beléd","with you",14,168,"The first loop and the following e are clearest on the card. The stamp supplies part of the last upright. “Beléd … szerelmes” directs the declaration to the reader.","be…d"],
  ["is","too",172,209,"A dot above a short stem suggests i. The tail of the j from haragudj on line 3 cuts across the next mark. The word “is” would add “too”, but its s is unclear.","i…"],
  ["szerelmes","in love",210,393,"The stamp preserves the tall l and the low arches of -elmes. The initial letters are broken. The ending and the surrounding words favour szerelmes.","…elmes"]
 ]],
 [125,151,[
  ["vagyok,","I am",17,182,"The card has va- at the left. The stamp shows a downstroke and a broken final group. “Beléd … szerelmes vagyok” supplies the first-person verb, but several letters are incomplete.","va…"],
  ["csak","but",187,292,"The best anchor is the tall, forked k directly before téged. A short group ending in -ak fits csak. Here it introduces a complication, roughly “but”.","…ak"],
  ["téged","you",295,403,"On the card a crossed t and the tall final d frame this group. The long tail of g on the stamp runs into barátom below. The word means “you” as the object of a verb."]
 ]],
 [152,178,[
  ["egy","a",13,87,"The small initial loop and the next two descending strokes fit egy. The strokes after it are too broken to settle whether this is the whole word or the start of a longer one.","egy…"],
  ["[…]","unreadable",88,228,"The card has lost most of this patch. A few broken bars and a loop survive on the stamp. Egyik jó barátom (“one of my good friends”) and egyszerre barátom (“at the same time, my friend…”) are possible ways to divide the ink. The gap may include a word ending. Its length in letters is unknown.","[…]"],
  ["barátom","friend of mine",229,402,"A high loop at the left is most apparent on the stamp. At the right the card preserves -om. The tail from téged cuts through the last few letters. Together these traces strongly suggest barátom, “my friend”.","bar…om"]
 ]],
 [179,205,[
  ["szeretett,","loved",13,235,"Compare the first three strokes against szeretem on line 10. Two short uprights appear at the end on the stamp. The past tense szeretett fits the following kellett. There is little room for an extra “is” before this verb.","szer…tt"],
  ["s","and",245,276,"Between the last upright and the next group is a small curved stroke. It resembles the isolated s at the beginning of line 9. The short conjunction means “and”.","…"],
  ["nekem","I, in “I had to”",282,403,"A low n and a loop lead to a taller stroke near the right edge of the stamp. The card helps with the ending. In “nekem … kellett” it is the writer who had to act.","ne…em"]
 ]],
 [206,231,[
  ["odébb","aside",11,159,"The round opening on the card and the repeated tall strokes on the stamp favour odébb. Across this line “odébb kellett állni” can mean “I had to step aside”. The rival reading elébb (“earlier”) would start with a different loop.","o…bb"],
  ["kellett","had to",163,310,"The stamp holds most of this group. The initial k, two tall l strokes and the pair of crossed strokes at the right support kellett, the past tense of kell."],
  ["állni,","step",312,402,"Tall strokes suggest áll-. The ink compresses at the right border. Both állni and the longer állnom fit with nekem and kellett, and either can mean that the writer had to step aside.","áll…"]
 ]],
 [232,257,[
  ["s","and",13,36,"A separate curved mark on the card before most fits the conjunction s. Compare the isolated mark on line 7."],
  ["most","now",39,154,"Low arches followed by a tall final t are visible on the card. “Most” shifts the account to the present."],
  ["a","the",163,203,"The stamp shows a detached rounded loop before the capital. It could be the article a. In informal Hungarian a personal name can follow an article.","…",232,255],
  ["Magdát","Magda",206,366,"Compare Magda on line 1. A descending loop leads straight into an oval with a tall right side, then a low oval and final t. The order fits g–d–á–t. Húgodat (“your younger sister”) would need another o between g and d. The opening remains faint, so Magdát is a proposal.","…gd…t",228,256],
  ["is","too",369,407,"There are two small marks to the right of the crossed t on the stamp. They could spell is (“too”), but they lie against the damaged edge. The sentence also works without this word.","…",228,253]
 ]],
 [258,282,[
  ["szeretem.","I love",11,228,"The card preserves the same beginning as on line 7. A short low ending followed by a separate dot favours szeretem (“I love”). Szeretném (“I would like”) would need an extra n in this cramped space.","szeret…m"],
  ["Szereted-e","do you love",231,402,"A large curved capital follows the dot. On the stamp an upright near the end precedes a separate e. The possible name on line 11 and the parallel question on line 12 support Szereted-e (“do you love…?”).","S…et…-e",252,279]
 ]],
 [282,303,[
  ["még","still",11,104,"The card clearly shows meg. The accent is difficult to separate from the line above. Még (“still”) fits the present question and contrasts with valaha (“ever”) in the next one.","meg"],
  ["M.","possible initial",108,159,"The card has a short two-peaked mark followed by a dot. Compare the M in Magda. M. is a better fit than U., but the initial cannot securely identify a person.","[…].",278,301],
  ["Pistát,","Pista",162,288,"A high loop follows the dot. The card supplies an oval near the end and a final upward stroke. Pistát would be the object form of Pista. The middle is crossed by other lines. Nothing here establishes that this is the friend on line 6.","P…át",276,301],
  ["vagy","or",293,401,"The card shows va-. The stamp supplies a loop with a tail near the edge. Vagy (“or”) links the two questions.","va…",276,300]
 ]],
 [303,326,[
  ["szeretted-e","did you love him",12,289,"The last upright before -e is ambiguous. Szeretted-e uses the definite form, which fits if the question is still about Pista. Szerettél-e leaves the object open. The word “me” does not appear in the surviving question.","szerett…-e",300,326],
  ["valaha","ever",293,407,"The two groups of low strokes and the taller central l are clearest on the card. Valaha means “ever”. The question mark wraps to the next line.",null,296,319]
 ]],
 [326,351,[
  ["?","question mark",15,44,"The writer placed this mark at the start of the final line. It closes the question ending in “valaha”."],
  ["Kérlek,","please",48,207,"A large K and a long final k frame this word on the card. The same request word appears on line 2."],
  ["írj","write",211,274,"The stamp supplies a short upright and a forked middle group. The card helps separate the last stroke from the following b. After Kérlek the imperative írj (“write”) is likely.","…rj",321,345],
  ["bizalmasan.","in confidence",275,405,"The beginning bizal- is visible on the card. The low, compressed ending on the stamp lacks a clear final upright for l. This favours bizalmasan (“in confidence”) over bizalommal (“with trust”). The last letters cannot be read separately.","bizal…",318,343]
 ]]
]
const words=manuscript.flatMap(([top,bottom,line],j)=>line.map(([text,en,x1,x2,note,traces,y1=top,y2=bottom])=>({
  text,hu:text==='?'?text:text.replace(/[,.]$/,'').replace(/^M$/,'M.'),
  en,uncertain:!!traces,traces:traces??text,lost:text==='[…]',note,line:j+1,x1,x2,y1,y2
})))
words.forEach((w,i)=>w.i=i)
// Each translated group points to its source. A Hungarian article and a name
// can correspond to one English name. Split verbs can share a source word.
const english=[
 [[4,'Please'],[5,'don’t'],[6,'be angry']],
 [[0,'that'],[3,'I’m asking'],[2,'about'],[1,'Magda,']],
 [[7,'because'],[11,'I’m'],[10,'in love']],
 [[8,'with you'],[9,'too.']],
 [[12,'But'],[14,'a'],[15,'[…]']],
 [[16,'friend of mine'],[17,'loved'],[13,'you,']],
 [[18,'and'],[19,'I'],[21,'had to']],
 [[22,'step'],[20,'aside,']],
 [[23,'and'],[24,'now'],[28,'I love'],[26,'Magda',25],[27,'too.']],
 [[29,'Do you'],[30,'still'],[29,'love']],
 [[32,'Pista'],[31,'M.,'],[33,'or']],
 [[34,'did you'],[35,'ever'],[34,'love him'],[36,'?']],
 [[37,'Please'],[38,'write'],[39,'in confidence.']]
]
const sourceLinks=[
 ['Original postcard discussion','https://www.reddit.com/r/mildlyinteresting/comments/1yv1qg8/i_peeled_the_stamp_off_an_old_family_postcard/'],
 ['Hungarian readers’ proposals','https://www.reddit.com/r/hungary/comments/1yv1yhp/repost_i_peeled_the_stamp_off_an_old_family/'],
 ['Definite objects in Hungarian','https://eecoppock.info/CoppockWechslerHungarian41.pdf'],
 ['Szeretted','https://en.wiktionary.org/wiki/szeretted'],
 ['Szerettél','https://en.wiktionary.org/wiki/szerett%C3%A9l'],
 ['Odébbáll','https://mersz.hu/dokumentum/m559kmg__106/']
]
