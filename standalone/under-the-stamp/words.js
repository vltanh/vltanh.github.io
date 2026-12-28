// x and y are measured in pixels on the clockwise card. In each word,
// 'traces' records what can still be read when the proposed completions
// are hidden. Punctuation and accent restoration are editorial.
const manuscript=[
 [8,39,[
  ['Hogy','that',16,116,'The opening H is scuffed. Follow the low o into two tails, g and y. A new capital starts immediately after the y. The clause leads into “kérlek, ne haragudj” on the next two lines.'],
  ['Magda','given name',117,263,'The tall strokes after “Hogy” form a capital M. The stamp preserves the a and the long tail of the g. The card shows the loop and upright of d, followed by the final a. The writer is asking about Magda.',null,7,41],
  ['után','about',274,391,'The stamp supplies the right half of this word. “Magda után érdeklődöm” means “I’m asking about Magda”.',null,13,42]
 ]],
 [41,70,[
  ['érdeklődöm,','I’m asking',11,290,'Follow the tall k and l on the card, then the rounded ending on the stamp. The ending -öm identifies the writer as the person asking.'],
  ['kérlek,','please',296,403,'The k at each end is most visible on the stamp. A second “Kérlek” begins the request on the last line.']
 ]],
 [71,96,[
  ['ne','don’t',12,70,'The card preserves the short word at the left margin. It belongs with the following verb.'],
  ['haragudj,','be angry',77,298,'The stamp carries the central letters. The final descending j runs into the next line. Together with “ne” the writer is asking to be forgiven for asking about Magda.'],
  ['mert','because',304,402,'The last four letters are clearest on the stamp. They introduce the explanation that runs into line 5.']
 ]],
 [96,124,[
  ['beléd','with you',14,168,'The card carries be-, and the stamp shows the tall l and d. With “szerelmes vagyok” this identifies the person addressed as a love interest.'],
  ['is','too',172,209,'A short dotted stroke survives before “szerelmes”. A tail from the line above crosses the next stroke, so “too” is probable.','i…'],
  ['szerelmes','in love',210,393,'The first letters are faint. The sequence -relmes is clearest on the stamp. The phrase continues with the verb at the start of line 5.']
 ]],
 [125,151,[
  ['vagyok,','I am',17,182,'The card shows va-. The rest is badly abraded. The phrase “beléd … szerelmes vagyok” supplies the likely present tense.','va…'],
  ['csak','but',187,292,'The central ink is faint, but a final k is visible before “téged”. “Csak” introduces the complication about the friend.','…ak'],
  ['téged','you',295,403,'The beginning and tall final d are clear on the card. The stamp shows a long descending loop for g. The form marks “you” as the object of a later verb.']
 ]],
 [152,178,[
  ['egyik','one of my',13,144,'Both traces support egy-. “Egyik … barátom” would mean “one of my friends”. Another proposal reads the whole damaged group as “egyszerre” (at the same time). The paper loss prevents a firm choice.','egy…'],
  ['jó','good',146,225,'No complete letter group survives here. The remaining marks could fit a short adjective in “egyik jó barátom”. They could instead be the end of a longer word.','[…]'],
  ['barátom','friend of mine',229,402,'A tall b on the stamp and the -om ending on the card give “barátom”. The descending g of “téged” crosses this line.']
 ]],
 [179,205,[
  ['szeretett,','loved',13,235,'The first strokes resemble the opening of “szeretem” on line 10. The stamp carries the later upright strokes. The past tense fits “kellett” below. A short additional “is” (also) has been suggested here.','szere…tt'],
  ['s','and',240,273,'A small detached shape appears between the long verb and the n at the right. It fits the conjunction “s”, also used before “most”.','…'],
  ['nekem','I, in “I had to”',277,403,'The opening ne- is clearest on the stamp. The card helps with the right edge. “Nekem … kellett” makes the writer the person who had to act.','ne…em']
 ]],
 [206,231,[
  ['odébb','aside',11,159,'An initial oval and the uprights at the end are visible across the two traces. “Odébb állni” means to step aside or move on. “Elébb” (earlier) is a weaker alternative.','o…bb'],
  ['kellett','had to',163,310,'The stamp shows the initial k, the paired tall l strokes and the final t strokes. This is the past tense of “kell”.'],
  ['állni,','step',312,402,'The two tall strokes suggest áll-. The short infinitive “állni” fits at the edge. “Állnom” would give much the same sense.','áll…']
 ]],
 [232,257,[
  ['s','and',13,36,'A short separate conjunction at the left, linking the writer’s next thought to the preceding sentence.'],
  ['most','now',39,154,'Low arches followed by a tall final t are visible on the card. “Most” shifts the account to the present.'],
  ['a','the',161,204,'The stamp has a small curved mark before the longer group. A spoken Hungarian name can take an article here.','…',232,255],
  ['Magdát','Magda',205,363,'Compare the descending g and the adjacent loop of d with Magda on line 1. The ending -át fits the object form of the name. The initial is weak, and “húgodat” (your younger sister) is also possible.','…gd…t',228,254],
  ['is','too',365,402,'There are faint traces after the t. This short addition would connect “Magdát” with “szeretem” across the line break. Its presence is uncertain.','[…]',228,253]
 ]],
 [258,282,[
  ['szeretem.','I love',11,228,'The card preserves szeret- and a stop after a low final stroke. “Szeretem” fits the object on line 9. The alternative “szeretném” would mean “I would like”.','szeret…m'],
  ['Szereted-e','do you love',231,402,'The second group begins with a large curved stroke on the stamp. A tall stroke and a short ending at the right suggest the present-tense question. Compare the longer verb on line 12.','S…et…-e',252,279]
 ]],
 [282,303,[
  ['még','still',11,104,'The card shows meg. The acute accent is uncertain. “Még” makes the present question contrast with “valaha” (ever) in the past question.','meg'],
  ['M.','possible initial',108,159,'The two peaks and low joining stroke resemble the M in Magda on line 1. A dot follows. Some readers see U. The photograph does not establish a surname.','[…].',278,301],
  ['Pistát,','Pista',162,288,'A high loop, a possible i dot and a final -át suggest the name Pista as the object of the question. Strokes from both neighbouring lines interfere. It is unclear whether Pista is the friend mentioned earlier.','P…át',276,301],
  ['vagy','or',293,401,'The low va- on the card continues on the stamp at the edge. “Vagy” joins the present and past questions.',null,276,300]
 ]],
 [303,326,[
  ['szeretted-e','did you love him',12,289,'The mark before -e is ambiguous. A d gives “szeretted-e”, which fits the possible name above as the object. An l gives “szerettél-e” (did you love). The latter could refer to the writer, but “me” is never explicit.','szerett…-e',300,326],
  ['valaha','ever',293,407,'The card preserves most of this word. The question mark follows at the beginning of line 13.',null,296,319]
 ]],
 [326,351,[
  ['?','question mark',15,44,'The writer placed this mark at the start of the final line. It closes the question ending in “valaha”.'],
  ['Kérlek,','please',48,207,'A large K and a long final k frame this word on the card. The same request word appears on line 2.'],
  ['írj','write',211,274,'The short imperative ends with a descending j that shows particularly well on the mirrored stamp.',null,321,345],
  ['bizalmasan.','in confidence',275,405,'The card shows the sequence bizal-. The ending is squeezed against the margin. The low final strokes favour “bizalmasan” (in confidence). “Bizalommal” (with trust) is also possible.','bizalm…',318,343]
 ]]
]
const words=manuscript.flatMap(([top,bottom,line],j)=>line.map(([text,en,x1,x2,note,traces,y1=top,y2=bottom])=>({
  text,hu:text==='?'?text:text.replace(/[,.]$/,'').replace(/^M$/,'M.'),
  en,uncertain:!!traces,traces:traces??text,lost:traces==='[…]',note,line:j+1,x1,x2,y1,y2
})))
words.forEach((w,i)=>w.i=i)
// Each translated group points to its source. A Hungarian article and a name
// can correspond to one English name. Split verbs can share a source word.
const english=[
 [[4,'Please'],[5,'don’t'],[6,'be angry']],
 [[0,'that'],[3,'I’m asking'],[2,'about'],[1,'Magda,']],
 [[7,'because'],[11,'I’m'],[10,'in love']],
 [[8,'with you'],[9,'too.']],
 [[12,'But'],[14,'one of my'],[15,'good']],
 [[16,'friends'],[17,'loved'],[13,'you,']],
 [[18,'so'],[19,'I'],[21,'had to']],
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
 ['Hungarian verb forms','https://magyartanulas.github.io/interests/']
]
