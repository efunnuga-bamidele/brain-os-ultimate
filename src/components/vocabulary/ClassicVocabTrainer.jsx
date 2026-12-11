import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { BookOpen, Volume2, Check, X, RotateCcw, TrendingUp, Zap, Clock, Target, ChevronRight, ChevronLeft, Flame, Award, BarChart3, Repeat, Eye, EyeOff, Play, Pause, SkipForward, Star, Gauge, Timer, PenTool, Activity, Brain, Grid3x3, Boxes, Route, Puzzle, ChevronUp, ChevronDown, RefreshCw, Shuffle, MessageSquare, Calculator, Split } from 'lucide-react';

// ══════════════════════════════════════════════════════════════
// WORD BANK — curated academic/PTE-frequency vocabulary
// ══════════════════════════════════════════════════════════════
const WORD_BANK = [
  { w: "aberration", pos: "noun", def: "A state or condition markedly different from the norm", ex: "The report placed strong emphasis on the aberration of the process.", syn: ["aberrance", "aberrancy", "deviance"], cat: "government" },
  { w: "abnormality", pos: "noun", def: "An abnormal physical condition resulting from defective genes or developmental deficiencies", ex: "The report placed strong emphasis on the abnormality of the process.", syn: ["abnormalcy"], cat: "science" },
  { w: "abrupt", pos: "adjective", def: "Marked by sudden changes in subject and sharp transitions", ex: "The results were remarkably abrupt.", syn: ["disconnected"], cat: "change" },
  { w: "abstract", pos: "noun", def: "A concept or idea not associated with any specific instance", ex: "He loved her only in the abstract--not in person.", syn: ["abstraction"], cat: "cognition" },
  { w: "abstraction", pos: "noun", def: "A concept or idea not associated with any specific instance", ex: "The study highlighted the abstraction as a key factor.", syn: ["abstract"], cat: "cognition" },
  { w: "abundance", pos: "noun", def: "The property of a more than adequate quantity or supply", ex: "An age of abundance.", syn: ["copiousness", "teemingness"], cat: "general" },
  { w: "academy", pos: "noun", def: "A secondary school (usually private)", ex: "The report placed strong emphasis on the academy of the process.", syn: [], cat: "general" },
  { w: "accelerate", pos: "verb", def: "Move faster", ex: "The car accelerated.", syn: ["speed up", "speed", "quicken"], cat: "general" },
  { w: "accommodation", pos: "noun", def: "Making or becoming suitable; adjusting to circumstances", ex: "The report placed strong emphasis on the accommodation of the process.", syn: ["adjustment", "fitting"], cat: "general" },
  { w: "accomplishment", pos: "noun", def: "The action of accomplishing something", ex: "The report placed strong emphasis on the accomplishment of the process.", syn: ["achievement"], cat: "general" },
  { w: "accord", pos: "noun", def: "Harmony of people's opinions or actions or characters", ex: "The study highlighted the accord as a key factor.", syn: ["agreement"], cat: "society" },
  { w: "accountability", pos: "noun", def: "Responsibility to someone or for some activity", ex: "The report placed strong emphasis on the accountability of the process.", syn: ["answerability", "answerableness"], cat: "general" },
  { w: "accreditation", pos: "noun", def: "The act of granting credit or recognition (especially with respect to educational institution tha...", ex: "A commission is responsible for the accreditation of medical schools.", syn: [], cat: "general" },
  { w: "accumulate", pos: "verb", def: "Get or gather together", ex: "Researchers aim to accumulate the underlying trend.", syn: ["roll up", "collect", "pile up"], cat: "general" },
  { w: "accumulation", pos: "noun", def: "An increase by natural growth or addition", ex: "The report placed strong emphasis on the accumulation of the process.", syn: ["accretion"], cat: "general" },
  { w: "accurate", pos: "adjective", def: "Conforming exactly or almost exactly to fact or to a standard or performing with total accuracy", ex: "An accurate reproduction.", syn: [], cat: "general" },
  { w: "achieve", pos: "verb", def: "To gain with effort", ex: "She achieved her goal despite setbacks.", syn: ["accomplish", "attain", "reach"], cat: "general" },
  { w: "achievement", pos: "noun", def: "The action of accomplishing something", ex: "The report placed strong emphasis on the achievement of the process.", syn: ["accomplishment"], cat: "general" },
  { w: "acknowledge", pos: "verb", def: "Declare to be true or admit the existence or reality or truth of", ex: "Researchers aim to acknowledge the underlying trend.", syn: ["admit"], cat: "general" },
  { w: "acquire", pos: "verb", def: "Come into the possession of something concrete or abstract", ex: "Researchers aim to acquire the underlying trend.", syn: ["get"], cat: "general" },
  { w: "acquisition", pos: "noun", def: "The act of contracting or assuming or acquiring possession of something", ex: "The acquisition of wealth.", syn: [], cat: "general" },
  { w: "actualization", pos: "noun", def: "Making real or giving the appearance of reality", ex: "The report placed strong emphasis on the actualization of the process.", syn: ["realization", "realisation", "actualisation"], cat: "general" },
  { w: "adapt", pos: "verb", def: "Make fit for, or change to suit a new purpose", ex: "Adapt our native cuisine to the available food resources of the new country.", syn: ["accommodate"], cat: "change" },
  { w: "adaptation", pos: "noun", def: "A written work (as a novel) that has been recast in a new form", ex: "The play is an adaptation of a short novel.", syn: ["version"], cat: "general" },
  { w: "addendum", pos: "noun", def: "Textual matter that is added onto a publication; usually at the end", ex: "The report placed strong emphasis on the addendum of the process.", syn: ["supplement", "postscript"], cat: "general" },
  { w: "adhere", pos: "verb", def: "Be compatible or in accordance with", ex: "You must adhere to the rules.", syn: [], cat: "general" },
  { w: "adherence", pos: "noun", def: "Faithful support for a cause or political party or religion", ex: "The study highlighted the adherence as a key factor.", syn: ["attachment", "adhesion"], cat: "government" },
  { w: "adjust", pos: "verb", def: "Alter or regulate so as to achieve accuracy or conform to a standard", ex: "Adjust the clock, please.", syn: ["set", "correct"], cat: "general" },
  { w: "adjustment", pos: "noun", def: "Making or becoming suitable; adjusting to circumstances", ex: "The report placed strong emphasis on the adjustment of the process.", syn: ["accommodation", "fitting"], cat: "general" },
  { w: "administrate", pos: "verb", def: "Work in an administrative capacity; supervise or be in charge of", ex: "Researchers aim to administrate the underlying trend.", syn: ["administer"], cat: "general" },
  { w: "administration", pos: "noun", def: "A method of tending to or managing the affairs of a some group of people (especially the group's ...", ex: "The report placed strong emphasis on the administration of the process.", syn: ["disposal"], cat: "business" },
  { w: "adult", pos: "noun", def: "A fully developed person from maturity onward", ex: "The report placed strong emphasis on the adult of the process.", syn: ["grownup"], cat: "change" },
  { w: "advancement", pos: "noun", def: "Encouragement of the progress or growth or acceptance of something", ex: "The report placed strong emphasis on the advancement of the process.", syn: ["promotion", "furtherance"], cat: "general" },
  { w: "advent", pos: "noun", def: "Arrival that has been awaited (especially of something momentous)", ex: "The advent of the computer.", syn: ["coming"], cat: "general" },
  { w: "adverse", pos: "adjective", def: "Contrary to your interests or welfare", ex: "Adverse circumstances.", syn: ["inauspicious", "untoward"], cat: "general" },
  { w: "adversity", pos: "noun", def: "A state of misfortune or affliction", ex: "Debt-ridden farmers struggling with adversity.", syn: ["hardship", "hard knocks"], cat: "government" },
  { w: "advocacy", pos: "noun", def: "Active support of an idea or cause etc.; especially the act of pleading or arguing for something", ex: "The report placed strong emphasis on the advocacy of the process.", syn: ["protagonism"], cat: "cognition" },
  { w: "advocate", pos: "noun", def: "A person who pleads for a cause or propounds an idea", ex: "The report placed strong emphasis on the advocate of the process.", syn: ["advocator", "proponent", "exponent"], cat: "cognition" },
  { w: "affect", pos: "noun", def: "The conscious subjective aspect of feeling or emotion", ex: "The report placed strong emphasis on the affect of the process.", syn: [], cat: "general" },
  { w: "affirmation", pos: "noun", def: "A statement asserting the existence or the truth of something", ex: "The report placed strong emphasis on the affirmation of the process.", syn: ["avowal", "avouchment"], cat: "government" },
  { w: "affliction", pos: "noun", def: "A state of great suffering and distress due to adversity", ex: "The report placed strong emphasis on the affliction of the process.", syn: [], cat: "government" },
  { w: "affluence", pos: "noun", def: "Abundant wealth", ex: "The study highlighted the affluence as a key factor.", syn: ["richness"], cat: "general" },
  { w: "aftermath", pos: "noun", def: "The consequences of an event (especially a catastrophic event)", ex: "The aftermath of war.", syn: ["wake", "backwash"], cat: "general" },
  { w: "aggravation", pos: "noun", def: "An exasperated feeling of annoyance", ex: "The report placed strong emphasis on the aggravation of the process.", syn: ["exasperation"], cat: "general" },
  { w: "aggregate", pos: "noun", def: "The whole amount", ex: "The report placed strong emphasis on the aggregate of the process.", syn: ["sum", "total", "totality"], cat: "general" },
  { w: "aggregation", pos: "noun", def: "Several things grouped together or considered as a whole", ex: "The report placed strong emphasis on the aggregation of the process.", syn: ["collection", "accumulation", "assemblage"], cat: "general" },
  { w: "agreement", pos: "noun", def: "The statement (oral or written) of an exchange of promises", ex: "They had an agreement that they would not interfere in each other's business.", syn: ["understanding"], cat: "government" },
  { w: "alignment", pos: "noun", def: "An organization of people (or countries) involved in a pact or treaty", ex: "The report placed strong emphasis on the alignment of the process.", syn: ["alliance", "coalition", "alinement"], cat: "society" },
  { w: "alliance", pos: "noun", def: "The state of being allied or confederated", ex: "The report placed strong emphasis on the alliance of the process.", syn: ["confederation"], cat: "government" },
  { w: "allocate", pos: "verb", def: "Distribute according to a plan or set apart for a special purpose", ex: "Researchers aim to allocate the underlying trend.", syn: ["apportion"], cat: "general" },
  { w: "alter", pos: "verb", def: "Cause to change; make different; cause a transformation", ex: "The advent of the automobile may have altered the growth pattern of the city.", syn: ["change", "modify"], cat: "change" },
  { w: "alteration", pos: "noun", def: "An event that occurs when something passes from one state or phase to another", ex: "The study highlighted the alteration as a key factor.", syn: ["change", "modification"], cat: "government" },
  { w: "altercation", pos: "noun", def: "Noisy quarrel", ex: "The report placed strong emphasis on the altercation of the process.", syn: ["affray", "fracas"], cat: "general" },
  { w: "alternative", pos: "noun", def: "One of a number of things from which only one can be chosen", ex: "The study highlighted the alternative as a key factor.", syn: ["option", "choice"], cat: "general" },
  { w: "amalgamation", pos: "noun", def: "The combination of two or more commercial companies", ex: "The report placed strong emphasis on the amalgamation of the process.", syn: ["merger", "uniting"], cat: "general" },
  { w: "ambiguity", pos: "noun", def: "An expression whose meaning cannot be determined from its context", ex: "The report placed strong emphasis on the ambiguity of the process.", syn: [], cat: "general" },
  { w: "ambiguous", pos: "adjective", def: "Open to two or more interpretations; or of uncertain nature or significance; or (often) intended ...", ex: "The results were remarkably ambiguous.", syn: ["equivocal"], cat: "general" },
  { w: "ambivalence", pos: "noun", def: "Mixed feelings or emotions", ex: "The report placed strong emphasis on the ambivalence of the process.", syn: ["ambivalency"], cat: "general" },
  { w: "ambivalent", pos: "adjective", def: "Uncertain or unable to decide about what course to follow", ex: "Was ambivalent about having children.", syn: [], cat: "general" },
  { w: "amend", pos: "verb", def: "Make amendments to", ex: "Amend the document.", syn: [], cat: "general" },
  { w: "amendment", pos: "noun", def: "The act of amending or correcting", ex: "The report placed strong emphasis on the amendment of the process.", syn: [], cat: "general" },
  { w: "amplification", pos: "noun", def: "Addition of extra material or illustration or clarifying detail", ex: "A few remarks added in amplification and defense.", syn: ["elaboration"], cat: "general" },
  { w: "analogy", pos: "noun", def: "An inference that if things agree in some respects they probably agree in others", ex: "The report placed strong emphasis on the analogy of the process.", syn: [], cat: "general" },
  { w: "analysis", pos: "noun", def: "An investigation of the component parts of a whole and their relations in making up the whole", ex: "The report placed strong emphasis on the analysis of the process.", syn: [], cat: "general" },
  { w: "analyze", pos: "verb", def: "Consider in detail and subject to an analysis in order to discover essential features or meaning", ex: "Analyze a sonnet by Shakespeare.", syn: ["analyse", "study", "examine"], cat: "general" },
  { w: "annexation", pos: "noun", def: "Incorporation by joining or uniting", ex: "The report placed strong emphasis on the annexation of the process.", syn: ["appropriation"], cat: "general" },
  { w: "annotation", pos: "noun", def: "A comment or instruction (usually added)", ex: "The study highlighted the annotation as a key factor.", syn: ["note", "notation"], cat: "general" },
  { w: "annual", pos: "noun", def: "(botany) a plant that completes its entire life cycle within the space of a year", ex: "The report placed strong emphasis on the annual of the process.", syn: [], cat: "general" },
  { w: "anomaly", pos: "noun", def: "Deviation from the normal or common order or form or rule", ex: "The report placed strong emphasis on the anomaly of the process.", syn: ["anomalousness"], cat: "general" },
  { w: "antecedent", pos: "noun", def: "Someone from whom you are descended (but usually more remote than a grandparent)", ex: "The report placed strong emphasis on the antecedent of the process.", syn: ["ancestor", "ascendant", "ascendent"], cat: "general" },
  { w: "anthology", pos: "noun", def: "A collection of selected literary passages", ex: "The report placed strong emphasis on the anthology of the process.", syn: [], cat: "general" },
  { w: "anticipate", pos: "verb", def: "Regard something as probable or likely", ex: "Researchers aim to anticipate the underlying trend.", syn: ["expect"], cat: "general" },
  { w: "anticipated", pos: "verb", def: "Regard something as probable or likely", ex: "Researchers aim to anticipated the underlying trend.", syn: ["expect", "anticipate"], cat: "general" },
  { w: "antithesis", pos: "noun", def: "Exact opposite", ex: "His theory is the antithesis of mine.", syn: [], cat: "general" },
  { w: "apparatus", pos: "noun", def: "Equipment designed to serve a specific function", ex: "The report placed strong emphasis on the apparatus of the process.", syn: ["setup"], cat: "general" },
  { w: "apparent", pos: "adjective", def: "Clearly revealed to the mind or the senses or judgment", ex: "The effects of the drought are apparent to anyone who sees the parched fields.", syn: ["evident", "manifest", "patent"], cat: "general" },
  { w: "appearance", pos: "noun", def: "Outward or visible aspect of a person or thing", ex: "The report placed strong emphasis on the appearance of the process.", syn: ["visual aspect"], cat: "general" },
  { w: "appeasement", pos: "noun", def: "The act of appeasing (as by acceding to the demands of)", ex: "The report placed strong emphasis on the appeasement of the process.", syn: ["calming"], cat: "general" },
  { w: "appendix", pos: "noun", def: "Supplementary material that is collected and appended at the back of a book", ex: "The report placed strong emphasis on the appendix of the process.", syn: [], cat: "general" },
  { w: "applicability", pos: "noun", def: "Relevance by virtue of being applicable to the matter at hand", ex: "The report placed strong emphasis on the applicability of the process.", syn: ["pertinence", "pertinency"], cat: "general" },
  { w: "appraisal", pos: "noun", def: "The classification of someone or something with respect to its worth", ex: "The report placed strong emphasis on the appraisal of the process.", syn: ["assessment"], cat: "general" },
  { w: "appreciate", pos: "verb", def: "Recognize with gratitude; be grateful for", ex: "Researchers continue to appreciate the underlying causes.", syn: [], cat: "general" },
  { w: "approach", pos: "noun", def: "Ideas or actions intended to deal with a problem or situation", ex: "His approach to every problem is to draw up a list of pros and cons.", syn: ["attack", "plan of attack"], cat: "cognition" },
  { w: "appropriate", pos: "verb", def: "Give or assign a resource to a particular person or cause", ex: "Researchers aim to appropriate the underlying trend.", syn: ["allow", "earmark", "set aside"], cat: "general" },
  { w: "approval", pos: "noun", def: "The formal act of approving", ex: "The study highlighted the approval as a key factor.", syn: ["blessing", "approving"], cat: "general" },
  { w: "approximate", pos: "verb", def: "Be close or similar", ex: "Her results approximate my own.", syn: ["come close"], cat: "general" },
  { w: "approximated", pos: "verb", def: "Be close or similar", ex: "Researchers aim to approximated the underlying trend.", syn: ["approximate", "come close"], cat: "general" },
  { w: "approximation", pos: "noun", def: "An approximate calculation of quantity or degree or worth", ex: "The study highlighted the approximation as a key factor.", syn: ["estimate", "estimation", "idea"], cat: "general" },
  { w: "aptitude", pos: "noun", def: "Inherent ability", ex: "The report placed strong emphasis on the aptitude of the process.", syn: [], cat: "general" },
  { w: "arbitrary", pos: "adjective", def: "Based on or subject to individual discretion or preference or sometimes impulse or caprice", ex: "An arbitrary decision.", syn: [], cat: "general" },
  { w: "arbitration", pos: "noun", def: "(law) the hearing and determination of a dispute by an impartial referee agreed to by both partie...", ex: "The report placed strong emphasis on the arbitration of the process.", syn: [], cat: "government" },
  { w: "archetype", pos: "noun", def: "Something that serves as a model or a basis for making copies", ex: "The study highlighted the archetype as a key factor.", syn: ["original", "pilot"], cat: "general" },
  { w: "architecture", pos: "noun", def: "An architectural product or work", ex: "The report placed strong emphasis on the architecture of the process.", syn: [], cat: "general" },
  { w: "archive", pos: "noun", def: "A depository containing historical records and documents", ex: "The report placed strong emphasis on the archive of the process.", syn: [], cat: "general" },
  { w: "area", pos: "noun", def: "A particular geographical region of indefinite boundary (usually serving some special purpose or ...", ex: "It was a mountainous area.", syn: ["country"], cat: "society" },
  { w: "arrangement", pos: "noun", def: "The thing arranged or agreed to", ex: "They made arrangements to meet in Chicago.", syn: ["agreement"], cat: "general" },
  { w: "articulate", pos: "verb", def: "Provide with a joint", ex: "Researchers aim to articulate the underlying trend.", syn: ["joint"], cat: "general" },
  { w: "articulation", pos: "noun", def: "The aspect of pronunciation that involves bringing articulatory organs together so as to shape th...", ex: "The report placed strong emphasis on the articulation of the process.", syn: [], cat: "general" },
  { w: "ascendancy", pos: "noun", def: "The state that exists when one person or group has power over another", ex: "The study highlighted the ascendancy as a key factor.", syn: ["dominance", "ascendance", "ascendence"], cat: "government" },
  { w: "ascertain", pos: "verb", def: "Establish after a calculation, investigation, experiment, survey, or study", ex: "Researchers aim to ascertain the underlying trend.", syn: ["determine", "find", "find out"], cat: "general" },
  { w: "aspect", pos: "noun", def: "A distinct feature or element in a problem", ex: "The study highlighted the aspect as a key factor.", syn: ["facet"], cat: "general" },
  { w: "assembly", pos: "noun", def: "A group of machine parts that fit together to form a self-contained unit", ex: "The report placed strong emphasis on the assembly of the process.", syn: [], cat: "general" },
  { w: "assert", pos: "verb", def: "State categorically", ex: "Researchers continue to assert the underlying causes.", syn: ["asseverate", "maintain"], cat: "government" },
  { w: "assertion", pos: "noun", def: "A declaration that is made emphatically (as if no supporting evidence were necessary)", ex: "The report placed strong emphasis on the assertion of the process.", syn: ["averment", "asseveration"], cat: "general" },
  { w: "assess", pos: "verb", def: "Evaluate or estimate the nature, quality, ability, extent, or significance of", ex: "Researchers aim to assess the underlying trend.", syn: ["measure", "evaluate", "valuate"], cat: "general" },
  { w: "assessment", pos: "noun", def: "The classification of someone or something with respect to its worth", ex: "The report placed strong emphasis on the assessment of the process.", syn: ["appraisal"], cat: "general" },
  { w: "assimilate", pos: "verb", def: "Take up mentally", ex: "Researchers aim to assimilate the underlying trend.", syn: ["absorb", "ingest", "take in"], cat: "general" },
  { w: "assimilation", pos: "noun", def: "The state of being assimilated; people of different backgrounds come to see themselves as part of...", ex: "The report placed strong emphasis on the assimilation of the process.", syn: [], cat: "government" },
  { w: "assist", pos: "noun", def: "The activity of contributing to the fulfillment of a need or furtherance of an effort or purpose", ex: "He gave me an assist with the housework.", syn: ["aid", "assistance", "help"], cat: "general" },
  { w: "assume", pos: "verb", def: "Take to be the case or to be true; accept without verification or proof", ex: "I assume his train was late.", syn: ["presume", "take for granted"], cat: "general" },
  { w: "assumption", pos: "noun", def: "A statement that is assumed to be true and from which a conclusion can be drawn", ex: "On the assumption that he has been injured we can infer that he will not to play.", syn: ["premise", "premiss"], cat: "government" },
  { w: "atrophy", pos: "noun", def: "A decrease in size of an organ caused by disease or disuse", ex: "The report placed strong emphasis on the atrophy of the process.", syn: ["wasting", "wasting away"], cat: "general" },
  { w: "attain", pos: "verb", def: "To gain with effort", ex: "Researchers aim to attain the underlying trend.", syn: ["achieve", "accomplish", "reach"], cat: "general" },
  { w: "attainment", pos: "noun", def: "The act of achieving an aim", ex: "The attainment of independence.", syn: [], cat: "general" },
  { w: "attitude", pos: "noun", def: "A complex mental state involving beliefs and feelings and values and dispositions to act in certa...", ex: "He had the attitude that work was fun.", syn: ["mental attitude"], cat: "government" },
  { w: "attribute", pos: "noun", def: "A construct whereby objects or individuals can be distinguished", ex: "The study highlighted the attribute as a key factor.", syn: ["property", "dimension"], cat: "general" },
  { w: "augment", pos: "verb", def: "Enlarge or increase", ex: "The recent speech of the president augmented tensions in the Near East.", syn: [], cat: "general" },
  { w: "augmentation", pos: "noun", def: "The amount by which something increases", ex: "The report placed strong emphasis on the augmentation of the process.", syn: [], cat: "general" },
  { w: "authenticate", pos: "verb", def: "Establish the authenticity of something", ex: "Researchers continue to authenticate the underlying causes.", syn: [], cat: "general" },
  { w: "authenticated", pos: "verb", def: "Establish the authenticity of something", ex: "Researchers continue to authenticated the underlying causes.", syn: ["authenticate"], cat: "general" },
  { w: "authenticity", pos: "noun", def: "Undisputed credibility", ex: "The report placed strong emphasis on the authenticity of the process.", syn: ["genuineness", "legitimacy"], cat: "general" },
  { w: "authority", pos: "noun", def: "The power or right to give orders or make decisions", ex: "He has the authority to issue warrants.", syn: ["authorization", "authorisation", "potency"], cat: "general" },
  { w: "authorization", pos: "noun", def: "A document giving an official instruction or command", ex: "The report placed strong emphasis on the authorization of the process.", syn: ["mandate", "authorisation"], cat: "general" },
  { w: "autonomy", pos: "noun", def: "Immunity from arbitrary exercise of authority: political independence", ex: "The report placed strong emphasis on the autonomy of the process.", syn: ["liberty"], cat: "government" },
  { w: "available", pos: "adjective", def: "Obtainable or accessible and ready for use or service", ex: "Kept a fire extinguisher available.", syn: [], cat: "general" },
  { w: "aware", pos: "adjective", def: "(sometimes followed by `of') having or showing knowledge or understanding or realization or perce...", ex: "Was aware of his opponent's hostility.", syn: ["cognizant", "cognisant"], cat: "general" },
  { w: "axiom", pos: "noun", def: "A saying that is widely accepted on its own merits", ex: "The report placed strong emphasis on the axiom of the process.", syn: ["maxim"], cat: "general" },
  { w: "basis", pos: "noun", def: "A relation that provides the foundation for something", ex: "The study highlighted the basis as a key factor.", syn: ["footing", "ground"], cat: "general" },
  { w: "benchmark", pos: "noun", def: "A standard by which something can be measured or judged", ex: "His painting sets the benchmark of quality.", syn: [], cat: "general" },
  { w: "beneficial", pos: "adjective", def: "Promoting or enhancing well-being", ex: "An arms limitation agreement beneficial to all countries.", syn: ["good"], cat: "general" },
  { w: "benefit", pos: "noun", def: "Financial assistance in time of need", ex: "The report placed strong emphasis on the benefit of the process.", syn: [], cat: "business" },
  { w: "bias", pos: "noun", def: "A partiality that prevents objective consideration of an issue or situation", ex: "The report placed strong emphasis on the bias of the process.", syn: ["prejudice", "preconception"], cat: "general" },
  { w: "biodiversity", pos: "noun", def: "The diversity of plant and animal life in a particular habitat (or in the world as a whole)", ex: "A high level of biodiversity is desirable.", syn: [], cat: "general" },
  { w: "blend", pos: "noun", def: "An occurrence of thorough mixing", ex: "The report placed strong emphasis on the blend of the process.", syn: [], cat: "general" },
  { w: "boundary", pos: "noun", def: "The line or plane indicating the limit or extent of something", ex: "The report placed strong emphasis on the boundary of the process.", syn: ["bound", "bounds"], cat: "general" },
  { w: "breakthrough", pos: "noun", def: "A productive insight", ex: "The report placed strong emphasis on the breakthrough of the process.", syn: ["discovery", "find"], cat: "general" },
  { w: "bureaucratic", pos: "adjective", def: "Of or relating to or resembling a bureaucrat or bureaucracy", ex: "His bureaucratic behavior annoyed his colleagues.", syn: [], cat: "general" },
  { w: "byproduct", pos: "noun", def: "A secondary and sometimes unexpected consequence", ex: "The report placed strong emphasis on the byproduct of the process.", syn: ["by-product"], cat: "general" },
  { w: "calculation", pos: "noun", def: "The procedure of calculating; determining something by mathematical or logical methods", ex: "The report placed strong emphasis on the calculation of the process.", syn: ["computation", "computing"], cat: "cognition" },
  { w: "calibrate", pos: "verb", def: "Make fine adjustments or divide into marked intervals for optimal measuring", ex: "Calibrate an instrument.", syn: ["graduate", "fine-tune"], cat: "general" },
  { w: "calibration", pos: "noun", def: "The act of checking or adjusting (by comparison with a standard) the accuracy of a measuring inst...", ex: "The thermometer needed calibration.", syn: ["standardization", "standardisation"], cat: "general" },
  { w: "candid", pos: "adjective", def: "Characterized by directness in manner or speech; without subtlety or evasion", ex: "The results were remarkably candid.", syn: ["blunt", "forthright", "frank"], cat: "general" },
  { w: "capability", pos: "noun", def: "The quality of being capable -- physically or intellectually or legally", ex: "He worked to the limits of his capability.", syn: ["capableness"], cat: "general" },
  { w: "capacity", pos: "noun", def: "Capability to perform or produce", ex: "Among his gifts is his capacity for true altruism.", syn: [], cat: "general" },
  { w: "capitalize", pos: "verb", def: "Draw advantages from", ex: "Researchers aim to capitalize the underlying trend.", syn: ["capitalise", "take advantage"], cat: "general" },
  { w: "capitulation", pos: "noun", def: "A document containing the terms of surrender", ex: "The report placed strong emphasis on the capitulation of the process.", syn: [], cat: "general" },
  { w: "catalogue", pos: "noun", def: "A complete list of things; usually arranged systematically", ex: "The study highlighted the catalogue as a key factor.", syn: ["catalog"], cat: "general" },
  { w: "catalyst", pos: "noun", def: "(chemistry) a substance that initiates or accelerates a chemical reaction without itself being af...", ex: "The report placed strong emphasis on the catalyst of the process.", syn: ["accelerator"], cat: "general" },
  { w: "categorization", pos: "noun", def: "A group of people or things arranged by class or category", ex: "The report placed strong emphasis on the categorization of the process.", syn: ["classification", "categorisation"], cat: "society" },
  { w: "category", pos: "noun", def: "A collection of things sharing a common attribute", ex: "The study highlighted the category as a key factor.", syn: ["class", "family"], cat: "general" },
  { w: "causality", pos: "noun", def: "The relation between causes and effects", ex: "The report placed strong emphasis on the causality of the process.", syn: [], cat: "general" },
  { w: "causation", pos: "noun", def: "The act of causing something to happen", ex: "The report placed strong emphasis on the causation of the process.", syn: ["causing"], cat: "general" },
  { w: "certification", pos: "noun", def: "The act of certifying or bestowing a franchise on", ex: "The report placed strong emphasis on the certification of the process.", syn: ["enfranchisement"], cat: "general" },
  { w: "cessation", pos: "noun", def: "A stopping", ex: "A cessation of the thunder.", syn: ["surcease"], cat: "general" },
  { w: "challenge", pos: "noun", def: "A demanding or stimulating situation", ex: "They reacted irrationally to the challenge of Russian power.", syn: [], cat: "general" },
  { w: "channel", pos: "noun", def: "A path over which electrical signals can pass", ex: "A channel is typically what you rent from a telephone company.", syn: ["transmission channel"], cat: "general" },
  { w: "chapter", pos: "noun", def: "A subdivision of a written work; usually numbered and titled", ex: "He read a chapter every night before falling asleep.", syn: [], cat: "general" },
  { w: "characteristic", pos: "noun", def: "A prominent attribute or aspect of something", ex: "The study highlighted the characteristic as a key factor.", syn: ["feature"], cat: "general" },
  { w: "chemical", pos: "noun", def: "Material produced by or used in a reaction involving changes in atoms or molecules", ex: "The report placed strong emphasis on the chemical of the process.", syn: ["chemical substance"], cat: "change" },
  { w: "circulation", pos: "noun", def: "The dissemination of copies of periodicals (as newspapers or magazines)", ex: "The report placed strong emphasis on the circulation of the process.", syn: [], cat: "general" },
  { w: "circumstance", pos: "noun", def: "A condition that accompanies or influences some event or activity", ex: "The report placed strong emphasis on the circumstance of the process.", syn: [], cat: "general" },
  { w: "circumvent", pos: "verb", def: "Surround so as to force to give up", ex: "Researchers aim to circumvent the underlying trend.", syn: ["besiege", "beleaguer", "surround"], cat: "general" },
  { w: "civil", pos: "adjective", def: "Applying to ordinary citizens as contrasted with the military", ex: "Civil authorities.", syn: [], cat: "general" },
  { w: "clarification", pos: "noun", def: "An interpretation that removes obstacles to understanding", ex: "The professor's clarification helped her to understand the textbook.", syn: ["elucidation", "illumination"], cat: "general" },
  { w: "clarify", pos: "verb", def: "Make clear and (more) comprehensible", ex: "Clarify the mystery surrounding her death.", syn: ["clear up", "elucidate"], cat: "general" },
  { w: "classic", pos: "noun", def: "A creation of the highest excellence", ex: "The report placed strong emphasis on the classic of the process.", syn: [], cat: "science" },
  { w: "classification", pos: "noun", def: "The act of distributing things into classes or categories of the same type", ex: "The report placed strong emphasis on the classification of the process.", syn: ["categorization", "categorisation", "compartmentalization"], cat: "general" },
  { w: "clause", pos: "noun", def: "(grammar) an expression including a subject and predicate but not constituting a complete sentence", ex: "The report placed strong emphasis on the clause of the process.", syn: [], cat: "general" },
  { w: "coalition", pos: "noun", def: "An organization of people (or countries) involved in a pact or treaty", ex: "The report placed strong emphasis on the coalition of the process.", syn: ["alliance", "alignment", "alinement"], cat: "society" },
  { w: "code", pos: "noun", def: "A set of rules or principles or laws (especially written ones)", ex: "The report placed strong emphasis on the code of the process.", syn: ["codification"], cat: "government" },
  { w: "coefficient", pos: "noun", def: "A constant number that serves as a measure of some property or characteristic", ex: "The report placed strong emphasis on the coefficient of the process.", syn: [], cat: "general" },
  { w: "cognizant", pos: "adjective", def: "(sometimes followed by `of') having or showing knowledge or understanding or realization or perce...", ex: "The results were remarkably cognizant.", syn: ["aware", "cognisant"], cat: "general" },
  { w: "coherence", pos: "noun", def: "The state of cohering or sticking together", ex: "The report placed strong emphasis on the coherence of the process.", syn: ["coherency", "cohesion", "cohesiveness"], cat: "government" },
  { w: "coherent", pos: "adjective", def: "Marked by an orderly, logical, and aesthetically consistent relation of parts", ex: "A coherent argument.", syn: ["consistent", "logical", "ordered"], cat: "cognition" },
  { w: "cohesion", pos: "noun", def: "The state of cohering or sticking together", ex: "The report placed strong emphasis on the cohesion of the process.", syn: ["coherence", "coherency", "cohesiveness"], cat: "government" },
  { w: "coincide", pos: "verb", def: "Go with, fall together", ex: "Researchers continue to coincide the underlying causes.", syn: ["co-occur", "cooccur"], cat: "general" },
  { w: "collaborate", pos: "verb", def: "Work together on a common enterprise of project", ex: "Researchers aim to collaborate the underlying trend.", syn: ["join forces", "cooperate", "get together"], cat: "general" },
  { w: "collaboration", pos: "noun", def: "Act of working jointly", ex: "They worked either in collaboration or independently.", syn: ["coaction"], cat: "general" },
  { w: "collection", pos: "noun", def: "Several things grouped together or considered as a whole", ex: "The report placed strong emphasis on the collection of the process.", syn: ["aggregation", "accumulation", "assemblage"], cat: "general" },
  { w: "colonization", pos: "noun", def: "The act of colonizing; the establishment of colonies", ex: "The British colonization of America.", syn: ["colonisation", "settlement"], cat: "general" },
  { w: "combination", pos: "noun", def: "A collection of things that have been combined; an assemblage of separate parts or qualities", ex: "The report placed strong emphasis on the combination of the process.", syn: [], cat: "general" },
  { w: "commence", pos: "verb", def: "Take the first step or steps in carrying out an action", ex: "Researchers aim to commence the underlying trend.", syn: ["get down", "begin", "get"], cat: "general" },
  { w: "commencement", pos: "noun", def: "The time at which something is supposed to begin", ex: "The study highlighted the commencement as a key factor.", syn: ["beginning", "first", "outset"], cat: "general" },
  { w: "comment", pos: "noun", def: "A statement that expresses a personal opinion or belief or adds information", ex: "From time to time she contributed a personal comment on his account.", syn: ["remark", "input"], cat: "government" },
  { w: "commentary", pos: "noun", def: "A written explanation or criticism or illustration that is added to a book or other textual material", ex: "The study highlighted the commentary as a key factor.", syn: ["comment"], cat: "general" },
  { w: "commercialization", pos: "noun", def: "The act of commercializing something; involving something in commerce", ex: "My father considered the commercialization of Christmas to be a sacrilege.", syn: ["commercialisation"], cat: "general" },
  { w: "commission", pos: "noun", def: "A special group delegated to consider some matter;  - Milton Berle", ex: "The study highlighted the commission as a key factor.", syn: ["committee"], cat: "general" },
  { w: "commit", pos: "verb", def: "Perform an act, usually with a negative connotation", ex: "Researchers aim to commit the underlying trend.", syn: ["perpetrate", "pull"], cat: "general" },
  { w: "commodity", pos: "noun", def: "Articles of commerce", ex: "The report placed strong emphasis on the commodity of the process.", syn: ["trade good", "good"], cat: "general" },
  { w: "communicate", pos: "verb", def: "Transmit information", ex: "Please communicate this message to all employees.", syn: ["pass on", "pass", "pass along"], cat: "general" },
  { w: "communication", pos: "noun", def: "The activity of communicating; the activity of conveying information", ex: "They could not act without official communication from Moscow.", syn: ["communicating"], cat: "general" },
  { w: "community", pos: "noun", def: "A group of people living in a particular local area", ex: "The team is drawn from all parts of the community.", syn: [], cat: "society" },
  { w: "compatibility", pos: "noun", def: "A feeling of sympathetic understanding", ex: "The report placed strong emphasis on the compatibility of the process.", syn: [], cat: "general" },
  { w: "compensate", pos: "verb", def: "Adjust for", ex: "Researchers aim to compensate the underlying trend.", syn: ["counterbalance", "correct", "make up"], cat: "general" },
  { w: "compilation", pos: "noun", def: "Something that is compiled (as into a single book or file)", ex: "The report placed strong emphasis on the compilation of the process.", syn: ["digest"], cat: "general" },
  { w: "complement", pos: "noun", def: "A word or phrase used to complete a grammatical construction", ex: "The report placed strong emphasis on the complement of the process.", syn: [], cat: "general" },
  { w: "complex", pos: "noun", def: "A conceptual whole made up of complicated and related parts", ex: "The complex of shopping malls, houses, and roads created a new town.", syn: ["composite"], cat: "cognition" },
  { w: "compliance", pos: "noun", def: "Acting according to certain accepted standards", ex: "The study highlighted the compliance as a key factor.", syn: ["conformity", "conformation", "abidance"], cat: "general" },
  { w: "component", pos: "noun", def: "An abstract part of something", ex: "Jealousy was a component of his character.", syn: ["constituent", "element", "factor"], cat: "general" },
  { w: "composite", pos: "noun", def: "A conceptual whole made up of complicated and related parts", ex: "The study highlighted the composite as a key factor.", syn: ["complex"], cat: "cognition" },
  { w: "composition", pos: "noun", def: "The spatial property resulting from the arrangement of parts in relation to each other and to the...", ex: "Harmonious composition is essential in a serious work of art.", syn: ["composing"], cat: "general" },
  { w: "compound", pos: "noun", def: "A whole formed by a union of two or more elements or parts", ex: "The report placed strong emphasis on the compound of the process.", syn: [], cat: "general" },
  { w: "comprehend", pos: "verb", def: "Get the meaning of something", ex: "Do you comprehend the meaning of this letter?.", syn: ["grok", "get the picture", "savvy"], cat: "general" },
  { w: "comprehensive", pos: "noun", def: "An intensive examination testing a student's proficiency in some special field of knowledge", ex: "The study highlighted the comprehensive as a key factor.", syn: ["comprehensive examination", "comp"], cat: "general" },
  { w: "comprise", pos: "verb", def: "Be composed of", ex: "The land he conquered comprised several provinces.", syn: ["consist"], cat: "general" },
  { w: "compromise", pos: "noun", def: "A middle way between two extremes", ex: "The report placed strong emphasis on the compromise of the process.", syn: ["via media"], cat: "general" },
  { w: "computation", pos: "noun", def: "The procedure of calculating; determining something by mathematical or logical methods", ex: "The report placed strong emphasis on the computation of the process.", syn: ["calculation", "computing"], cat: "cognition" },
  { w: "compute", pos: "verb", def: "Make a mathematical calculation or computation", ex: "Researchers continue to compute the underlying causes.", syn: ["calculate", "cipher", "cypher"], cat: "general" },
  { w: "conceive", pos: "verb", def: "Have the idea for", ex: "He conceived of a robot that would help paralyzed patients.", syn: ["gestate", "conceptualize", "conceptualise"], cat: "cognition" },
  { w: "concentrate", pos: "noun", def: "The desired mineral that is left after impurities have been removed from mined ore", ex: "The report placed strong emphasis on the concentrate of the process.", syn: ["dressed ore"], cat: "general" },
  { w: "concept", pos: "noun", def: "An abstract or general idea inferred or derived from specific instances", ex: "The report placed strong emphasis on the concept of the process.", syn: ["conception", "construct"], cat: "science" },
  { w: "conception", pos: "noun", def: "An abstract or general idea inferred or derived from specific instances", ex: "The report placed strong emphasis on the conception of the process.", syn: ["concept", "construct"], cat: "science" },
  { w: "conceptualization", pos: "noun", def: "Inventing or contriving an idea or explanation and formulating it mentally", ex: "The report placed strong emphasis on the conceptualization of the process.", syn: ["conceptualisation", "formulation"], cat: "cognition" },
  { w: "conceptualize", pos: "verb", def: "Have the idea for", ex: "Researchers aim to conceptualize the underlying trend.", syn: ["gestate", "conceive", "conceptualise"], cat: "cognition" },
  { w: "concession", pos: "noun", def: "A contract granting the right to operate a subsidiary business", ex: "He got the beer concession at the ball park.", syn: ["grant"], cat: "business" },
  { w: "conciliation", pos: "noun", def: "The state of manifesting goodwill and cooperation after being reconciled", ex: "There was a brief period of conciliation but the fighting soon resumed.", syn: [], cat: "government" },
  { w: "conclude", pos: "verb", def: "Decide by reasoning; draw or come to a conclusion", ex: "Researchers aim to conclude the underlying trend.", syn: ["reason", "reason out"], cat: "cognition" },
  { w: "conclusive", pos: "adjective", def: "Forming an end or termination; especially putting an end to doubt or question", ex: "Conclusive proof.", syn: [], cat: "general" },
  { w: "conduct", pos: "noun", def: "Manner of acting or controlling yourself", ex: "The report placed strong emphasis on the conduct of the process.", syn: ["behavior", "behaviour", "doings"], cat: "general" },
  { w: "confer", pos: "verb", def: "Have a conference in order to talk something over", ex: "We conferred about a plan of action.", syn: ["confabulate", "confab", "consult"], cat: "general" },
  { w: "configuration", pos: "noun", def: "An arrangement of parts or elements", ex: "The outcome depends on the configuration of influences at the time.", syn: ["constellation"], cat: "general" },
  { w: "confine", pos: "verb", def: "Place limits on (extent or access)", ex: "Researchers aim to confine the underlying trend.", syn: ["restrict", "restrain", "trammel"], cat: "general" },
  { w: "confirm", pos: "verb", def: "Establish or strengthen as with new evidence or facts", ex: "His story confirmed my doubts.", syn: ["corroborate", "sustain", "substantiate"], cat: "general" },
  { w: "confirmation", pos: "noun", def: "Additional proof that something that was believed (some fact or hypothesis or theory) is correct", ex: "Fossils provided further confirmation of the evolutionary theory.", syn: ["verification", "check", "substantiation"], cat: "general" },
  { w: "conflict", pos: "noun", def: "An open clash between two opposing groups (or individuals); --Thomas Paine", ex: "The harder the conflict the more glorious the triumph.", syn: ["struggle", "battle"], cat: "general" },
  { w: "conformity", pos: "noun", def: "Correspondence in form or appearance", ex: "The report placed strong emphasis on the conformity of the process.", syn: ["conformance"], cat: "general" },
  { w: "confrontation", pos: "noun", def: "A bold challenge", ex: "The report placed strong emphasis on the confrontation of the process.", syn: [], cat: "general" },
  { w: "congruence", pos: "noun", def: "The quality of agreeing; being suitable and appropriate", ex: "The report placed strong emphasis on the congruence of the process.", syn: ["congruity", "congruousness"], cat: "general" },
  { w: "conjecture", pos: "noun", def: "A hypothesis that has been formed by speculating or conjecturing (usually with little hard evidence)", ex: "The study highlighted the conjecture as a key factor.", syn: ["speculation"], cat: "general" },
  { w: "connotation", pos: "noun", def: "What you must know in order to determine the reference of an expression", ex: "The report placed strong emphasis on the connotation of the process.", syn: ["intension"], cat: "general" },
  { w: "consensus", pos: "noun", def: "Agreement in the judgment or opinion reached by a group as a whole", ex: "The lack of consensus reflected differences in theoretical positions.", syn: [], cat: "general" },
  { w: "consent", pos: "noun", def: "Permission to do something", ex: "He indicated his consent.", syn: [], cat: "general" },
  { w: "consequence", pos: "noun", def: "A phenomenon that follows and is caused by some previous phenomenon", ex: "The study highlighted the consequence as a key factor.", syn: ["effect", "outcome", "result"], cat: "general" },
  { w: "consequent", pos: "adjective", def: "Following or accompanying as a consequence", ex: "The results were remarkably consequent.", syn: ["attendant", "accompanying", "concomitant"], cat: "general" },
  { w: "conservation", pos: "noun", def: "An occurrence of improvement by virtue of preventing loss or injury or other change", ex: "The report placed strong emphasis on the conservation of the process.", syn: ["preservation"], cat: "change" },
  { w: "considerable", pos: "adjective", def: "Large or relatively large in number or amount or extent or degree", ex: "A considerable quantity.", syn: [], cat: "general" },
  { w: "consist", pos: "verb", def: "Originate (in)", ex: "Researchers aim to consist the underlying trend.", syn: ["dwell", "lie", "lie in"], cat: "general" },
  { w: "consolidate", pos: "verb", def: "Unite into one", ex: "The companies consolidated.", syn: [], cat: "general" },
  { w: "consolidation", pos: "noun", def: "Combining into a solid mass", ex: "The report placed strong emphasis on the consolidation of the process.", syn: [], cat: "general" },
  { w: "consortium", pos: "noun", def: "An association of companies for some definite purpose", ex: "The report placed strong emphasis on the consortium of the process.", syn: ["pool", "syndicate"], cat: "general" },
  { w: "constant", pos: "noun", def: "A quantity that does not vary", ex: "The report placed strong emphasis on the constant of the process.", syn: ["constant quantity", "invariable"], cat: "general" },
  { w: "constituent", pos: "noun", def: "An artifact that is one of the individual parts of which a composite entity is made up; especiall...", ex: "The study highlighted the constituent as a key factor.", syn: ["component", "element"], cat: "general" },
  { w: "constitute", pos: "verb", def: "Form or compose", ex: "Researchers aim to constitute the underlying trend.", syn: ["represent", "make up", "comprise"], cat: "general" },
  { w: "constrain", pos: "verb", def: "Hold back", ex: "Researchers continue to constrain the underlying causes.", syn: ["restrain", "encumber", "cumber"], cat: "general" },
  { w: "constraint", pos: "noun", def: "The state of being physically constrained", ex: "The study highlighted the constraint as a key factor.", syn: ["restraint"], cat: "government" },
  { w: "construct", pos: "noun", def: "An abstract or general idea inferred or derived from specific instances", ex: "The report placed strong emphasis on the construct of the process.", syn: ["concept", "conception"], cat: "science" },
  { w: "consult", pos: "verb", def: "Get or ask advice from", ex: "Consult your local broker.", syn: ["confer with"], cat: "general" },
  { w: "consultation", pos: "noun", def: "A conference (usually with someone important)", ex: "He had a consultation with the judge.", syn: ["audience", "interview"], cat: "general" },
  { w: "consumer", pos: "noun", def: "A person who uses goods or services", ex: "The report placed strong emphasis on the consumer of the process.", syn: [], cat: "general" },
  { w: "contact", pos: "noun", def: "Close interaction", ex: "They kept in daily contact.", syn: [], cat: "general" },
  { w: "contemplate", pos: "verb", def: "Look at thoughtfully; observe deep in thought", ex: "Contemplate one's navel.", syn: [], cat: "cognition" },
  { w: "contemporary", pos: "noun", def: "A person of nearly the same age as another", ex: "The report placed strong emphasis on the contemporary of the process.", syn: ["coeval"], cat: "general" },
  { w: "contention", pos: "noun", def: "A point asserted as part of an argument", ex: "The report placed strong emphasis on the contention of the process.", syn: [], cat: "general" },
  { w: "context", pos: "noun", def: "Discourse that surrounds a language unit and helps to determine its interpretation", ex: "The report placed strong emphasis on the context of the process.", syn: ["linguistic context", "context of use"], cat: "general" },
  { w: "contingency", pos: "noun", def: "A possible event or occurrence or result", ex: "The report placed strong emphasis on the contingency of the process.", syn: ["eventuality", "contingence"], cat: "general" },
  { w: "continuum", pos: "noun", def: "A continuous nonspatial whole or extent or succession in which no part or portion is distinct or ...", ex: "The report placed strong emphasis on the continuum of the process.", syn: [], cat: "general" },
  { w: "contract", pos: "noun", def: "A binding agreement between two or more persons that is enforceable by law", ex: "The report placed strong emphasis on the contract of the process.", syn: [], cat: "government" },
  { w: "contradict", pos: "verb", def: "Be in contradiction with", ex: "Researchers continue to contradict the underlying causes.", syn: ["belie", "negate"], cat: "general" },
  { w: "contradiction", pos: "noun", def: "Opposition between two conflicting forces or ideas", ex: "The report placed strong emphasis on the contradiction of the process.", syn: [], cat: "cognition" },
  { w: "contradictory", pos: "noun", def: "Two propositions are contradictories if both cannot be true (or both cannot be false) at the same...", ex: "The report placed strong emphasis on the contradictory of the process.", syn: [], cat: "general" },
  { w: "contrary", pos: "noun", def: "A relation of direct opposition", ex: "The study highlighted the contrary as a key factor.", syn: ["reverse", "opposite"], cat: "general" },
  { w: "contrast", pos: "noun", def: "The opposition or dissimilarity of things that are compared; ,", ex: "The study highlighted the contrast as a key factor.", syn: ["direct contrast"], cat: "general" },
  { w: "contribute", pos: "verb", def: "Bestow a quality on", ex: "Researchers aim to contribute the underlying trend.", syn: ["lend", "impart", "bestow"], cat: "general" },
  { w: "controversial", pos: "adjective", def: "Marked by or capable of arousing controversy", ex: "The issue of the death penalty is highly controversial.", syn: [], cat: "general" },
  { w: "controversy", pos: "noun", def: "A contentious speech act; a dispute where there is strong disagreement", ex: "The study highlighted the controversy as a key factor.", syn: ["contention", "contestation", "disputation"], cat: "general" },
  { w: "conundrum", pos: "noun", def: "A difficult problem", ex: "The report placed strong emphasis on the conundrum of the process.", syn: ["riddle", "enigma", "brain-teaser"], cat: "general" },
  { w: "convene", pos: "verb", def: "Meet formally", ex: "The council convened last week.", syn: [], cat: "general" },
  { w: "convergence", pos: "noun", def: "The occurrence of two or more things coming together", ex: "The report placed strong emphasis on the convergence of the process.", syn: [], cat: "general" },
  { w: "conversation", pos: "noun", def: "The use of speech for informal exchange of views or ideas or information etc.", ex: "The report placed strong emphasis on the conversation of the process.", syn: [], cat: "change" },
  { w: "convert", pos: "noun", def: "A person who has been converted to another religious or political belief", ex: "The report placed strong emphasis on the convert of the process.", syn: [], cat: "government" },
  { w: "convey", pos: "verb", def: "Make known; pass on, of information", ex: "She conveyed the message to me.", syn: [], cat: "general" },
  { w: "cooperation", pos: "noun", def: "Joint operation or action", ex: "Their cooperation with us was essential for the success of our mission.", syn: [], cat: "general" },
  { w: "coordinate", pos: "noun", def: "A number that identifies a position relative to an axis", ex: "The report placed strong emphasis on the coordinate of the process.", syn: ["co-ordinate"], cat: "general" },
  { w: "coordination", pos: "noun", def: "The skillful and effective interaction of movements", ex: "The report placed strong emphasis on the coordination of the process.", syn: [], cat: "general" },
  { w: "core", pos: "noun", def: "A small group of indispensable persons or things", ex: "Five periodicals make up the core of their publishing program.", syn: ["nucleus", "core group"], cat: "general" },
  { w: "corporate", pos: "adjective", def: "Of or belonging to a corporation", ex: "Corporate rates.", syn: [], cat: "general" },
  { w: "correlation", pos: "noun", def: "A reciprocal relation between two or more things", ex: "The report placed strong emphasis on the correlation of the process.", syn: ["correlativity"], cat: "general" },
  { w: "correspond", pos: "verb", def: "Be compatible, similar or consistent; coincide in their characteristics", ex: "Researchers aim to correspond the underlying trend.", syn: ["match", "fit", "check"], cat: "general" },
  { w: "correspondence", pos: "noun", def: "Communication by the exchange of letters", ex: "The report placed strong emphasis on the correspondence of the process.", syn: [], cat: "change" },
  { w: "corroborate", pos: "verb", def: "Establish or strengthen as with new evidence or facts", ex: "Researchers aim to corroborate the underlying trend.", syn: ["confirm", "sustain", "substantiate"], cat: "general" },
  { w: "corroboration", pos: "noun", def: "Confirmation that some fact or statement is true through the use of documentary evidence", ex: "The report placed strong emphasis on the corroboration of the process.", syn: ["documentation", "certification"], cat: "government" },
  { w: "counterpart", pos: "noun", def: "A person or thing having the same function or characteristics as another", ex: "The report placed strong emphasis on the counterpart of the process.", syn: ["opposite number", "vis-a-vis"], cat: "general" },
  { w: "coup", pos: "noun", def: "A sudden and decisive change of government illegally or by force", ex: "The report placed strong emphasis on the coup of the process.", syn: ["coup d'etat", "putsch", "takeover"], cat: "government" },
  { w: "couple", pos: "noun", def: "A pair who associate with one another", ex: "The engaged couple.", syn: ["twosome", "duo", "duet"], cat: "general" },
  { w: "covenant", pos: "noun", def: "A signed written agreement between two or more parties (nations) to perform some action", ex: "The report placed strong emphasis on the covenant of the process.", syn: ["compact", "concordat"], cat: "general" },
  { w: "covert", pos: "noun", def: "A flock of coots", ex: "The report placed strong emphasis on the covert of the process.", syn: [], cat: "general" },
  { w: "create", pos: "verb", def: "Make or cause to be or to become", ex: "Researchers aim to create the underlying trend.", syn: ["make"], cat: "general" },
  { w: "creation", pos: "noun", def: "The human act of creating", ex: "The report placed strong emphasis on the creation of the process.", syn: ["creative activity"], cat: "general" },
  { w: "credence", pos: "noun", def: "The mental attitude that something is believable and should be accepted as true", ex: "He gave credence to the gossip.", syn: ["acceptance"], cat: "general" },
  { w: "credential", pos: "noun", def: "A document attesting to the truth of certain stated facts", ex: "The report placed strong emphasis on the credential of the process.", syn: ["certificate", "certification", "credentials"], cat: "government" },
  { w: "credibility", pos: "noun", def: "The quality of being believable or trustworthy", ex: "The report placed strong emphasis on the credibility of the process.", syn: ["credibleness", "believability"], cat: "general" },
  { w: "credit", pos: "noun", def: "Approval", ex: "The study highlighted the credit as a key factor.", syn: ["recognition"], cat: "general" },
  { w: "criteria", pos: "noun", def: "A basis for comparison; a reference point against which other things can be evaluated", ex: "The study highlighted the criteria as a key factor.", syn: ["standard", "criterion", "measure"], cat: "general" },
  { w: "criterion", pos: "noun", def: "A basis for comparison; a reference point against which other things can be evaluated", ex: "The study highlighted the criterion as a key factor.", syn: ["standard", "measure", "touchstone"], cat: "general" },
  { w: "critique", pos: "noun", def: "An essay or article that gives a critical evaluation (as of a book or play)", ex: "The report placed strong emphasis on the critique of the process.", syn: ["review", "critical review", "review article"], cat: "general" },
  { w: "culmination", pos: "noun", def: "A final climactic stage", ex: "Their achievements stand as a culmination of centuries of development.", syn: ["apogee"], cat: "general" },
  { w: "cultivate", pos: "verb", def: "Foster the growth of", ex: "Researchers continue to cultivate the underlying causes.", syn: [], cat: "general" },
  { w: "culture", pos: "noun", def: "A particular society at a particular time and place", ex: "The study highlighted the culture as a key factor.", syn: ["civilization", "civilisation"], cat: "society" },
  { w: "cumulative", pos: "adjective", def: "Increasing by successive addition", ex: "The benefits are cumulative.", syn: ["accumulative"], cat: "general" },
  { w: "cycle", pos: "noun", def: "An interval during which a recurring sequence of events occurs", ex: "The never-ending cycle of the seasons.", syn: ["rhythm", "round"], cat: "general" },
  { w: "data", pos: "noun", def: "A collection of facts from which conclusions may be drawn", ex: "Statistical data.", syn: ["information"], cat: "general" },
  { w: "database", pos: "noun", def: "An organized body of related information", ex: "The report placed strong emphasis on the database of the process.", syn: [], cat: "general" },
  { w: "deadlock", pos: "noun", def: "A situation in which no progress can be made or no advancement is possible", ex: "The study highlighted the deadlock as a key factor.", syn: ["dead end", "impasse", "stalemate"], cat: "general" },
  { w: "debate", pos: "noun", def: "A discussion in which reasons are advanced for and against some proposition or proposal", ex: "The study highlighted the debate as a key factor.", syn: ["argument", "argumentation"], cat: "cognition" },
  { w: "debut", pos: "noun", def: "The act of beginning something new", ex: "They looked forward to the debut of their new product line.", syn: ["introduction", "first appearance", "launching"], cat: "general" },
  { w: "decade", pos: "noun", def: "A period of 10 years", ex: "The report placed strong emphasis on the decade of the process.", syn: ["decennary", "decennium"], cat: "general" },
  { w: "decay", pos: "noun", def: "The process of gradually becoming inferior", ex: "The report placed strong emphasis on the decay of the process.", syn: [], cat: "change" },
  { w: "declaration", pos: "noun", def: "A statement that is emphatic and explicit (spoken or written)", ex: "The report placed strong emphasis on the declaration of the process.", syn: [], cat: "government" },
  { w: "decline", pos: "noun", def: "Change toward something smaller or lower", ex: "The report placed strong emphasis on the decline of the process.", syn: ["diminution"], cat: "change" },
  { w: "decomposition", pos: "noun", def: "The analysis of a vector field", ex: "The report placed strong emphasis on the decomposition of the process.", syn: ["vector decomposition"], cat: "general" },
  { w: "decree", pos: "noun", def: "A legally binding command or decision entered on the court record (as if issued by a court or judge)", ex: "The study highlighted the decree as a key factor.", syn: ["edict", "fiat", "order"], cat: "general" },
  { w: "deduce", pos: "verb", def: "Reason by deduction; establish by deduction", ex: "Researchers continue to deduce the underlying causes.", syn: ["infer", "deduct", "derive"], cat: "cognition" },
  { w: "deduction", pos: "noun", def: "A reduction in the gross amount on which a tax is calculated; reduces taxes by the percentage fix...", ex: "The report placed strong emphasis on the deduction of the process.", syn: ["tax write-off", "tax deduction"], cat: "general" },
  { w: "defiance", pos: "noun", def: "Intentionally contemptuous behavior or attitude", ex: "The report placed strong emphasis on the defiance of the process.", syn: ["rebelliousness"], cat: "general" },
  { w: "deficiency", pos: "noun", def: "The state of needing something that is absent or unavailable", ex: "The study highlighted the deficiency as a key factor.", syn: ["lack", "want"], cat: "government" },
  { w: "deficit", pos: "noun", def: "The property of being an amount by which something is less than expected or required", ex: "New blood vessels bud out from the already dilated vascular bed to make up the nutritional deficit.", syn: ["shortage", "shortfall"], cat: "general" },
  { w: "define", pos: "verb", def: "Determine the essential quality of", ex: "Researchers continue to define the underlying causes.", syn: ["specify", "delineate", "delimit"], cat: "general" },
  { w: "definite", pos: "adjective", def: "Precise; explicit and clearly defined", ex: "I want a definite answer.", syn: [], cat: "general" },
  { w: "definitive", pos: "adjective", def: "Clearly defined or formulated; - R.B.Taney", ex: "The results were remarkably definitive.", syn: ["unequivocal"], cat: "general" },
  { w: "degeneration", pos: "noun", def: "The process of declining from a higher to a lower level of effective power or vitality or essenti...", ex: "The report placed strong emphasis on the degeneration of the process.", syn: ["devolution"], cat: "change" },
  { w: "delegation", pos: "noun", def: "A group of representatives or delegates", ex: "The report placed strong emphasis on the delegation of the process.", syn: ["deputation", "commission", "delegacy"], cat: "general" },
  { w: "deliberation", pos: "noun", def: "(usually plural) discussion of all sides of a question", ex: "The deliberations of the jury.", syn: [], cat: "general" },
  { w: "delineate", pos: "verb", def: "Show the form or outline of", ex: "Researchers aim to delineate the underlying trend.", syn: ["define"], cat: "general" },
  { w: "delineation", pos: "noun", def: "A graphic or vivid verbal description", ex: "The study highlighted the delineation as a key factor.", syn: ["word picture", "word-painting", "depiction"], cat: "general" },
  { w: "demarcation", pos: "noun", def: "The boundary of a specific area", ex: "The report placed strong emphasis on the demarcation of the process.", syn: ["limit", "demarcation line"], cat: "general" },
  { w: "demographic", pos: "noun", def: "A statistic characterizing human populations (or segments of human populations broken down by age...", ex: "The report placed strong emphasis on the demographic of the process.", syn: [], cat: "general" },
  { w: "demonstrate", pos: "verb", def: "Give an exhibition of to an interested audience", ex: "Researchers aim to demonstrate the underlying trend.", syn: ["show", "demo", "exhibit"], cat: "general" },
  { w: "denomination", pos: "noun", def: "A group of religious congregations having its own organization and a distinctive faith", ex: "The report placed strong emphasis on the denomination of the process.", syn: [], cat: "general" },
  { w: "denotation", pos: "noun", def: "The act of indicating or pointing out by name", ex: "The report placed strong emphasis on the denotation of the process.", syn: ["indication"], cat: "general" },
  { w: "deny", pos: "verb", def: "Declare untrue; contradict", ex: "Researchers aim to deny the underlying trend.", syn: [], cat: "general" },
  { w: "deplete", pos: "verb", def: "Use up (resources or materials)", ex: "Researchers aim to deplete the underlying trend.", syn: ["consume", "eat up", "use up"], cat: "general" },
  { w: "deprivation", pos: "noun", def: "A state of extreme poverty", ex: "The report placed strong emphasis on the deprivation of the process.", syn: ["privation", "want", "neediness"], cat: "government" },
  { w: "deregulation", pos: "noun", def: "The act of freeing from regulation (especially from governmental regulations)", ex: "The report placed strong emphasis on the deregulation of the process.", syn: ["deregulating"], cat: "government" },
  { w: "derivative", pos: "noun", def: "The result of mathematical differentiation; the instantaneous change of one quantity relative to ...", ex: "The report placed strong emphasis on the derivative of the process.", syn: ["derived function", "differential coefficient", "differential"], cat: "change" },
  { w: "derive", pos: "verb", def: "Reason by deduction; establish by deduction", ex: "Researchers continue to derive the underlying causes.", syn: ["deduce", "infer", "deduct"], cat: "cognition" },
  { w: "design", pos: "noun", def: "The act of working out the form of something (as by making a sketch or outline or plan)", ex: "He contributed to the design of a new instrument.", syn: ["designing"], cat: "general" },
  { w: "designate", pos: "verb", def: "Assign a name or title to", ex: "Researchers continue to designate the underlying causes.", syn: ["denominate"], cat: "general" },
  { w: "designation", pos: "noun", def: "Identifying word or words by which someone or something is called and classified or distinguished...", ex: "The report placed strong emphasis on the designation of the process.", syn: ["appellation", "denomination", "appellative"], cat: "general" },
  { w: "despite", pos: "noun", def: "Lack of respect accompanied by a feeling of intense dislike", ex: "The study highlighted the despite as a key factor.", syn: ["contempt", "disdain", "scorn"], cat: "general" },
  { w: "destitution", pos: "noun", def: "A state without friends or money or prospects", ex: "The report placed strong emphasis on the destitution of the process.", syn: [], cat: "business" },
  { w: "deteriorate", pos: "verb", def: "Become worse or disintegrate", ex: "His mind deteriorated.", syn: [], cat: "general" },
  { w: "deterioration", pos: "noun", def: "A symptom of reduced quality or strength", ex: "The report placed strong emphasis on the deterioration of the process.", syn: ["impairment"], cat: "general" },
  { w: "determinant", pos: "noun", def: "A determining or causal element or factor", ex: "Education is an important determinant of one's outlook on life.", syn: ["determiner", "determinative", "determining factor"], cat: "general" },
  { w: "deterrent", pos: "noun", def: "Something immaterial that interferes with or delays action or progress", ex: "The report placed strong emphasis on the deterrent of the process.", syn: ["hindrance", "hinderance", "impediment"], cat: "general" },
  { w: "detrimental", pos: "adjective", def: "(sometimes followed by `to') causing harm or injury", ex: "The results were remarkably detrimental.", syn: ["damaging", "prejudicial", "prejudicious"], cat: "general" },
  { w: "deviation", pos: "noun", def: "A variation that deviates from the standard or norm", ex: "The deviation from the mean.", syn: ["divergence", "departure", "difference"], cat: "general" },
  { w: "devolution", pos: "noun", def: "The process of declining from a higher to a lower level of effective power or vitality or essenti...", ex: "The report placed strong emphasis on the devolution of the process.", syn: ["degeneration"], cat: "change" },
  { w: "diagnosis", pos: "noun", def: "Identifying the nature or cause of some phenomenon", ex: "The report placed strong emphasis on the diagnosis of the process.", syn: ["diagnosing"], cat: "general" },
  { w: "dialogue", pos: "noun", def: "A conversation between two persons", ex: "The report placed strong emphasis on the dialogue of the process.", syn: ["dialog", "duologue"], cat: "general" },
  { w: "dichotomy", pos: "noun", def: "Being twofold; a classification into two opposed parts or subclasses", ex: "The dichotomy between eastern and western culture.", syn: ["duality"], cat: "general" },
  { w: "differential", pos: "noun", def: "The result of mathematical differentiation; the instantaneous change of one quantity relative to ...", ex: "The report placed strong emphasis on the differential of the process.", syn: ["derived function", "derivative", "differential coefficient"], cat: "change" },
  { w: "differentiate", pos: "verb", def: "Mark as different", ex: "Researchers aim to differentiate the underlying trend.", syn: ["distinguish", "separate", "secern"], cat: "general" },
  { w: "dilemma", pos: "noun", def: "State of uncertainty or perplexity especially as requiring a choice between equally unfavorable o...", ex: "The report placed strong emphasis on the dilemma of the process.", syn: ["quandary"], cat: "government" },
  { w: "dimension", pos: "noun", def: "The magnitude of something in a particular direction (especially length or width or height)", ex: "The report placed strong emphasis on the dimension of the process.", syn: [], cat: "general" },
  { w: "diminish", pos: "verb", def: "Decrease in size, extent, or range", ex: "Researchers aim to diminish the underlying trend.", syn: ["decrease", "lessen", "fall"], cat: "general" },
  { w: "diplomacy", pos: "noun", def: "Negotiation between nations", ex: "The report placed strong emphasis on the diplomacy of the process.", syn: ["diplomatic negotiations"], cat: "general" },
  { w: "directive", pos: "noun", def: "A pronouncement encouraging or banning some activity", ex: "The boss loves to send us directives.", syn: [], cat: "general" },
  { w: "disclose", pos: "verb", def: "Make known to the public information that was previously known only to a few people or that was m...", ex: "The auction house would not disclose the price at which the van Gogh had sold.", syn: ["unwrap", "let on", "bring out"], cat: "society" },
  { w: "discourage", pos: "verb", def: "Try to prevent; show opposition to", ex: "We should discourage this practice among our youth.", syn: ["deter"], cat: "general" },
  { w: "discourse", pos: "noun", def: "Extended verbal expression in speech or writing", ex: "The report placed strong emphasis on the discourse of the process.", syn: [], cat: "general" },
  { w: "discrepancy", pos: "noun", def: "A difference between conflicting facts or claims or opinions", ex: "The study highlighted the discrepancy as a key factor.", syn: ["disagreement", "divergence", "variance"], cat: "general" },
  { w: "discrete", pos: "adjective", def: "Constituting a separate entity or part", ex: "A government with three discrete divisions.", syn: ["distinct"], cat: "general" },
  { w: "discussion", pos: "noun", def: "An extended communication (often interactive) dealing with some particular topic", ex: "The book contains an excellent discussion of modal logic.", syn: ["treatment", "discourse"], cat: "general" },
  { w: "disintegration", pos: "noun", def: "In a decomposed state", ex: "The report placed strong emphasis on the disintegration of the process.", syn: ["decomposition"], cat: "government" },
  { w: "disparity", pos: "noun", def: "Inequality or difference in some respect", ex: "The report placed strong emphasis on the disparity of the process.", syn: [], cat: "general" },
  { w: "disperse", pos: "verb", def: "Distribute loosely", ex: "Researchers aim to disperse the underlying trend.", syn: ["scatter", "sprinkle", "dot"], cat: "general" },
  { w: "dispose", pos: "verb", def: "Give, sell, or transfer to another", ex: "She disposed of her parents' possessions.", syn: [], cat: "general" },
  { w: "dispute", pos: "noun", def: "A disagreement or argument about something important", ex: "He had a dispute with his wife.", syn: ["difference", "difference of opinion", "conflict"], cat: "general" },
  { w: "dissect", pos: "verb", def: "Cut open or cut apart", ex: "Dissect the bodies for analysis.", syn: [], cat: "general" },
  { w: "dissemination", pos: "noun", def: "The opening of a subject to widespread discussion and debate", ex: "The report placed strong emphasis on the dissemination of the process.", syn: ["airing", "public exposure", "spreading"], cat: "general" },
  { w: "dissolution", pos: "noun", def: "Separation into component parts", ex: "The report placed strong emphasis on the dissolution of the process.", syn: ["disintegration"], cat: "general" },
  { w: "distinct", pos: "adjective", def: "(often followed by `from') not alike; different in nature or quality", ex: "Plants of several distinct types.", syn: ["distinguishable"], cat: "general" },
  { w: "distinction", pos: "noun", def: "A discrimination between things as different and distinct", ex: "It is necessary to make a distinction between love and infatuation.", syn: ["differentiation"], cat: "general" },
  { w: "distinguish", pos: "verb", def: "Mark as different", ex: "We distinguish several kinds of maple.", syn: ["separate", "differentiate", "secern"], cat: "general" },
  { w: "distribute", pos: "verb", def: "Administer or bestow, as in small portions", ex: "Researchers aim to distribute the underlying trend.", syn: ["administer", "mete out", "deal"], cat: "general" },
  { w: "distribution", pos: "noun", def: "(statistics) an arrangement of values of a variable showing their observed or theoretical frequen...", ex: "The report placed strong emphasis on the distribution of the process.", syn: ["statistical distribution"], cat: "general" },
  { w: "diverge", pos: "verb", def: "Move or draw apart", ex: "The two paths diverge here.", syn: [], cat: "general" },
  { w: "divergence", pos: "noun", def: "The act of moving away in different direction from a common point", ex: "An angle is formed by the divergence of two straight lines.", syn: ["divergency"], cat: "general" },
  { w: "diversification", pos: "noun", def: "The act of introducing variety (especially in investments or in the variety of goods and services...", ex: "My broker recommended a greater diversification of my investments.", syn: ["variegation"], cat: "general" },
  { w: "document", pos: "noun", def: "Writing that provides information (especially information of an official nature)", ex: "The report placed strong emphasis on the document of the process.", syn: ["written document", "papers"], cat: "general" },
  { w: "domestic", pos: "noun", def: "A servant who is paid to perform menial tasks around the household", ex: "The report placed strong emphasis on the domestic of the process.", syn: ["domestic help", "house servant"], cat: "general" },
  { w: "dominance", pos: "noun", def: "Superior development of one side of the body", ex: "The report placed strong emphasis on the dominance of the process.", syn: ["laterality"], cat: "change" },
  { w: "dominate", pos: "verb", def: "Be larger in number, quantity, power, status or importance", ex: "Researchers aim to dominate the underlying trend.", syn: ["predominate", "rule", "reign"], cat: "general" },
  { w: "domination", pos: "noun", def: "Social control by dominating", ex: "The report placed strong emphasis on the domination of the process.", syn: [], cat: "society" },
  { w: "draft", pos: "noun", def: "A document ordering the payment of money; drawn by one person or bank on another", ex: "The report placed strong emphasis on the draft of the process.", syn: ["bill of exchange", "order of payment"], cat: "business" },
  { w: "drastic", pos: "adjective", def: "Forceful and extreme and rigorous", ex: "Drastic measures.", syn: [], cat: "general" },
  { w: "duality", pos: "noun", def: "Being twofold; a classification into two opposed parts or subclasses", ex: "The study highlighted the duality as a key factor.", syn: ["dichotomy"], cat: "general" },
  { w: "duplication", pos: "noun", def: "A copy that corresponds to an original exactly", ex: "The study highlighted the duplication as a key factor.", syn: ["duplicate"], cat: "general" },
  { w: "duration", pos: "noun", def: "The period of time during which something continues", ex: "The report placed strong emphasis on the duration of the process.", syn: ["continuance"], cat: "general" },
  { w: "dynamic", pos: "noun", def: "An efficient incentive", ex: "They hoped it would act as a spiritual dynamic on all churches.", syn: ["moral force"], cat: "general" },
  { w: "dynamics", pos: "noun", def: "The branch of mechanics concerned with the forces that cause motions of bodies", ex: "The report placed strong emphasis on the dynamics of the process.", syn: ["kinetics"], cat: "general" },
  { w: "eccentricity", pos: "noun", def: "Strange and unconventional behavior", ex: "The report placed strong emphasis on the eccentricity of the process.", syn: [], cat: "general" },
  { w: "economy", pos: "noun", def: "The system of production and distribution and consumption", ex: "The report placed strong emphasis on the economy of the process.", syn: ["economic system"], cat: "general" },
  { w: "ecosystem", pos: "noun", def: "A system formed by the interaction of a community of organisms with their physical environment", ex: "The report placed strong emphasis on the ecosystem of the process.", syn: [], cat: "science" },
  { w: "edict", pos: "noun", def: "A formal or authoritative proclamation", ex: "The report placed strong emphasis on the edict of the process.", syn: [], cat: "general" },
  { w: "elaborate", pos: "verb", def: "Add details, as to an account or idea; clarify the meaning of and discourse in a learned way, usu...", ex: "She elaborated on the main ideas in her dissertation.", syn: ["lucubrate", "expatiate", "exposit"], cat: "cognition" },
  { w: "elaboration", pos: "noun", def: "Addition of extra material or illustration or clarifying detail", ex: "The study highlighted the elaboration as a key factor.", syn: ["amplification"], cat: "general" },
  { w: "electromagnetic", pos: "adjective", def: "Pertaining to or exhibiting magnetism produced by electric charge in motion", ex: "Electromagnetic energy.", syn: [], cat: "general" },
  { w: "element", pos: "noun", def: "An abstract part of something", ex: "The study highlighted the element as a key factor.", syn: ["component", "constituent", "factor"], cat: "general" },
  { w: "elicit", pos: "verb", def: "Call forth (emotions, feelings, and responses)", ex: "Researchers aim to elicit the underlying trend.", syn: ["arouse", "enkindle", "kindle"], cat: "general" },
  { w: "elicitation", pos: "noun", def: "Stimulation that calls up (draws forth) a particular class of behaviors", ex: "The elicitation of his testimony was not easy.", syn: ["evocation", "induction"], cat: "general" },
  { w: "eliminate", pos: "verb", def: "Terminate, end, or take out", ex: "Let's eliminate the course on Akkadian hieroglyphics.", syn: ["extinguish", "get rid of", "do away with"], cat: "general" },
  { w: "elucidate", pos: "verb", def: "Make clear and (more) comprehensible", ex: "Researchers aim to elucidate the underlying trend.", syn: ["clarify", "clear up"], cat: "general" },
  { w: "elucidation", pos: "noun", def: "An act of explaining that serves to clear up and cast light on", ex: "The report placed strong emphasis on the elucidation of the process.", syn: [], cat: "general" },
  { w: "embodiment", pos: "noun", def: "A new personification of a familiar idea", ex: "The embodiment of hope.", syn: ["incarnation", "avatar"], cat: "cognition" },
  { w: "embody", pos: "verb", def: "Represent in bodily form", ex: "Researchers aim to embody the underlying trend.", syn: ["incarnate", "body forth", "substantiate"], cat: "general" },
  { w: "emerge", pos: "verb", def: "Come out into view, as from concealment", ex: "Suddenly, the proprietor emerged from his office.", syn: [], cat: "general" },
  { w: "emergence", pos: "noun", def: "The gradual beginning or coming forth", ex: "Figurines presage the emergence of sculpture in Greece.", syn: ["outgrowth", "growth"], cat: "general" },
  { w: "emphasis", pos: "noun", def: "Special importance or significance", ex: "The red light gave the central figure increased emphasis.", syn: ["accent"], cat: "general" },
  { w: "emphasize", pos: "verb", def: "To stress, single out as important", ex: "Dr. Jones emphasizes exercise in addition to a change in diet.", syn: ["stress", "emphasise", "punctuate"], cat: "general" },
  { w: "empirical", pos: "adjective", def: "Derived from experiment and observation rather than theory", ex: "An empirical basis for an ethical theory.", syn: ["empiric"], cat: "general" },
  { w: "empowerment", pos: "noun", def: "The act of conferring legality or sanction or formal warrant", ex: "The report placed strong emphasis on the empowerment of the process.", syn: ["authorization", "authorisation"], cat: "general" },
  { w: "enable", pos: "verb", def: "Render capable or able for some task", ex: "This skill will enable you to find a job on Wall Street.", syn: [], cat: "general" },
  { w: "enactment", pos: "noun", def: "The passing of a law by a legislative body", ex: "The report placed strong emphasis on the enactment of the process.", syn: ["passage"], cat: "government" },
  { w: "encounter", pos: "noun", def: "A minor short-term fight", ex: "The report placed strong emphasis on the encounter of the process.", syn: ["brush", "clash", "skirmish"], cat: "general" },
  { w: "endeavor", pos: "noun", def: "A purposeful or industrious undertaking (especially one that requires effort or boldness)", ex: "The study highlighted the endeavor as a key factor.", syn: ["enterprise", "endeavour"], cat: "general" },
  { w: "endorse", pos: "verb", def: "Be behind; approve of", ex: "Researchers aim to endorse the underlying trend.", syn: ["back", "indorse", "plump for"], cat: "general" },
  { w: "endorsement", pos: "noun", def: "A promotional statement (as found on the dust jackets of books)", ex: "The study highlighted the endorsement as a key factor.", syn: ["indorsement", "blurb"], cat: "government" },
  { w: "energy", pos: "noun", def: "(physics) a thermodynamic quantity equivalent to the capacity of a physical system to do work; th...", ex: "Energy can take a wide variety of forms.", syn: ["free energy"], cat: "general" },
  { w: "enforce", pos: "verb", def: "Ensure observance of laws and rules", ex: "Researchers aim to enforce the underlying trend.", syn: ["implement", "apply"], cat: "government" },
  { w: "enhance", pos: "verb", def: "Increase", ex: "This will enhance your enjoyment.", syn: ["heighten", "raise"], cat: "general" },
  { w: "enhancement", pos: "noun", def: "An improvement that makes something more agreeable", ex: "The report placed strong emphasis on the enhancement of the process.", syn: ["sweetening"], cat: "general" },
  { w: "enigma", pos: "noun", def: "Something that baffles understanding and cannot be explained", ex: "The study highlighted the enigma as a key factor.", syn: ["mystery", "secret", "closed book"], cat: "general" },
  { w: "ensure", pos: "verb", def: "Make certain of", ex: "This nest egg will ensure a nice retirement for us.", syn: ["guarantee", "insure", "assure"], cat: "general" },
  { w: "entity", pos: "noun", def: "That which is perceived or known or inferred to have its own distinct existence (living or nonliv...", ex: "The report placed strong emphasis on the entity of the process.", syn: [], cat: "general" },
  { w: "entrepreneurial", pos: "adjective", def: "Of or relating to an entrepreneur", ex: "Entrepreneurial risks.", syn: [], cat: "general" },
  { w: "environment", pos: "noun", def: "The totality of surrounding conditions", ex: "He longed for the comfortable environment of his living room.", syn: [], cat: "general" },
  { w: "envisage", pos: "verb", def: "Form a mental image of something that is not present or that is not the case", ex: "Researchers aim to envisage the underlying trend.", syn: ["imagine", "conceive of", "ideate"], cat: "general" },
  { w: "epitome", pos: "noun", def: "A standard or typical example", ex: "The study highlighted the epitome as a key factor.", syn: ["prototype", "paradigm", "image"], cat: "general" },
  { w: "epitomize", pos: "verb", def: "Embody the essential characteristics of or be a typical example of", ex: "Researchers aim to epitomize the underlying trend.", syn: ["typify", "epitomise"], cat: "general" },
  { w: "equate", pos: "verb", def: "Consider or describe as similar, equal, or analogous", ex: "Researchers aim to equate the underlying trend.", syn: ["compare", "liken"], cat: "general" },
  { w: "equilibrium", pos: "noun", def: "A stable situation in which forces cancel one another", ex: "The report placed strong emphasis on the equilibrium of the process.", syn: [], cat: "general" },
  { w: "equip", pos: "verb", def: "Provide with (something) usually for a specific purpose", ex: "The expedition was equipped with proper clothing, food, and other necessities.", syn: ["fit", "fit out", "outfit"], cat: "general" },
  { w: "equivalent", pos: "noun", def: "A person or thing equal to another in value or measure or force or effect or significance etc", ex: "Send two dollars or the equivalent in stamps.", syn: [], cat: "general" },
  { w: "eradicate", pos: "verb", def: "Kill in large numbers", ex: "Researchers aim to eradicate the underlying trend.", syn: ["eliminate", "annihilate", "extinguish"], cat: "general" },
  { w: "eradication", pos: "noun", def: "The complete destruction of every trace of something", ex: "The report placed strong emphasis on the eradication of the process.", syn: ["obliteration"], cat: "general" },
  { w: "error", pos: "noun", def: "A wrong action attributable to bad judgment or ignorance or inattention", ex: "The study highlighted the error as a key factor.", syn: ["mistake", "fault"], cat: "general" },
  { w: "escalate", pos: "verb", def: "Increase in extent or intensity", ex: "The Allies escalated the bombing.", syn: ["intensify", "step up"], cat: "general" },
  { w: "escalation", pos: "noun", def: "An increase to counteract a perceived discrepancy", ex: "Higher wages caused an escalation of prices.", syn: [], cat: "general" },
  { w: "espionage", pos: "noun", def: "The systematic use of spies to get military or political secrets", ex: "The report placed strong emphasis on the espionage of the process.", syn: [], cat: "government" },
  { w: "essence", pos: "noun", def: "The choicest or most essential or most vital part of some idea or experience", ex: "The study highlighted the essence as a key factor.", syn: ["kernel", "substance", "core"], cat: "cognition" },
  { w: "establish", pos: "verb", def: "Set up or found", ex: "Researchers aim to establish the underlying trend.", syn: ["set up", "found", "launch"], cat: "general" },
  { w: "establishment", pos: "noun", def: "The act of forming or establishing something", ex: "The study highlighted the establishment as a key factor.", syn: ["constitution", "formation", "organization"], cat: "general" },
  { w: "estimate", pos: "noun", def: "An approximate calculation of quantity or degree or worth", ex: "An estimate of what it would cost.", syn: ["estimation", "approximation", "idea"], cat: "general" },
  { w: "estimated", pos: "verb", def: "Judge tentatively or form an estimate of (quantities or time)", ex: "Researchers aim to estimated the underlying trend.", syn: ["estimate", "gauge", "approximate"], cat: "general" },
  { w: "estimation", pos: "noun", def: "A document appraising the value of something (as for insurance or taxation)", ex: "The report placed strong emphasis on the estimation of the process.", syn: ["appraisal", "estimate"], cat: "general" },
  { w: "ethnic", pos: "noun", def: "A person who is a member of an ethnic group", ex: "The report placed strong emphasis on the ethnic of the process.", syn: [], cat: "general" },
  { w: "evaluate", pos: "verb", def: "Evaluate or estimate the nature, quality, ability, extent, or significance of", ex: "Researchers aim to evaluate the underlying trend.", syn: ["measure", "valuate", "assess"], cat: "general" },
  { w: "evaluation", pos: "noun", def: "Act of ascertaining or fixing the value or worth of", ex: "The report placed strong emphasis on the evaluation of the process.", syn: ["rating"], cat: "general" },
  { w: "evident", pos: "adjective", def: "Clearly revealed to the mind or the senses or judgment", ex: "The results were remarkably evident.", syn: ["apparent", "manifest", "patent"], cat: "general" },
  { w: "evoke", pos: "verb", def: "Call forth (emotions, feelings, and responses)", ex: "Researchers aim to evoke the underlying trend.", syn: ["arouse", "elicit", "enkindle"], cat: "general" },
  { w: "evolution", pos: "noun", def: "A process in which something passes by degrees to a different stage (especially a more advanced o...", ex: "The study highlighted the evolution as a key factor.", syn: ["development"], cat: "change" },
  { w: "evolve", pos: "verb", def: "Work out", ex: "Researchers aim to evolve the underlying trend.", syn: ["germinate", "develop"], cat: "general" },
  { w: "exacerbate", pos: "verb", def: "Make worse", ex: "Researchers aim to exacerbate the underlying trend.", syn: ["worsen", "aggravate", "exasperate"], cat: "general" },
  { w: "exacerbation", pos: "noun", def: "Action that makes a problem or a disease (or its symptoms) worse", ex: "The study highlighted the exacerbation as a key factor.", syn: ["aggravation"], cat: "general" },
  { w: "examination", pos: "noun", def: "The act of examining something closely (as for mistakes)", ex: "The report placed strong emphasis on the examination of the process.", syn: ["scrutiny"], cat: "general" },
  { w: "excerpt", pos: "noun", def: "A passage selected from a larger work", ex: "He presented excerpts from William James' philosophical writings.", syn: ["excerption", "extract", "selection"], cat: "general" },
  { w: "excess", pos: "noun", def: "A quantity much larger than is needed", ex: "The report placed strong emphasis on the excess of the process.", syn: ["surplus", "surplusage", "nimiety"], cat: "general" },
  { w: "exchange", pos: "noun", def: "Chemical process in which one atom or ion or group changes places with another", ex: "The report placed strong emphasis on the exchange of the process.", syn: [], cat: "change" },
  { w: "exclude", pos: "verb", def: "Prevent from being included or considered or accepted", ex: "The bad results were excluded from the report.", syn: ["except", "leave out", "leave off"], cat: "general" },
  { w: "exegesis", pos: "noun", def: "An explanation or critical interpretation (especially of the Bible)", ex: "The report placed strong emphasis on the exegesis of the process.", syn: [], cat: "general" },
  { w: "exemplify", pos: "verb", def: "Be characteristic of", ex: "Researchers aim to exemplify the underlying trend.", syn: ["represent"], cat: "general" },
  { w: "exemption", pos: "noun", def: "Immunity from an obligation or duty", ex: "The report placed strong emphasis on the exemption of the process.", syn: ["freedom"], cat: "general" },
  { w: "exhibit", pos: "noun", def: "An object or statement produced before a court of law and referred to while giving evidence", ex: "The report placed strong emphasis on the exhibit of the process.", syn: [], cat: "government" },
  { w: "expand", pos: "verb", def: "Extend in one or more directions", ex: "The dough expands.", syn: ["spread out"], cat: "general" },
  { w: "expansion", pos: "noun", def: "The act of increasing (something) in size or volume or quantity or scope", ex: "The report placed strong emphasis on the expansion of the process.", syn: ["enlargement"], cat: "general" },
  { w: "expenditure", pos: "noun", def: "Money paid out; an amount spent", ex: "The report placed strong emphasis on the expenditure of the process.", syn: ["outgo", "spending", "outlay"], cat: "business" },
  { w: "explication", pos: "noun", def: "The act of making clear or removing obscurity from the meaning of a word or symbol or expression ...", ex: "The report placed strong emphasis on the explication of the process.", syn: [], cat: "general" },
  { w: "explicit", pos: "adjective", def: "Precisely and clearly expressed or readily observable; leaving nothing to implication", ex: "Explicit instructions.", syn: ["expressed"], cat: "general" },
  { w: "exploit", pos: "noun", def: "A notable achievement", ex: "The study highlighted the exploit as a key factor.", syn: ["feat", "effort"], cat: "general" },
  { w: "exponential", pos: "noun", def: "A function in which an independent variable appears as an exponent", ex: "The report placed strong emphasis on the exponential of the process.", syn: ["exponential function"], cat: "general" },
  { w: "export", pos: "noun", def: "Commodities (goods or services) sold to a foreign country", ex: "The report placed strong emphasis on the export of the process.", syn: ["exportation"], cat: "general" },
  { w: "expose", pos: "noun", def: "The exposure of an impostor or a fraud", ex: "He published an expose of the graft and corruption in city government.", syn: ["unmasking"], cat: "general" },
  { w: "exposition", pos: "noun", def: "A systematic interpretation or explanation (usually written) of a specific topic", ex: "The report placed strong emphasis on the exposition of the process.", syn: ["expounding"], cat: "general" },
  { w: "extension", pos: "noun", def: "A mutually agreed delay in the date set for the completion of a job or payment of a debt", ex: "They applied for an extension of the loan.", syn: [], cat: "general" },
  { w: "extensive", pos: "adjective", def: "Large in spatial extent or range or scope or quantity", ex: "An extensive Roman settlement in northwest England.", syn: ["extended"], cat: "general" },
  { w: "external", pos: "noun", def: "Outward features", ex: "He enjoyed the solemn externals of religion.", syn: [], cat: "general" },
  { w: "extract", pos: "noun", def: "A solution obtained by steeping or soaking a substance (usually in water)", ex: "The report placed strong emphasis on the extract of the process.", syn: ["infusion"], cat: "general" },
  { w: "extrapolation", pos: "noun", def: "(mathematics) calculation of the value of a function outside the range of known values", ex: "The report placed strong emphasis on the extrapolation of the process.", syn: [], cat: "general" },
  { w: "facet", pos: "noun", def: "A distinct feature or element in a problem", ex: "He studied every facet of the question.", syn: ["aspect"], cat: "general" },
  { w: "facilitate", pos: "verb", def: "Make easier", ex: "You could facilitate the process by sharing your knowledge.", syn: ["ease", "alleviate"], cat: "general" },
  { w: "factor", pos: "noun", def: "Anything that contributes causally to a result", ex: "A number of factors determined the outcome.", syn: [], cat: "general" },
  { w: "feasibility", pos: "noun", def: "The quality of being doable", ex: "The report placed strong emphasis on the feasibility of the process.", syn: ["feasibleness"], cat: "general" },
  { w: "feasible", pos: "adjective", def: "Capable of being done with means at hand and circumstances as they are", ex: "The findings were considered highly feasible by the panel.", syn: ["executable", "practicable", "viable"], cat: "general" },
  { w: "feature", pos: "noun", def: "A prominent attribute or aspect of something", ex: "The map showed roads and other features.", syn: ["characteristic"], cat: "general" },
  { w: "file", pos: "noun", def: "A set of related records (either written or electronic) kept together", ex: "The report placed strong emphasis on the file of the process.", syn: ["data file"], cat: "general" },
  { w: "final", pos: "noun", def: "The final match between the winners of all previous matches in an elimination tournament", ex: "The report placed strong emphasis on the final of the process.", syn: [], cat: "general" },
  { w: "finance", pos: "noun", def: "The commercial activity of providing funds and capital", ex: "The report placed strong emphasis on the finance of the process.", syn: [], cat: "general" },
  { w: "finite", pos: "adjective", def: "Bounded or limited in magnitude or spatial or temporal extent", ex: "The findings were considered highly finite by the panel.", syn: [], cat: "general" },
  { w: "fluctuation", pos: "noun", def: "A wave motion", ex: "The fluctuations of the sea.", syn: [], cat: "general" },
  { w: "focus", pos: "noun", def: "The concentration of attention or energy on something", ex: "The focus of activity shifted to molecular biology.", syn: ["focusing", "focussing", "focal point"], cat: "general" },
  { w: "forecasted", pos: "verb", def: "Predict in advance", ex: "Researchers continue to forecasted the underlying causes.", syn: ["forecast", "calculate"], cat: "general" },
  { w: "formation", pos: "noun", def: "An arrangement of people or things acting as a unit", ex: "A defensive formation.", syn: [], cat: "society" },
  { w: "formula", pos: "noun", def: "A group of symbols that make a mathematical statement", ex: "The report placed strong emphasis on the formula of the process.", syn: ["expression"], cat: "government" },
  { w: "formulate", pos: "verb", def: "Elaborate, as of theories and hypotheses", ex: "Researchers aim to formulate the underlying trend.", syn: ["explicate", "develop"], cat: "general" },
  { w: "formulation", pos: "noun", def: "A substance prepared according to a formula", ex: "The study highlighted the formulation as a key factor.", syn: ["preparation"], cat: "general" },
  { w: "fortification", pos: "noun", def: "Defensive structure consisting of walls or mounds built around a stronghold to strengthen it", ex: "The report placed strong emphasis on the fortification of the process.", syn: ["munition"], cat: "general" },
  { w: "fortify", pos: "verb", def: "Make strong or stronger", ex: "Researchers aim to fortify the underlying trend.", syn: ["strengthen", "beef up"], cat: "general" },
  { w: "foster", pos: "noun", def: "United States songwriter whose songs embody the sentiment of the South before the American Civil ...", ex: "The report placed strong emphasis on the foster of the process.", syn: ["Stephen Foster", "Stephen Collins Foster"], cat: "government" },
  { w: "foundation", pos: "noun", def: "The basis on which something is grounded", ex: "There is little foundation for his objections.", syn: [], cat: "general" },
  { w: "fragmentation", pos: "noun", def: "Separating something into fine particles", ex: "The report placed strong emphasis on the fragmentation of the process.", syn: ["atomization", "atomisation"], cat: "general" },
  { w: "framework", pos: "noun", def: "A hypothetical description of a complex entity or process", ex: "The study highlighted the framework as a key factor.", syn: ["model", "theoretical account"], cat: "change" },
  { w: "fulfill", pos: "verb", def: "Put in effect", ex: "Researchers aim to fulfill the underlying trend.", syn: ["carry through", "accomplish", "execute"], cat: "general" },
  { w: "fulfillment", pos: "noun", def: "A feeling of satisfaction at having achieved your desires", ex: "The report placed strong emphasis on the fulfillment of the process.", syn: ["fulfilment"], cat: "general" },
  { w: "function", pos: "noun", def: "(mathematics) a mathematical relation such that each element of a given set (the domain of the fu...", ex: "The report placed strong emphasis on the function of the process.", syn: ["mathematical function", "single-valued function", "map"], cat: "general" },
  { w: "fund", pos: "noun", def: "A reserve of money set aside for some purpose", ex: "The report placed strong emphasis on the fund of the process.", syn: ["monetary fund"], cat: "business" },
  { w: "fundamental", pos: "noun", def: "Any factor that could be considered important to the understanding of a particular business", ex: "Fundamentals include a company's growth, revenues, earnings, management, and capital structure.", syn: [], cat: "business" },
  { w: "fusion", pos: "noun", def: "An occurrence that involves the production of a union", ex: "The report placed strong emphasis on the fusion of the process.", syn: ["merger", "unification"], cat: "general" },
  { w: "gathering", pos: "noun", def: "A group of persons together in one place", ex: "The report placed strong emphasis on the gathering of the process.", syn: ["assemblage"], cat: "general" },
  { w: "generality", pos: "noun", def: "An idea or conclusion having general application", ex: "The study highlighted the generality as a key factor.", syn: ["generalization", "generalisation"], cat: "science" },
  { w: "generalization", pos: "noun", def: "Reasoning from detailed facts to general principles", ex: "The report placed strong emphasis on the generalization of the process.", syn: ["generalisation", "induction", "inductive reasoning"], cat: "science" },
  { w: "generate", pos: "verb", def: "Bring into existence", ex: "The new manager generated a lot of problems.", syn: ["bring forth"], cat: "general" },
  { w: "generation", pos: "noun", def: "All the people living at the same time or of approximately the same age", ex: "The report placed strong emphasis on the generation of the process.", syn: ["coevals", "contemporaries"], cat: "society" },
  { w: "genesis", pos: "noun", def: "A coming into being", ex: "The report placed strong emphasis on the genesis of the process.", syn: ["generation"], cat: "general" },
  { w: "glean", pos: "verb", def: "Gather, as of natural products", ex: "Researchers aim to glean the underlying trend.", syn: ["reap", "harvest"], cat: "general" },
  { w: "globalisation", pos: "noun", def: "Growth to a global or worldwide scale", ex: "The study highlighted the globalisation as a key factor.", syn: ["globalization"], cat: "general" },
  { w: "globalization", pos: "noun", def: "Growth to a global or worldwide scale", ex: "The globalization of the communication industry.", syn: ["globalisation"], cat: "general" },
  { w: "globe", pos: "noun", def: "The 3rd planet from the sun; the planet we live on", ex: "The study highlighted the globe as a key factor.", syn: ["Earth", "earth", "world"], cat: "general" },
  { w: "goal", pos: "noun", def: "The state of affairs that a plan is intended to achieve and that (when achieved) terminates behav...", ex: "The study highlighted the goal as a key factor.", syn: ["end"], cat: "government" },
  { w: "governance", pos: "noun", def: "The persons (or committees or departments etc.) who make up a body for the purpose of administeri...", ex: "The study highlighted the governance as a key factor.", syn: ["administration", "governing body", "establishment"], cat: "general" },
  { w: "grade", pos: "noun", def: "A body of students who are taught together", ex: "The study highlighted the grade as a key factor.", syn: ["class", "form", "course"], cat: "general" },
  { w: "gradient", pos: "noun", def: "A graded change in the magnitude of some physical quantity or dimension", ex: "The report placed strong emphasis on the gradient of the process.", syn: [], cat: "change" },
  { w: "gradual", pos: "noun", def: "(Roman Catholic Church) an antiphon (usually from the Book of Psalms) immediately after the epist...", ex: "The report placed strong emphasis on the gradual of the process.", syn: [], cat: "general" },
  { w: "grant", pos: "noun", def: "Any monetary aid", ex: "The report placed strong emphasis on the grant of the process.", syn: [], cat: "general" },
  { w: "grapple", pos: "noun", def: "A tool consisting of several hooks for grasping and holding; often thrown with a rope", ex: "The report placed strong emphasis on the grapple of the process.", syn: ["grapnel", "grappler", "grappling hook"], cat: "general" },
  { w: "groundwork", pos: "noun", def: "The fundamental assumptions from which something is begun or developed or calculated or explained", ex: "The study highlighted the groundwork as a key factor.", syn: ["basis", "base", "foundation"], cat: "change" },
  { w: "guarantee", pos: "noun", def: "A written assurance that some product or service will be provided or will meet certain specificat...", ex: "The report placed strong emphasis on the guarantee of the process.", syn: ["warrant", "warrantee", "warranty"], cat: "general" },
  { w: "hardship", pos: "noun", def: "A state of misfortune or affliction", ex: "The study highlighted the hardship as a key factor.", syn: ["adversity", "hard knocks"], cat: "government" },
  { w: "harmonization", pos: "noun", def: "A piece of harmonized music", ex: "The report placed strong emphasis on the harmonization of the process.", syn: ["harmonisation"], cat: "general" },
  { w: "hence", pos: "adverb", def: "(used to introduce a logical conclusion) from that fact or reason or as a result", ex: "The change occurred hence across all regions.", syn: ["therefore", "thence", "thus"], cat: "cognition" },
  { w: "hierarchy", pos: "noun", def: "A series of ordered groupings of people or things within a system", ex: "Put honesty first in her hierarchy of values.", syn: [], cat: "society" },
  { w: "hinder", pos: "verb", def: "Be a hindrance or obstacle to", ex: "Researchers aim to hinder the underlying trend.", syn: ["impede"], cat: "general" },
  { w: "holistic", pos: "adjective", def: "Emphasizing the organic or functional relation between parts and the whole", ex: "The findings were considered highly holistic by the panel.", syn: [], cat: "general" },
  { w: "homeostasis", pos: "noun", def: "(physiology) metabolic equilibrium actively maintained by several complex biological mechanisms t...", ex: "The report placed strong emphasis on the homeostasis of the process.", syn: [], cat: "science" },
  { w: "hypothesis", pos: "noun", def: "A proposal intended to explain certain facts or observations", ex: "The report placed strong emphasis on the hypothesis of the process.", syn: [], cat: "general" },
  { w: "hypothetical", pos: "noun", def: "A hypothetical possibility, circumstance, statement, proposal, situation, etc.", ex: "Consider the following, just as a hypothetical.", syn: [], cat: "government" },
  { w: "identical", pos: "adjective", def: "Exactly alike; incapable of being perceived as different", ex: "Rows of identical houses.", syn: ["indistinguishable"], cat: "general" },
  { w: "identifier", pos: "noun", def: "A symbol that establishes the identity of the one bearing it", ex: "The report placed strong emphasis on the identifier of the process.", syn: [], cat: "general" },
  { w: "identify", pos: "verb", def: "Recognize as being; establish the identity of someone or something", ex: "Researchers aim to identify the underlying trend.", syn: ["place"], cat: "general" },
  { w: "ideology", pos: "noun", def: "An orientation that characterizes the thinking of a group or nation", ex: "The report placed strong emphasis on the ideology of the process.", syn: ["political orientation", "political theory"], cat: "general" },
  { w: "idiosyncrasy", pos: "noun", def: "A behavioral attribute that is distinctive and peculiar to an individual", ex: "The report placed strong emphasis on the idiosyncrasy of the process.", syn: ["foible", "mannerism"], cat: "general" },
  { w: "ignorance", pos: "noun", def: "The lack of knowledge or education", ex: "The report placed strong emphasis on the ignorance of the process.", syn: [], cat: "general" },
  { w: "illuminate", pos: "verb", def: "Make lighter or brighter", ex: "Researchers aim to illuminate the underlying trend.", syn: ["light", "illume", "illumine"], cat: "general" },
  { w: "illustrate", pos: "verb", def: "Clarify by giving an example of", ex: "Researchers continue to illustrate the underlying causes.", syn: ["exemplify", "instance"], cat: "general" },
  { w: "image", pos: "noun", def: "An iconic mental representation", ex: "Her imagination forced images upon her too awful to contemplate.", syn: ["mental image"], cat: "general" },
  { w: "immigrate", pos: "verb", def: "Migrate to a new environment", ex: "Only few plants can immigrate to the island.", syn: [], cat: "general" },
  { w: "impact", pos: "noun", def: "The striking of one body against another", ex: "The report placed strong emphasis on the impact of the process.", syn: [], cat: "general" },
  { w: "impasse", pos: "noun", def: "A situation in which no progress can be made or no advancement is possible", ex: "Reached an impasse on the negotiations.", syn: ["deadlock", "dead end", "stalemate"], cat: "general" },
  { w: "imperative", pos: "noun", def: "A mood that expresses an intention to influence the listener's behavior", ex: "The report placed strong emphasis on the imperative of the process.", syn: ["imperative mood", "jussive mood", "imperative form"], cat: "general" },
  { w: "implement", pos: "noun", def: "Instrumentation (a piece of equipment or tool) used to effect an end", ex: "The report placed strong emphasis on the implement of the process.", syn: [], cat: "general" },
  { w: "implementation", pos: "noun", def: "The act of accomplishing some aim or executing some order", ex: "The agency was created for the implementation of the policy.", syn: ["execution", "carrying out"], cat: "general" },
  { w: "implicate", pos: "verb", def: "Bring into intimate and incriminating connection", ex: "He is implicated in the scheme to defraud the government.", syn: [], cat: "general" },
  { w: "implication", pos: "noun", def: "Something that is inferred (deduced or entailed or implied)", ex: "His resignation had political implications.", syn: ["deduction", "entailment"], cat: "general" },
  { w: "implicit", pos: "adjective", def: "Implied though not directly expressed; inherent in the nature of something", ex: "An implicit agreement not to raise the subject.", syn: ["inexplicit"], cat: "general" },
  { w: "imply", pos: "verb", def: "Express or state indirectly", ex: "Researchers continue to imply the underlying causes.", syn: ["connote"], cat: "government" },
  { w: "impose", pos: "verb", def: "Compel to behave in a certain way", ex: "Social relations impose courtesy.", syn: ["enforce"], cat: "general" },
  { w: "imposition", pos: "noun", def: "The act of imposing something (as a tax or an embargo)", ex: "The report placed strong emphasis on the imposition of the process.", syn: ["infliction"], cat: "general" },
  { w: "improvement", pos: "noun", def: "A change for the better; progress in development", ex: "The report placed strong emphasis on the improvement of the process.", syn: ["betterment", "advance"], cat: "change" },
  { w: "inauguration", pos: "noun", def: "The act of starting a new operation or practice", ex: "He opposed the inauguration of fluoridation.", syn: ["startup"], cat: "general" },
  { w: "incentive", pos: "noun", def: "A positive motivational influence", ex: "The report placed strong emphasis on the incentive of the process.", syn: ["inducement", "motivator"], cat: "general" },
  { w: "inception", pos: "noun", def: "An event that is a beginning; a first part or stage of subsequent events", ex: "The report placed strong emphasis on the inception of the process.", syn: ["origin", "origination"], cat: "general" },
  { w: "incidence", pos: "noun", def: "The relative frequency of occurrence of something", ex: "The report placed strong emphasis on the incidence of the process.", syn: ["relative incidence"], cat: "general" },
  { w: "inclination", pos: "noun", def: "An attitude of mind especially one that favors one alternative over others", ex: "He had an inclination to give up too easily.", syn: ["disposition", "tendency"], cat: "general" },
  { w: "income", pos: "noun", def: "The financial gain (earned or unearned) accruing over a given period of time", ex: "The report placed strong emphasis on the income of the process.", syn: [], cat: "business" },
  { w: "inconclusive", pos: "adjective", def: "Not conclusive; not putting an end to doubt or question", ex: "An inconclusive reply.", syn: [], cat: "general" },
  { w: "incongruity", pos: "noun", def: "The quality of disagreeing; being unsuitable and inappropriate", ex: "The report placed strong emphasis on the incongruity of the process.", syn: ["incongruousness"], cat: "general" },
  { w: "inconsistency", pos: "noun", def: "The relation between propositions that cannot both be true at the same time", ex: "The report placed strong emphasis on the inconsistency of the process.", syn: ["incompatibility", "mutual exclusiveness", "repugnance"], cat: "general" },
  { w: "incorporate", pos: "verb", def: "Make into a whole or make part of a whole", ex: "She incorporated his suggestions into her proposal.", syn: ["integrate"], cat: "general" },
  { w: "incorporation", pos: "noun", def: "Consolidating two or more things; union in (or into) one body", ex: "The report placed strong emphasis on the incorporation of the process.", syn: [], cat: "general" },
  { w: "incremental", pos: "adjective", def: "Increasing gradually by regular degrees or additions", ex: "Lecturers enjoy...steady incremental growth in salary.", syn: [], cat: "general" },
  { w: "index", pos: "noun", def: "A numerical scale used to compare variables with one another or with some reference number", ex: "The report placed strong emphasis on the index of the process.", syn: [], cat: "general" },
  { w: "indicate", pos: "verb", def: "Be a signal for or a symptom of", ex: "These symptoms indicate a serious illness.", syn: ["bespeak", "betoken", "point"], cat: "general" },
  { w: "indication", pos: "noun", def: "Something that serves to indicate or suggest", ex: "An indication of foul play.", syn: ["indicant"], cat: "general" },
  { w: "individual", pos: "noun", def: "A human being", ex: "The study highlighted the individual as a key factor.", syn: ["person", "someone", "somebody"], cat: "general" },
  { w: "induce", pos: "verb", def: "Cause to arise", ex: "Induce a crisis.", syn: ["bring on"], cat: "general" },
  { w: "induction", pos: "noun", def: "A formal entry into an organization or position or office", ex: "The study highlighted the induction as a key factor.", syn: ["initiation", "installation"], cat: "general" },
  { w: "industrialization", pos: "noun", def: "The development of industry on an extensive scale", ex: "The report placed strong emphasis on the industrialization of the process.", syn: ["industrialisation", "industrial enterprise"], cat: "change" },
  { w: "inevitable", pos: "noun", def: "An unavoidable event", ex: "Don't argue with the inevitable.", syn: [], cat: "general" },
  { w: "infer", pos: "verb", def: "Reason by deduction; establish by deduction", ex: "Researchers continue to infer the underlying causes.", syn: ["deduce", "deduct", "derive"], cat: "cognition" },
  { w: "inference", pos: "noun", def: "The reasoning involved in drawing a conclusion or making a logical judgment on the basis of circu...", ex: "The report placed strong emphasis on the inference of the process.", syn: ["illation"], cat: "cognition" },
  { w: "infrastructure", pos: "noun", def: "The basic structure or features of a system or organization", ex: "The report placed strong emphasis on the infrastructure of the process.", syn: ["substructure"], cat: "general" },
  { w: "ingenuity", pos: "noun", def: "The power of creative imagination", ex: "The report placed strong emphasis on the ingenuity of the process.", syn: ["inventiveness", "ingeniousness", "cleverness"], cat: "general" },
  { w: "ingredient", pos: "noun", def: "A component of a mixture or compound", ex: "The report placed strong emphasis on the ingredient of the process.", syn: [], cat: "general" },
  { w: "inhibit", pos: "verb", def: "To put down by force or authority", ex: "Researchers aim to inhibit the underlying trend.", syn: ["suppress", "stamp down", "subdue"], cat: "general" },
  { w: "inhibition", pos: "noun", def: "(psychology) the conscious exclusion of unacceptable thoughts or desires", ex: "The report placed strong emphasis on the inhibition of the process.", syn: ["suppression"], cat: "cognition" },
  { w: "initial", pos: "noun", def: "The first letter of a word (especially a person's name)", ex: "He refused to put the initials FRS after his name.", syn: [], cat: "general" },
  { w: "initiate", pos: "noun", def: "Someone new to a field or activity", ex: "The report placed strong emphasis on the initiate of the process.", syn: ["novice", "beginner", "tyro"], cat: "general" },
  { w: "initiation", pos: "noun", def: "A formal entry into an organization or position or office", ex: "His initiation into the club.", syn: ["induction", "installation"], cat: "general" },
  { w: "initiative", pos: "noun", def: "Readiness to embark on bold new ventures", ex: "The report placed strong emphasis on the initiative of the process.", syn: ["enterprise", "enterprisingness", "go-ahead"], cat: "general" },
  { w: "injure", pos: "verb", def: "Cause injuries or bodily harm to", ex: "Researchers continue to injure the underlying causes.", syn: ["wound"], cat: "general" },
  { w: "innovate", pos: "verb", def: "Bring something new to an environment", ex: "Researchers aim to innovate the underlying trend.", syn: ["introduce"], cat: "general" },
  { w: "innovation", pos: "noun", def: "A creation (a new device or process) resulting from study and experimentation", ex: "The report placed strong emphasis on the innovation of the process.", syn: ["invention"], cat: "change" },
  { w: "innovative", pos: "adjective", def: "Ahead of the times", ex: "The results were remarkably innovative.", syn: ["advanced", "forward-looking", "modern"], cat: "general" },
  { w: "input", pos: "noun", def: "Signal going into an electronic system", ex: "The report placed strong emphasis on the input of the process.", syn: ["input signal"], cat: "general" },
  { w: "inquiry", pos: "noun", def: "A search for knowledge", ex: "The study highlighted the inquiry as a key factor.", syn: ["enquiry", "research"], cat: "general" },
  { w: "insight", pos: "noun", def: "Clear or deep perception of a situation", ex: "The report placed strong emphasis on the insight of the process.", syn: ["penetration"], cat: "general" },
  { w: "inspection", pos: "noun", def: "A formal or official examination", ex: "The study highlighted the inspection as a key factor.", syn: ["review"], cat: "general" },
  { w: "instability", pos: "noun", def: "An unstable order", ex: "The report placed strong emphasis on the instability of the process.", syn: [], cat: "general" },
  { w: "instance", pos: "noun", def: "An occurrence of something", ex: "The study highlighted the instance as a key factor.", syn: ["case", "example"], cat: "general" },
  { w: "instigation", pos: "noun", def: "The verbal act of urging on", ex: "The report placed strong emphasis on the instigation of the process.", syn: ["abetment", "abettal"], cat: "general" },
  { w: "institute", pos: "noun", def: "An association organized to promote art or science or education", ex: "The report placed strong emphasis on the institute of the process.", syn: [], cat: "general" },
  { w: "institution", pos: "noun", def: "An organization founded and united for a specific purpose", ex: "The report placed strong emphasis on the institution of the process.", syn: ["establishment"], cat: "general" },
  { w: "instruct", pos: "verb", def: "Impart skills or knowledge to", ex: "Researchers aim to instruct the underlying trend.", syn: ["teach", "learn"], cat: "general" },
  { w: "insurgency", pos: "noun", def: "An organized rebellion aimed at overthrowing a constituted government through the use of subversi...", ex: "The report placed strong emphasis on the insurgency of the process.", syn: ["insurgence"], cat: "government" },
  { w: "insurrection", pos: "noun", def: "Organized opposition to authority; a conflict in which one faction tries to wrest control from an...", ex: "The report placed strong emphasis on the insurrection of the process.", syn: ["rebellion", "revolt", "rising"], cat: "general" },
  { w: "integrate", pos: "verb", def: "Make into a whole or make part of a whole", ex: "Researchers aim to integrate the underlying trend.", syn: ["incorporate"], cat: "general" },
  { w: "integration", pos: "noun", def: "The action of incorporating a racial or religious group into a community", ex: "The report placed strong emphasis on the integration of the process.", syn: ["integrating", "desegregation"], cat: "society" },
  { w: "integrity", pos: "noun", def: "An undivided or unbroken completeness or totality with nothing wanting", ex: "The integrity of the nervous system is required for normal development.", syn: ["unity", "wholeness"], cat: "general" },
  { w: "intelligence", pos: "noun", def: "The ability to comprehend; to understand and profit from experience", ex: "The report placed strong emphasis on the intelligence of the process.", syn: [], cat: "general" },
  { w: "intensification", pos: "noun", def: "Action that makes something stronger or more extreme", ex: "The report placed strong emphasis on the intensification of the process.", syn: [], cat: "general" },
  { w: "intensify", pos: "verb", def: "Increase in extent or intensity", ex: "Researchers aim to intensify the underlying trend.", syn: ["escalate", "step up"], cat: "general" },
  { w: "interact", pos: "verb", def: "Act together or towards others or with others", ex: "He should interact more with his colleagues.", syn: [], cat: "general" },
  { w: "interaction", pos: "noun", def: "A mutual or reciprocal action; interacting", ex: "The report placed strong emphasis on the interaction of the process.", syn: [], cat: "general" },
  { w: "interdependence", pos: "noun", def: "A reciprocal relation between interdependent entities (objects or individuals or groups)", ex: "The report placed strong emphasis on the interdependence of the process.", syn: ["mutuality", "interdependency"], cat: "general" },
  { w: "internal", pos: "adjective", def: "Happening or arising or located within some limits or especially surface", ex: "Internal organs.", syn: [], cat: "general" },
  { w: "interpret", pos: "verb", def: "Make sense of; assign a meaning to", ex: "Researchers aim to interpret the underlying trend.", syn: ["construe", "see"], cat: "general" },
  { w: "interpretation", pos: "noun", def: "A mental representation of the meaning or significance of something", ex: "The report placed strong emphasis on the interpretation of the process.", syn: ["reading", "version"], cat: "general" },
  { w: "interrogation", pos: "noun", def: "A sentence of inquiry that asks for a reply", ex: "The study highlighted the interrogation as a key factor.", syn: ["question", "interrogative", "interrogative sentence"], cat: "general" },
  { w: "interval", pos: "noun", def: "A definite length of time marked off by two instants", ex: "The report placed strong emphasis on the interval of the process.", syn: ["time interval"], cat: "general" },
  { w: "intervene", pos: "verb", def: "Get involved, so as to alter or hinder an action, or through force or threat of force", ex: "Why did the U.S. not intervene earlier in WW II?.", syn: ["step in", "interfere", "interpose"], cat: "general" },
  { w: "intervention", pos: "noun", def: "The act of intervening (as to mediate a dispute, etc.)", ex: "It occurs without human intervention.", syn: ["intercession"], cat: "general" },
  { w: "intricacy", pos: "noun", def: "Marked by elaborately complex detail", ex: "The report placed strong emphasis on the intricacy of the process.", syn: ["elaborateness", "elaboration", "involution"], cat: "general" },
  { w: "intrinsic", pos: "adjective", def: "Belonging to a thing by its very nature; - John Dewey", ex: "Form was treated as something intrinsic, as the very essence of the thing.", syn: ["intrinsical"], cat: "general" },
  { w: "introduction", pos: "noun", def: "The act of beginning something new", ex: "The study highlighted the introduction as a key factor.", syn: ["debut", "first appearance", "launching"], cat: "general" },
  { w: "intuition", pos: "noun", def: "Instinctive knowing (without the use of rational processes)", ex: "The report placed strong emphasis on the intuition of the process.", syn: [], cat: "change" },
  { w: "invariance", pos: "noun", def: "The quality of being resistant to variation", ex: "The report placed strong emphasis on the invariance of the process.", syn: ["invariability", "invariableness"], cat: "general" },
  { w: "inventory", pos: "noun", def: "A detailed list of all the items in stock", ex: "The report placed strong emphasis on the inventory of the process.", syn: ["stock list"], cat: "general" },
  { w: "invest", pos: "verb", def: "Make an investment", ex: "Researchers aim to invest the underlying trend.", syn: ["put", "commit", "place"], cat: "general" },
  { w: "investigate", pos: "verb", def: "Investigate scientifically", ex: "Let's investigate the syntax of Chinese.", syn: ["look into"], cat: "general" },
  { w: "investigation", pos: "noun", def: "An inquiry into unfamiliar or questionable activities", ex: "The study highlighted the investigation as a key factor.", syn: ["probe"], cat: "general" },
  { w: "invoke", pos: "verb", def: "Summon into action or bring into existence, often as if by magic", ex: "Researchers aim to invoke the underlying trend.", syn: ["raise", "conjure", "conjure up"], cat: "general" },
  { w: "involve", pos: "verb", def: "Connect closely and often incriminatingly", ex: "Researchers aim to involve the underlying trend.", syn: ["affect", "regard"], cat: "general" },
  { w: "irony", pos: "noun", def: "Witty language used to convey insults or scorn; ; ; --Jonathan Swift", ex: "The study highlighted the irony as a key factor.", syn: ["sarcasm", "satire", "caustic remark"], cat: "general" },
  { w: "irregularity", pos: "noun", def: "Behavior that breaches the rule or etiquette or custom or morality", ex: "The report placed strong emphasis on the irregularity of the process.", syn: ["abnormality"], cat: "general" },
  { w: "isolate", pos: "verb", def: "Place or set apart", ex: "They isolated the political prisoners from the other inmates.", syn: ["insulate"], cat: "general" },
  { w: "isolationism", pos: "noun", def: "A policy of nonparticipation in international economic and political relations", ex: "The report placed strong emphasis on the isolationism of the process.", syn: [], cat: "business" },
  { w: "issue", pos: "noun", def: "An important question that is in dispute and must be settled", ex: "The issue could be settled by requiring public education for everyone.", syn: [], cat: "general" },
  { w: "item", pos: "noun", def: "A distinct part that can be specified separately in a group of things that could be enumerated on...", ex: "He noticed an item in the New York Times.", syn: ["point"], cat: "general" },
  { w: "journal", pos: "noun", def: "A daily written record of (usually personal) experiences and observations", ex: "The report placed strong emphasis on the journal of the process.", syn: ["diary"], cat: "general" },
  { w: "justification", pos: "noun", def: "Something (such as a fact or circumstance) that shows an action to be reasonable or necessary", ex: "He considered misrule a justification for revolution.", syn: [], cat: "cognition" },
  { w: "justify", pos: "verb", def: "Show to be reasonable or provide adequate ground for", ex: "Researchers aim to justify the underlying trend.", syn: ["warrant"], cat: "cognition" },
  { w: "juxtaposition", pos: "noun", def: "The act of positioning close together (or side by side)", ex: "It is the result of the juxtaposition of contrasting colors.", syn: ["apposition", "collocation"], cat: "general" },
  { w: "label", pos: "noun", def: "A brief description given for purposes of identification", ex: "The label Modern is applied to many different kinds of architecture.", syn: [], cat: "general" },
  { w: "labor", pos: "noun", def: "A social class comprising those who do manual labor or work for wages", ex: "There is a shortage of skilled labor in this field.", syn: ["labour", "working class", "proletariat"], cat: "society" },
  { w: "launch", pos: "noun", def: "A motorboat with an open deck or a half deck", ex: "The report placed strong emphasis on the launch of the process.", syn: [], cat: "general" },
  { w: "layer", pos: "noun", def: "Single thickness of usually some homogeneous substance", ex: "The study highlighted the layer as a key factor.", syn: ["bed"], cat: "science" },
  { w: "lecture", pos: "noun", def: "A speech that is open to the public", ex: "He attended a lecture on telecommunications.", syn: ["public lecture", "talk"], cat: "general" },
  { w: "legal", pos: "adjective", def: "Established by or founded upon law or official or accepted rules", ex: "The findings were considered highly legal by the panel.", syn: [], cat: "government" },
  { w: "legislate", pos: "verb", def: "Make laws, bills, etc. or bring into effect by legislation", ex: "Researchers aim to legislate the underlying trend.", syn: ["pass"], cat: "government" },
  { w: "legislation", pos: "noun", def: "Law enacted by a legislative body", ex: "The report placed strong emphasis on the legislation of the process.", syn: ["statute law"], cat: "government" },
  { w: "legitimacy", pos: "noun", def: "Lawfulness by virtue of being authorized or in accordance with law", ex: "The report placed strong emphasis on the legitimacy of the process.", syn: [], cat: "government" },
  { w: "lenient", pos: "adjective", def: "Tolerant or lenient", ex: "The results were remarkably lenient.", syn: ["indulgent", "soft"], cat: "general" },
  { w: "leverage", pos: "noun", def: "The mechanical advantage gained by being in a position to use a lever", ex: "The report placed strong emphasis on the leverage of the process.", syn: ["purchase"], cat: "general" },
  { w: "liberal", pos: "noun", def: "A person who favors a political philosophy of progress and reform and the protection of civil lib...", ex: "The report placed strong emphasis on the liberal of the process.", syn: ["liberalist", "progressive"], cat: "government" },
  { w: "liberalization", pos: "noun", def: "The act of making less strict", ex: "The report placed strong emphasis on the liberalization of the process.", syn: ["liberalisation", "relaxation"], cat: "general" },
  { w: "license", pos: "noun", def: "A legal document giving official permission to do something", ex: "The report placed strong emphasis on the license of the process.", syn: ["licence", "permit"], cat: "general" },
  { w: "limitation", pos: "noun", def: "A principle that limits the extent of something", ex: "The study highlighted the limitation as a key factor.", syn: ["restriction"], cat: "general" },
  { w: "link", pos: "noun", def: "The means of connection between things linked in series", ex: "The report placed strong emphasis on the link of the process.", syn: ["nexus"], cat: "general" },
  { w: "locate", pos: "verb", def: "Discover the location of; determine the place of; find by searching or examining", ex: "Can you locate your cousins in the Midwest?.", syn: ["turn up"], cat: "general" },
  { w: "logic", pos: "noun", def: "The branch of philosophy that analyzes inference", ex: "The report placed strong emphasis on the logic of the process.", syn: [], cat: "general" },
  { w: "magnify", pos: "verb", def: "Increase in size, volume or significance", ex: "Researchers aim to magnify the underlying trend.", syn: ["amplify"], cat: "general" },
  { w: "magnitude", pos: "noun", def: "The property of relative size or extent (whether large or small)", ex: "They tried to predict the magnitude of the explosion.", syn: [], cat: "general" },
  { w: "maintain", pos: "verb", def: "Keep in a certain state, position, or activity; e.g.,", ex: "Researchers aim to maintain the underlying trend.", syn: ["keep", "hold"], cat: "government" },
  { w: "major", pos: "noun", def: "A commissioned military officer in the United States Army or Air Force or Marines; below lieutena...", ex: "The report placed strong emphasis on the major of the process.", syn: [], cat: "government" },
  { w: "management", pos: "noun", def: "The act of managing something", ex: "He was given overall management of the program.", syn: ["direction"], cat: "general" },
  { w: "mandate", pos: "noun", def: "A document giving an official instruction or command", ex: "The report placed strong emphasis on the mandate of the process.", syn: ["authorization", "authorisation"], cat: "general" },
  { w: "manifest", pos: "noun", def: "A customs document listing the contents put on a ship or plane", ex: "The report placed strong emphasis on the manifest of the process.", syn: [], cat: "general" },
  { w: "manifestation", pos: "noun", def: "A clear appearance", ex: "A manifestation of great emotion.", syn: [], cat: "general" },
  { w: "manipulate", pos: "verb", def: "Influence or control shrewdly or deviously", ex: "He manipulated public opinion in his favor.", syn: ["pull strings", "pull wires"], cat: "general" },
  { w: "manipulation", pos: "noun", def: "Exerting shrewd or devious influence especially for one's own advantage", ex: "His manipulation of his friends was scandalous.", syn: ["use"], cat: "general" },
  { w: "margin", pos: "noun", def: "The boundary line or the area immediately inside the boundary", ex: "The report placed strong emphasis on the margin of the process.", syn: ["border", "perimeter"], cat: "general" },
  { w: "marginal", pos: "adjective", def: "At or constituting a border or edge", ex: "The marginal strip of beach.", syn: ["fringy"], cat: "general" },
  { w: "materialization", pos: "noun", def: "The process of coming into being; becoming reality", ex: "The materialization of her dream.", syn: ["materialisation"], cat: "change" },
  { w: "matrix", pos: "noun", def: "(mathematics) a rectangular array of quantities or expressions set out by rows and columns; treat...", ex: "The report placed strong emphasis on the matrix of the process.", syn: [], cat: "general" },
  { w: "maximization", pos: "noun", def: "The mathematical process of finding the maximum value of a function", ex: "The report placed strong emphasis on the maximization of the process.", syn: [], cat: "change" },
  { w: "maximize", pos: "verb", def: "Make as big or large as possible", ex: "Maximize your profits!.", syn: ["maximise"], cat: "general" },
  { w: "measurement", pos: "noun", def: "The act or process of assigning numbers to phenomena according to a rule", ex: "The measurements were carefully done.", syn: ["measuring", "measure", "mensuration"], cat: "change" },
  { w: "mechanism", pos: "noun", def: "The atomic process that occurs during a chemical reaction", ex: "He determined unique mechanisms for the photochemical reactions.", syn: ["chemical mechanism"], cat: "change" },
  { w: "mediate", pos: "verb", def: "Act between parties with a view to reconciling differences", ex: "Researchers aim to mediate the underlying trend.", syn: ["intercede", "intermediate", "liaise"], cat: "general" },
  { w: "mediation", pos: "noun", def: "A negotiation to resolve differences that is conducted by some impartial party", ex: "The report placed strong emphasis on the mediation of the process.", syn: [], cat: "general" },
  { w: "medical", pos: "noun", def: "A thorough physical examination; includes a variety of tests depending on the age and sex and hea...", ex: "The report placed strong emphasis on the medical of the process.", syn: ["checkup", "medical checkup", "medical examination"], cat: "general" },
  { w: "mental", pos: "adjective", def: "Involving the mind or an intellectual process", ex: "Mental images of happy times.", syn: [], cat: "change" },
  { w: "merger", pos: "noun", def: "The combination of two or more commercial companies", ex: "The report placed strong emphasis on the merger of the process.", syn: ["amalgamation", "uniting"], cat: "general" },
  { w: "metamorphosis", pos: "noun", def: "The marked and rapid transformation of a larva into an adult that occurs in some animals", ex: "The report placed strong emphasis on the metamorphosis of the process.", syn: ["metabolism"], cat: "general" },
  { w: "metaphor", pos: "noun", def: "A figure of speech in which an expression is used to refer to something that it does not literall...", ex: "The report placed strong emphasis on the metaphor of the process.", syn: [], cat: "general" },
  { w: "method", pos: "noun", def: "A way of doing something, especially a systematic way; implies an orderly logical arrangement (us...", ex: "The report placed strong emphasis on the method of the process.", syn: [], cat: "cognition" },
  { w: "methodology", pos: "noun", def: "The branch of philosophy that analyzes the principles and procedures of inquiry in a particular d...", ex: "The report placed strong emphasis on the methodology of the process.", syn: ["methodological analysis"], cat: "general" },
  { w: "meticulous", pos: "adjective", def: "Marked by precise accordance with details", ex: "Meticulous research.", syn: ["punctilious"], cat: "general" },
  { w: "migrate", pos: "verb", def: "Move from one country or region to another and settle there", ex: "Many Germans migrated to South America in the mid-19th century.", syn: ["transmigrate"], cat: "general" },
  { w: "milestone", pos: "noun", def: "Stone post at side of a road to show distances", ex: "The report placed strong emphasis on the milestone of the process.", syn: ["milepost"], cat: "general" },
  { w: "minimal", pos: "adjective", def: "The least possible", ex: "Needed to enforce minimal standards.", syn: ["minimum"], cat: "general" },
  { w: "minimization", pos: "noun", def: "The act of reducing something to the least possible amount or degree or position", ex: "The report placed strong emphasis on the minimization of the process.", syn: ["minimisation"], cat: "general" },
  { w: "ministry", pos: "noun", def: "Religious ministers collectively (especially Presbyterian)", ex: "The report placed strong emphasis on the ministry of the process.", syn: [], cat: "general" },
  { w: "minor", pos: "noun", def: "A young person of either sex", ex: "The study highlighted the minor as a key factor.", syn: ["child", "kid", "youngster"], cat: "general" },
  { w: "mitigate", pos: "verb", def: "Lessen or to try to lessen the seriousness or extent of", ex: "Researchers aim to mitigate the underlying trend.", syn: ["extenuate", "palliate"], cat: "general" },
  { w: "mixture", pos: "noun", def: "(chemistry) a substance consisting of two or more substances mixed together (not in fixed proport...", ex: "The report placed strong emphasis on the mixture of the process.", syn: [], cat: "general" },
  { w: "modality", pos: "noun", def: "A classification of propositions on the basis of whether they claim necessity or possibility or i...", ex: "The report placed strong emphasis on the modality of the process.", syn: ["mode"], cat: "general" },
  { w: "modernization", pos: "noun", def: "Making modern in appearance or behavior", ex: "The modernization of Nigeria will be a long process.", syn: ["modernisation"], cat: "general" },
  { w: "modification", pos: "noun", def: "The act of making something different (as e.g. the size of a garment)", ex: "The report placed strong emphasis on the modification of the process.", syn: ["alteration", "adjustment"], cat: "general" },
  { w: "modify", pos: "verb", def: "Make less severe or harsh or extreme", ex: "Please modify this letter to make it more polite.", syn: [], cat: "general" },
  { w: "momentum", pos: "noun", def: "An impelling force or strength", ex: "The car's momentum carried it off the road.", syn: ["impulse"], cat: "general" },
  { w: "monitor", pos: "noun", def: "Someone who supervises (an examination)", ex: "The report placed strong emphasis on the monitor of the process.", syn: ["proctor"], cat: "general" },
  { w: "monitoring", pos: "noun", def: "The act of observing something (and sometimes keeping a record of it)", ex: "The monitoring of enemy communications plays an important role in war times.", syn: [], cat: "general" },
  { w: "motivate", pos: "verb", def: "Give an incentive for action", ex: "Researchers aim to motivate the underlying trend.", syn: ["actuate", "propel", "move"], cat: "general" },
  { w: "motive", pos: "noun", def: "The psychological feature that arouses an organism to action toward a desired goal; the reason fo...", ex: "The study highlighted the motive as a key factor.", syn: ["motivation", "need"], cat: "science" },
  { w: "multifaceted", pos: "adjective", def: "Having many aspects", ex: "The results were remarkably multifaceted.", syn: ["many-sided", "miscellaneous", "multifarious"], cat: "general" },
  { w: "multiplication", pos: "noun", def: "The act of producing offspring or multiplying by such production", ex: "The report placed strong emphasis on the multiplication of the process.", syn: ["generation", "propagation"], cat: "general" },
  { w: "mutation", pos: "noun", def: "(biology) an organism that has characteristics resulting from chromosomal alteration", ex: "The report placed strong emphasis on the mutation of the process.", syn: ["mutant", "variation", "sport"], cat: "science" },
  { w: "mystery", pos: "noun", def: "Something that baffles understanding and cannot be explained", ex: "How it got out is a mystery.", syn: ["enigma", "secret", "closed book"], cat: "general" },
  { w: "narrative", pos: "noun", def: "A message that tells the particulars of an act or occurrence or course of events; presented in wr...", ex: "His narrative was interesting.", syn: ["narration", "story", "tale"], cat: "general" },
  { w: "nationalization", pos: "noun", def: "The action of forming or becoming a nation", ex: "The report placed strong emphasis on the nationalization of the process.", syn: ["nationalisation"], cat: "general" },
  { w: "necessity", pos: "noun", def: "The condition of being essential or indispensable", ex: "The report placed strong emphasis on the necessity of the process.", syn: [], cat: "general" },
  { w: "negate", pos: "verb", def: "Be in contradiction with", ex: "Researchers continue to negate the underlying causes.", syn: ["contradict", "belie"], cat: "general" },
  { w: "negligible", pos: "adjective", def: "So small as to be meaningless; insignificant", ex: "The effect was negligible.", syn: [], cat: "general" },
  { w: "negotiation", pos: "noun", def: "A discussion intended to produce an agreement", ex: "The buyout negotiation lasted several days.", syn: ["dialogue", "talks"], cat: "general" },
  { w: "network", pos: "noun", def: "An interconnected system of things or people", ex: "He owned a network of shops.", syn: ["web"], cat: "society" },
  { w: "neutral", pos: "noun", def: "One who does not side with any party in a war or dispute", ex: "The report placed strong emphasis on the neutral of the process.", syn: [], cat: "general" },
  { w: "neutralize", pos: "verb", def: "Make politically neutral and thus inoffensive", ex: "The treaty neutralized the small republic.", syn: [], cat: "government" },
  { w: "nevertheless", pos: "adverb", def: "Despite anything to the contrary (usually following a concession)", ex: "The change occurred nevertheless across all regions.", syn: ["however", "withal", "still"], cat: "general" },
  { w: "nexus", pos: "noun", def: "The means of connection between things linked in series", ex: "The report placed strong emphasis on the nexus of the process.", syn: ["link"], cat: "general" },
  { w: "normal", pos: "noun", def: "Something regarded as a normative example", ex: "The study highlighted the normal as a key factor.", syn: ["convention", "pattern", "rule"], cat: "general" },
  { w: "normalization", pos: "noun", def: "The imposition of standards or regulations", ex: "The study highlighted the normalization as a key factor.", syn: ["standardization", "standardisation", "normalisation"], cat: "general" },
  { w: "notion", pos: "noun", def: "A vague idea in which some confidence is placed", ex: "The study highlighted the notion as a key factor.", syn: ["impression", "feeling", "belief"], cat: "cognition" },
  { w: "nuance", pos: "noun", def: "A subtle difference in meaning or opinion or attitude", ex: "Without understanding the finer nuances you can't enjoy the humor.", syn: ["nicety", "shade", "subtlety"], cat: "general" },
  { w: "nurture", pos: "noun", def: "The properties acquired as a consequence of the way you were treated as a child", ex: "The report placed strong emphasis on the nurture of the process.", syn: ["raising", "rearing"], cat: "general" },
  { w: "obedience", pos: "noun", def: "The act of obeying; dutiful or submissive behavior with respect to another person", ex: "The report placed strong emphasis on the obedience of the process.", syn: ["obeisance"], cat: "general" },
  { w: "objective", pos: "noun", def: "The goal intended to be attained (and which is believed to be attainable)", ex: "The study highlighted the objective as a key factor.", syn: ["aim", "object", "target"], cat: "general" },
  { w: "obligation", pos: "noun", def: "The social force that binds you to the courses of action demanded by that force; ; - John D.Rocke...", ex: "The study highlighted the obligation as a key factor.", syn: ["duty", "responsibility"], cat: "society" },
  { w: "obscure", pos: "verb", def: "Make less visible or unclear", ex: "The stars are obscured by the clouds.", syn: ["befog", "becloud", "obnubilate"], cat: "general" },
  { w: "observance", pos: "noun", def: "The act of observing; taking a patient look", ex: "The report placed strong emphasis on the observance of the process.", syn: ["observation", "watching"], cat: "general" },
  { w: "obsolescence", pos: "noun", def: "The process of becoming obsolete; falling into disuse or becoming out of date", ex: "A policy of planned obsolescence.", syn: [], cat: "change" },
  { w: "obstacle", pos: "noun", def: "Something immaterial that stands in the way and must be circumvented or surmounted", ex: "Lack of imagination is an obstacle to one's advancement.", syn: ["obstruction"], cat: "general" },
  { w: "obtain", pos: "verb", def: "Come into possession of", ex: "How did you obtain the visa?.", syn: [], cat: "general" },
  { w: "obtainment", pos: "noun", def: "The act of obtaining", ex: "The report placed strong emphasis on the obtainment of the process.", syn: ["obtention"], cat: "general" },
  { w: "obvious", pos: "adjective", def: "Easily perceived by the senses or grasped by the mind", ex: "The results were remarkably obvious.", syn: [], cat: "general" },
  { w: "occupation", pos: "noun", def: "The principal activity in your life that you do to earn money", ex: "The study highlighted the occupation as a key factor.", syn: ["business", "job", "line of work"], cat: "business" },
  { w: "occupy", pos: "verb", def: "Keep busy with", ex: "Researchers aim to occupy the underlying trend.", syn: ["busy"], cat: "general" },
  { w: "occur", pos: "verb", def: "Come to pass", ex: "Researchers aim to occur the underlying trend.", syn: ["happen", "hap", "go on"], cat: "general" },
  { w: "occurrence", pos: "noun", def: "An event that happens", ex: "The report placed strong emphasis on the occurrence of the process.", syn: ["happening", "occurrent", "natural event"], cat: "general" },
  { w: "oppose", pos: "verb", def: "Be against; express opposition to", ex: "We oppose the ban on abortion.", syn: [], cat: "general" },
  { w: "opposition", pos: "noun", def: "The action of opposing something that you disapprove or disagree with", ex: "The study highlighted the opposition as a key factor.", syn: ["resistance"], cat: "general" },
  { w: "optimistic", pos: "adjective", def: "Expecting the best in this best of all possible worlds", ex: "In an optimistic mood.", syn: [], cat: "general" },
  { w: "optimization", pos: "noun", def: "The act of rendering optimal", ex: "The simultaneous optimization of growth and profitability.", syn: ["optimisation"], cat: "general" },
  { w: "optimize", pos: "verb", def: "Make optimal; get the most out of; use best", ex: "Optimize your resources.", syn: ["optimise"], cat: "general" },
  { w: "option", pos: "noun", def: "The right to buy or sell property at an agreed price; the right is purchased and if it is not exe...", ex: "The report placed strong emphasis on the option of the process.", syn: [], cat: "business" },
  { w: "orchestration", pos: "noun", def: "An arrangement of a piece of music for performance by an orchestra or band", ex: "The report placed strong emphasis on the orchestration of the process.", syn: [], cat: "general" },
  { w: "ordinance", pos: "noun", def: "An authoritative rule", ex: "The report placed strong emphasis on the ordinance of the process.", syn: ["regulation"], cat: "general" },
  { w: "organization", pos: "noun", def: "A group of people who work together", ex: "The report placed strong emphasis on the organization of the process.", syn: ["organisation"], cat: "society" },
  { w: "orient", pos: "noun", def: "The countries of Asia", ex: "The report placed strong emphasis on the orient of the process.", syn: ["East"], cat: "general" },
  { w: "orientation", pos: "noun", def: "The act of orienting", ex: "The report placed strong emphasis on the orientation of the process.", syn: [], cat: "general" },
  { w: "origin", pos: "noun", def: "The place where something begins, where it springs into being", ex: "The study highlighted the origin as a key factor.", syn: ["beginning", "root", "rootage"], cat: "general" },
  { w: "originate", pos: "verb", def: "Come into existence; take on form or shape", ex: "A new religious movement originated in that country.", syn: ["arise", "rise", "develop"], cat: "general" },
  { w: "oscillation", pos: "noun", def: "The process of oscillating between states", ex: "The report placed strong emphasis on the oscillation of the process.", syn: [], cat: "government" },
  { w: "outcome", pos: "noun", def: "Something that results", ex: "The study highlighted the outcome as a key factor.", syn: ["result", "resultant", "final result"], cat: "general" },
  { w: "outline", pos: "noun", def: "The line that appears to bound an object", ex: "The report placed strong emphasis on the outline of the process.", syn: ["lineation"], cat: "general" },
  { w: "outlook", pos: "noun", def: "A habitual or characteristic mental attitude that determines how you will interpret and respond t...", ex: "The report placed strong emphasis on the outlook of the process.", syn: ["mentality", "mindset", "mind-set"], cat: "general" },
  { w: "output", pos: "noun", def: "Final product; the things produced", ex: "The report placed strong emphasis on the output of the process.", syn: ["end product"], cat: "general" },
  { w: "overall", pos: "noun", def: "(usually plural) work clothing consisting of denim trousers (usually with a bib and shoulder straps)", ex: "The report placed strong emphasis on the overall of the process.", syn: [], cat: "general" },
  { w: "overcome", pos: "verb", def: "Win a victory over", ex: "You must overcome all difficulties.", syn: ["get the better of", "defeat"], cat: "general" },
  { w: "overhaul", pos: "noun", def: "Periodic maintenance on a car or machine", ex: "It was time for an overhaul on the tractor.", syn: ["inspection and repair", "service"], cat: "general" },
  { w: "overseas", pos: "adjective", def: "In a foreign country", ex: "The results were remarkably overseas.", syn: ["abroad"], cat: "general" },
  { w: "oversee", pos: "verb", def: "Watch and direct", ex: "Who is overseeing this project?.", syn: ["supervise", "superintend", "manage"], cat: "general" },
  { w: "oversight", pos: "noun", def: "An unintentional omission resulting from failure to notice something", ex: "The report placed strong emphasis on the oversight of the process.", syn: ["inadvertence"], cat: "general" },
  { w: "overt", pos: "adjective", def: "Open and observable; not secret or hidden", ex: "The results were remarkably overt.", syn: ["open"], cat: "general" },
  { w: "overthrow", pos: "noun", def: "The termination of a ruler or institution (especially by force)", ex: "The report placed strong emphasis on the overthrow of the process.", syn: [], cat: "general" },
  { w: "overview", pos: "noun", def: "A general summary of a subject", ex: "The treasurer gave a brief overview of the financial consequences.", syn: [], cat: "science" },
  { w: "pact", pos: "noun", def: "A written agreement between two states or sovereigns", ex: "The report placed strong emphasis on the pact of the process.", syn: ["treaty", "accord"], cat: "government" },
  { w: "paradigm", pos: "noun", def: "Systematic arrangement of all the inflected forms of a word", ex: "The report placed strong emphasis on the paradigm of the process.", syn: [], cat: "general" },
  { w: "paradox", pos: "noun", def: "(logic) a statement that contradicts itself", ex: "`I always lie' is a paradox because if it is true it must be false.", syn: [], cat: "government" },
  { w: "parallel", pos: "noun", def: "Something having the property of being analogous to something else", ex: "The report placed strong emphasis on the parallel of the process.", syn: ["analogue", "analog"], cat: "general" },
  { w: "parameter", pos: "noun", def: "A constant in the equation of a curve that can be varied to yield a family of similar curves", ex: "The report placed strong emphasis on the parameter of the process.", syn: ["parametric quantity"], cat: "general" },
  { w: "participate", pos: "verb", def: "Share in something", ex: "Researchers continue to participate the underlying causes.", syn: ["take part"], cat: "general" },
  { w: "particulars", pos: "noun", def: "A fact about some part (as opposed to general)", ex: "The study highlighted the particulars as a key factor.", syn: ["particular", "specific"], cat: "science" },
  { w: "partner", pos: "noun", def: "A person's partner in marriage", ex: "The report placed strong emphasis on the partner of the process.", syn: ["spouse", "married person", "mate"], cat: "general" },
  { w: "partnership", pos: "noun", def: "The members of a business venture created by contract", ex: "The report placed strong emphasis on the partnership of the process.", syn: [], cat: "business" },
  { w: "pathway", pos: "noun", def: "A bundle of myelinated nerve fibers following a path through the brain", ex: "The report placed strong emphasis on the pathway of the process.", syn: ["nerve pathway", "tract", "nerve tract"], cat: "general" },
  { w: "peculiarity", pos: "noun", def: "An odd or unusual characteristic", ex: "The report placed strong emphasis on the peculiarity of the process.", syn: ["distinctive feature", "distinguishing characteristic"], cat: "general" },
  { w: "perceive", pos: "verb", def: "To become aware of through the senses", ex: "I could perceive the ship coming over the horizon.", syn: ["comprehend"], cat: "general" },
  { w: "percent", pos: "noun", def: "A proportion in relation to a whole (which is usually the amount per hundred)", ex: "The report placed strong emphasis on the percent of the process.", syn: ["percentage", "per centum", "pct"], cat: "general" },
  { w: "perception", pos: "noun", def: "The representation of what is perceived; basic component in the formation of a concept", ex: "The report placed strong emphasis on the perception of the process.", syn: ["percept", "perceptual experience"], cat: "cognition" },
  { w: "period", pos: "noun", def: "An amount of time", ex: "A time period of 30 years.", syn: ["time period", "period of time"], cat: "general" },
  { w: "perpetuate", pos: "verb", def: "Cause to continue or prevail", ex: "Perpetuate a myth.", syn: [], cat: "general" },
  { w: "perpetuity", pos: "noun", def: "The property of being perpetual (seemingly ceaseless)", ex: "The report placed strong emphasis on the perpetuity of the process.", syn: ["sempiternity"], cat: "general" },
  { w: "persist", pos: "verb", def: "Continue to exist", ex: "Researchers aim to persist the underlying trend.", syn: ["prevail", "die hard", "run"], cat: "general" },
  { w: "perspective", pos: "noun", def: "A way of regarding situations or topics etc.", ex: "The study highlighted the perspective as a key factor.", syn: ["position", "view"], cat: "general" },
  { w: "pessimistic", pos: "adjective", def: "Expecting the worst possible outcome", ex: "The findings were considered highly pessimistic by the panel.", syn: [], cat: "general" },
  { w: "phase", pos: "noun", def: "Any distinct time period in a sequence of events", ex: "The study highlighted the phase as a key factor.", syn: ["stage"], cat: "general" },
  { w: "phenomenon", pos: "noun", def: "Any state or process known through the senses rather than by intuition or reasoning", ex: "The report placed strong emphasis on the phenomenon of the process.", syn: [], cat: "government" },
  { w: "philosophy", pos: "noun", def: "A belief (or system of beliefs) accepted as authoritative by some group or school", ex: "The report placed strong emphasis on the philosophy of the process.", syn: ["doctrine", "philosophical system", "school of thought"], cat: "general" },
  { w: "physical", pos: "adjective", def: "Involving the body as distinguished from the mind or spirit", ex: "Physical exercise.", syn: [], cat: "general" },
  { w: "plausibility", pos: "noun", def: "Apparent validity", ex: "The report placed strong emphasis on the plausibility of the process.", syn: ["plausibleness"], cat: "general" },
  { w: "plausible", pos: "adjective", def: "Apparently reasonable and valid, and truthful", ex: "A plausible excuse.", syn: [], cat: "cognition" },
  { w: "polarity", pos: "noun", def: "A relation between two opposite attributes or tendencies", ex: "He viewed it as a balanced polarity between good and evil.", syn: ["mutual opposition"], cat: "general" },
  { w: "policy", pos: "noun", def: "A plan of action adopted by an individual or social group", ex: "It was a policy of retribution.", syn: [], cat: "society" },
  { w: "portray", pos: "verb", def: "Portray in words", ex: "The book portrays the actor as a selfish person.", syn: [], cat: "general" },
  { w: "positive", pos: "noun", def: "The primary form of an adjective or adverb; denotes a quality without qualification, comparison, ...", ex: "The report placed strong emphasis on the positive of the process.", syn: ["positive degree"], cat: "general" },
  { w: "postulate", pos: "noun", def: "(logic) a proposition that is accepted as true in order to provide a basis for logical reasoning", ex: "The report placed strong emphasis on the postulate of the process.", syn: ["posit"], cat: "cognition" },
  { w: "potency", pos: "noun", def: "The power or right to give orders or make decisions", ex: "The study highlighted the potency as a key factor.", syn: ["authority", "authorization", "authorisation"], cat: "general" },
  { w: "potential", pos: "noun", def: "The inherent capacity for coming into being", ex: "The report placed strong emphasis on the potential of the process.", syn: ["potentiality", "potency"], cat: "general" },
  { w: "poverty", pos: "noun", def: "The state of having little or no money and few or no material possessions", ex: "The report placed strong emphasis on the poverty of the process.", syn: ["poorness", "impoverishment"], cat: "business" },
  { w: "pragmatic", pos: "noun", def: "An imperial decree that becomes part of the fundamental law of the land", ex: "The report placed strong emphasis on the pragmatic of the process.", syn: ["pragmatic sanction"], cat: "government" },
  { w: "precede", pos: "verb", def: "Be earlier in time; go back further", ex: "Stone tools precede bronze tools.", syn: ["predate", "forego", "forgo"], cat: "general" },
  { w: "precedent", pos: "noun", def: "An example that is used to justify similar occurrences at a later time", ex: "The report placed strong emphasis on the precedent of the process.", syn: ["case in point"], cat: "general" },
  { w: "precipitation", pos: "noun", def: "The quantity of water falling to earth at a specific place within a specified period of time", ex: "The storm brought several inches of precipitation.", syn: [], cat: "general" },
  { w: "precise", pos: "adjective", def: "Sharply exact or accurate or delimited", ex: "The results were remarkably precise.", syn: [], cat: "general" },
  { w: "precision", pos: "noun", def: "The quality of being reproducible in amount or performance", ex: "The study highlighted the precision as a key factor.", syn: ["preciseness"], cat: "general" },
  { w: "precondition", pos: "noun", def: "An assumption on which rests the validity or effect of something else", ex: "The report placed strong emphasis on the precondition of the process.", syn: ["condition", "stipulation"], cat: "general" },
  { w: "predicament", pos: "noun", def: "A situation from which extrication is difficult especially an unpleasant or trying one", ex: "Finds himself in a most awkward predicament.", syn: ["quandary", "plight"], cat: "general" },
  { w: "predict", pos: "verb", def: "Make a prediction about; tell in advance", ex: "Researchers aim to predict the underlying trend.", syn: ["foretell", "prognosticate", "call"], cat: "general" },
  { w: "prediction", pos: "noun", def: "The act of predicting (as by reasoning about the future)", ex: "The report placed strong emphasis on the prediction of the process.", syn: ["anticipation", "prevision"], cat: "cognition" },
  { w: "predisposition", pos: "noun", def: "Susceptibility to a pathogen", ex: "The report placed strong emphasis on the predisposition of the process.", syn: ["sensitivity"], cat: "general" },
  { w: "predominantly", pos: "adverb", def: "Much greater in number or influence", ex: "The patients are predominantly indigenous.", syn: ["preponderantly"], cat: "general" },
  { w: "preliminary", pos: "noun", def: "A minor match preceding the main event", ex: "The report placed strong emphasis on the preliminary of the process.", syn: ["prelim"], cat: "general" },
  { w: "premise", pos: "noun", def: "A statement that is assumed to be true and from which a conclusion can be drawn", ex: "The study highlighted the premise as a key factor.", syn: ["premiss", "assumption"], cat: "government" },
  { w: "prerequisite", pos: "noun", def: "Something that is required in advance", ex: "Latin was a prerequisite for admission.", syn: ["requirement"], cat: "general" },
  { w: "prescribe", pos: "verb", def: "Issue commands or orders for", ex: "Researchers continue to prescribe the underlying causes.", syn: ["order", "dictate"], cat: "general" },
  { w: "preserve", pos: "noun", def: "A domain that seems to be specially reserved for someone", ex: "Medicine is no longer a male preserve.", syn: [], cat: "general" },
  { w: "presume", pos: "verb", def: "Take to be the case or to be true; accept without verification or proof", ex: "Researchers aim to presume the underlying trend.", syn: ["assume", "take for granted"], cat: "general" },
  { w: "presumption", pos: "noun", def: "An assumption that is taken for granted", ex: "The report placed strong emphasis on the presumption of the process.", syn: ["given", "precondition"], cat: "general" },
  { w: "presuppose", pos: "verb", def: "Take for granted or as a given; suppose beforehand", ex: "I presuppose that you have done your work.", syn: ["suppose"], cat: "general" },
  { w: "prevail", pos: "verb", def: "Be larger in number, quantity, power, status or importance", ex: "Researchers aim to prevail the underlying trend.", syn: ["predominate", "dominate", "rule"], cat: "general" },
  { w: "prevalence", pos: "noun", def: "The quality of prevailing generally; being widespread", ex: "He was surprised by the prevalence of optimism about the future.", syn: [], cat: "science" },
  { w: "prevalent", pos: "adjective", def: "Most frequent or common", ex: "The results were remarkably prevalent.", syn: ["prevailing", "predominant", "dominant"], cat: "general" },
  { w: "previous", pos: "adjective", def: "Just preceding something else in time or order", ex: "The previous owner.", syn: ["old"], cat: "general" },
  { w: "primary", pos: "noun", def: "A preliminary election where delegates or nominees are chosen", ex: "The report placed strong emphasis on the primary of the process.", syn: ["primary election"], cat: "general" },
  { w: "prime", pos: "noun", def: "A number that has no factor but itself and 1", ex: "The report placed strong emphasis on the prime of the process.", syn: ["prime quantity"], cat: "general" },
  { w: "principal", pos: "noun", def: "The original amount of a debt on which interest is calculated", ex: "The report placed strong emphasis on the principal of the process.", syn: [], cat: "general" },
  { w: "principle", pos: "noun", def: "A basic generalization that is accepted as true and that can be used as a basis for reasoning or ...", ex: "Their principles of composition characterized all their works.", syn: ["rule"], cat: "science" },
  { w: "prior", pos: "noun", def: "The head of a religious order; in an abbey the prior is next below the abbot", ex: "The report placed strong emphasis on the prior of the process.", syn: [], cat: "general" },
  { w: "privatization", pos: "noun", def: "Changing something from state to private ownership or control", ex: "The report placed strong emphasis on the privatization of the process.", syn: ["denationalization", "denationalisation", "privatisation"], cat: "government" },
  { w: "probe", pos: "noun", def: "An inquiry into unfamiliar or questionable activities", ex: "There was a congressional probe into the scandal.", syn: ["investigation"], cat: "general" },
  { w: "proceed", pos: "verb", def: "Continue talking;  he continued,", ex: "Researchers aim to proceed the underlying trend.", syn: ["continue", "go on", "carry on"], cat: "general" },
  { w: "process", pos: "noun", def: "A particular course of action intended to achieve a result", ex: "The study highlighted the process as a key factor.", syn: ["procedure"], cat: "general" },
  { w: "proclamation", pos: "noun", def: "A formal public statement", ex: "The study highlighted the proclamation as a key factor.", syn: ["announcement", "annunciation", "declaration"], cat: "government" },
  { w: "proclivity", pos: "noun", def: "A natural inclination", ex: "He has a proclivity for exaggeration.", syn: ["propensity", "leaning"], cat: "general" },
  { w: "procurement", pos: "noun", def: "The act of getting possession of something", ex: "He was responsible for the procurement of materials and supplies.", syn: ["procurance", "procural"], cat: "general" },
  { w: "professional", pos: "noun", def: "A person engaged in one of the learned professions", ex: "The report placed strong emphasis on the professional of the process.", syn: ["professional person"], cat: "general" },
  { w: "proficiency", pos: "noun", def: "The quality of having great facility and competence", ex: "The report placed strong emphasis on the proficiency of the process.", syn: [], cat: "general" },
  { w: "prognosis", pos: "noun", def: "A prediction about how something (as the weather) will develop", ex: "The report placed strong emphasis on the prognosis of the process.", syn: ["forecast"], cat: "change" },
  { w: "progression", pos: "noun", def: "A series with a definite pattern of advance", ex: "The report placed strong emphasis on the progression of the process.", syn: ["patterned advance"], cat: "general" },
  { w: "prohibition", pos: "noun", def: "A law forbidding the sale of alcoholic beverages", ex: "In 1920 the 18th amendment to the Constitution established prohibition in the US.", syn: [], cat: "government" },
  { w: "project", pos: "noun", def: "Any piece of work that is undertaken or attempted", ex: "The study highlighted the project as a key factor.", syn: ["undertaking", "task", "labor"], cat: "general" },
  { w: "projected", pos: "verb", def: "Communicate vividly", ex: "He projected his feelings.", syn: ["project"], cat: "general" },
  { w: "projection", pos: "noun", def: "A prediction made by extrapolating from past observations", ex: "The report placed strong emphasis on the projection of the process.", syn: [], cat: "general" },
  { w: "proliferate", pos: "verb", def: "Grow rapidly", ex: "Pizza parlors proliferate in this area.", syn: [], cat: "general" },
  { w: "proliferation", pos: "noun", def: "Growth by the rapid multiplication of parts", ex: "The report placed strong emphasis on the proliferation of the process.", syn: [], cat: "general" },
  { w: "prominence", pos: "noun", def: "The state of being prominent: widely known or eminent", ex: "The report placed strong emphasis on the prominence of the process.", syn: [], cat: "government" },
  { w: "promote", pos: "verb", def: "Contribute to the progress or growth of", ex: "Researchers aim to promote the underlying trend.", syn: ["advance", "boost", "further"], cat: "general" },
  { w: "prompt", pos: "noun", def: "A cue given to a performer (usually the beginning of the next line to be spoken)", ex: "The audience could hear his prompting.", syn: ["prompting"], cat: "general" },
  { w: "propagate", pos: "verb", def: "Transmit from one generation to the next", ex: "Propagate these characteristics.", syn: [], cat: "science" },
  { w: "propagation", pos: "noun", def: "The spreading of something (a belief or practice) into new regions", ex: "The report placed strong emphasis on the propagation of the process.", syn: ["extension"], cat: "general" },
  { w: "propel", pos: "verb", def: "Cause to move forward with force", ex: "Steam propels this ship.", syn: ["impel"], cat: "general" },
  { w: "propensity", pos: "noun", def: "An inclination to do something", ex: "The study highlighted the propensity as a key factor.", syn: ["leaning", "tendency"], cat: "general" },
  { w: "property", pos: "noun", def: "Something owned; any tangible or intangible possession that is owned by someone", ex: "That hat is my property.", syn: ["belongings", "holding"], cat: "general" },
  { w: "proportion", pos: "noun", def: "The quotient obtained when the magnitude of a part is divided by the magnitude of the whole", ex: "The report placed strong emphasis on the proportion of the process.", syn: [], cat: "general" },
  { w: "proposition", pos: "noun", def: "(logic) a statement that affirms or denies something and is either true or false", ex: "The report placed strong emphasis on the proposition of the process.", syn: [], cat: "government" },
  { w: "prospective", pos: "adjective", def: "Of or concerned with or related to the future", ex: "Prospective earnings.", syn: [], cat: "general" },
  { w: "prosperity", pos: "noun", def: "An economic state of growth with rising profits and full employment", ex: "The report placed strong emphasis on the prosperity of the process.", syn: [], cat: "business" },
  { w: "protectionism", pos: "noun", def: "The policy of imposing duties or quotas on imports in order to protect home industries from overs...", ex: "The report placed strong emphasis on the protectionism of the process.", syn: [], cat: "government" },
  { w: "provision", pos: "noun", def: "A stipulated condition", ex: "He accepted subject to one provision.", syn: ["proviso"], cat: "general" },
  { w: "provisional", pos: "adjective", def: "Under terms not final or fully worked out or agreed upon", ex: "The results were remarkably provisional.", syn: ["probationary", "provisionary", "tentative"], cat: "general" },
  { w: "provocation", pos: "noun", def: "Unfriendly behavior that causes anger or resentment", ex: "The report placed strong emphasis on the provocation of the process.", syn: ["aggravation", "irritation"], cat: "general" },
  { w: "provoke", pos: "verb", def: "Call forth (emotions, feelings, and responses)", ex: "Researchers aim to provoke the underlying trend.", syn: ["arouse", "elicit", "enkindle"], cat: "general" },
  { w: "proximity", pos: "noun", def: "The property of being close together", ex: "The report placed strong emphasis on the proximity of the process.", syn: ["propinquity"], cat: "general" },
  { w: "psychology", pos: "noun", def: "The science of mental life", ex: "The report placed strong emphasis on the psychology of the process.", syn: ["psychological science"], cat: "general" },
  { w: "publish", pos: "verb", def: "Put into print", ex: "The newspaper published the news of the royal couple's divorce.", syn: ["print"], cat: "general" },
  { w: "purchase", pos: "noun", def: "The acquisition of something for payment", ex: "They closed the purchase with a handshake.", syn: [], cat: "general" },
  { w: "pursue", pos: "verb", def: "Carry out or participate in an activity; be involved in", ex: "She pursued many activities.", syn: ["prosecute", "engage"], cat: "general" },
  { w: "puzzle", pos: "noun", def: "A particularly baffling problem that is said to have a correct solution", ex: "He loved to solve chessmate puzzles.", syn: ["puzzler", "mystifier", "teaser"], cat: "general" },
  { w: "qualification", pos: "noun", def: "An attribute that must be met or complied with and that fits a person for something", ex: "Her qualifications for the job are excellent.", syn: ["making"], cat: "general" },
  { w: "qualified", pos: "verb", def: "Prove capable or fit; meet requirements", ex: "Researchers continue to qualified the underlying causes.", syn: ["qualify", "measure up"], cat: "general" },
  { w: "quandary", pos: "noun", def: "A situation from which extrication is difficult especially an unpleasant or trying one", ex: "The study highlighted the quandary as a key factor.", syn: ["predicament", "plight"], cat: "general" },
  { w: "quantification", pos: "noun", def: "A limitation imposed on the variables of a proposition (as by the quantifiers `some' or `all' or ...", ex: "The report placed strong emphasis on the quantification of the process.", syn: [], cat: "general" },
  { w: "quantified", pos: "verb", def: "Use as a quantifier", ex: "Researchers continue to quantified the underlying causes.", syn: ["quantify"], cat: "general" },
  { w: "quantify", pos: "verb", def: "Use as a quantifier", ex: "Researchers continue to quantify the underlying causes.", syn: [], cat: "general" },
  { w: "questioning", pos: "noun", def: "A request for information", ex: "The report placed strong emphasis on the questioning of the process.", syn: ["inquiring"], cat: "general" },
  { w: "quirk", pos: "noun", def: "A strange attitude or habit", ex: "The report placed strong emphasis on the quirk of the process.", syn: ["oddity", "queerness", "quirkiness"], cat: "general" },
  { w: "ramification", pos: "noun", def: "The act of branching out or dividing into branches", ex: "The report placed strong emphasis on the ramification of the process.", syn: ["branching", "fork", "forking"], cat: "general" },
  { w: "range", pos: "noun", def: "An area in which something acts or operates or has power or control:", ex: "The range of a supersonic jet.", syn: ["scope", "reach", "orbit"], cat: "general" },
  { w: "ratification", pos: "noun", def: "Making something valid by formally ratifying or confirming it", ex: "The ratification of the treaty.", syn: ["confirmation"], cat: "general" },
  { w: "ratio", pos: "noun", def: "The relative magnitudes of two quantities (usually expressed as a quotient)", ex: "The report placed strong emphasis on the ratio of the process.", syn: [], cat: "general" },
  { w: "rational", pos: "noun", def: "An integer or a fraction", ex: "The report placed strong emphasis on the rational of the process.", syn: ["rational number"], cat: "general" },
  { w: "rationale", pos: "noun", def: "(law) an explanation of the fundamental reasons (especially an explanation of the working of some...", ex: "The rationale for capital punishment.", syn: ["principle"], cat: "government" },
  { w: "rationalize", pos: "verb", def: "Defend, explain, clear away, or make excuses for by reasoning", ex: "Rationalize the child's seemingly crazy behavior.", syn: ["apologize", "apologise", "excuse"], cat: "cognition" },
  { w: "react", pos: "verb", def: "Show a response or a reaction to something", ex: "Researchers continue to react the underlying causes.", syn: ["respond"], cat: "general" },
  { w: "realization", pos: "noun", def: "Coming to understand something clearly and distinctly", ex: "A growing realization of the risk involved.", syn: ["realisation", "recognition"], cat: "general" },
  { w: "reasoning", pos: "noun", def: "Thinking that is coherent and logical", ex: "The report placed strong emphasis on the reasoning of the process.", syn: ["logical thinking", "abstract thought"], cat: "cognition" },
  { w: "rebellion", pos: "noun", def: "Refusal to accept some authority or code or convention", ex: "Each generation must have its own rebellion.", syn: [], cat: "general" },
  { w: "reciprocity", pos: "noun", def: "A relation of mutual dependence or action or influence", ex: "The report placed strong emphasis on the reciprocity of the process.", syn: ["reciprocality"], cat: "general" },
  { w: "recognition", pos: "noun", def: "The state or quality of being recognized or acknowledged", ex: "The partners were delighted with the recognition of their work.", syn: ["acknowledgment", "acknowledgement"], cat: "government" },
  { w: "reconcile", pos: "verb", def: "Make (one thing) compatible with (another)", ex: "Researchers aim to reconcile the underlying trend.", syn: ["accommodate", "conciliate"], cat: "general" },
  { w: "reconciliation", pos: "noun", def: "The reestablishing of cordial relations", ex: "The report placed strong emphasis on the reconciliation of the process.", syn: ["rapprochement"], cat: "general" },
  { w: "reconstruction", pos: "noun", def: "The period after the American Civil War when the southern states were reorganized and reintegrate...", ex: "The report placed strong emphasis on the reconstruction of the process.", syn: ["Reconstruction Period"], cat: "government" },
  { w: "recover", pos: "verb", def: "Get or find back; recover the use of", ex: "Researchers aim to recover the underlying trend.", syn: ["retrieve", "find", "regain"], cat: "general" },
  { w: "rectify", pos: "verb", def: "Math: determine the length of", ex: "Rectify a curve.", syn: [], cat: "general" },
  { w: "redundancy", pos: "noun", def: "Repetition of messages to reduce the probability of errors in transmission", ex: "The report placed strong emphasis on the redundancy of the process.", syn: [], cat: "general" },
  { w: "refine", pos: "verb", def: "Improve or perfect by pruning or polishing", ex: "Refine one's style of writing.", syn: ["polish", "fine-tune", "down"], cat: "general" },
  { w: "refinement", pos: "noun", def: "A highly developed state of perfection; having a flawless or impeccable quality; ; ; --Joseph Conrad", ex: "The study highlighted the refinement as a key factor.", syn: ["polish", "culture", "cultivation"], cat: "government" },
  { w: "reflect", pos: "verb", def: "Manifest or bring back", ex: "This action reflects his true beliefs.", syn: [], cat: "general" },
  { w: "reform", pos: "noun", def: "A change for the better as a result of correcting abuses", ex: "Justice was for sale before the reform of the law courts.", syn: [], cat: "change" },
  { w: "refute", pos: "verb", def: "Overthrow by argument, evidence, or proof", ex: "The speaker refuted his opponent's arguments.", syn: ["rebut"], cat: "general" },
  { w: "regeneration", pos: "noun", def: "(biology) growth anew of lost tissue or destroyed parts or organs", ex: "The report placed strong emphasis on the regeneration of the process.", syn: [], cat: "general" },
  { w: "regime", pos: "noun", def: "The organization that is the governing authority of a political unit", ex: "The study highlighted the regime as a key factor.", syn: ["government", "authorities"], cat: "government" },
  { w: "region", pos: "noun", def: "The extended spatial location of something", ex: "The farming regions of France.", syn: ["part"], cat: "general" },
  { w: "register", pos: "noun", def: "An official written record of names or events or transactions", ex: "The report placed strong emphasis on the register of the process.", syn: ["registry"], cat: "general" },
  { w: "regression", pos: "noun", def: "An abnormal state in which development has stopped prematurely", ex: "The report placed strong emphasis on the regression of the process.", syn: ["arrested development", "fixation", "infantile fixation"], cat: "government" },
  { w: "regulate", pos: "verb", def: "Fix or adjust the time, amount, degree, or rate of", ex: "Regulate the temperature.", syn: ["modulate"], cat: "general" },
  { w: "regulation", pos: "noun", def: "An authoritative rule", ex: "The report placed strong emphasis on the regulation of the process.", syn: ["ordinance"], cat: "general" },
  { w: "rehabilitation", pos: "noun", def: "The restoration of someone to a useful place in society", ex: "The report placed strong emphasis on the rehabilitation of the process.", syn: [], cat: "society" },
  { w: "reinforce", pos: "verb", def: "Make stronger", ex: "He reinforced the concrete.", syn: ["reenforce"], cat: "general" },
  { w: "reiterate", pos: "verb", def: "To say, state, or perform again", ex: "Researchers aim to reiterate the underlying trend.", syn: ["repeat", "ingeminate", "iterate"], cat: "government" },
  { w: "reject", pos: "noun", def: "The person or thing that is rejected or set aside as inferior in quality", ex: "The report placed strong emphasis on the reject of the process.", syn: ["cull"], cat: "general" },
  { w: "relevance", pos: "noun", def: "The relation of something to the matter at hand", ex: "The report placed strong emphasis on the relevance of the process.", syn: ["relevancy"], cat: "general" },
  { w: "relevant", pos: "adjective", def: "Having a bearing on or connection with the subject at issue", ex: "The scientist corresponds with colleagues in order to learn about matters relevant to her own research.", syn: [], cat: "general" },
  { w: "reliance", pos: "noun", def: "Certainty based on past experience", ex: "He wrote the paper with considerable reliance on the work of other scientists.", syn: ["trust"], cat: "general" },
  { w: "rely", pos: "verb", def: "Have confidence or faith in", ex: "Researchers aim to rely the underlying trend.", syn: ["trust", "swear", "bank"], cat: "general" },
  { w: "remove", pos: "noun", def: "Degree of figurative distance or separation;  or", ex: "Just one remove from madness.", syn: [], cat: "general" },
  { w: "render", pos: "noun", def: "A substance similar to stucco but exclusively applied to masonry walls", ex: "The report placed strong emphasis on the render of the process.", syn: [], cat: "general" },
  { w: "renovation", pos: "noun", def: "The act of improving by renewing and restoring", ex: "They are pursuing a general program of renovation to the entire property.", syn: ["redevelopment", "overhaul"], cat: "general" },
  { w: "repercussion", pos: "noun", def: "A remote or indirect consequence of some action", ex: "His declaration had unforeseen repercussions.", syn: ["reverberation"], cat: "general" },
  { w: "replicate", pos: "verb", def: "Bend or turn backward", ex: "Researchers continue to replicate the underlying causes.", syn: ["retroflex"], cat: "general" },
  { w: "replication", pos: "noun", def: "The act of making copies", ex: "The study highlighted the replication as a key factor.", syn: ["reproduction"], cat: "general" },
  { w: "repository", pos: "noun", def: "A facility where things can be deposited for storage or safekeeping", ex: "The report placed strong emphasis on the repository of the process.", syn: ["depository", "deposit", "depositary"], cat: "general" },
  { w: "representation", pos: "noun", def: "A presentation to the mind in the form of an idea or image", ex: "The report placed strong emphasis on the representation of the process.", syn: ["mental representation", "internal representation"], cat: "cognition" },
  { w: "repression", pos: "noun", def: "A state of forcible subjugation", ex: "The long repression of Christian sects.", syn: [], cat: "government" },
  { w: "reproduction", pos: "noun", def: "The process of generating offspring", ex: "The report placed strong emphasis on the reproduction of the process.", syn: [], cat: "science" },
  { w: "require", pos: "verb", def: "Require as useful, just, or proper", ex: "Researchers aim to require the underlying trend.", syn: ["necessitate", "ask", "postulate"], cat: "general" },
  { w: "requirement", pos: "noun", def: "Required activity", ex: "The requirements of his work affected his health.", syn: ["demand"], cat: "general" },
  { w: "research", pos: "noun", def: "Systematic investigation to establish facts", ex: "The report placed strong emphasis on the research of the process.", syn: [], cat: "general" },
  { w: "reservoir", pos: "noun", def: "A large or extra supply of something", ex: "A reservoir of talent.", syn: [], cat: "general" },
  { w: "reside", pos: "verb", def: "Make one's home in a particular place or community", ex: "May parents reside in Florida.", syn: ["shack", "domicile", "domiciliate"], cat: "society" },
  { w: "residue", pos: "noun", def: "Matter that remains after something has been removed", ex: "The report placed strong emphasis on the residue of the process.", syn: [], cat: "general" },
  { w: "resilience", pos: "noun", def: "The physical property of a material that can return to its original shape or position after defor...", ex: "The report placed strong emphasis on the resilience of the process.", syn: ["resiliency"], cat: "general" },
  { w: "resilient", pos: "adjective", def: "Recovering readily from adversity, depression, or the like", ex: "The findings were considered highly resilient by the panel.", syn: [], cat: "general" },
  { w: "resistance", pos: "noun", def: "The action of opposing something that you disapprove or disagree with", ex: "He encountered a general feeling of resistance from many citizens.", syn: ["opposition"], cat: "general" },
  { w: "resolution", pos: "noun", def: "A formal expression by a meeting; agreed to by a vote", ex: "The report placed strong emphasis on the resolution of the process.", syn: ["declaration", "resolve"], cat: "general" },
  { w: "resolve", pos: "noun", def: "The trait of being resolute", ex: "The study highlighted the resolve as a key factor.", syn: ["resoluteness", "firmness", "firmness of purpose"], cat: "general" },
  { w: "resonance", pos: "noun", def: "An excited state of a stable particle causing a sharp maximum in the probability of absorption of...", ex: "The report placed strong emphasis on the resonance of the process.", syn: [], cat: "government" },
  { w: "resource", pos: "noun", def: "Available source of wealth; a new or reserve supply that can be drawn upon when needed", ex: "The report placed strong emphasis on the resource of the process.", syn: [], cat: "general" },
  { w: "respond", pos: "verb", def: "Show a response or a reaction to something", ex: "Researchers continue to respond the underlying causes.", syn: ["react"], cat: "general" },
  { w: "restoration", pos: "noun", def: "The reign of Charles II in England; 1660-1685", ex: "The report placed strong emphasis on the restoration of the process.", syn: [], cat: "general" },
  { w: "restrain", pos: "verb", def: "Keep under control; keep in check", ex: "Researchers aim to restrain the underlying trend.", syn: ["keep", "keep back", "hold back"], cat: "general" },
  { w: "restrict", pos: "verb", def: "Place restrictions on", ex: "Researchers aim to restrict the underlying trend.", syn: ["curtail", "curb", "cut back"], cat: "general" },
  { w: "restriction", pos: "noun", def: "A principle that limits the extent of something", ex: "I am willing to accept certain restrictions on my movements.", syn: ["limitation"], cat: "general" },
  { w: "retain", pos: "verb", def: "Hold back within", ex: "This soil retains water.", syn: [], cat: "general" },
  { w: "retention", pos: "noun", def: "The act of retaining something", ex: "The report placed strong emphasis on the retention of the process.", syn: ["keeping", "holding"], cat: "general" },
  { w: "retrospective", pos: "noun", def: "An exhibition of a representative selection of an artist's life work", ex: "The report placed strong emphasis on the retrospective of the process.", syn: [], cat: "general" },
  { w: "reveal", pos: "verb", def: "Make visible", ex: "Researchers aim to reveal the underlying trend.", syn: ["uncover", "bring out", "unveil"], cat: "general" },
  { w: "revelation", pos: "noun", def: "The speech act of making something evident", ex: "The report placed strong emphasis on the revelation of the process.", syn: ["disclosure", "revealing"], cat: "general" },
  { w: "revenue", pos: "noun", def: "The entire amount of income before any deductions are made", ex: "The report placed strong emphasis on the revenue of the process.", syn: ["gross", "receipts"], cat: "general" },
  { w: "revise", pos: "noun", def: "The act of rewriting something", ex: "The report placed strong emphasis on the revise of the process.", syn: ["revision", "revisal", "rescript"], cat: "general" },
  { w: "revision", pos: "noun", def: "The act of revising or altering (involving reconsideration and modification)", ex: "It would require a drastic revision of his opinion.", syn: ["alteration"], cat: "general" },
  { w: "revolt", pos: "noun", def: "Organized opposition to authority; a conflict in which one faction tries to wrest control from an...", ex: "The report placed strong emphasis on the revolt of the process.", syn: ["rebellion", "insurrection", "rising"], cat: "general" },
  { w: "revolution", pos: "noun", def: "A drastic and far-reaching change in ways of thinking and behaving", ex: "The industrial revolution was also a cultural revolution.", syn: [], cat: "change" },
  { w: "rhetoric", pos: "noun", def: "Using language effectively to please or persuade", ex: "The report placed strong emphasis on the rhetoric of the process.", syn: [], cat: "general" },
  { w: "riddle", pos: "noun", def: "A difficult problem", ex: "The report placed strong emphasis on the riddle of the process.", syn: ["conundrum", "enigma", "brain-teaser"], cat: "general" },
  { w: "rigor", pos: "noun", def: "Something hard to endure", ex: "The study highlighted the rigor as a key factor.", syn: ["asperity", "grimness", "hardship"], cat: "general" },
  { w: "rigorous", pos: "adjective", def: "Rigidly accurate; allowing no deviation from a standard", ex: "Rigorous application of the law.", syn: ["strict"], cat: "general" },
  { w: "robust", pos: "adjective", def: "Sturdy and strong in form, constitution, or construction", ex: "The results were remarkably robust.", syn: [], cat: "general" },
  { w: "role", pos: "noun", def: "The actions and activities assigned to or required or expected of a person or group", ex: "The study highlighted the role as a key factor.", syn: ["function", "office", "part"], cat: "general" },
  { w: "sanction", pos: "noun", def: "Formal and explicit approval", ex: "The study highlighted the sanction as a key factor.", syn: ["countenance", "endorsement", "indorsement"], cat: "general" },
  { w: "scaffold", pos: "noun", def: "A platform from which criminals are executed (hanged or beheaded)", ex: "The report placed strong emphasis on the scaffold of the process.", syn: [], cat: "general" },
  { w: "scarcity", pos: "noun", def: "A small and inadequate amount", ex: "The report placed strong emphasis on the scarcity of the process.", syn: ["scarceness"], cat: "general" },
  { w: "scenario", pos: "noun", def: "An outline or synopsis of a play (or, by extension, of a literary work)", ex: "The report placed strong emphasis on the scenario of the process.", syn: [], cat: "general" },
  { w: "scheme", pos: "noun", def: "An elaborate and systematic plan of action", ex: "The report placed strong emphasis on the scheme of the process.", syn: ["strategy"], cat: "general" },
  { w: "scope", pos: "noun", def: "An area in which something acts or operates or has power or control:", ex: "The study highlighted the scope as a key factor.", syn: ["range", "reach", "orbit"], cat: "general" },
  { w: "scrutinize", pos: "verb", def: "To look at critically or searchingly, or in minute detail", ex: "He scrutinized his likeness in the mirror.", syn: ["size up", "take stock", "scrutinise"], cat: "general" },
  { w: "scrutiny", pos: "noun", def: "The act of examining something closely (as for mistakes)", ex: "The report placed strong emphasis on the scrutiny of the process.", syn: ["examination"], cat: "general" },
  { w: "section", pos: "noun", def: "A self-contained part of a larger composition (written or musical)", ex: "He always turns first to the business section.", syn: ["subdivision"], cat: "general" },
  { w: "sector", pos: "noun", def: "A plane figure bounded by two radii and the included arc of a circle", ex: "The report placed strong emphasis on the sector of the process.", syn: [], cat: "general" },
  { w: "secure", pos: "verb", def: "Get by special effort", ex: "Researchers aim to secure the underlying trend.", syn: ["procure"], cat: "general" },
  { w: "seek", pos: "noun", def: "The movement of a read/write head to a specific data track on a disk", ex: "The report placed strong emphasis on the seek of the process.", syn: [], cat: "general" },
  { w: "segmentation", pos: "noun", def: "(embryology) the repeated division of a fertilised ovum", ex: "The report placed strong emphasis on the segmentation of the process.", syn: ["cleavage"], cat: "general" },
  { w: "select", pos: "verb", def: "Pick out, select, or choose from a number of alternatives", ex: "Researchers aim to select the underlying trend.", syn: ["choose", "take", "pick out"], cat: "general" },
  { w: "sequence", pos: "noun", def: "Serial arrangement in which things follow in logical order or a recurrent pattern", ex: "The sequence of names was alphabetical.", syn: [], cat: "cognition" },
  { w: "series", pos: "noun", def: "Similar things placed in order or happening one after another", ex: "They were investigating a series of bank robberies.", syn: [], cat: "general" },
  { w: "settlement", pos: "noun", def: "A body of people who settle far from home but maintain ties with their homeland; inhabitants rema...", ex: "The study highlighted the settlement as a key factor.", syn: ["colony"], cat: "government" },
  { w: "shift", pos: "noun", def: "An event in which something is displaced without rotation", ex: "The report placed strong emphasis on the shift of the process.", syn: ["displacement"], cat: "general" },
  { w: "shortage", pos: "noun", def: "The property of being an amount by which something is less than expected or required", ex: "The study highlighted the shortage as a key factor.", syn: ["deficit", "shortfall"], cat: "general" },
  { w: "significance", pos: "noun", def: "The quality of being significant", ex: "Do not underestimate the significance of nuclear power.", syn: [], cat: "general" },
  { w: "significant", pos: "adjective", def: "Important in effect or meaning", ex: "A significant change in tax laws.", syn: ["important"], cat: "general" },
  { w: "signify", pos: "verb", def: "Denote or connote", ex: "Researchers aim to signify the underlying trend.", syn: ["mean", "intend", "stand for"], cat: "general" },
  { w: "similar", pos: "adjective", def: "Marked by correspondence or resemblance", ex: "Similar food at similar prices.", syn: [], cat: "general" },
  { w: "simulate", pos: "verb", def: "Reproduce someone's behavior or looks", ex: "Researchers aim to simulate the underlying trend.", syn: ["imitate", "copy"], cat: "general" },
  { w: "simulation", pos: "noun", def: "The act of imitating the behavior of some situation or some process by means of something suitabl...", ex: "The report placed strong emphasis on the simulation of the process.", syn: [], cat: "change" },
  { w: "simultaneously", pos: "adverb", def: "At the same instant", ex: "They spoke simultaneously.", syn: ["at the same time"], cat: "general" },
  { w: "site", pos: "noun", def: "The piece of land on which something is located (or is to be located)", ex: "A good site for the school.", syn: ["land site"], cat: "general" },
  { w: "skeleton", pos: "noun", def: "Something reduced to its minimal form", ex: "The battalion was a mere skeleton of its former self.", syn: [], cat: "general" },
  { w: "skeptical", pos: "adjective", def: "Denying or questioning the tenets of especially a religion", ex: "A skeptical approach to the nature of miracles.", syn: ["disbelieving", "sceptical", "unbelieving"], cat: "general" },
  { w: "skirmish", pos: "noun", def: "A minor short-term fight", ex: "The report placed strong emphasis on the skirmish of the process.", syn: ["brush", "clash", "encounter"], cat: "general" },
  { w: "source", pos: "noun", def: "The place where something begins, where it springs into being", ex: "The study highlighted the source as a key factor.", syn: ["beginning", "origin", "root"], cat: "general" },
  { w: "specific", pos: "noun", def: "A fact about some part (as opposed to general)", ex: "The study highlighted the specific as a key factor.", syn: ["particular"], cat: "science" },
  { w: "specification", pos: "noun", def: "A detailed description of design criteria for a piece of work", ex: "The report placed strong emphasis on the specification of the process.", syn: ["spec"], cat: "general" },
  { w: "specify", pos: "verb", def: "Specify as a condition or requirement in a contract or agreement; make an express demand or provi...", ex: "Researchers aim to specify the underlying trend.", syn: ["stipulate", "qualify", "condition"], cat: "general" },
  { w: "spectrum", pos: "noun", def: "An ordered array of the components of an emission or wave", ex: "The report placed strong emphasis on the spectrum of the process.", syn: [], cat: "general" },
  { w: "speculation", pos: "noun", def: "A message expressing an opinion based on incomplete evidence", ex: "The report placed strong emphasis on the speculation of the process.", syn: ["guess", "conjecture", "supposition"], cat: "general" },
  { w: "speculative", pos: "adjective", def: "Not financially safe or secure", ex: "The results were remarkably speculative.", syn: ["bad", "risky", "high-risk"], cat: "business" },
  { w: "sporadic", pos: "adjective", def: "Recurring in scattered and irregular or unpredictable instances", ex: "A city subjected to sporadic bombing raids.", syn: [], cat: "general" },
  { w: "stability", pos: "noun", def: "The quality or attribute of being firm and steadfast", ex: "The report placed strong emphasis on the stability of the process.", syn: ["stableness"], cat: "general" },
  { w: "stabilize", pos: "verb", def: "Make stable and keep from fluctuating or put into an equilibrium", ex: "The drug stabilized her blood pressure.", syn: ["stabilise"], cat: "general" },
  { w: "stable", pos: "noun", def: "A farm building for housing horses or other livestock", ex: "The report placed strong emphasis on the stable of the process.", syn: ["stalls", "horse barn"], cat: "general" },
  { w: "stagnant", pos: "adjective", def: "Not circulating or flowing", ex: "The results were remarkably stagnant.", syn: ["dead"], cat: "general" },
  { w: "stagnation", pos: "noun", def: "A state of inactivity (in business or art etc)", ex: "Economic growth of less than 1% per year is considered to be economic stagnation.", syn: ["stagnancy", "doldrums"], cat: "business" },
  { w: "stalemate", pos: "noun", def: "A situation in which no progress can be made or no advancement is possible", ex: "The study highlighted the stalemate as a key factor.", syn: ["deadlock", "dead end", "impasse"], cat: "general" },
  { w: "standardization", pos: "noun", def: "The condition in which a standard has been successfully established", ex: "Standardization of nuts and bolts had saved industry millions of dollars.", syn: ["standardisation"], cat: "general" },
  { w: "standoff", pos: "noun", def: "The finish of a contest in which the score is tied and the winner is undecided", ex: "The study highlighted the standoff as a key factor.", syn: ["draw", "tie"], cat: "general" },
  { w: "standpoint", pos: "noun", def: "A mental position from which things are viewed", ex: "The study highlighted the standpoint as a key factor.", syn: ["point of view", "viewpoint", "stand"], cat: "general" },
  { w: "statistic", pos: "noun", def: "A datum that can be represented numerically", ex: "The report placed strong emphasis on the statistic of the process.", syn: [], cat: "general" },
  { w: "status", pos: "noun", def: "The relative position or standing of things or especially persons in a society", ex: "He had the status of a minor.", syn: ["position"], cat: "society" },
  { w: "statute", pos: "noun", def: "An act passed by a legislative body", ex: "The report placed strong emphasis on the statute of the process.", syn: ["legislative act"], cat: "general" },
  { w: "stimulate", pos: "verb", def: "Act as a stimulant", ex: "The book stimulated her imagination.", syn: ["excite"], cat: "general" },
  { w: "stimulus", pos: "noun", def: "Any stimulating information or event; acts to arouse action", ex: "The report placed strong emphasis on the stimulus of the process.", syn: ["stimulation", "stimulant", "input"], cat: "general" },
  { w: "stipulation", pos: "noun", def: "(law) an agreement or concession made by parties in a judicial proceeding (or by their attorneys)...", ex: "A stipulation of fact was made in order to avoid delay.", syn: ["judicial admission"], cat: "business" },
  { w: "strategy", pos: "noun", def: "An elaborate and systematic plan of action", ex: "The report placed strong emphasis on the strategy of the process.", syn: ["scheme"], cat: "general" },
  { w: "stratification", pos: "noun", def: "The act or process or arranging persons into classes or social strata", ex: "The report placed strong emphasis on the stratification of the process.", syn: [], cat: "society" },
  { w: "stratum", pos: "noun", def: "One of several parallel layers of material arranged one on top of another (such as a layer of tis...", ex: "The report placed strong emphasis on the stratum of the process.", syn: [], cat: "science" },
  { w: "strengthen", pos: "verb", def: "Make strong or stronger", ex: "This exercise will strengthen your upper body.", syn: ["beef up", "fortify"], cat: "general" },
  { w: "stress", pos: "noun", def: "The relative prominence of a syllable or musical note (especially with regard to stress or pitch)", ex: "He put the stress on the wrong syllable.", syn: ["emphasis", "accent"], cat: "general" },
  { w: "stringent", pos: "adjective", def: "Demanding strict attention to rules and procedures", ex: "The results were remarkably stringent.", syn: ["rigorous", "tight"], cat: "general" },
  { w: "structure", pos: "noun", def: "A thing constructed; a complex entity constructed of many parts", ex: "The structure consisted of a series of arches.", syn: ["construction"], cat: "general" },
  { w: "style", pos: "noun", def: "How something is done or how it happens", ex: "The study highlighted the style as a key factor.", syn: ["manner", "mode", "way"], cat: "general" },
  { w: "subjective", pos: "adjective", def: "Taking place within the mind and modified by individual bias", ex: "A subjective judgment.", syn: [], cat: "general" },
  { w: "subjugation", pos: "noun", def: "Forced submission to control by others", ex: "The report placed strong emphasis on the subjugation of the process.", syn: ["subjection"], cat: "general" },
  { w: "submission", pos: "noun", def: "Something (manuscripts or architectural plans and models or estimates or works of art of all genr...", ex: "Several of his submissions were rejected by publishers.", syn: ["entry"], cat: "general" },
  { w: "subordination", pos: "noun", def: "The state of being subordinate to something", ex: "The report placed strong emphasis on the subordination of the process.", syn: [], cat: "government" },
  { w: "subsequent", pos: "adjective", def: "Following in time or order", ex: "Subsequent developments.", syn: [], cat: "general" },
  { w: "subsequently", pos: "adverb", def: "Happening at a time subsequent to a reference time", ex: "He apologized subsequently.", syn: ["later", "afterwards", "afterward"], cat: "general" },
  { w: "subsidy", pos: "noun", def: "A grant paid by a government to an enterprise that benefits the public", ex: "A subsidy for research in artificial intelligence.", syn: [], cat: "government" },
  { w: "substance", pos: "noun", def: "The real physical matter of which a person or thing consists", ex: "DNA is the substance of our genes.", syn: [], cat: "general" },
  { w: "substantial", pos: "adjective", def: "Fairly large", ex: "Won by a substantial margin.", syn: ["significant"], cat: "general" },
  { w: "substantiate", pos: "verb", def: "Establish or strengthen as with new evidence or facts", ex: "Researchers aim to substantiate the underlying trend.", syn: ["confirm", "corroborate", "sustain"], cat: "general" },
  { w: "substantiation", pos: "noun", def: "Additional proof that something that was believed (some fact or hypothesis or theory) is correct", ex: "The study highlighted the substantiation as a key factor.", syn: ["confirmation", "verification", "check"], cat: "general" },
  { w: "substitute", pos: "noun", def: "A person or thing that takes or can take the place of another", ex: "The report placed strong emphasis on the substitute of the process.", syn: ["replacement"], cat: "general" },
  { w: "substrate", pos: "noun", def: "The substance that is acted upon by an enzyme or ferment", ex: "The report placed strong emphasis on the substrate of the process.", syn: [], cat: "general" },
  { w: "subtle", pos: "adjective", def: "Difficult to detect or grasp by the mind or analyze", ex: "His whole attitude had undergone a subtle change.", syn: ["elusive"], cat: "general" },
  { w: "succeed", pos: "verb", def: "Attain success or reach a desired goal", ex: "The enterprise succeeded.", syn: ["win", "come through", "bring home the bacon"], cat: "general" },
  { w: "succession", pos: "noun", def: "A following of one thing after another in time", ex: "The study highlighted the succession as a key factor.", syn: ["sequence", "chronological sequence", "successiveness"], cat: "general" },
  { w: "sufficiency", pos: "noun", def: "Sufficient resources to provide comfort and meet obligations", ex: "Her father questioned the young suitor's sufficiency.", syn: [], cat: "general" },
  { w: "sufficient", pos: "adjective", def: "Of a quantity that can fulfill a need or requirement but without being abundant", ex: "Sufficient food.", syn: [], cat: "general" },
  { w: "summary", pos: "noun", def: "A brief statement that presents the main points in a concise form", ex: "He gave a summary of the conclusions.", syn: ["sum-up"], cat: "government" },
  { w: "summation", pos: "noun", def: "A concluding summary (as in presenting a case before a law court)", ex: "The report placed strong emphasis on the summation of the process.", syn: ["summing up", "rundown"], cat: "government" },
  { w: "superfluity", pos: "noun", def: "Extreme excess", ex: "The study highlighted the superfluity as a key factor.", syn: ["overplus", "plethora", "embarrassment"], cat: "general" },
  { w: "superiority", pos: "noun", def: "The quality of being superior", ex: "The report placed strong emphasis on the superiority of the process.", syn: ["high quality"], cat: "general" },
  { w: "supervision", pos: "noun", def: "Management by overseeing the performance or operation of a person or group", ex: "The report placed strong emphasis on the supervision of the process.", syn: ["supervising", "superintendence", "oversight"], cat: "general" },
  { w: "supplement", pos: "noun", def: "Textual matter that is added onto a publication; usually at the end", ex: "The report placed strong emphasis on the supplement of the process.", syn: ["addendum", "postscript"], cat: "general" },
  { w: "supposition", pos: "noun", def: "A message expressing an opinion based on incomplete evidence", ex: "The report placed strong emphasis on the supposition of the process.", syn: ["guess", "conjecture", "surmise"], cat: "general" },
  { w: "suppress", pos: "verb", def: "To put down by force or authority", ex: "Suppress a nascent uprising.", syn: ["stamp down", "inhibit", "subdue"], cat: "general" },
  { w: "suppression", pos: "noun", def: "The failure to develop some part or organ", ex: "The report placed strong emphasis on the suppression of the process.", syn: [], cat: "change" },
  { w: "surplus", pos: "noun", def: "A quantity much larger than is needed", ex: "The report placed strong emphasis on the surplus of the process.", syn: ["excess", "surplusage", "nimiety"], cat: "general" },
  { w: "surrender", pos: "noun", def: "Acceptance of despair", ex: "The report placed strong emphasis on the surrender of the process.", syn: ["resignation"], cat: "general" },
  { w: "surveillance", pos: "noun", def: "Close observation of a person or group (usually by the police)", ex: "The report placed strong emphasis on the surveillance of the process.", syn: [], cat: "general" },
  { w: "survey", pos: "noun", def: "A detailed critical inspection", ex: "The report placed strong emphasis on the survey of the process.", syn: ["study"], cat: "general" },
  { w: "sustain", pos: "verb", def: "Lengthen or extend in duration or space", ex: "We sustained the diplomatic negotiations as long as possible.", syn: ["prolong", "keep up"], cat: "general" },
  { w: "sustainability", pos: "noun", def: "The property of being sustainable", ex: "The report placed strong emphasis on the sustainability of the process.", syn: [], cat: "general" },
  { w: "symbol", pos: "noun", def: "An arbitrary sign (written or printed) that has acquired a conventional significance", ex: "The report placed strong emphasis on the symbol of the process.", syn: [], cat: "general" },
  { w: "synchronization", pos: "noun", def: "The relation that exists when things occur at the same time", ex: "The study highlighted the synchronization as a key factor.", syn: ["synchronism", "synchrony", "synchronicity"], cat: "general" },
  { w: "synergy", pos: "noun", def: "The working together of two things (muscles or drugs for example) to produce an effect greater th...", ex: "The report placed strong emphasis on the synergy of the process.", syn: ["synergism"], cat: "general" },
  { w: "synopsis", pos: "noun", def: "A sketchy summary of the main points of an argument or theory", ex: "The report placed strong emphasis on the synopsis of the process.", syn: ["outline", "abstract", "precis"], cat: "general" },
  { w: "synthesis", pos: "noun", def: "The process of producing a chemical compound (usually by the union of simpler chemical compounds)", ex: "The report placed strong emphasis on the synthesis of the process.", syn: [], cat: "change" },
  { w: "synthesize", pos: "verb", def: "Combine so as to form a more complex, product", ex: "His operas synthesize music and drama in perfect harmony.", syn: ["synthesise"], cat: "general" },
  { w: "systematization", pos: "noun", def: "Systematic organization; the act of organizing something according to a system or a rationale", ex: "The report placed strong emphasis on the systematization of the process.", syn: ["systematisation", "rationalization", "rationalisation"], cat: "general" },
  { w: "tangent", pos: "noun", def: "A straight line or plane that touches a curve or curved surface at a point but does not intersect...", ex: "The report placed strong emphasis on the tangent of the process.", syn: [], cat: "general" },
  { w: "tangible", pos: "adjective", def: "Perceptible by the senses especially the sense of touch", ex: "Skin with a tangible roughness.", syn: ["touchable"], cat: "general" },
  { w: "tape", pos: "noun", def: "A long thin piece of cloth or paper as used for binding or fastening", ex: "He used a piece of tape for a belt.", syn: [], cat: "general" },
  { w: "target", pos: "noun", def: "A reference point to shoot at", ex: "The study highlighted the target as a key factor.", syn: ["mark"], cat: "general" },
  { w: "task", pos: "noun", def: "Any piece of work that is undertaken or attempted", ex: "The study highlighted the task as a key factor.", syn: ["undertaking", "project", "labor"], cat: "general" },
  { w: "taxonomy", pos: "noun", def: "A classification of organisms into groups based on similarities of structure or origin etc", ex: "The report placed strong emphasis on the taxonomy of the process.", syn: [], cat: "science" },
  { w: "technical", pos: "noun", def: "A pickup truck with a gun mounted on it", ex: "The report placed strong emphasis on the technical of the process.", syn: [], cat: "general" },
  { w: "technique", pos: "noun", def: "A practical method or art applied to some particular task", ex: "The report placed strong emphasis on the technique of the process.", syn: [], cat: "general" },
  { w: "technology", pos: "noun", def: "The practical application of science to commerce or industry", ex: "The report placed strong emphasis on the technology of the process.", syn: ["engineering"], cat: "general" },
  { w: "temperament", pos: "noun", def: "Your usual mood", ex: "The study highlighted the temperament as a key factor.", syn: ["disposition"], cat: "general" },
  { w: "tendency", pos: "noun", def: "An attitude of mind especially one that favors one alternative over others", ex: "The study highlighted the tendency as a key factor.", syn: ["inclination", "disposition"], cat: "general" },
  { w: "tentative", pos: "adjective", def: "Under terms not final or fully worked out or agreed upon", ex: "The results were remarkably tentative.", syn: ["probationary", "provisional", "provisionary"], cat: "general" },
  { w: "terminology", pos: "noun", def: "A system of words used to name things in a particular discipline", ex: "Legal terminology.", syn: ["nomenclature", "language"], cat: "general" },
  { w: "text", pos: "noun", def: "The words of something written", ex: "There were more than a thousand words of text.", syn: ["textual matter"], cat: "general" },
  { w: "theorem", pos: "noun", def: "A proposition deducible from basic postulates", ex: "The report placed strong emphasis on the theorem of the process.", syn: [], cat: "general" },
  { w: "theoretical", pos: "adjective", def: "Concerned primarily with theories or hypotheses rather than practical considerations", ex: "Theoretical science.", syn: ["theoretic"], cat: "general" },
  { w: "theory", pos: "noun", def: "A well-substantiated explanation of some aspect of the natural world; an organized system of acce...", ex: "The study highlighted the theory as a key factor.", syn: [], cat: "general" },
  { w: "threshold", pos: "noun", def: "The starting point for a new state or experience", ex: "On the threshold of manhood.", syn: [], cat: "government" },
  { w: "trace", pos: "noun", def: "A just detectable amount", ex: "He speaks French with a trace of an accent.", syn: ["hint", "suggestion"], cat: "general" },
  { w: "tradition", pos: "noun", def: "An inherited pattern of thought or action", ex: "The report placed strong emphasis on the tradition of the process.", syn: [], cat: "cognition" },
  { w: "trait", pos: "noun", def: "A distinguishing feature of your personal nature", ex: "The report placed strong emphasis on the trait of the process.", syn: [], cat: "general" },
  { w: "trajectory", pos: "noun", def: "The path followed by an object moving through space", ex: "The report placed strong emphasis on the trajectory of the process.", syn: ["flight"], cat: "general" },
  { w: "transaction", pos: "noun", def: "The act of transacting within or between groups (as carrying on commercial activities)", ex: "No transactions are possible without him.", syn: ["dealing", "dealings"], cat: "general" },
  { w: "transcend", pos: "verb", def: "Be greater in scope or size than some standard", ex: "Researchers aim to transcend the underlying trend.", syn: ["exceed", "surpass"], cat: "general" },
  { w: "transfer", pos: "noun", def: "The act of moving something from one location to another", ex: "The report placed strong emphasis on the transfer of the process.", syn: ["transportation", "transport", "transferral"], cat: "general" },
  { w: "transform", pos: "verb", def: "Subject to a mathematical transformation", ex: "Researchers continue to transform the underlying causes.", syn: [], cat: "general" },
  { w: "transformation", pos: "noun", def: "A qualitative change", ex: "The report placed strong emphasis on the transformation of the process.", syn: ["transmutation", "shift"], cat: "change" },
  { w: "transit", pos: "noun", def: "A surveying instrument for measuring horizontal and vertical angles, consisting of a small telesc...", ex: "The report placed strong emphasis on the transit of the process.", syn: ["theodolite"], cat: "general" },
  { w: "transition", pos: "noun", def: "The act of passing from one state or place to the next", ex: "The report placed strong emphasis on the transition of the process.", syn: ["passage"], cat: "government" },
  { w: "transmission", pos: "noun", def: "The act of sending a message; causing a message to be transmitted", ex: "The report placed strong emphasis on the transmission of the process.", syn: ["transmittal", "transmitting"], cat: "general" },
  { w: "transmit", pos: "verb", def: "Transfer to another", ex: "Researchers aim to transmit the underlying trend.", syn: ["convey", "communicate"], cat: "general" },
  { w: "transparency", pos: "noun", def: "Permitting the free passage of electromagnetic radiation", ex: "The report placed strong emphasis on the transparency of the process.", syn: ["transparence"], cat: "general" },
  { w: "transport", pos: "noun", def: "Something that serves as a means of transportation", ex: "The report placed strong emphasis on the transport of the process.", syn: ["conveyance"], cat: "general" },
  { w: "treaty", pos: "noun", def: "A written agreement between two states or sovereigns", ex: "The report placed strong emphasis on the treaty of the process.", syn: ["pact", "accord"], cat: "government" },
  { w: "trend", pos: "noun", def: "A general direction in which something tends to move", ex: "The study highlighted the trend as a key factor.", syn: ["tendency"], cat: "science" },
  { w: "trigger", pos: "noun", def: "Lever that activates the firing mechanism of a gun", ex: "The report placed strong emphasis on the trigger of the process.", syn: ["gun trigger"], cat: "general" },
  { w: "turbulence", pos: "noun", def: "Unstable flow of a liquid or gas", ex: "The report placed strong emphasis on the turbulence of the process.", syn: ["turbulency"], cat: "general" },
  { w: "ubiquitous", pos: "adjective", def: "Being present everywhere at once", ex: "The findings were considered highly ubiquitous by the panel.", syn: ["omnipresent"], cat: "general" },
  { w: "ubiquity", pos: "noun", def: "The state of being everywhere at once (or seeming to be everywhere at once)", ex: "The report placed strong emphasis on the ubiquity of the process.", syn: ["ubiquitousness", "omnipresence"], cat: "government" },
  { w: "underlie", pos: "verb", def: "Be or form the base for", ex: "Researchers continue to underlie the underlying causes.", syn: [], cat: "general" },
  { w: "undermine", pos: "verb", def: "Destroy property or hinder normal operations", ex: "Researchers aim to undermine the underlying trend.", syn: ["sabotage", "countermine", "counteract"], cat: "general" },
  { w: "underpinning", pos: "verb", def: "Support from beneath", ex: "Researchers continue to underpinning the underlying causes.", syn: ["underpin"], cat: "general" },
  { w: "underscore", pos: "noun", def: "A line drawn underneath (especially under written matter)", ex: "The report placed strong emphasis on the underscore of the process.", syn: ["underline"], cat: "general" },
  { w: "undertake", pos: "verb", def: "Enter upon an activity or enterprise", ex: "Researchers continue to undertake the underlying causes.", syn: ["set about", "attempt"], cat: "general" },
  { w: "unification", pos: "noun", def: "An occurrence that involves the production of a union", ex: "The report placed strong emphasis on the unification of the process.", syn: ["fusion", "merger"], cat: "general" },
  { w: "uniformity", pos: "noun", def: "A condition in which everything is regular and unvarying", ex: "The report placed strong emphasis on the uniformity of the process.", syn: [], cat: "general" },
  { w: "unify", pos: "verb", def: "Become one", ex: "Researchers aim to unify the underlying trend.", syn: ["unite", "merge"], cat: "general" },
  { w: "unilateralism", pos: "noun", def: "The doctrine that nations should conduct their foreign affairs individualistically without the ad...", ex: "The report placed strong emphasis on the unilateralism of the process.", syn: [], cat: "general" },
  { w: "unprecedented", pos: "adjective", def: "Having no precedent; novel", ex: "An unprecedented expansion in population and industry.", syn: [], cat: "general" },
  { w: "uprising", pos: "noun", def: "Organized opposition to authority; a conflict in which one faction tries to wrest control from an...", ex: "The report placed strong emphasis on the uprising of the process.", syn: ["rebellion", "insurrection", "revolt"], cat: "general" },
  { w: "urbanization", pos: "noun", def: "The condition of being urbanized", ex: "The report placed strong emphasis on the urbanization of the process.", syn: ["urbanisation"], cat: "general" },
  { w: "usurpation", pos: "noun", def: "Entry to another's property without right or permission", ex: "The report placed strong emphasis on the usurpation of the process.", syn: ["trespass", "encroachment", "violation"], cat: "general" },
  { w: "utility", pos: "noun", def: "A company that performs a public service; subject to government regulation", ex: "The report placed strong emphasis on the utility of the process.", syn: ["public utility", "public utility company", "public-service corporation"], cat: "government" },
  { w: "utilize", pos: "verb", def: "Put into service; make work or employ for a particular purpose or for its inherent or natural pur...", ex: "Researchers aim to utilize the underlying trend.", syn: ["use", "utilise", "apply"], cat: "general" },
  { w: "valid", pos: "adjective", def: "Well grounded in logic or truth or having legal force", ex: "A valid inference.", syn: [], cat: "cognition" },
  { w: "validate", pos: "verb", def: "Declare or make legally valid", ex: "Researchers continue to validate the underlying causes.", syn: ["formalize", "formalise"], cat: "general" },
  { w: "validated", pos: "verb", def: "Declare or make legally valid", ex: "Researchers continue to validated the underlying causes.", syn: ["validate", "formalize", "formalise"], cat: "general" },
  { w: "validation", pos: "noun", def: "The act of validating; finding or testing the truth of something", ex: "The report placed strong emphasis on the validation of the process.", syn: ["proof", "substantiation"], cat: "general" },
  { w: "validity", pos: "noun", def: "The quality of being valid and rigorous", ex: "The report placed strong emphasis on the validity of the process.", syn: ["cogency", "rigor", "rigour"], cat: "general" },
  { w: "variability", pos: "noun", def: "The quality of being subject to variation", ex: "The report placed strong emphasis on the variability of the process.", syn: ["variableness", "variance"], cat: "general" },
  { w: "variable", pos: "noun", def: "Something that is likely to vary; something that is subject to variation", ex: "The weather is one variable to be considered.", syn: [], cat: "general" },
  { w: "variance", pos: "noun", def: "An event that departs from expectations", ex: "The report placed strong emphasis on the variance of the process.", syn: ["discrepancy", "variant"], cat: "general" },
  { w: "variant", pos: "noun", def: "An event that departs from expectations", ex: "The report placed strong emphasis on the variant of the process.", syn: ["discrepancy", "variance"], cat: "general" },
  { w: "variation", pos: "noun", def: "An instance of change; the rate or magnitude of change", ex: "The report placed strong emphasis on the variation of the process.", syn: ["fluctuation"], cat: "change" },
  { w: "vary", pos: "verb", def: "Become different in some particular way, without permanently losing one's or its former character...", ex: "Researchers aim to vary the underlying trend.", syn: ["change", "alter"], cat: "general" },
  { w: "velocity", pos: "noun", def: "Distance travelled per unit time", ex: "The report placed strong emphasis on the velocity of the process.", syn: ["speed"], cat: "general" },
  { w: "verification", pos: "noun", def: "Additional proof that something that was believed (some fact or hypothesis or theory) is correct", ex: "The study highlighted the verification as a key factor.", syn: ["confirmation", "check", "substantiation"], cat: "general" },
  { w: "verified", pos: "verb", def: "Confirm the truth of", ex: "Researchers aim to verified the underlying trend.", syn: ["verify"], cat: "general" },
  { w: "verify", pos: "verb", def: "Confirm the truth of", ex: "Please verify that the doors are closed.", syn: [], cat: "general" },
  { w: "versatile", pos: "adjective", def: "Having great diversity or variety", ex: "The results were remarkably versatile.", syn: ["various"], cat: "general" },
  { w: "version", pos: "noun", def: "An interpretation of a matter from a particular viewpoint", ex: "His version of the fight was different from mine.", syn: [], cat: "general" },
  { w: "vestige", pos: "noun", def: "An indication that something has been present", ex: "The study highlighted the vestige as a key factor.", syn: ["trace", "tincture", "shadow"], cat: "general" },
  { w: "viability", pos: "noun", def: "(of living things) capable of normal growth and development", ex: "The report placed strong emphasis on the viability of the process.", syn: [], cat: "change" },
  { w: "viable", pos: "adjective", def: "Capable of being done with means at hand and circumstances as they are", ex: "The findings were considered highly viable by the panel.", syn: ["feasible", "executable", "practicable"], cat: "general" },
  { w: "viewpoint", pos: "noun", def: "A mental position from which things are viewed", ex: "We should consider this problem from the viewpoint of the Russians.", syn: ["point of view", "stand", "standpoint"], cat: "general" },
  { w: "vindication", pos: "noun", def: "The act of vindicating or defending against criticism or censure etc.", ex: "Friends provided a vindication of his position.", syn: ["exoneration"], cat: "general" },
  { w: "volatile", pos: "noun", def: "A volatile substance; a substance that changes readily from solid or liquid to a vapor", ex: "It was heated to evaporate the volatiles.", syn: [], cat: "change" },
  { w: "volume", pos: "noun", def: "The amount of 3-dimensional space occupied by an object", ex: "The gas expanded to twice its original volume.", syn: [], cat: "general" },
  { w: "vulnerability", pos: "noun", def: "The state of being vulnerable or exposed", ex: "His vulnerability to litigation.", syn: ["exposure"], cat: "government" },
  { w: "welfare", pos: "noun", def: "Governmental provision of economic assistance to persons in need", ex: "She lives on welfare.", syn: ["social welfare", "public assistance"], cat: "business" },
  { w: "withstand", pos: "verb", def: "Resist or confront with resistance", ex: "Researchers aim to withstand the underlying trend.", syn: ["defy", "hold", "hold up"], cat: "general" },
  { w: "yield", pos: "noun", def: "Production of a certain amount", ex: "The report placed strong emphasis on the yield of the process.", syn: ["output"], cat: "general" },
];

// PTE-common Write From Dictation trap words (frequently misspelled)
const WFD_TRAP_WORDS = [
  "predominantly","subsequently","infrastructure","biodiversity","sustainability","coefficient",
  "phenomenon","hypothesis","contemporary","demographic","bureaucratic","entrepreneurial",
  "conservation","implementation","deterioration","surveillance","unprecedented","legislation",
  "contradictory","simultaneously","precipitation","electromagnetic","controversial","fundamental",
  "diminish","acknowledge","substantial","inevitable","comprehensive","perception","discrepancy",
  "prevalent","innovative","empirical","ambiguous","coincide","consensus","derive","advocate"
];

// Reading passages of increasing length for pace/recall drills
const READING_PASSAGES = [
  {
    level: "short", wpm_target: 200,
    title: "Urban Green Spaces",
    text: "Urban green spaces play a critical role in improving city dwellers' quality of life. Beyond their aesthetic appeal, parks and gardens help regulate local temperatures, reduce air pollution, and provide habitats for wildlife. Studies have shown that residents living near green spaces report lower stress levels and greater life satisfaction. As cities continue to grow, urban planners face the challenge of balancing development with the preservation of these vital natural areas.",
    questions: [
      { q: "What do parks help regulate?", a: "local temperatures" },
      { q: "What do residents near green spaces report?", a: "lower stress levels" },
    ]
  },
  {
    level: "medium", wpm_target: 220,
    title: "The Rise of Remote Work",
    text: "The shift toward remote work, accelerated by global events in the early 2020s, has fundamentally altered how organizations operate. Companies that once required employees to be physically present in offices now embrace flexible arrangements, citing improvements in productivity and employee satisfaction. However, this transition has not been without challenges. Managers report difficulties in maintaining team cohesion, while employees sometimes struggle with blurred boundaries between work and personal life. Despite these obstacles, surveys consistently indicate that a majority of workers prefer hybrid models over a full return to traditional office settings, suggesting that remote work is likely to remain a permanent fixture of the modern workplace.",
    questions: [
      { q: "What accelerated the shift to remote work?", a: "global events in the early 2020s" },
      { q: "What do managers report difficulty maintaining?", a: "team cohesion" },
      { q: "What do most workers prefer?", a: "hybrid models" },
    ]
  },
  {
    level: "long", wpm_target: 240,
    title: "Artificial Intelligence in Healthcare",
    text: "The integration of artificial intelligence into healthcare systems represents one of the most significant technological shifts of the past decade. Machine learning algorithms are now capable of analyzing medical images with a level of accuracy that, in some cases, exceeds that of experienced radiologists. This has led to earlier detection of conditions such as cancer, potentially saving countless lives through timely intervention. Beyond diagnostics, AI-powered systems assist in drug discovery, dramatically reducing the time required to identify viable pharmaceutical compounds. Nevertheless, the adoption of these technologies raises substantial ethical questions. Concerns about data privacy, algorithmic bias, and the potential displacement of medical professionals remain at the forefront of ongoing debates. Furthermore, disparities in access to AI-driven healthcare tools threaten to widen existing gaps between wealthy and under-resourced regions. As policymakers and medical institutions grapple with these complexities, it has become increasingly clear that the successful integration of AI into healthcare will require careful regulation, transparent implementation, and sustained collaboration between technologists, clinicians, and ethicists.",
    questions: [
      { q: "What can ML algorithms analyze with high accuracy?", a: "medical images" },
      { q: "What does AI assist with beyond diagnostics?", a: "drug discovery" },
      { q: "What threatens to widen due to unequal access?", a: "gaps between wealthy and under-resourced regions" },
      { q: "What will successful AI integration require?", a: "careful regulation, transparent implementation, and collaboration" },
    ]
  }
];

// Recall drill sentences (for "listen once, recall" style training)
const RECALL_SENTENCES = [
  "The committee will convene next Tuesday to finalize the budget proposal.",
  "Despite repeated warnings, the company failed to address the safety concerns raised by inspectors.",
  "Researchers discovered that the newly identified species thrives exclusively in high-altitude environments.",
  "The professor's lecture on economic theory sparked a heated debate among the graduate students.",
  "Local authorities have implemented stricter regulations to curb the rising levels of air pollution.",
  "The museum's latest exhibit showcases artifacts recovered from a shipwreck dating back three centuries.",
  "Climate scientists warn that without immediate intervention, coastal cities may face irreversible flooding.",
  "The startup secured significant funding after demonstrating a working prototype to potential investors.",
  "Historians continue to debate the underlying causes of the empire's sudden and dramatic collapse.",
  "The new legislation aims to provide greater protection for workers in the gig economy.",
  "Volunteers spent the weekend restoring the wetland habitat that had been damaged by pollution.",
  "The negotiation between the two countries stalled over disagreements regarding trade tariffs.",
];

// ══════════════════════════════════════════════════════════════
// TIMED AUDIO RECALL PASSAGES — one per duration tier (20s → 3min)
// Mirrors PTE Retell Lecture / Summarize Spoken Text / Summarize Group Discussion timings
// Word counts calibrated to ~140 wpm natural speech pace
// ══════════════════════════════════════════════════════════════
const TIMED_PASSAGES = {
  20: [
    { title: "Coral Bleaching", text: "Rising ocean temperatures are causing widespread coral bleaching across reef systems worldwide, threatening marine biodiversity on an unprecedented scale.", questions: [{ q: "What is causing coral bleaching?", a: "rising ocean temperatures" }, { q: "What is threatened on an unprecedented scale?", a: "marine biodiversity" }] },
    { title: "Urban Farming", text: "Vertical farming techniques allow city planners to grow fresh produce within dense urban environments, reducing transportation costs and emissions significantly.", questions: [{ q: "What technique is discussed?", a: "vertical farming" }, { q: "What does it reduce?", a: "transportation costs and emissions" }] },
    { title: "Sleep and Memory", text: "New research suggests that deep sleep plays a critical role in consolidating long-term memories, particularly those formed during periods of intense learning.", questions: [{ q: "What does deep sleep consolidate?", a: "long-term memories" }, { q: "When are these memories formed?", a: "periods of intense learning" }] },
  ],
  40: [
    { title: "Renewable Energy Storage", text: "One of the biggest challenges facing renewable energy adoption is storage. Solar and wind power generation fluctuates throughout the day, meaning excess energy produced during peak hours must be stored efficiently for use during periods of low generation. Battery technology has advanced considerably, but researchers continue to explore alternative storage solutions, including hydrogen fuel cells and pumped hydroelectric systems, to address this ongoing limitation.", questions: [{ q: "What is the biggest challenge for renewable energy?", a: "storage" }, { q: "What varies throughout the day?", a: "solar and wind power generation" }, { q: "Name one alternative storage solution mentioned.", a: "hydrogen fuel cells or pumped hydroelectric" }] },
    { title: "The Gig Economy", text: "The rise of the gig economy has fundamentally transformed traditional employment structures. Millions of workers now rely on short-term contracts and freelance arrangements rather than permanent positions. While this offers flexibility and autonomy, critics argue that gig workers often lack access to benefits such as healthcare and retirement savings, raising important questions about worker protections in this evolving labor landscape.", questions: [{ q: "What has the gig economy transformed?", a: "traditional employment structures" }, { q: "What do gig workers often lack?", a: "benefits such as healthcare and retirement savings" }] },
  ],
  60: [
    { title: "Microplastics in the Ocean", text: "Microplastic pollution has emerged as one of the most pressing environmental concerns of the twenty-first century. These tiny plastic fragments, often smaller than five millimeters, originate from the breakdown of larger plastic waste, as well as from synthetic textiles and personal care products. Once in the ocean, microplastics are ingested by marine organisms ranging from plankton to large fish, entering the food chain and potentially affecting human health through seafood consumption. Scientists have detected microplastics in remote locations including polar ice caps and deep ocean trenches, indicating the truly global scale of this contamination. Addressing the issue will require coordinated international action, including stricter regulations on plastic production and improved waste management infrastructure.", questions: [{ q: "What size are microplastics typically?", a: "smaller than five millimeters" }, { q: "Where have scientists detected microplastics?", a: "polar ice caps and deep ocean trenches" }, { q: "What will addressing the issue require?", a: "coordinated international action" }] },
  ],
  80: [
    { title: "The Psychology of Decision Fatigue", text: "Decision fatigue refers to the deteriorating quality of decisions made by an individual after a long session of decision-making. Psychologists have found that as the day progresses, the mental energy required to weigh options and make choices becomes increasingly depleted, leading people to either make impulsive decisions or avoid making decisions altogether. This phenomenon has significant implications across various fields, from judicial rulings, where studies have shown judges are more lenient earlier in the day, to consumer behavior, where shoppers often make less considered purchasing decisions later in a shopping trip. Organizations have begun to apply these findings practically, encouraging important decisions to be made earlier in the day when mental resources are less taxed. Some companies have even restructured meeting schedules to prioritize high-stakes discussions during morning hours, recognizing that the quality of collective decision-making diminishes as the day wears on.", questions: [{ q: "What is decision fatigue?", a: "deteriorating quality of decisions after prolonged decision-making" }, { q: "What have studies shown about judges?", a: "more lenient earlier in the day" }, { q: "How have some companies responded?", a: "restructured meeting schedules for morning high-stakes discussions" }] },
  ],
  100: [
    { title: "The Economics of Attention", text: "In the digital economy, attention has become one of the most valuable and contested resources. Technology companies design platforms specifically to capture and retain user attention for as long as possible, employing techniques such as infinite scrolling, personalized notifications, and algorithmically curated content feeds. This attention economy operates on a simple premise: the longer users remain engaged with a platform, the more advertising revenue that platform can generate. Critics argue that this business model incentivizes the creation of content designed to provoke strong emotional reactions rather than to inform or educate, since outrage and controversy tend to generate higher engagement than balanced, nuanced material. Furthermore, the constant competition for attention has been linked to rising rates of anxiety and diminished capacity for sustained concentration, particularly among younger users who have grown up immersed in these environments. In response, some technology companies have introduced features intended to promote healthier usage patterns, including screen time trackers and notification limits, though critics remain skeptical about whether these measures meaningfully offset the underlying incentive structures driving the attention economy forward.", questions: [{ q: "What is the attention economy's premise?", a: "longer engagement generates more advertising revenue" }, { q: "What kind of content tends to generate higher engagement?", a: "content that provokes strong emotional reactions" }, { q: "What have some companies introduced?", a: "screen time trackers and notification limits" }] },
  ],
  120: [
    { title: "The Global Water Crisis", text: "Access to clean and reliable water sources remains one of the most pressing challenges of the modern era, affecting billions of people across the globe. While water scarcity has traditionally been associated with arid regions, changing climate patterns, population growth, and unsustainable agricultural practices have expanded the crisis into areas previously considered water-secure. Agriculture alone accounts for approximately seventy percent of global freshwater consumption, much of which is lost to inefficient irrigation systems that allow water to evaporate or seep away before reaching crops. Urban areas face their own set of challenges, with aging infrastructure in many cities leading to significant water loss through leaking pipes, sometimes exceeding thirty percent of total supply. Meanwhile, industrial pollution continues to contaminate existing freshwater sources, further reducing the available supply for both human consumption and agricultural use. International organizations have called for coordinated global action, including investment in water-efficient technologies, the modernization of aging infrastructure, and the implementation of stricter pollution controls. Some regions have pioneered innovative solutions, such as desalination plants and advanced water recycling systems, though these technologies remain costly and energy-intensive, limiting their accessibility for developing nations that often face the most severe water shortages. Without significant international cooperation and investment, experts warn that water scarcity could become a major driver of regional conflict and mass migration in the coming decades.", questions: [{ q: "What percentage of freshwater does agriculture consume?", a: "approximately seventy percent" }, { q: "What causes water loss in urban areas?", a: "aging infrastructure and leaking pipes" }, { q: "What could water scarcity become a driver of?", a: "regional conflict and mass migration" }] },
  ],
  180: [
    { title: "Panel Discussion: The Future of Work", text: "Three panelists discussed the future of work in an era of increasing automation. The first speaker, an economist, argued that automation historically creates more jobs than it destroys, pointing to past technological revolutions such as the introduction of computers, which displaced certain roles but ultimately generated entirely new industries and job categories that hadn't previously existed. She emphasized that the transition period is often painful for displaced workers, but that long-term economic growth tends to follow technological disruption. The second speaker, a labor sociologist, pushed back against this optimistic view, arguing that the current wave of automation driven by artificial intelligence is fundamentally different from previous technological shifts because it targets cognitive and creative tasks previously considered safe from automation, not just manual and repetitive labor. She warned that the pace of change may outstrip society's ability to retrain workers, potentially leading to prolonged unemployment and widening inequality between those who can adapt to new roles and those who cannot. The third speaker, a technology policy expert, offered a middle position, suggesting that the outcome depends heavily on policy choices made now, including investment in education and retraining programs, the design of social safety nets, and potentially new frameworks for taxation that account for automated labor. He argued that the countries and regions that proactively invest in these areas will likely navigate the transition more successfully than those that do not, and that international cooperation will be essential given the global nature of both technology development and labor markets. Despite their differing emphases, all three speakers agreed that education systems need substantial reform to prepare future workers for a labor market that will look markedly different from today's, and that policymakers cannot afford to wait until job losses materialize before acting.", questions: [{ q: "What did the economist argue automation historically does?", a: "creates more jobs than it destroys" }, { q: "Why does the sociologist think this wave of automation is different?", a: "it targets cognitive and creative tasks, not just manual labor" }, { q: "What did the policy expert say the outcome depends on?", a: "policy choices made now" }, { q: "What did all three speakers agree on?", a: "education systems need substantial reform" }] },
  ],
};

// ══════════════════════════════════════════════════════════════
// SPEED READING PASSAGES — longer texts for RSVP / metronome pacing
// ══════════════════════════════════════════════════════════════
const SPEED_READ_PASSAGES = [
  {
    title: "The History of the Printing Press", level: "medium",
    text: "The invention of the printing press by Johannes Gutenberg in the fifteenth century fundamentally transformed the way information spread throughout society. Before its invention, books were painstakingly copied by hand, a process that could take months or even years to complete a single volume. This made books extraordinarily expensive and largely inaccessible to ordinary people, restricting literacy and knowledge primarily to religious institutions and the wealthy elite. Gutenberg's innovation, which used movable metal type, allowed for the rapid and relatively inexpensive reproduction of text. Within decades, printing presses had spread across Europe, dramatically increasing the availability of books and contributing to rising literacy rates. The printing press played a crucial role in the Renaissance, facilitating the spread of new ideas and scientific discoveries. It also proved instrumental in the Protestant Reformation, as Martin Luther's writings could now be distributed widely and quickly, challenging the authority of the Catholic Church in ways that would have been impossible in an era of hand-copied manuscripts. Historians often regard the printing press as one of the most significant inventions in human history, comparable in impact to the internet in the modern era, given its role in democratizing access to knowledge and accelerating the pace of intellectual and social change across the continent."
  },
  {
    title: "Understanding Cognitive Biases", level: "hard",
    text: "Cognitive biases are systematic patterns of deviation from rational judgment that influence how people process information and make decisions. These mental shortcuts, while often useful for making quick decisions in everyday life, can lead to significant errors in judgment when applied inappropriately. Confirmation bias, one of the most well-documented cognitive biases, describes the tendency to search for and interpret information in ways that confirm pre-existing beliefs while disregarding contradictory evidence. This bias can be particularly problematic in fields requiring objective analysis, such as scientific research or legal proceedings, where preconceptions can inadvertently shape the interpretation of data. Another common bias, the availability heuristic, causes people to overestimate the likelihood of events based on how easily examples come to mind, rather than on actual statistical probability. This explains why people often overestimate the risk of dramatic but rare events, such as plane crashes, while underestimating more common but less memorable risks, such as heart disease. Understanding these biases has practical applications across numerous domains, from improving decision-making in business and medicine to designing better public policy. Researchers continue to study debiasing techniques, methods intended to help individuals recognize and counteract these ingrained cognitive patterns, though evidence suggests that awareness alone is often insufficient to fully overcome deeply rooted biases."
  },
  {
    title: "The Economics of Renewable Energy Transition", level: "hard",
    text: "The global transition toward renewable energy sources represents one of the most significant economic shifts of the modern era. As solar and wind technologies have matured, their costs have fallen dramatically, in many regions now making renewable energy cheaper than fossil fuel alternatives even without government subsidies. This cost reduction has been driven by economies of scale in manufacturing, improvements in technology efficiency, and increased competition among producers. However, the transition is not without economic challenges. Fossil fuel industries currently employ millions of workers worldwide, and regions heavily dependent on coal, oil, or natural gas extraction face significant economic disruption as demand for these resources declines. Policymakers must therefore balance the environmental and long-term economic benefits of renewable energy adoption against the immediate social costs of job displacement in traditional energy sectors. Some governments have implemented transition programs, including retraining initiatives and economic diversification strategies, aimed at helping affected communities adapt to this changing energy landscape. Additionally, the intermittent nature of solar and wind power presents ongoing challenges for electrical grid stability, requiring substantial investment in energy storage technology and grid modernization. Despite these challenges, most economists agree that the long-term trajectory toward renewable energy is now largely irreversible, driven by both cost advantages and increasing regulatory pressure to address climate change, though the pace and social cost of this transition will likely vary considerably between different countries and regions depending on their specific economic and political circumstances."
  },
  {
    title: "How Coral Reefs Form", level: "easy",
    text: "Coral reefs are among the most diverse ecosystems on Earth, often called the rainforests of the sea. They form when tiny animals called coral polyps build hard skeletons made of calcium carbonate. Over many years, thousands of these skeletons accumulate to create the large reef structures we see today. Coral polyps live in a close partnership with tiny algae that live inside their tissues. The algae use sunlight to produce food through photosynthesis, and in return, they share this food with the coral. This partnership allows coral reefs to thrive even in waters that are relatively low in nutrients. Reefs provide shelter and food for around a quarter of all marine species, despite covering less than one percent of the ocean floor. Unfortunately, rising sea temperatures can cause coral to expel the algae living inside them, a process known as coral bleaching. Without the algae, the coral loses its main food source and its vibrant color, turning white. If temperatures remain high for too long, the coral can die, threatening the entire ecosystem that depends on it."
  },
  {
    title: "The Silk Road and Cultural Exchange", level: "medium",
    text: "The Silk Road was not a single road but a vast network of trade routes connecting China to the Mediterranean world, spanning thousands of miles across Central Asia. For centuries, merchants transported silk, spices, precious metals, and other goods along these routes, but the exchange extended far beyond material goods. Ideas, religions, technologies, and artistic styles traveled alongside merchandise, profoundly shaping the civilizations that the routes connected. Buddhism spread from India into China and beyond largely through Silk Road contacts, while paper-making technology, originally developed in China, eventually reached the Islamic world and later Europe through these same networks. Cities along the route, such as Samarkand and Kashgar, became vibrant centers of cultural mixing, where traders of different backgrounds, languages, and religions interacted and often settled permanently. The Silk Road also facilitated the spread of diseases, most notably contributing to outbreaks of plague that affected populations across Eurasia. Although the network declined with the rise of maritime trade routes in the fifteenth century, its legacy persists in the cultural, culinary, and linguistic connections that still link the regions it once joined, illustrating how interconnected the pre-modern world truly was."
  },
  {
    title: "The Science of Habit Formation", level: "medium",
    text: "Habits are behaviors that become automatic through repetition, allowing the brain to conserve mental energy by relying on established neural pathways rather than deliberate decision-making. Neuroscientists have identified a three-step loop underlying habit formation: a cue that triggers the behavior, the routine or behavior itself, and a reward that reinforces the association between the cue and the routine. Over time, as this loop repeats, the behavior becomes increasingly automatic, requiring less conscious effort to initiate. This explains why breaking undesirable habits can be so challenging, since the neural pathways supporting them remain intact even after a person consciously decides to change their behavior. Rather than attempting to eliminate a habit entirely, researchers suggest that a more effective strategy involves identifying the cue and reward driving the habit, then substituting a new routine that satisfies the same underlying need. This approach, sometimes called habit substitution, has shown particular promise in areas such as smoking cessation and dietary change. Building new positive habits similarly benefits from deliberately designing environments that make desired cues more prominent and reduce friction in performing the desired behavior, while making unwanted cues less accessible."
  },
  {
    title: "The Discovery of Penicillin", level: "easy",
    text: "In 1928, Scottish scientist Alexander Fleming made one of the most important discoveries in medical history, almost entirely by accident. Fleming had been growing bacteria in petri dishes in his laboratory when he noticed that one dish had become contaminated with a type of mold. Instead of discarding the contaminated dish, Fleming examined it closely and observed something remarkable: the bacteria surrounding the mold had been destroyed, while bacteria further away remained unaffected. He identified the mold as a species of Penicillium and realized that it must be producing a substance capable of killing bacteria. Fleming named this substance penicillin, though he initially struggled to isolate and produce it in large enough quantities to be medically useful. It was not until more than a decade later, during the Second World War, that other scientists successfully developed methods to mass-produce penicillin, making it widely available to treat bacterial infections among soldiers and civilians alike. Penicillin's success sparked a golden age of antibiotic discovery, dramatically reducing deaths from infections that had previously been common causes of mortality, and fundamentally transforming the practice of medicine."
  },
  {
    title: "The Rise and Fall of the Roman Empire", level: "hard",
    text: "The Roman Empire, at its territorial peak in the second century, stretched from Britain in the northwest to Mesopotamia in the east, encompassing an extraordinarily diverse array of peoples, languages, and cultures under a single political system. This vast expanse was held together through a combination of military strength, an extensive network of roads facilitating rapid troop movement and trade, and a legal framework that, while granting varying degrees of citizenship, provided a unifying administrative structure across the empire's many provinces. However, maintaining such an expansive territory proved increasingly difficult over subsequent centuries. Historians have long debated the causes of the empire's eventual decline, and no single explanation has achieved universal acceptance among scholars. Commonly cited factors include prolonged economic instability driven by currency debasement and heavy taxation, repeated invasions by various groups along the empire's extensive borders, political instability marked by frequent changes in leadership and civil conflict, and the sheer administrative challenge of governing such a geographically vast and culturally diverse territory with the communication and transportation technologies available at the time. The Western Roman Empire formally ended in 476 CE when the last emperor was deposed, though the Eastern Roman Empire, centered in Constantinople, continued for nearly another thousand years, illustrating that the empire's decline was gradual and regionally uneven rather than a single catastrophic collapse."
  },
  {
    title: "Why We Dream", level: "medium",
    text: "Dreaming has fascinated scientists and philosophers for centuries, yet its precise purpose remains a subject of ongoing debate within neuroscience. One prominent theory suggests that dreams play a crucial role in memory consolidation, helping the brain process and organize information gathered during waking hours by strengthening important neural connections while discarding less relevant ones. Supporting this idea, studies have shown that periods of rapid eye movement sleep, during which most vivid dreaming occurs, increase following intensive learning tasks. Another theory proposes that dreaming serves an emotional regulation function, allowing the brain to process difficult experiences and emotions in a safe, simulated environment, potentially reducing their emotional intensity when recalled during waking life. A third perspective, sometimes called the threat simulation theory, suggests that dreams evolved as a mechanism for rehearsing responses to dangerous situations, even though modern life presents far fewer genuine physical threats than our ancestors faced. Critics of these theories point out that not all dreams involve threatening or emotionally significant content, with many dreams instead reflecting mundane daily experiences and concerns. Given the difficulty of directly studying subjective dream experiences, researchers continue to rely on indirect methods, including brain imaging and dream reports, to unravel this enduring mystery of human cognition."
  },
];

// ══════════════════════════════════════════════════════════════
// STORAGE HELPERS
// ══════════════════════════════════════════════════════════════
const STORAGE_KEY = 'vocab-progress-v1';

const defaultProgress = () => ({
  wordStats: {},        // word -> { seen, correct, lastSeen, mastered }
  streakDays: 0,
  lastActiveDate: null,
  totalSessions: 0,
  readingWpm: [],        // array of {date, wpm, comprehension}
  recallScores: [],      // array of {date, score}
  dailyActivity: {},     // date -> count of exercises done
  totalWordsLearned: 0,
  xp: 0,
});

function useProgress() {
  const [progress, setProgress] = useState(defaultProgress());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result && result.value) {
          const parsed = JSON.parse(result.value);
          setProgress({ ...defaultProgress(), ...parsed });
        }
      } catch (e) {
        // no existing data
      }
      setLoaded(true);
    })();
  }, []);

  const save = useCallback(async (next) => {
    setProgress(next);
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error('Save failed', e);
    }
  }, []);

  return [progress, save, loaded];
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function speak(text, rate = 0.9) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate;
  u.lang = 'en-GB';
  window.speechSynthesis.speak(u);
}

// ══════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════
export default function VocabTrainer() {
  const [progress, saveProgress, loaded] = useProgress();
  const [tab, setTab] = useState('dashboard');

  const recordActivity = useCallback((type, extra = {}) => {
    const t = todayStr();
    const next = { ...progress };
    next.dailyActivity = { ...next.dailyActivity, [t]: (next.dailyActivity[t] || 0) + 1 };
    if (next.lastActiveDate !== t) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      next.streakDays = next.lastActiveDate === yesterday ? next.streakDays + 1 : 1;
      next.lastActiveDate = t;
      next.totalSessions += 1;
    }
    next.xp = (next.xp || 0) + (extra.xp || 5);
    saveProgress(next);
  }, [progress, saveProgress]);

  const updateWordStat = useCallback((word, correct) => {
    const next = { ...progress };
    const stats = { ...next.wordStats };
    const cur = stats[word] || { seen: 0, correct: 0, lastSeen: null, mastered: false };
    const updated = {
      seen: cur.seen + 1,
      correct: cur.correct + (correct ? 1 : 0),
      lastSeen: todayStr(),
      mastered: cur.correct + (correct ? 1 : 0) >= 3,
    };
    stats[word] = updated;
    next.wordStats = stats;
    const masteredCount = Object.values(stats).filter(s => s.mastered).length;
    next.totalWordsLearned = masteredCount;
    saveProgress(next);
    recordActivity('vocab');
  }, [progress, saveProgress, recordActivity]);

  const addReadingResult = useCallback((wpm, comprehension) => {
    const next = { ...progress };
    next.readingWpm = [...(next.readingWpm || []), { date: todayStr(), wpm, comprehension }].slice(-30);
    saveProgress(next);
    recordActivity('reading', { xp: 15 });
  }, [progress, saveProgress, recordActivity]);

  const addRecallResult = useCallback((score) => {
    const next = { ...progress };
    next.recallScores = [...(next.recallScores || []), { date: todayStr(), score }].slice(-30);
    saveProgress(next);
    recordActivity('recall', { xp: 10 });
  }, [progress, saveProgress, recordActivity]);

  const addTimedRecallResult = useCallback((duration, accuracy, summaryWordCount) => {
    const next = { ...progress };
    next.timedRecallScores = [...(next.timedRecallScores || []), { date: todayStr(), duration, accuracy, summaryWordCount }].slice(-50);
    saveProgress(next);
    recordActivity('timedrecall', { xp: 20 });
  }, [progress, saveProgress, recordActivity]);

  const addSpeedReadResult = useCallback((wpm, mode) => {
    const next = { ...progress };
    next.speedReadHistory = [...(next.speedReadHistory || []), { date: todayStr(), wpm, mode }].slice(-30);
    saveProgress(next);
    recordActivity('speedread', { xp: 10 });
  }, [progress, saveProgress, recordActivity]);

  const addCognitiveResult = useCallback((game, level, accuracy, extra = {}) => {
    const next = { ...progress };
    const key = `cog_${game}`;
    next[key] = [...(next[key] || []), { date: todayStr(), level, accuracy, ...extra }].slice(-50);
    saveProgress(next);
    recordActivity(game, { xp: 15 });
  }, [progress, saveProgress, recordActivity]);

  if (!loaded) {
    return (
      <div style={{ ...styles.app, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: C.paper, fontFamily: F.sans }}>Loading your deck…</div>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      <style>{globalCss}</style>
      <Header progress={progress} tab={tab} setTab={setTab} />
      <div style={styles.body}>
        {tab === 'dashboard' && <Dashboard progress={progress} setTab={setTab} />}
        {tab === 'vocab' && <VocabDeck progress={progress} updateWordStat={updateWordStat} />}
        {tab === 'pronounce' && <PronunciationDrill progress={progress} recordActivity={recordActivity} />}
        {tab === 'speedread' && <SpeedReader addSpeedReadResult={addSpeedReadResult} />}
        {tab === 'reading' && <ReadingPace addReadingResult={addReadingResult} />}
        {tab === 'timedrecall' && <TimedRecall addTimedRecallResult={addTimedRecallResult} />}
        {tab === 'recall' && <RecallDrill addRecallResult={addRecallResult} />}
        {tab === 'wfd' && <SpellingDrill progress={progress} updateWordStat={updateWordStat} />}
        {tab === 'nback' && <NBackTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'logic' && <LogicTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'spatial' && <SpatialTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'planning' && <PlanningTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'matrices' && <MatrixTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'switching' && <TaskSwitchTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'procspeed' && <ProcessingSpeedTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'fluency' && <VerbalFluencyTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'numerical' && <NumericalTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
        {tab === 'dualtask' && <DualTaskTrainer progress={progress} addCognitiveResult={addCognitiveResult} />}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// DESIGN TOKENS
// ══════════════════════════════════════════════════════════════
const C = {
  ink: '#12151C',
  inkSoft: '#1B1F29',
  paper: '#F7F4EC',
  paperDim: '#E8E3D3',
  amber: '#E8A33D',
  amberDim: '#4A3A1E',
  sage: '#7A9B76',
  sageDim: '#243024',
  rust: '#C1666B',
  rustDim: '#3A2426',
  line: '#2A2F3B',
  textMuted: '#8B90A0',
};
const F = {
  serif: "'Source Serif 4', Georgia, 'Times New Roman', serif",
  sans: "'Inter', -apple-system, system-ui, sans-serif",
  mono: "'JetBrains Mono', 'SF Mono', monospace",
};

const globalCss = `
  @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap');
  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-thumb { background: ${C.line}; border-radius: 4px; }
  @keyframes cardFlip { from { transform: rotateY(0deg); } to { transform: rotateY(180deg); } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
`;

const styles = {
  app: {
    fontFamily: F.sans,
    background: C.ink,
    color: C.paper,
    minHeight: '600px',
    borderRadius: '16px',
    overflow: 'hidden',
    border: `1px solid ${C.line}`,
  },
  body: {
    padding: '20px',
    minHeight: '520px',
  },
};

// ══════════════════════════════════════════════════════════════
// HEADER + NAV
// ══════════════════════════════════════════════════════════════
function Header({ progress, tab, setTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Deck Overview', icon: BarChart3 },
    { id: 'vocab', label: 'Vocab Cards', icon: BookOpen },
    { id: 'pronounce', label: 'Pronunciation', icon: Volume2 },
    { id: 'speedread', label: 'Speed Reader', icon: Gauge },
    { id: 'reading', label: 'Reading Pace', icon: Zap },
    { id: 'timedrecall', label: 'Timed Recall', icon: Timer },
    { id: 'recall', label: 'Recall Drill', icon: RotateCcw },
    { id: 'wfd', label: 'Spelling (WFD)', icon: Target },
    { id: 'nback', label: 'Working Memory', icon: Brain },
    { id: 'logic', label: 'Logical Reasoning', icon: Puzzle },
    { id: 'spatial', label: 'Spatial / Pictorial', icon: Boxes },
    { id: 'planning', label: 'Multi-Step Planning', icon: Route },
    { id: 'matrices', label: 'Pattern Matrices', icon: Grid3x3 },
    { id: 'switching', label: 'Task Switching', icon: Shuffle },
    { id: 'procspeed', label: 'Processing Speed', icon: Zap },
    { id: 'fluency', label: 'Verbal Fluency', icon: MessageSquare },
    { id: 'numerical', label: 'Numerical Reasoning', icon: Calculator },
    { id: 'dualtask', label: 'Divided Attention', icon: Split },
  ];
  return (
    <div style={{ background: C.inkSoft, borderBottom: `1px solid ${C.line}`, padding: '16px 20px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F.serif, fontWeight: 700, fontSize: '17px', color: C.ink }}>V</div>
          <div>
            <div style={{ fontFamily: F.serif, fontSize: '16px', fontWeight: 600, letterSpacing: '-0.01em' }}>The Word Deck</div>
            <div style={{ fontFamily: F.mono, fontSize: '10px', color: C.textMuted }}>vocabulary · pronunciation · pace · recall</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <StatPill icon={Flame} value={progress.streakDays || 0} label="day streak" color={C.amber} />
          <StatPill icon={Star} value={progress.totalWordsLearned || 0} label="mastered" color={C.sage} />
          <StatPill icon={Award} value={progress.xp || 0} label="xp" color={C.rust} />
        </div>
      </div>
      <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '0' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '9px 14px', border: 'none', borderRadius: '8px 8px 0 0',
              background: tab === t.id ? C.ink : 'transparent',
              color: tab === t.id ? C.amber : C.textMuted,
              fontSize: '12.5px', fontWeight: 500, fontFamily: F.sans,
              cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
              borderBottom: tab === t.id ? `2px solid ${C.amber}` : '2px solid transparent',
              transition: 'all .15s',
            }}
          >
            <t.icon size={14} />
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function StatPill({ icon: Icon, value, label, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: C.ink, border: `1px solid ${C.line}`, borderRadius: '20px', padding: '5px 10px' }}>
      <Icon size={12} color={color} />
      <span style={{ fontFamily: F.mono, fontSize: '12px', fontWeight: 700, color }}>{value}</span>
      <span style={{ fontSize: '10px', color: C.textMuted }}>{label}</span>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════
function Dashboard({ progress, setTab }) {
  const wordStats = progress.wordStats || {};
  const totalSeen = Object.keys(wordStats).length;
  const mastered = Object.values(wordStats).filter(s => s.mastered).length;
  const needsReview = Object.entries(wordStats).filter(([_, s]) => !s.mastered && s.seen > 0).length;

  const last7 = useMemo(() => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      days.push({ date: d, count: (progress.dailyActivity || {})[d] || 0, label: new Date(d).toLocaleDateString('en', { weekday: 'short' }) });
    }
    return days;
  }, [progress.dailyActivity]);

  const maxDay = Math.max(...last7.map(d => d.count), 1);
  const avgWpm = progress.readingWpm && progress.readingWpm.length
    ? Math.round(progress.readingWpm.reduce((a, b) => a + b.wpm, 0) / progress.readingWpm.length)
    : null;
  const lastWpm = progress.readingWpm && progress.readingWpm.length ? progress.readingWpm[progress.readingWpm.length - 1].wpm : null;
  const avgRecall = progress.recallScores && progress.recallScores.length
    ? Math.round(progress.recallScores.reduce((a, b) => a + b.score, 0) / progress.recallScores.length)
    : null;
  const lastSpeedRead = progress.speedReadHistory && progress.speedReadHistory.length
    ? progress.speedReadHistory[progress.speedReadHistory.length - 1].wpm : null;
  const timedRecallCount = (progress.timedRecallScores || []).length;
  const avgTimedRecallAcc = timedRecallCount
    ? Math.round(progress.timedRecallScores.reduce((a, b) => a + b.accuracy, 0) / timedRecallCount)
    : null;

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))', gap: '12px', marginBottom: '20px' }}>
        <MetricCard label="Words mastered" value={mastered} sub={`of ${WORD_BANK.length} in deck`} color={C.sage} />
        <MetricCard label="Needs review" value={needsReview} sub="seen but not mastered" color={C.rust} />
        <MetricCard label="Reading pace" value={lastWpm ? `${lastWpm}` : '—'} sub={avgWpm ? `avg ${avgWpm} wpm` : 'no data yet'} color={C.amber} />
        <MetricCard label="Recall accuracy" value={avgRecall ? `${avgRecall}%` : '—'} sub="avg across attempts" color="#7B9FD9" />
        <MetricCard label="Speed read pace" value={lastSpeedRead ? `${lastSpeedRead}` : '—'} sub="last RSVP/metronome wpm" color="#E88D6B" />
        <MetricCard label="Timed recall" value={avgTimedRecallAcc ? `${avgTimedRecallAcc}%` : '—'} sub={`${timedRecallCount} attempts logged`} color="#8FD9C4" />
      </div>

      <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '16px', marginBottom: '16px' }}>
        <div style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: C.textMuted, marginBottom: '12px' }}>Last 7 days</div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end', height: '80px' }}>
          {last7.map((d, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '100%', maxWidth: '32px',
                height: `${Math.max((d.count / maxDay) * 56, d.count > 0 ? 6 : 2)}px`,
                background: d.count > 0 ? C.amber : C.line,
                borderRadius: '4px 4px 0 0',
                transition: 'height .3s ease',
              }} />
              <span style={{ fontSize: '10px', color: C.textMuted, fontFamily: F.mono }}>{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: C.textMuted, marginBottom: '10px' }}>Jump into a drill</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))', gap: '10px' }}>
        <ActionCard icon={BookOpen} title="Vocab Cards" desc="Flip cards, hear pronunciation, mark known" color={C.amber} onClick={() => setTab('vocab')} />
        <ActionCard icon={Volume2} title="Pronunciation Drill" desc="Shadow and record academic words" color={C.sage} onClick={() => setTab('pronounce')} />
        <ActionCard icon={Gauge} title="Speed Reader" desc="RSVP pacer + metronome to kill subvocalization" color="#E88D6B" onClick={() => setTab('speedread')} />
        <ActionCard icon={Zap} title="Reading Pace Test" desc="Timed passages with comprehension checks" color="#7B9FD9" onClick={() => setTab('reading')} />
        <ActionCard icon={Timer} title="Timed Audio Recall" desc="20s to 3min — recall accuracy + summary writing" color="#8FD9C4" onClick={() => setTab('timedrecall')} />
        <ActionCard icon={RotateCcw} title="Recall Drill" desc="Hear once, reconstruct the sentence" color={C.rust} onClick={() => setTab('recall')} />
        <ActionCard icon={Target} title="WFD Spelling Trap" desc="Practice the words that trip up dictation" color="#C9A5E8" onClick={() => setTab('wfd')} />
        <ActionCard icon={Brain} title="Working Memory (N-Back)" desc="The one exercise with real research behind it" color="#7B9FD9" onClick={() => setTab('nback')} />
        <ActionCard icon={Puzzle} title="Logical Reasoning" desc="Deduction puzzles — if/then chains, categorical logic" color="#E8A33D" onClick={() => setTab('logic')} />
        <ActionCard icon={Boxes} title="Spatial / Pictorial Thinking" desc="Mental rotation and 3D visualization drills" color="#7A9B76" onClick={() => setTab('spatial')} />
        <ActionCard icon={Route} title="Multi-Step Planning" desc="Think 3-4 moves ahead — sequencing puzzles" color="#C1666B" onClick={() => setTab('planning')} />
        <ActionCard icon={Grid3x3} title="Pattern Matrices" desc="Holistic abstract reasoning — spot the missing piece" color="#8FD9C4" onClick={() => setTab('matrices')} />
        <ActionCard icon={Shuffle} title="Task Switching" desc="Stroop-style — the core measure of cognitive flexibility" color="#E88D6B" onClick={() => setTab('switching')} />
        <ActionCard icon={Zap} title="Processing Speed" desc="Rapid symbol matching — raw mental quickness" color="#7B9FD9" onClick={() => setTab('procspeed')} />
        <ActionCard icon={MessageSquare} title="Verbal Fluency" desc="Name as many words in a category as you can, timed" color="#C9A5E8" onClick={() => setTab('fluency')} />
        <ActionCard icon={Calculator} title="Numerical Reasoning" desc="Mental math and number pattern sequences" color="#7A9B76" onClick={() => setTab('numerical')} />
        <ActionCard icon={Split} title="Divided Attention" desc="Two tasks at once — genuine multitasking under load" color="#C1666B" onClick={() => setTab('dualtask')} />
      </div>
    </div>
  );
}

function MetricCard({ label, value, sub, color }) {
  return (
    <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px' }}>
      <div style={{ fontSize: '10px', color: C.textMuted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '.05em' }}>{label}</div>
      <div style={{ fontFamily: F.mono, fontSize: '24px', fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '2px' }}>{sub}</div>
    </div>
  );
}

function ActionCard({ icon: Icon, title, desc, color, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px',
      textAlign: 'left', cursor: 'pointer', display: 'flex', gap: '12px', alignItems: 'flex-start',
      transition: 'transform .15s, border-color .15s', fontFamily: F.sans,
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = C.line; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={16} color={color} />
      </div>
      <div>
        <div style={{ fontSize: '13px', fontWeight: 600, color: C.paper, marginBottom: '2px' }}>{title}</div>
        <div style={{ fontSize: '11.5px', color: C.textMuted, lineHeight: 1.4 }}>{desc}</div>
      </div>
    </button>
  );
}

// ══════════════════════════════════════════════════════════════
// VOCAB DECK — flashcards with flip, pronunciation, mastery tracking
// ══════════════════════════════════════════════════════════════
function VocabDeck({ progress, updateWordStat }) {
  const [filter, setFilter] = useState('all'); // all | new | review | mastered
  const [search, setSearch] = useState('');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const wordStats = progress.wordStats || {};

  const pool = useMemo(() => {
    let filtered = WORD_BANK.filter(item => {
      const s = wordStats[item.w];
      if (filter === 'all') return true;
      if (filter === 'new') return !s || s.seen === 0;
      if (filter === 'review') return s && !s.mastered && s.seen > 0;
      if (filter === 'mastered') return s && s.mastered;
      return true;
    });
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter(item => item.w.toLowerCase().includes(q) || item.def.toLowerCase().includes(q));
    }
    return filtered;
  }, [filter, wordStats, search]);

  useEffect(() => { setIdx(0); setFlipped(false); }, [filter, search, shuffleSeed]);

  const shuffle = () => setShuffleSeed(s => s + 1);

  if (pool.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', color: C.textMuted }}>
        <FilterBar filter={filter} setFilter={setFilter} wordStats={wordStats} search={search} setSearch={setSearch} />
        <div style={{ marginTop: '30px' }}>No cards match — try a different filter or search term.</div>
      </div>
    );
  }

  const card = pool[idx % pool.length];
  const stat = wordStats[card.w] || { seen: 0, correct: 0, mastered: false };

  const next = () => { setFlipped(false); setIdx(i => (i + 1) % pool.length); };
  const prev = () => { setFlipped(false); setIdx(i => (i - 1 + pool.length) % pool.length); };
  const mark = (known) => {
    updateWordStat(card.w, known);
    next();
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={`Search ${WORD_BANK.length} words…`}
          style={{ flex: 1, padding: '9px 12px', borderRadius: '8px', border: `1px solid ${C.line}`, background: C.inkSoft, color: C.paper, fontSize: '13px', fontFamily: F.sans }}
        />
        <button onClick={shuffle} style={{ ...btnStyle, width: 'auto', padding: '9px 14px', background: C.inkSoft, color: C.textMuted, borderColor: C.line }}>
          <Repeat size={14} /> Shuffle
        </button>
      </div>
      <FilterBar filter={filter} setFilter={setFilter} wordStats={wordStats} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0 10px' }}>
        <span style={{ fontSize: '11px', color: C.textMuted, fontFamily: F.mono }}>Card {idx % pool.length + 1} of {pool.length}</span>
        <span style={{ fontSize: '11px', color: C.textMuted, fontFamily: F.mono }}>seen {stat.seen}× · {stat.mastered ? 'mastered ✓' : 'in progress'}</span>
      </div>

      {/* FLASHCARD */}
      <div
        onClick={() => setFlipped(f => !f)}
        style={{
          background: C.paper, color: C.ink, borderRadius: '16px', padding: '32px 28px',
          minHeight: '220px', cursor: 'pointer', position: 'relative',
          boxShadow: '0 8px 24px rgba(0,0,0,0.35), 0 2px 0 #D8D3C0, 0 4px 0 #D0CBB8',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          border: `1px solid ${C.paperDim}`,
        }}
      >
        <div style={{ position: 'absolute', top: '14px', right: '18px', fontSize: '10px', color: '#9A9584', fontFamily: F.mono, textTransform: 'uppercase' }}>{card.cat}</div>
        {!flipped ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: F.serif, fontSize: '38px', fontWeight: 600, marginBottom: '10px', letterSpacing: '-0.01em' }}>{card.w}</div>
            <div style={{ fontFamily: F.mono, fontSize: '12px', color: '#8A8570', marginBottom: '18px', textTransform: 'uppercase', letterSpacing: '.06em' }}>{card.pos}</div>
            <div
              onClick={(e) => { e.stopPropagation(); speak(card.w); }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: C.amberDim, color: C.amber, padding: '7px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}
            >
              <Volume2 size={13} /> Hear it
            </div>
            <div style={{ fontSize: '11px', color: '#B0AB98', marginTop: '16px' }}>tap card to reveal meaning</div>
          </div>
        ) : (
          <div style={{ animation: 'fadeUp .2s ease' }}>
            <div style={{ fontFamily: F.serif, fontSize: '20px', fontWeight: 600, marginBottom: '10px' }}>{card.w}</div>
            <div style={{ fontSize: '14px', lineHeight: 1.6, marginBottom: '10px' }}>{card.def}</div>
            <div style={{ fontSize: '13px', fontStyle: 'italic', color: '#6B6656', marginBottom: '10px', paddingLeft: '10px', borderLeft: '2px solid #D8D3C0' }}>"{card.ex}"</div>
            {card.syn.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {card.syn.map(s => (
                  <span key={s} style={{ fontSize: '11px', background: '#EAE5D5', padding: '3px 9px', borderRadius: '10px', color: '#6B6656' }}>{s}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* CONTROLS */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
        <button onClick={() => mark(false)} style={{ ...btnStyle, flex: 1, background: C.rustDim, color: C.rust, borderColor: C.rust }}>
          <X size={16} /> Still learning
        </button>
        <button onClick={() => mark(true)} style={{ ...btnStyle, flex: 1, background: C.sageDim, color: C.sage, borderColor: C.sage }}>
          <Check size={16} /> Knew it
        </button>
      </div>
      <button onClick={next} style={{ ...btnStyle, width: '100%', marginTop: '8px', background: 'transparent', color: C.textMuted, borderColor: C.line }}>
        <SkipForward size={14} /> Skip without marking
      </button>
      <button onClick={prev} style={{ ...btnStyle, width: '100%', marginTop: '6px', background: 'transparent', color: C.textMuted, borderColor: C.line }}>
        <ChevronLeft size={14} /> Previous card
      </button>
    </div>
  );
}

function FilterBar({ filter, setFilter, wordStats }) {
  const counts = {
    all: WORD_BANK.length,
    new: WORD_BANK.filter(w => !wordStats[w.w] || wordStats[w.w].seen === 0).length,
    review: WORD_BANK.filter(w => wordStats[w.w] && !wordStats[w.w].mastered && wordStats[w.w].seen > 0).length,
    mastered: WORD_BANK.filter(w => wordStats[w.w] && wordStats[w.w].mastered).length,
  };
  const opts = [
    { id: 'all', label: 'All cards' },
    { id: 'new', label: 'New' },
    { id: 'review', label: 'Review pile' },
    { id: 'mastered', label: 'Mastered' },
  ];
  return (
    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
      {opts.map(o => (
        <button key={o.id} onClick={() => setFilter(o.id)} style={{
          padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 500,
          border: `1px solid ${filter === o.id ? C.amber : C.line}`,
          background: filter === o.id ? C.amberDim : 'transparent',
          color: filter === o.id ? C.amber : C.textMuted,
          cursor: 'pointer', fontFamily: F.sans,
        }}>
          {o.label} <span style={{ opacity: 0.6 }}>({counts[o.id]})</span>
        </button>
      ))}
    </div>
  );
}

const btnStyle = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
  padding: '11px', borderRadius: '10px', border: '1px solid', cursor: 'pointer',
  fontSize: '13px', fontWeight: 600, fontFamily: F.sans, transition: 'all .15s',
};

// ══════════════════════════════════════════════════════════════
// PRONUNCIATION DRILL — shadow & self-record
// ══════════════════════════════════════════════════════════════
function PronunciationDrill({ recordActivity }) {
  const [idx, setIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const [permissionError, setPermissionError] = useState(null);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);

  const word = WORD_BANK[idx % WORD_BANK.length];

  const startRecording = async () => {
    setPermissionError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => chunksRef.current.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start();
      mediaRef.current = mr;
      setRecording(true);
      setRecordedUrl(null);
    } catch (e) {
      setPermissionError('Microphone access not available in this preview. On your own device, this records your voice so you can compare it to the reference.');
    }
  };

  const stopRecording = () => {
    mediaRef.current?.stop();
    setRecording(false);
    recordActivity('pronounce');
  };

  const next = () => { setIdx(i => i + 1); setRecordedUrl(null); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <InfoChip icon={Volume2} text="Hear reference → shadow it → record yourself → compare" />
      </div>

      <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
        <div style={{ fontFamily: F.mono, fontSize: '11px', color: C.textMuted, marginBottom: '16px' }}>WORD {idx % WORD_BANK.length + 1} / {WORD_BANK.length}</div>
        <div style={{ fontFamily: F.serif, fontSize: '34px', fontWeight: 600, color: C.paper, marginBottom: '8px' }}>{word.w}</div>
        <div style={{ fontFamily: F.mono, fontSize: '13px', color: C.amber, marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '.06em' }}>{word.pos}</div>

        <button onClick={() => speak(word.w, 0.8)} style={{ ...btnStyle, background: C.amberDim, color: C.amber, borderColor: C.amber, margin: '0 auto 20px', width: 'auto', padding: '10px 24px' }}>
          <Volume2 size={16} /> Play reference (slow)
        </button>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '16px' }}>
          {!recording ? (
            <button onClick={startRecording} style={{ ...btnStyle, background: C.rustDim, color: C.rust, borderColor: C.rust, width: 'auto', padding: '10px 20px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: C.rust }} /> Record yourself
            </button>
          ) : (
            <button onClick={stopRecording} style={{ ...btnStyle, background: C.rust, color: C.ink, borderColor: C.rust, width: 'auto', padding: '10px 20px', animation: 'pulse 1s infinite' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: C.ink }} /> Stop recording
            </button>
          )}
        </div>

        {permissionError && (
          <div style={{ fontSize: '11.5px', color: C.textMuted, background: C.ink, borderRadius: '8px', padding: '10px', marginBottom: '12px', lineHeight: 1.5 }}>
            {permissionError}
          </div>
        )}

        {recordedUrl && (
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '6px' }}>Your recording:</div>
            <audio controls src={recordedUrl} style={{ width: '100%', height: '36px' }} />
          </div>
        )}

        <div style={{ fontSize: '13px', color: C.textMuted, fontStyle: 'italic', marginBottom: '20px' }}>"{word.ex}"</div>

        <button onClick={next} style={{ ...btnStyle, background: 'transparent', color: C.amber, borderColor: C.amber, width: 'auto', margin: '0 auto', padding: '10px 24px' }}>
          Next word <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}

function InfoChip({ icon: Icon, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '10px', padding: '10px 14px', fontSize: '12px', color: C.textMuted, flex: 1 }}>
      <Icon size={14} color={C.amber} />
      {text}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// READING PACE — timed passage + comprehension
// ══════════════════════════════════════════════════════════════
function ReadingPace({ addReadingResult }) {
  const [passageIdx, setPassageIdx] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | reading | quiz | result
  const [startTime, setStartTime] = useState(null);
  const [readTimeMs, setReadTimeMs] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showAnswers, setShowAnswers] = useState(false);

  const passage = READING_PASSAGES[passageIdx];
  const wordCount = passage.text.split(/\s+/).length;

  const begin = () => { setPhase('reading'); setStartTime(Date.now()); };
  const finishReading = () => {
    setReadTimeMs(Date.now() - startTime);
    setPhase('quiz');
    setAnswers({});
    setShowAnswers(false);
  };
  const submitQuiz = () => {
    setShowAnswers(true);
    const correct = passage.questions.filter((q, i) =>
      (answers[i] || '').toLowerCase().includes(q.a.toLowerCase().split(' ')[0])
    ).length;
    const comprehension = Math.round((correct / passage.questions.length) * 100);
    const wpm = Math.round(wordCount / (readTimeMs / 60000));
    addReadingResult(wpm, comprehension);
    setPhase('result');
  };

  const wpm = readTimeMs ? Math.round(wordCount / (readTimeMs / 60000)) : 0;

  const reset = () => { setPhase('ready'); setPassageIdx(i => (i + 1) % READING_PASSAGES.length); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {READING_PASSAGES.map((p, i) => (
          <button key={i} onClick={() => { setPassageIdx(i); setPhase('ready'); }} style={{
            padding: '6px 12px', borderRadius: '8px', fontSize: '11.5px', fontWeight: 500,
            border: `1px solid ${passageIdx === i ? C.amber : C.line}`,
            background: passageIdx === i ? C.amberDim : 'transparent',
            color: passageIdx === i ? C.amber : C.textMuted, cursor: 'pointer', fontFamily: F.sans,
          }}>
            {p.level} · {p.title}
          </button>
        ))}
      </div>

      {phase === 'ready' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
          <Zap size={28} color={C.amber} style={{ marginBottom: '12px' }} />
          <div style={{ fontFamily: F.serif, fontSize: '20px', fontWeight: 600, marginBottom: '6px' }}>{passage.title}</div>
          <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '20px' }}>{wordCount} words · target {passage.wpm_target} wpm · {passage.questions.length} recall questions after</div>
          <button onClick={begin} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: 'auto', margin: '0 auto', padding: '12px 28px' }}>
            <Play size={15} /> Start timed reading
          </button>
        </div>
      )}

      {phase === 'reading' && (
        <div>
          <div style={{ background: C.paper, color: C.ink, borderRadius: '16px', padding: '28px', fontSize: '15px', lineHeight: 1.8, fontFamily: F.serif, marginBottom: '14px' }}>
            {passage.text}
          </div>
          <button onClick={finishReading} style={{ ...btnStyle, background: C.sage, color: C.ink, borderColor: C.sage, width: '100%' }}>
            <Check size={16} /> I've finished reading — stop timer
          </button>
        </div>
      )}

      {phase === 'quiz' && (
        <div>
          <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px' }}>Reading time: <strong style={{ color: C.amber }}>{(readTimeMs / 1000).toFixed(1)}s</strong></span>
            <span style={{ fontSize: '13px' }}>Pace: <strong style={{ color: C.amber }}>{wpm} wpm</strong></span>
          </div>
          <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '12px' }}>Answer from memory — don't scroll back to the passage.</div>
          {passage.questions.map((q, i) => (
            <div key={i} style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>{i + 1}. {q.q}</div>
              <input
                value={answers[i] || ''}
                onChange={e => setAnswers(a => ({ ...a, [i]: e.target.value }))}
                placeholder="Type your answer…"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '13px', fontFamily: F.sans }}
              />
            </div>
          ))}
          <button onClick={submitQuiz} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: '100%', marginTop: '8px' }}>
            Submit answers
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            <MetricCard label="Your pace" value={`${wpm}`} sub={`target ${passage.wpm_target} wpm`} color={wpm >= passage.wpm_target ? C.sage : C.rust} />
            <MetricCard label="Comprehension" value={`${Math.round((passage.questions.filter((q, i) => (answers[i] || '').toLowerCase().includes(q.a.toLowerCase().split(' ')[0])).length / passage.questions.length) * 100)}%`} sub="recall accuracy" color={C.amber} />
          </div>
          <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px', marginBottom: '14px' }}>
            {passage.questions.map((q, i) => {
              const correct = (answers[i] || '').toLowerCase().includes(q.a.toLowerCase().split(' ')[0]);
              return (
                <div key={i} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: i < passage.questions.length - 1 ? `1px solid ${C.line}` : 'none' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '12.5px' }}>
                    {correct ? <Check size={14} color={C.sage} style={{ flexShrink: 0, marginTop: '2px' }} /> : <X size={14} color={C.rust} style={{ flexShrink: 0, marginTop: '2px' }} />}
                    <div>
                      <div style={{ color: C.textMuted, marginBottom: '2px' }}>{q.q}</div>
                      <div>Your answer: <span style={{ color: correct ? C.sage : C.rust }}>{answers[i] || '(blank)'}</span></div>
                      {!correct && <div style={{ color: C.textMuted }}>Expected: {q.a}</div>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button onClick={reset} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: '100%' }}>
            <RotateCcw size={15} /> Try next passage
          </button>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// RECALL DRILL — hear once, type from memory
// ══════════════════════════════════════════════════════════════
function RecallDrill({ addRecallResult }) {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | played | answered
  const [input, setInput] = useState('');
  const [accuracy, setAccuracy] = useState(null);

  const sentence = RECALL_SENTENCES[idx % RECALL_SENTENCES.length];

  const play = () => { speak(sentence, 1.0); setPhase('played'); };

  const check = () => {
    const targetWords = sentence.toLowerCase().replace(/[.,]/g, '').split(/\s+/);
    const inputWords = input.toLowerCase().replace(/[.,]/g, '').split(/\s+/);
    const matched = targetWords.filter(w => inputWords.includes(w)).length;
    const acc = Math.round((matched / targetWords.length) * 100);
    setAccuracy(acc);
    setPhase('answered');
    addRecallResult(acc);
  };

  const next = () => { setIdx(i => i + 1); setInput(''); setAccuracy(null); setPhase('ready'); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={RotateCcw} text="Simulates Write from Dictation & Repeat Sentence — hear it ONCE, reconstruct from memory" />

      <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px', marginTop: '16px' }}>
        <div style={{ fontFamily: F.mono, fontSize: '11px', color: C.textMuted, marginBottom: '18px', textAlign: 'center' }}>SENTENCE {idx % RECALL_SENTENCES.length + 1} / {RECALL_SENTENCES.length}</div>

        {phase === 'ready' && (
          <div style={{ textAlign: 'center' }}>
            <button onClick={play} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: 'auto', margin: '0 auto', padding: '14px 32px', fontSize: '14px' }}>
              <Volume2 size={17} /> Play sentence (once)
            </button>
            <div style={{ fontSize: '11.5px', color: C.textMuted, marginTop: '14px' }}>Listen carefully — you'll type it from memory after.</div>
          </div>
        )}

        {phase === 'played' && (
          <div>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type the sentence exactly as you heard it…"
              style={{ width: '100%', minHeight: '90px', padding: '12px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '14px', fontFamily: F.sans, resize: 'vertical' }}
            />
            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button onClick={play} style={{ ...btnStyle, background: 'transparent', color: C.textMuted, borderColor: C.line, flex: 1 }}>
                <Repeat size={14} /> Replay
              </button>
              <button onClick={check} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, flex: 2 }} disabled={!input.trim()}>
                Check my recall
              </button>
            </div>
          </div>
        )}

        {phase === 'answered' && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ fontFamily: F.mono, fontSize: '36px', fontWeight: 700, color: accuracy >= 80 ? C.sage : accuracy >= 50 ? C.amber : C.rust }}>{accuracy}%</div>
              <div style={{ fontSize: '11px', color: C.textMuted }}>word-match accuracy</div>
            </div>
            <div style={{ background: C.ink, borderRadius: '10px', padding: '12px', marginBottom: '10px' }}>
              <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '4px' }}>Original:</div>
              <div style={{ fontSize: '13px' }}>{sentence}</div>
            </div>
            <div style={{ background: C.ink, borderRadius: '10px', padding: '12px', marginBottom: '16px' }}>
              <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '4px' }}>Yours:</div>
              <div style={{ fontSize: '13px' }}>{input}</div>
            </div>
            <button onClick={next} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: '100%' }}>
              Next sentence <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// SPELLING DRILL (WFD trap words) — type what you hear
// ══════════════════════════════════════════════════════════════
function SpellingDrill({ progress, updateWordStat }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  const word = WFD_TRAP_WORDS[idx % WFD_TRAP_WORDS.length];

  const play = () => speak(word, 0.75);

  const check = () => {
    const isCorrect = input.trim().toLowerCase() === word.toLowerCase();
    setCorrect(isCorrect);
    setChecked(true);
    updateWordStat(word, isCorrect);
  };

  const next = () => { setIdx(i => i + 1); setInput(''); setChecked(false); };

  const stat = (progress.wordStats || {})[word];

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Target} text="These are the exact words that trip up Write From Dictation — spelling under pressure" />

      <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px', marginTop: '16px', textAlign: 'center' }}>
        <div style={{ fontFamily: F.mono, fontSize: '11px', color: C.textMuted, marginBottom: '6px' }}>WORD {idx % WFD_TRAP_WORDS.length + 1} / {WFD_TRAP_WORDS.length}</div>
        {stat && <div style={{ fontSize: '10.5px', color: stat.mastered ? C.sage : C.textMuted, marginBottom: '14px' }}>{stat.mastered ? '✓ mastered' : `attempted ${stat.seen}×`}</div>}

        <button onClick={play} style={{ ...btnStyle, background: C.amberDim, color: C.amber, borderColor: C.amber, width: 'auto', margin: '0 auto 20px', padding: '12px 28px' }}>
          <Volume2 size={16} /> Play word
        </button>

        {!checked ? (
          <div>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && input.trim() && check()}
              placeholder="Type what you hear…"
              autoFocus
              style={{ width: '100%', padding: '14px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '16px', fontFamily: F.mono, textAlign: 'center', marginBottom: '14px' }}
            />
            <button onClick={check} disabled={!input.trim()} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: '100%' }}>
              Check spelling
            </button>
          </div>
        ) : (
          <div>
            <div style={{
              padding: '16px', borderRadius: '10px', marginBottom: '14px',
              background: correct ? C.sageDim : C.rustDim,
              border: `1px solid ${correct ? C.sage : C.rust}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '8px' }}>
                {correct ? <Check size={20} color={C.sage} /> : <X size={20} color={C.rust} />}
                <span style={{ fontWeight: 700, fontSize: '15px', color: correct ? C.sage : C.rust }}>{correct ? 'Correct!' : 'Not quite'}</span>
              </div>
              <div style={{ fontFamily: F.mono, fontSize: '17px', color: C.paper }}>{word}</div>
              {!correct && <div style={{ fontSize: '12px', color: C.textMuted, marginTop: '4px' }}>You wrote: {input}</div>}
            </div>
            <button onClick={next} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: '100%' }}>
              Next word <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// SPEED READER — RSVP word-flash (kills subvocalization) + Metronome line-pacer
// ══════════════════════════════════════════════════════════════
function SpeedReader({ addSpeedReadResult }) {
  const [mode, setMode] = useState('rsvp'); // rsvp | metronome
  const [passageIdx, setPassageIdx] = useState(0);
  const [wpm, setWpm] = useState(300);
  const [phase, setPhase] = useState('ready'); // ready | running | done
  const [wordIdx, setWordIdx] = useState(0);
  const [chunkSize, setChunkSize] = useState(1);
  const [durationMode, setDurationMode] = useState('passage'); // 'passage' = stop at end, or seconds number
  const [remainingSec, setRemainingSec] = useState(null);
  const intervalRef = useRef(null);
  const startTimeRef = useRef(null);
  const durationTimerRef = useRef(null);
  const totalWordsReadRef = useRef(0);

  const passage = SPEED_READ_PASSAGES[passageIdx];
  const words = useMemo(() => passage.text.split(/\s+/), [passage]);
  const chunks = useMemo(() => {
    const out = [];
    for (let i = 0; i < words.length; i += chunkSize) {
      out.push(words.slice(i, i + chunkSize).join(' '));
    }
    return out;
  }, [words, chunkSize]);

  const DURATION_OPTIONS = [
    { id: 'passage', label: 'Until passage ends' },
    { id: 60, label: '1 min' },
    { id: 180, label: '3 min' },
    { id: 300, label: '5 min' },
    { id: 600, label: '10 min' },
  ];

  const clearDurationTimer = () => { clearInterval(durationTimerRef.current); durationTimerRef.current = null; };

  const startDurationCountdown = (onExpire) => {
    if (durationMode === 'passage') { setRemainingSec(null); return; }
    setRemainingSec(durationMode);
    clearDurationTimer();
    durationTimerRef.current = setInterval(() => {
      setRemainingSec(s => {
        if (s <= 1) {
          clearDurationTimer();
          onExpire();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  };

  // ── RSVP MODE ──
  const msPerChunk = (60000 / wpm) * chunkSize;

  const startRSVP = () => {
    setWordIdx(0);
    setPhase('running');
    startTimeRef.current = Date.now();
    totalWordsReadRef.current = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setWordIdx(i => {
        const nextI = i + 1;
        totalWordsReadRef.current = Math.min(nextI * chunkSize, words.length);
        if (nextI >= chunks.length) {
          if (durationMode === 'passage') {
            clearInterval(intervalRef.current);
            clearDurationTimer();
            const elapsedMin = (Date.now() - startTimeRef.current) / 60000;
            const actualWpm = Math.round(words.length / elapsedMin);
            addSpeedReadResult(actualWpm, 'rsvp');
            setPhase('done');
            return i;
          }
          // timed mode: loop back to start of passage, keep flashing until timer expires
          return 0;
        }
        return nextI;
      });
    }, msPerChunk);
    startDurationCountdown(() => {
      clearInterval(intervalRef.current);
      const elapsedMin = (Date.now() - startTimeRef.current) / 60000;
      const actualWpm = Math.round((totalWordsReadRef.current || words.length) / elapsedMin);
      addSpeedReadResult(actualWpm, 'rsvp');
      setPhase('done');
    });
  };

  const stopRSVP = () => {
    clearInterval(intervalRef.current);
    clearDurationTimer();
    setPhase('ready');
    setRemainingSec(null);
  };

  useEffect(() => () => { clearInterval(intervalRef.current); clearDurationTimer(); }, []);

  // ── METRONOME MODE ──
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [beatFlash, setBeatFlash] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const [metroBpm, setMetroBpm] = useState(60); // beats (lines) per minute — independent of RSVP wpm
  const [wordsPerLine, setWordsPerLine] = useState(8);
  const metroRef = useRef(null);
  const audioCtxRef = useRef(null);

  const lines = useMemo(() => {
    const out = [];
    for (let i = 0; i < words.length; i += wordsPerLine) out.push(words.slice(i, i + wordsPerLine).join(' '));
    return out;
  }, [words, wordsPerLine]);

  const effectiveMetroWpm = Math.round(metroBpm * wordsPerLine);

  const playClick = () => {
    try {
      if (!audioCtxRef.current) audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) { /* audio context unavailable */ }
  };

  const startMetronome = () => {
    setLineIdx(0);
    setMetronomeOn(true);
    const beatMs = 60000 / metroBpm; // ms per line/beat, directly from BPM dial
    clearInterval(metroRef.current);
    metroRef.current = setInterval(() => {
      playClick();
      setBeatFlash(true);
      setTimeout(() => setBeatFlash(false), 100);
      setLineIdx(i => {
        const nextI = i + 1;
        if (nextI >= lines.length) {
          if (durationMode === 'passage') {
            clearInterval(metroRef.current);
            clearDurationTimer();
            setMetronomeOn(false);
            addSpeedReadResult(effectiveMetroWpm, 'metronome');
            return i;
          }
          // timed mode: loop back to start, keep pacing until timer expires
          return 0;
        }
        return nextI;
      });
    }, beatMs);
    startDurationCountdown(() => {
      clearInterval(metroRef.current);
      setMetronomeOn(false);
      addSpeedReadResult(effectiveMetroWpm, 'metronome');
    });
  };
  const stopMetronome = () => { clearInterval(metroRef.current); clearDurationTimer(); setMetronomeOn(false); setRemainingSec(null); };
  useEffect(() => () => { clearInterval(metroRef.current); clearDurationTimer(); }, []);

  const reset = () => {
    setPhase('ready'); setWordIdx(0); setLineIdx(0); setMetronomeOn(false); setRemainingSec(null);
    clearInterval(intervalRef.current); clearInterval(metroRef.current); clearDurationTimer();
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Gauge} text="Reading faster than you can silently say each word breaks the sub-vocalization habit that caps your reading speed" />

      <div style={{ display: 'flex', gap: '6px', margin: '14px 0' }}>
        <button onClick={() => { setMode('rsvp'); reset(); }} style={{ ...tabPillStyle, ...(mode === 'rsvp' ? tabPillActive : {}) }}>
          <Eye size={13} /> RSVP Word Flash
        </button>
        <button onClick={() => { setMode('metronome'); reset(); }} style={{ ...tabPillStyle, ...(mode === 'metronome' ? tabPillActive : {}) }}>
          <Activity size={13} /> Metronome Pacer
        </button>
      </div>

      <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '6px' }}>{SPEED_READ_PASSAGES.length} passages available:</div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {SPEED_READ_PASSAGES.map((p, i) => {
          const levelColor = p.level === 'easy' ? C.sage : p.level === 'hard' ? C.rust : C.amber;
          return (
            <button key={i} onClick={() => { setPassageIdx(i); reset(); }} style={{
              padding: '6px 12px', borderRadius: '8px', fontSize: '11.5px', fontWeight: 500,
              border: `1px solid ${passageIdx === i ? C.amber : C.line}`,
              background: passageIdx === i ? C.amberDim : 'transparent',
              color: passageIdx === i ? C.amber : C.textMuted, cursor: 'pointer', fontFamily: F.sans,
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: levelColor, flexShrink: 0 }} />
              {p.title}
            </button>
          );
        })}
      </div>

      <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '12px 14px', marginBottom: '14px' }}>
        <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '8px' }}>Session length</div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {DURATION_OPTIONS.map(opt => (
            <button key={opt.id} onClick={() => { setDurationMode(opt.id); reset(); }} disabled={phase === 'running' || metronomeOn} style={{
              padding: '7px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 500,
              border: `1px solid ${durationMode === opt.id ? C.amber : C.line}`,
              background: durationMode === opt.id ? C.amberDim : 'transparent',
              color: durationMode === opt.id ? C.amber : C.textMuted,
              cursor: (phase === 'running' || metronomeOn) ? 'default' : 'pointer', fontFamily: F.sans,
              opacity: (phase === 'running' || metronomeOn) ? 0.5 : 1,
            }}>{opt.label}</button>
          ))}
        </div>
        {durationMode !== 'passage' && (
          <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '8px', lineHeight: 1.5 }}>
            The passage will loop automatically until time runs out — great for sustained-pace endurance training rather than single-pass reading.
          </div>
        )}
      </div>

      {mode === 'rsvp' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '12px', color: C.textMuted }}>Target speed</span>
            <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: C.amber }}>{wpm} wpm</span>
          </div>
          <input type="range" min="120" max="600" step="10" value={wpm} onChange={e => setWpm(Number(e.target.value))} style={{ width: '100%', accentColor: C.amber }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: C.textMuted, marginTop: '2px' }}>
            <span>120 (very slow)</span><span>300 (fast)</span><span>600 (elite)</span>
          </div>
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: C.textMuted }}>Words per flash (chunk size)</span>
              <span style={{ fontFamily: F.mono, fontSize: '13px', color: C.amber }}>{chunkSize}</span>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[1, 2, 3].map(n => (
                <button key={n} onClick={() => setChunkSize(n)} style={{
                  flex: 1, padding: '6px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer',
                  border: `1px solid ${chunkSize === n ? C.amber : C.line}`,
                  background: chunkSize === n ? C.amberDim : 'transparent',
                  color: chunkSize === n ? C.amber : C.textMuted, fontFamily: F.sans,
                }}>{n} word{n > 1 ? 's' : ''}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'metronome' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '14px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '12px', color: C.textMuted }}>Metronome tempo</span>
            <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: C.amber }}>{metroBpm} BPM</span>
          </div>
          <input type="range" min="15" max="180" step="1" value={metroBpm} onChange={e => setMetroBpm(Number(e.target.value))} style={{ width: '100%', accentColor: C.amber }} disabled={metronomeOn} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: C.textMuted, marginTop: '2px', marginBottom: '4px' }}>
            <span>15 (very slow)</span><span>60 (steady)</span><span>180 (rapid)</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
            {[20, 30, 45, 60, 90, 120].map(b => (
              <button key={b} onClick={() => setMetroBpm(b)} disabled={metronomeOn} style={{
                flex: 1, padding: '5px', borderRadius: '6px', fontSize: '11px', cursor: metronomeOn ? 'default' : 'pointer',
                border: `1px solid ${metroBpm === b ? C.amber : C.line}`,
                background: metroBpm === b ? C.amberDim : 'transparent',
                color: metroBpm === b ? C.amber : C.textMuted, fontFamily: F.mono, opacity: metronomeOn ? 0.5 : 1,
              }}>{b}</button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: C.textMuted }}>Words per line</span>
            <span style={{ fontFamily: F.mono, fontSize: '13px', color: C.amber }}>{wordsPerLine}</span>
          </div>
          <input type="range" min="3" max="15" step="1" value={wordsPerLine} onChange={e => setWordsPerLine(Number(e.target.value))} style={{ width: '100%', accentColor: C.amber }} disabled={metronomeOn} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: C.textMuted, marginTop: '2px' }}>
            <span>3 (short lines)</span><span>15 (long lines)</span>
          </div>

          <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${C.line}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11.5px', color: C.textMuted }}>Effective reading pace</span>
            <span style={{ fontFamily: F.mono, fontSize: '14px', fontWeight: 700, color: C.sage }}>≈ {effectiveMetroWpm} wpm</span>
          </div>
        </div>
      )}

      {mode === 'rsvp' && (
        <div>
          <div style={{
            background: '#000', borderRadius: '16px', minHeight: '160px', display: 'flex',
            alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden',
            border: `1px solid ${C.line}`,
          }}>
            {/* fixation guide lines - helps eye stay centered, standard RSVP technique */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(232,163,61,0.15)' }} />
            {phase === 'ready' && (
              <div style={{ textAlign: 'center', color: C.textMuted, fontSize: '13px' }}>
                Press start — this expands to full screen.<br />Do not move your lips or say words in your head.
              </div>
            )}
            {phase === 'running' && (
              <div style={{ textAlign: 'center', color: C.textMuted, fontSize: '13px' }}>
                Running in full-screen mode…
              </div>
            )}
            {phase === 'done' && (
              <div style={{ textAlign: 'center' }}>
                <Check size={28} color={C.sage} style={{ marginBottom: '8px' }} />
                <div style={{ fontSize: '14px', color: C.sage, fontWeight: 600 }}>{durationMode === 'passage' ? 'Passage complete' : 'Time\'s up'}</div>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            {phase !== 'running' ? (
              <button onClick={startRSVP} style={{ ...btnStyle, flex: 1, background: C.amber, color: C.ink, borderColor: C.amber }}>
                <Play size={15} /> {phase === 'done' ? 'Read again' : 'Start flashing'}
              </button>
            ) : (
              <button onClick={stopRSVP} style={{ ...btnStyle, flex: 1, background: C.rustDim, color: C.rust, borderColor: C.rust }}>
                <Pause size={15} /> Stop
              </button>
            )}
          </div>
          {phase === 'running' && (
            <div style={{ marginTop: '8px', height: '4px', background: C.line, borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', background: C.amber,
                width: `${durationMode === 'passage' ? (wordIdx / chunks.length) * 100 : ((durationMode - remainingSec) / durationMode) * 100}%`,
                transition: 'width .1s linear',
              }} />
            </div>
          )}

          {/* ── FULLSCREEN OVERLAY — RSVP running ── */}
          {phase === 'running' && (
            <div style={{
              position: 'fixed', inset: 0, background: '#000', zIndex: 9999,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              animation: 'fadeUp .2s ease',
            }}>
              {/* fixation guide line */}
              <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(232,163,61,0.15)' }} />
              {remainingSec !== null && (
                <div style={{ position: 'absolute', top: '24px', right: '28px', fontFamily: F.mono, fontSize: '20px', color: C.amber, fontWeight: 700 }}>
                  {Math.floor(remainingSec / 60)}:{String(remainingSec % 60).padStart(2, '0')}
                </div>
              )}
              <div style={{ position: 'absolute', top: '24px', left: '28px', fontFamily: F.mono, fontSize: '13px', color: C.textMuted }}>
                {wpm} wpm · {chunkSize} word{chunkSize > 1 ? 's' : ''}/flash
              </div>
              <div style={{
                fontFamily: F.serif, fontWeight: 700, color: C.paper, textAlign: 'center', padding: '0 40px',
                fontSize: chunkSize > 1 ? 'clamp(32px, 7vw, 72px)' : 'clamp(48px, 10vw, 110px)',
                lineHeight: 1.1,
              }}>
                {chunks[wordIdx]}
              </div>
              <div style={{ position: 'absolute', bottom: '60px', width: '60%', maxWidth: '500px', height: '5px', background: C.line, borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: C.amber,
                  width: `${durationMode === 'passage' ? (wordIdx / chunks.length) * 100 : ((durationMode - (remainingSec || 0)) / durationMode) * 100}%`,
                  transition: 'width .1s linear',
                }} />
              </div>
              <button onClick={stopRSVP} style={{
                position: 'absolute', bottom: '20px', ...btnStyle, width: 'auto', padding: '10px 24px',
                background: C.rustDim, color: C.rust, borderColor: C.rust,
              }}>
                <Pause size={15} /> Stop
              </button>
            </div>
          )}
        </div>
      )}

      {mode === 'metronome' && (
        <div>
          <div style={{
            background: C.paper, borderRadius: '16px', padding: '24px', minHeight: '160px', position: 'relative',
            border: `3px solid ${beatFlash ? C.amber : 'transparent'}`, transition: 'border-color .05s',
          }}>
            {phase === 'ready' && !metronomeOn && lineIdx === 0 && (
              <div style={{ color: '#8A8570', fontSize: '13px', textAlign: 'center', padding: '30px 0' }}>
                Press start — this expands to full screen.<br />Move your eyes to the next line exactly on the beat.
              </div>
            )}
            {metronomeOn && (
              <div style={{ color: '#8A8570', fontSize: '13px', textAlign: 'center', padding: '30px 0' }}>
                Running in full-screen mode…
              </div>
            )}
            {!metronomeOn && lineIdx > 0 && (
              <div>
                {lines.slice(Math.max(0, lineIdx - 1), lineIdx + 2).map((line, i) => {
                  const actualIdx = Math.max(0, lineIdx - 1) + i;
                  const isCurrent = actualIdx === lineIdx;
                  return (
                    <div key={actualIdx} style={{
                      fontFamily: F.serif, fontSize: isCurrent ? '18px' : '15px',
                      color: isCurrent ? C.ink : '#B0AB98',
                      fontWeight: isCurrent ? 600 : 400,
                      padding: '6px 10px', borderRadius: '6px',
                      background: isCurrent ? '#EAE5D5' : 'transparent',
                      marginBottom: '4px', transition: 'all .15s',
                    }}>{line}</div>
                  );
                })}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            {!metronomeOn ? (
              <button onClick={startMetronome} style={{ ...btnStyle, flex: 1, background: C.amber, color: C.ink, borderColor: C.amber }}>
                <Play size={15} /> Start metronome
              </button>
            ) : (
              <button onClick={stopMetronome} style={{ ...btnStyle, flex: 1, background: C.rustDim, color: C.rust, borderColor: C.rust }}>
                <Pause size={15} /> Stop
              </button>
            )}
          </div>
          {lines.length > 0 && (
            <div style={{ marginTop: '8px', height: '4px', background: C.line, borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', background: C.amber,
                width: `${durationMode === 'passage' ? (lineIdx / lines.length) * 100 : metronomeOn ? ((durationMode - (remainingSec || 0)) / durationMode) * 100 : 0}%`,
                transition: 'width .1s linear',
              }} />
            </div>
          )}

          {/* ── FULLSCREEN OVERLAY — Metronome running ── */}
          {metronomeOn && (
            <div style={{
              position: 'fixed', inset: 0, background: C.paper, zIndex: 9999,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              animation: 'fadeUp .2s ease', border: `6px solid ${beatFlash ? C.amber : C.paper}`, transition: 'border-color .05s',
            }}>
              {remainingSec !== null && (
                <div style={{ position: 'absolute', top: '24px', right: '28px', fontFamily: F.mono, fontSize: '20px', color: '#8A8570', fontWeight: 700 }}>
                  {Math.floor(remainingSec / 60)}:{String(remainingSec % 60).padStart(2, '0')}
                </div>
              )}
              <div style={{ position: 'absolute', top: '24px', left: '28px', fontFamily: F.mono, fontSize: '13px', color: '#9A9584' }}>
                {metroBpm} bpm · {wordsPerLine} words/line · ≈{effectiveMetroWpm} wpm
              </div>
              <div style={{ width: '80%', maxWidth: '900px' }}>
                {lines.slice(Math.max(0, lineIdx - 1), lineIdx + 3).map((line, i) => {
                  const actualIdx = Math.max(0, lineIdx - 1) + i;
                  const isCurrent = actualIdx === lineIdx;
                  return (
                    <div key={actualIdx} style={{
                      fontFamily: F.serif, fontWeight: isCurrent ? 700 : 400,
                      fontSize: isCurrent ? 'clamp(28px, 4.5vw, 52px)' : 'clamp(20px, 3vw, 34px)',
                      color: isCurrent ? C.ink : '#B0AB98',
                      padding: '10px 16px', borderRadius: '10px',
                      background: isCurrent ? '#EAE5D5' : 'transparent',
                      marginBottom: '8px', transition: 'all .15s', lineHeight: 1.3,
                    }}>{line}</div>
                  );
                })}
              </div>
              <div style={{ position: 'absolute', bottom: '60px', width: '60%', maxWidth: '500px', height: '5px', background: '#D8D3C0', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', background: C.amber,
                  width: `${durationMode === 'passage' ? (lineIdx / lines.length) * 100 : ((durationMode - (remainingSec || 0)) / durationMode) * 100}%`,
                  transition: 'width .1s linear',
                }} />
              </div>
              <button onClick={stopMetronome} style={{
                position: 'absolute', bottom: '20px', ...btnStyle, width: 'auto', padding: '10px 24px',
                background: C.rustDim, color: C.rust, borderColor: C.rust,
              }}>
                <Pause size={15} /> Stop
              </button>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: '14px', fontSize: '11.5px', color: C.textMuted, lineHeight: 1.6, background: C.inkSoft, borderRadius: '10px', padding: '12px' }}>
        <strong style={{ color: C.paper }}>Why this works:</strong> Subvocalization — silently "saying" each word as you read — caps your reading speed at roughly talking speed (150-200 wpm). RSVP mode forces words onto your retina faster than your inner voice can keep up, breaking the habit. The metronome mode trains steady left-to-right eye movement without regression (re-reading), which is the second major cause of slow reading.
      </div>
    </div>
  );
}

const tabPillStyle = {
  display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px', borderRadius: '8px',
  border: `1px solid ${C.line}`, background: 'transparent', color: C.textMuted,
  fontSize: '12.5px', fontWeight: 500, cursor: 'pointer', fontFamily: F.sans, flex: 1, justifyContent: 'center',
};
const tabPillActive = { background: C.amberDim, borderColor: C.amber, color: C.amber };

// ══════════════════════════════════════════════════════════════
// TIMED AUDIO RECALL + SUMMARY WRITING
// Durations mirror PTE: 20s / 40s / 60s / 80s(1:20) / 100s(1:40) / 120s(2min) / 180s(3min)
// ══════════════════════════════════════════════════════════════
const DURATIONS = [
  { sec: 20, label: '20 sec', pteRef: 'Answer Short Question prep' },
  { sec: 40, label: '40 sec', pteRef: 'Retell Lecture speaking time' },
  { sec: 60, label: '1 min', pteRef: 'Short lecture clip' },
  { sec: 80, label: '1 min 20', pteRef: 'Summarize Spoken Text audio' },
  { sec: 100, label: '1 min 40', pteRef: 'Extended lecture segment' },
  { sec: 120, label: '2 min', pteRef: 'Long-form lecture' },
  { sec: 180, label: '3 min', pteRef: 'Summarize Group Discussion' },
];

function TimedRecall({ addTimedRecallResult }) {
  const [durIdx, setDurIdx] = useState(0);
  const [passageIdx, setPassageIdx] = useState(0);
  const [phase, setPhase] = useState('ready'); // ready | playing | recall_notes | summary | quiz | result
  const [notes, setNotes] = useState('');
  const [summary, setSummary] = useState('');
  const [answers, setAnswers] = useState({});
  const [playbackTime, setPlaybackTime] = useState(0);
  const speakingRef = useRef(false);
  const timerRef = useRef(null);

  const dur = DURATIONS[durIdx];
  const passages = TIMED_PASSAGES[dur.sec] || [];
  const passage = passages[passageIdx % Math.max(passages.length, 1)];

  const wordCount = passage ? passage.text.split(/\s+/).length : 0;
  const targetWpm = passage ? Math.round(wordCount / (dur.sec / 60)) : 0;

  const play = () => {
    if (!passage) return;
    setPhase('playing');
    setPlaybackTime(0);
    speakingRef.current = true;
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(passage.text);
      u.rate = Math.max(0.75, Math.min(1.15, targetWpm / 150));
      u.lang = 'en-GB';
      u.onend = () => {
        speakingRef.current = false;
        clearInterval(timerRef.current);
        setPhase('recall_notes');
      };
      window.speechSynthesis.speak(u);
    }
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setPlaybackTime(t => t + 0.1);
    }, 100);
  };

  const stopPlayback = () => {
    window.speechSynthesis?.cancel();
    clearInterval(timerRef.current);
    speakingRef.current = false;
    setPhase('recall_notes');
  };

  useEffect(() => () => { clearInterval(timerRef.current); window.speechSynthesis?.cancel(); }, []);

  const goToSummary = () => { setPhase('summary'); };
  const goToQuiz = () => { setPhase('quiz'); setAnswers({}); };

  const submitAll = () => {
    const correct = passage.questions.filter((q, i) =>
      (answers[i] || '').toLowerCase().includes(q.a.toLowerCase().split(' ').slice(-2).join(' '))
      || (answers[i] || '').toLowerCase().split(' ').some(w => w.length > 3 && q.a.toLowerCase().includes(w))
    ).length;
    const accuracy = Math.round((correct / passage.questions.length) * 100);
    const summaryWords = summary.trim().split(/\s+/).filter(Boolean).length;
    addTimedRecallResult(dur.sec, accuracy, summaryWords);
    setPhase('result');
  };

  const reset = () => {
    setPhase('ready'); setNotes(''); setSummary(''); setAnswers({});
    setPassageIdx(i => (i + 1) % Math.max(passages.length, 1));
  };

  const progressPct = Math.min(100, (playbackTime / dur.sec) * 100);

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Timer} text="Listen once at natural pace, take notes, then reconstruct via written summary — exactly like SST, Retell Lecture, and SGD" />

      <div style={{ display: 'flex', gap: '6px', margin: '14px 0', flexWrap: 'wrap' }}>
        {DURATIONS.map((d, i) => (
          <button key={i} onClick={() => { setDurIdx(i); setPassageIdx(0); setPhase('ready'); }} style={{
            padding: '7px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 600,
            border: `1px solid ${durIdx === i ? C.amber : C.line}`,
            background: durIdx === i ? C.amberDim : 'transparent',
            color: durIdx === i ? C.amber : C.textMuted, cursor: 'pointer', fontFamily: F.mono,
          }}>{d.label}</button>
        ))}
      </div>
      <div style={{ fontSize: '11.5px', color: C.textMuted, marginBottom: '14px' }}>
        Mirrors: <strong style={{ color: C.paper }}>{dur.pteRef}</strong> · this passage: {wordCount} words at ~{targetWpm} wpm
      </div>

      {phase === 'ready' && passage && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
          <Timer size={28} color={C.amber} style={{ marginBottom: '12px' }} />
          <div style={{ fontFamily: F.serif, fontSize: '19px', fontWeight: 600, marginBottom: '16px' }}>{passage.title}</div>
          <button onClick={play} style={{ ...btnStyle, background: C.amber, color: C.ink, borderColor: C.amber, width: 'auto', margin: '0 auto', padding: '12px 28px' }}>
            <Play size={16} /> Play audio ({dur.label})
          </button>
        </div>
      )}

      {phase === 'playing' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '28px' }}>
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'inline-flex', gap: '4px', marginBottom: '14px' }}>
              {[0, 1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  width: '5px', height: `${16 + (i % 3) * 10}px`, background: C.amber, borderRadius: '3px',
                  animation: `pulse ${0.6 + i * 0.1}s ease-in-out infinite`,
                }} />
              ))}
            </div>
            <div style={{ fontFamily: F.mono, fontSize: '13px', color: C.textMuted }}>
              {playbackTime.toFixed(0)}s / {dur.sec}s
            </div>
          </div>
          <div style={{ height: '6px', background: C.line, borderRadius: '3px', overflow: 'hidden', marginBottom: '20px' }}>
            <div style={{ height: '100%', background: C.amber, width: `${progressPct}%`, transition: 'width .1s linear' }} />
          </div>
          <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '10px', textAlign: 'center' }}>
            Take shorthand notes below — keywords only, never full sentences
          </div>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="T: topic | M: main idea | P1/P2: points | #: numbers…"
            style={{ width: '100%', minHeight: '80px', padding: '12px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '13px', fontFamily: F.mono, resize: 'vertical' }}
          />
          <button onClick={stopPlayback} style={{ ...btnStyle, width: '100%', marginTop: '10px', background: C.rustDim, color: C.rust, borderColor: C.rust }}>
            <Pause size={15} /> Stop early
          </button>
        </div>
      )}

      {phase === 'recall_notes' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '24px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>Your notes:</div>
          <div style={{ background: C.ink, borderRadius: '10px', padding: '12px', fontSize: '13px', fontFamily: F.mono, color: C.textMuted, marginBottom: '16px', minHeight: '60px', whiteSpace: 'pre-wrap' }}>
            {notes || '(no notes taken)'}
          </div>
          <button onClick={goToSummary} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber }}>
            <PenTool size={15} /> Write summary from these notes
          </button>
        </div>
      )}

      {phase === 'summary' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '24px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>Write your summary now — from memory, not the notes above</div>
          <div style={{ fontSize: '11.5px', color: C.textMuted, marginBottom: '12px' }}>
            {dur.sec <= 40 ? 'Aim for 1-2 sentences.' : dur.sec <= 80 ? 'Aim for 50-70 words, one paragraph.' : 'Aim for 80-120 words covering all key points.'}
          </div>
          <textarea
            value={summary}
            onChange={e => setSummary(e.target.value)}
            placeholder="Reconstruct the passage in your own words…"
            style={{ width: '100%', minHeight: '120px', padding: '12px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '13px', fontFamily: F.sans, resize: 'vertical' }}
          />
          <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '6px', marginBottom: '12px' }}>
            {summary.trim().split(/\s+/).filter(Boolean).length} words
          </div>
          <button onClick={goToQuiz} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber }}>
            Continue to accuracy check
          </button>
        </div>
      )}

      {phase === 'quiz' && (
        <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '24px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>Quick recall check — answer from memory</div>
          {passage.questions.map((q, i) => (
            <div key={i} style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '13px', marginBottom: '6px' }}>{i + 1}. {q.q}</div>
              <input
                value={answers[i] || ''}
                onChange={e => setAnswers(a => ({ ...a, [i]: e.target.value }))}
                placeholder="Type your answer…"
                style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '13px', fontFamily: F.sans }}
              />
            </div>
          ))}
          <button onClick={submitAll} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber, marginTop: '6px' }}>
            Submit & see results
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
            <MetricCard label="Recall accuracy" value={`${Math.round((passage.questions.filter((q, i) => (answers[i] || '').toLowerCase().includes(q.a.toLowerCase().split(' ').slice(-2).join(' ')) || (answers[i] || '').toLowerCase().split(' ').some(w => w.length > 3 && q.a.toLowerCase().includes(w))).length / passage.questions.length) * 100)}%`} sub="based on key-fact questions" color={C.sage} />
            <MetricCard label="Summary length" value={summary.trim().split(/\s+/).filter(Boolean).length} sub="words written" color={C.amber} />
          </div>
          <div style={{ background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '12px', padding: '16px', marginBottom: '14px' }}>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '.05em' }}>Original passage</div>
            <div style={{ fontSize: '13px', color: C.paper, lineHeight: 1.6, marginBottom: '14px' }}>{passage.text}</div>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '.05em' }}>Your summary</div>
            <div style={{ fontSize: '13px', color: C.amber, lineHeight: 1.6, fontStyle: summary ? 'normal' : 'italic' }}>{summary || '(no summary written)'}</div>
          </div>
          <button onClick={reset} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber }}>
            <RotateCcw size={15} /> Try another passage at {dur.label}
          </button>
        </div>
      )}

      {!passage && (
        <div style={{ textAlign: 'center', padding: '40px', color: C.textMuted }}>No passages available for this duration yet.</div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// COGNITIVE TRAINING SUITE
// Honest framing: these build specific, measurable skills (working memory span,
// deductive accuracy, spatial visualization, forward planning depth, abstract
// pattern recognition) through deliberate, adaptive practice. No exercise here
// claims to raise IQ — the research support is for narrow, trained-skill gains
// that partially transfer to similar tasks, not a general intelligence boost.
// ══════════════════════════════════════════════════════════════

const cogCardStyle = {
  background: C.inkSoft, border: `1px solid ${C.line}`, borderRadius: '16px', padding: '24px',
};

function CogHeader({ title, sub }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <div style={{ fontFamily: F.serif, fontSize: '17px', fontWeight: 600, color: C.paper, marginBottom: '3px' }}>{title}</div>
      <div style={{ fontSize: '12px', color: C.textMuted, lineHeight: 1.5 }}>{sub}</div>
    </div>
  );
}

function LevelBadgeRow({ level, onLevelChange, maxLevel = 9, disabled }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
      <span style={{ fontSize: '11px', color: C.textMuted }}>Difficulty</span>
      <button disabled={disabled || level <= 1} onClick={() => onLevelChange(level - 1)} style={{ ...tabPillStyle, width: 'auto', padding: '5px 8px', opacity: (disabled || level <= 1) ? 0.4 : 1 }}><ChevronDown size={13} /></button>
      <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: C.amber, minWidth: '20px', textAlign: 'center' }}>{level}</span>
      <button disabled={disabled || level >= maxLevel} onClick={() => onLevelChange(level + 1)} style={{ ...tabPillStyle, width: 'auto', padding: '5px 8px', opacity: (disabled || level >= maxLevel) ? 0.4 : 1 }}><ChevronUp size={13} /></button>
      <span style={{ fontSize: '10.5px', color: C.textMuted, marginLeft: '4px' }}>adapts automatically as you improve</span>
    </div>
  );
}

function CogHistoryStrip({ progress, gameKey, labelFn }) {
  const history = (progress[`cog_${gameKey}`] || []).slice(-10);
  if (history.length === 0) return null;
  return (
    <div style={{ marginTop: '16px', background: C.ink, borderRadius: '10px', padding: '12px' }}>
      <div style={{ fontSize: '10.5px', color: C.textMuted, marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '.05em' }}>Last {history.length} sessions</div>
      <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end', height: '40px' }}>
        {history.map((h, i) => (
          <div key={i} title={labelFn(h)} style={{
            flex: 1, minWidth: '10px', height: `${Math.max(h.accuracy, 5)}%`,
            background: h.accuracy >= 80 ? C.sage : h.accuracy >= 50 ? C.amber : C.rust,
            borderRadius: '3px 3px 0 0',
          }} />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// N-BACK — the one cognitive-training task with real research backing
// (dual n-back, working memory span; Jaeggi et al. and follow-ups)
// ─────────────────────────────────────────────────────────────
const NBACK_LETTERS = ['C', 'H', 'K', 'L', 'Q', 'R', 'S', 'T'];
const NBACK_GRID = 9; // 3x3 positions

function NBackTrainer({ progress, addCognitiveResult }) {
  const [n, setN] = useState(2);
  const [phase, setPhase] = useState('ready'); // ready | running | result
  const [sequence, setSequence] = useState([]);
  const [step, setStep] = useState(-1);
  const [userResponses, setUserResponses] = useState([]);
  const [currentStim, setCurrentStim] = useState(null);
  const [flashPos, setFlashPos] = useState(false);
  const [flashLetter, setFlashLetter] = useState(false);
  const timerRef = useRef(null);
  const trialLength = 20 + n * 4;

  const genSequence = (length, nBack) => {
    const seq = [];
    for (let i = 0; i < length; i++) {
      let pos, letter;
      // ~30% chance to force a match with n-back if possible, for balanced testing
      if (i >= nBack && Math.random() < 0.3) {
        pos = seq[i - nBack].pos;
        letter = seq[i - nBack].letter;
      } else {
        pos = Math.floor(Math.random() * NBACK_GRID);
        letter = NBACK_LETTERS[Math.floor(Math.random() * NBACK_LETTERS.length)];
      }
      seq.push({ pos, letter });
    }
    return seq;
  };

  const start = () => {
    const seq = genSequence(trialLength, n);
    setSequence(seq);
    setUserResponses(new Array(seq.length).fill(null));
    setStep(0);
    setPhase('running');
    setCurrentStim(seq[0]);
    setFlashPos(true); setFlashLetter(true);
    setTimeout(() => { setFlashPos(false); setFlashLetter(false); }, 500);

    let i = 0;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      i++;
      if (i >= seq.length) {
        clearInterval(timerRef.current);
        finishRun(seq, userResponsesRef.current);
        return;
      }
      setStep(i);
      setCurrentStim(seq[i]);
      setFlashPos(true); setFlashLetter(true);
      setTimeout(() => { setFlashPos(false); setFlashLetter(false); }, 500);
    }, 2500);
  };

  const userResponsesRef = useRef([]);
  useEffect(() => { userResponsesRef.current = userResponses; }, [userResponses]);

  const respond = (type) => {
    // type: 'pos' or 'letter'
    setUserResponses(r => {
      const next = [...r];
      next[step] = { ...(next[step] || {}), [type]: true };
      return next;
    });
  };

  const finishRun = (seq, responses) => {
    let correct = 0, total = 0;
    for (let i = n; i < seq.length; i++) {
      const posMatch = seq[i].pos === seq[i - n].pos;
      const letterMatch = seq[i].letter === seq[i - n].letter;
      const r = responses[i] || {};
      total += 2;
      if (posMatch === !!r.pos) correct++;
      if (letterMatch === !!r.letter) correct++;
    }
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    addCognitiveResult('nback', n, accuracy, { trialLength });
    setPhase('result');
    setLastAccuracy(accuracy);
    if (accuracy >= 85 && n < 9) setSuggestedN(n + 1);
    else if (accuracy < 50 && n > 1) setSuggestedN(n - 1);
    else setSuggestedN(null);
  };

  const [lastAccuracy, setLastAccuracy] = useState(null);
  const [suggestedN, setSuggestedN] = useState(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const reset = () => { setPhase('ready'); setStep(-1); clearInterval(timerRef.current); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Brain} text="Dual N-Back — the most studied working-memory task. Track BOTH position and letter matches from N steps ago." />
      <div style={cogCardStyle}>
        <CogHeader title={`Dual ${n}-Back`} sub={`Remember the position and letter from ${n} step${n > 1 ? 's' : ''} ago. Press the matching button whenever either repeats.`} />
        <LevelBadgeRow level={n} onLevelChange={setN} maxLevel={9} disabled={phase === 'running'} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>{trialLength} trials · ~{Math.round(trialLength * 2.5)}s run</div>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start {n}-back run
            </button>
          </div>
        )}

        {phase === 'running' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', maxWidth: '260px', margin: '0 auto 20px' }}>
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} style={{
                  aspectRatio: '1', borderRadius: '8px',
                  background: flashPos && currentStim?.pos === i ? C.amber : C.ink,
                  border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: F.serif, fontSize: '22px', fontWeight: 700,
                  color: flashPos && currentStim?.pos === i ? C.ink : 'transparent',
                  transition: 'background .15s',
                }}>
                  {flashLetter && currentStim?.pos === i ? currentStim.letter : ''}
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', fontFamily: F.mono, fontSize: '11px', color: C.textMuted, marginBottom: '14px' }}>
              trial {step + 1} / {trialLength}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => respond('pos')} style={{ ...btnStyle, flex: 1, background: C.sageDim, color: C.sage, borderColor: C.sage }}>
                Position match
              </button>
              <button onClick={() => respond('letter')} style={{ ...btnStyle, flex: 1, background: '#2A2450', color: '#9D8FE8', borderColor: '#9D8FE8' }}>
                Letter match
              </button>
            </div>
          </div>
        )}

        {phase === 'result' && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontFamily: F.mono, fontSize: '40px', fontWeight: 700, color: lastAccuracy >= 80 ? C.sage : lastAccuracy >= 50 ? C.amber : C.rust }}>{lastAccuracy}%</div>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '14px' }}>match-detection accuracy at {n}-back</div>
            {suggestedN && (
              <div style={{ fontSize: '12px', color: C.amber, marginBottom: '14px' }}>
                {suggestedN > n ? `Strong run — try ${suggestedN}-back next time.` : `That level was tough — ${suggestedN}-back may suit you better.`}
              </div>
            )}
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => { reset(); }} style={{ ...btnStyle, flex: 1, background: C.amber, color: C.ink, borderColor: C.amber }}>
                <RotateCcw size={15} /> Run again
              </button>
              {suggestedN && (
                <button onClick={() => { setN(suggestedN); reset(); }} style={{ ...btnStyle, flex: 1, background: 'transparent', color: C.textMuted, borderColor: C.line }}>
                  Use {suggestedN}-back
                </button>
              )}
            </div>
          </div>
        )}

        <CogHistoryStrip progress={progress} gameKey="nback" labelFn={h => `${h.level}-back: ${h.accuracy}%`} />
      </div>
      <div style={{ marginTop: '14px', fontSize: '11.5px', color: C.textMuted, lineHeight: 1.6, background: C.inkSoft, borderRadius: '10px', padding: '12px' }}>
        <strong style={{ color: C.paper }}>What this actually trains:</strong> N-back exercises working memory span — how much information you can hold and update simultaneously. Studies (Jaeggi et al. 2008 and replications) show measurable gains in working memory capacity with practice, with modest transfer to fluid reasoning tasks. It does not raise general IQ, and effect sizes shrink outside lab conditions — but the underlying skill (holding multiple things in mind while updating them) is genuinely useful for note-taking, mental math, and following complex arguments.
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LOGICAL REASONING — deduction chains, categorical syllogisms, conditional logic
// ─────────────────────────────────────────────────────────────
const LOGIC_PUZZLES = {
  1: [
    { premise: "All cats are mammals. Whiskers is a cat.", question: "Is Whiskers a mammal?", answer: "yes", explain: "This is a direct categorical syllogism: all members of category A (cats) belong to category B (mammals), and Whiskers is in A, so Whiskers is in B." },
    { premise: "If it rains, the ground gets wet. It rained today.", question: "Is the ground wet?", answer: "yes", explain: "Modus ponens: if P then Q; P is true; therefore Q is true." },
    { premise: "No fish can breathe air. A salmon is a fish.", question: "Can a salmon breathe air?", answer: "no", explain: "Universal negative applied to a member of the category — if no members of A have property X, and the item is in A, it lacks X." },
  ],
  2: [
    { premise: "All engineers are logical. Some logical people are impatient. ", question: "Are all engineers necessarily impatient?", answer: "no", explain: "This is a common trap: 'some logical people are impatient' doesn't mean all logical people are, so we can't conclude all engineers are impatient — only that it's possible some are." },
    { premise: "If the alarm sounds, either there's a fire or a drill. There is no fire.", question: "Given the alarm sounded, must it be a drill?", answer: "yes", explain: "Disjunctive syllogism: P or Q; not P; therefore Q." },
    { premise: "Every valid password contains a number. 'hunter2' contains a number.", question: "Is 'hunter2' necessarily a valid password?", answer: "no", explain: "Classic affirming-the-consequent trap: containing a number is necessary but the premise doesn't say it's sufficient — there could be other requirements." },
  ],
  3: [
    { premise: "All A are B. All B are C. No C are D.", question: "Can any A be D?", answer: "no", explain: "Chain: A→B→C, and C excludes D entirely, so nothing that's C can be D — and all A are C, so no A can be D." },
    { premise: "If X, then Y. If Y, then Z. Z is false.", question: "Is X true or false?", answer: "false", explain: "Modus tollens applied twice: Z false → Y false (since Y→Z) → X false (since X→Y)." },
    { premise: "Either the meeting is on Monday or Tuesday. It is not on Monday. If it's on Tuesday, Sarah attends.", question: "Does Sarah attend the meeting?", answer: "yes", explain: "Disjunctive syllogism gives us Tuesday, then modus ponens on the conditional gives us Sarah attending." },
  ],
  4: [
    { premise: "Every student who passes studies. Every student who studies is tired. Maria is a student who passed.", question: "Is Maria tired?", answer: "yes", explain: "Two-step chain: passed→studies→tired. Maria passed, so by transitivity she's tired." },
    { premise: "No politician tells only truths. Everyone who tells only truths is trusted completely. Devi is trusted completely.", question: "Is Devi necessarily NOT a politician?", answer: "yes", explain: "The premise only tells us truth-tellers are trusted — it doesn't say only truth-tellers are trusted. This puzzle tests whether you catch that logical gap; a careful reasoner would say 'cannot be determined' rather than a confident yes or no." },
  ],
  5: [
    { premise: "In a group: everyone who codes also designs. Everyone who designs but doesn't code is an artist. No engineer is purely an artist without also coding.", question: "If Ken is an engineer and designs, does Ken code?", answer: "yes", explain: "If Ken designs but didn't code, Ken would be a pure artist (design without code) — but engineers can't be purely that. So Ken must also code." },
  ],
};

function LogicTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const pool = LOGIC_PUZZLES[level] || LOGIC_PUZZLES[1];
  const puzzle = pool[idx % pool.length];

  const answerOptions = useMemo(() => {
    const opts = new Set([puzzle.answer]);
    ['yes', 'no', 'cannot be determined'].forEach(o => opts.add(o));
    return Array.from(opts).slice(0, 3);
  }, [puzzle]);

  const check = (choice) => {
    setSelected(choice);
    setChecked(true);
    const correct = choice.toLowerCase() === puzzle.answer.toLowerCase();
    setSessionTotal(t => t + 1);
    if (correct) setSessionCorrect(c => c + 1);
  };

  const next = () => {
    const newTotal = sessionTotal;
    if (newTotal > 0 && newTotal % 5 === 0) {
      const acc = Math.round((sessionCorrect / newTotal) * 100);
      addCognitiveResult('logic', level, acc);
    }
    setIdx(i => i + 1);
    setSelected(null);
    setChecked(false);
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Puzzle} text="Deductive reasoning — trace premises to their necessary conclusion. Watch for classic traps like affirming the consequent." />
      <div style={cogCardStyle}>
        <CogHeader title="Logical Deduction" sub="Read the premises carefully, then determine what necessarily follows." />
        <LevelBadgeRow level={level} onLevelChange={(l) => { setLevel(Math.max(1, Math.min(5, l))); setIdx(0); setChecked(false); setSelected(null); }} maxLevel={5} />

        <div style={{ background: C.ink, borderRadius: '10px', padding: '16px', marginBottom: '16px' }}>
          <div style={{ fontSize: '13px', color: C.paper, lineHeight: 1.6, marginBottom: '10px' }}>{puzzle.premise}</div>
          <div style={{ fontSize: '14px', color: C.amber, fontWeight: 600 }}>{puzzle.question}</div>
        </div>

        {!checked ? (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {answerOptions.map(opt => (
              <button key={opt} onClick={() => check(opt)} style={{ ...btnStyle, flex: '1 1 auto', background: 'transparent', color: C.paper, borderColor: C.line, textTransform: 'capitalize' }}>
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <div>
            <div style={{
              padding: '14px', borderRadius: '10px', marginBottom: '12px',
              background: selected.toLowerCase() === puzzle.answer.toLowerCase() ? C.sageDim : C.rustDim,
              border: `1px solid ${selected.toLowerCase() === puzzle.answer.toLowerCase() ? C.sage : C.rust}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                {selected.toLowerCase() === puzzle.answer.toLowerCase() ? <Check size={16} color={C.sage} /> : <X size={16} color={C.rust} />}
                <span style={{ fontWeight: 700, fontSize: '13px', textTransform: 'capitalize' }}>{puzzle.answer}</span>
              </div>
              <div style={{ fontSize: '12px', color: C.textMuted, lineHeight: 1.5 }}>{puzzle.explain}</div>
            </div>
            <button onClick={next} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber }}>
              Next puzzle <ChevronRight size={15} />
            </button>
          </div>
        )}

        <div style={{ marginTop: '12px', fontSize: '11px', color: C.textMuted, textAlign: 'center' }}>
          This session: {sessionCorrect}/{sessionTotal} correct
        </div>
        <CogHistoryStrip progress={progress} gameKey="logic" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SPATIAL / PICTORIAL — mental rotation drills (classic Shepard-Metzler style, simplified to 2D/3D silhouettes)
// ─────────────────────────────────────────────────────────────
function generateShape(seed) {
  const cells = new Set();
  let s = seed;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const cellCount = 5 + Math.floor(rand() * 3);
  cells.add('1,1');
  const cellArr = ['1,1'];
  while (cells.size < cellCount) {
    const base = cellArr[Math.floor(rand() * cellArr.length)].split(',').map(Number);
    const dirs = [[0,1],[0,-1],[1,0],[-1,0]];
    const [dx, dy] = dirs[Math.floor(rand() * 4)];
    const nx = base[0] + dx, ny = base[1] + dy;
    if (nx >= 0 && nx < 4 && ny >= 0 && ny < 4) {
      const key = `${nx},${ny}`;
      if (!cells.has(key)) { cells.add(key); cellArr.push(key); }
    }
  }
  return Array.from(cells).map(c => c.split(',').map(Number));
}

function rotateShape90(cells) {
  return cells.map(([x, y]) => [3 - y, x]);
}
function mirrorShape(cells) {
  return cells.map(([x, y]) => [3 - x, y]);
}

function ShapeGrid({ cells, size = 90, color }) {
  const cellSize = size / 4;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="none" />
      {cells.map(([x, y], i) => (
        <rect key={i} x={x * cellSize} y={y * cellSize} width={cellSize - 2} height={cellSize - 2} rx={3} fill={color} />
      ))}
    </svg>
  );
}

function SpatialTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(0);
  const [puzzle, setPuzzle] = useState(null);
  const [checked, setChecked] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const genPuzzle = useCallback(() => {
    const seed = Date.now() % 100000 + round * 37;
    const base = generateShape(seed);
    let target = base;
    const rotations = level >= 3 ? Math.floor(Math.random() * 3) + 1 : Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i < rotations; i++) target = rotateShape90(target);
    const isMirrored = level >= 2 && Math.random() < 0.4;
    if (isMirrored) target = mirrorShape(target);

    const correctOption = target;
    const distractors = [];
    while (distractors.length < 3) {
      let d = generateShape(seed + distractors.length * 991 + 13);
      if (Math.random() < 0.5) {
        d = base;
        const r = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < r; i++) d = rotateShape90(d);
        if (!isMirrored) d = mirrorShape(d);
      }
      distractors.push(d);
    }
    const options = [correctOption, ...distractors];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    const correctIdx = options.indexOf(correctOption);
    return { base, options, correctIdx, mirrored: isMirrored };
  }, [level, round]);

  useEffect(() => { setPuzzle(genPuzzle()); setChecked(false); setSelectedIdx(null); }, [round, level]);

  if (!puzzle) return null;

  const choose = (i) => {
    setSelectedIdx(i);
    setChecked(true);
    setSessionTotal(t => t + 1);
    if (i === puzzle.correctIdx) setSessionCorrect(c => c + 1);
  };

  const next = () => {
    const newTotal = sessionTotal;
    if (newTotal > 0 && newTotal % 5 === 0) {
      addCognitiveResult('spatial', level, Math.round((sessionCorrect / newTotal) * 100));
    }
    setRound(r => r + 1);
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Boxes} text="Mental rotation — the classic test of spatial/pictorial reasoning. Find which option is the SAME shape, just rotated." />
      <div style={cogCardStyle}>
        <CogHeader title="Mental Rotation" sub="One option below is the reference shape rotated. The others are different shapes or mirror images — find the true match." />
        <LevelBadgeRow level={level} onLevelChange={(l) => { setLevel(Math.max(1, Math.min(4, l))); setRound(r => r + 1); }} maxLevel={4} />

        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '8px' }}>Reference shape</div>
          <div style={{ display: 'inline-block', background: C.ink, borderRadius: '10px', padding: '10px' }}>
            <ShapeGrid cells={puzzle.base} color={C.amber} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
          {puzzle.options.map((opt, i) => {
            const isCorrect = i === puzzle.correctIdx;
            const isSelected = i === selectedIdx;
            let bg = C.ink, border = C.line;
            if (checked && isSelected) { bg = isCorrect ? C.sageDim : C.rustDim; border = isCorrect ? C.sage : C.rust; }
            else if (checked && isCorrect) { bg = C.sageDim; border = C.sage; }
            return (
              <button key={i} onClick={() => !checked && choose(i)} disabled={checked} style={{
                background: bg, border: `1.5px solid ${border}`, borderRadius: '10px', padding: '10px',
                cursor: checked ? 'default' : 'pointer', display: 'flex', justifyContent: 'center',
              }}>
                <ShapeGrid cells={opt} color={checked && (isSelected || isCorrect) ? (isCorrect ? C.sage : C.rust) : C.paper} />
              </button>
            );
          })}
        </div>

        {checked && (
          <button onClick={next} style={{ ...btnStyle, width: '100%', marginTop: '14px', background: C.amber, color: C.ink, borderColor: C.amber }}>
            Next shape <ChevronRight size={15} />
          </button>
        )}

        <div style={{ marginTop: '12px', fontSize: '11px', color: C.textMuted, textAlign: 'center' }}>
          This session: {sessionCorrect}/{sessionTotal} correct
        </div>
        <CogHistoryStrip progress={progress} gameKey="spatial" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MULTI-STEP PLANNING — Tower of Hanoi style (think N moves ahead)
// ─────────────────────────────────────────────────────────────
function HanoiTrainer({ level, onComplete }) {
  const numDisks = level + 2;
  const [towers, setTowers] = useState(() => {
    const t = [[], [], []];
    for (let i = numDisks; i >= 1; i--) t[0].push(i);
    return t;
  });
  const [selected, setSelected] = useState(null);
  const [moves, setMoves] = useState(0);
  const minMoves = Math.pow(2, numDisks) - 1;

  useEffect(() => {
    const t = [[], [], []];
    for (let i = numDisks; i >= 1; i--) t[0].push(i);
    setTowers(t);
    setSelected(null);
    setMoves(0);
  }, [level]);

  const clickTower = (i) => {
    if (selected === null) {
      if (towers[i].length > 0) setSelected(i);
    } else {
      if (selected === i) { setSelected(null); return; }
      const disk = towers[selected][towers[selected].length - 1];
      const targetTop = towers[i][towers[i].length - 1];
      if (targetTop === undefined || disk < targetTop) {
        const newTowers = towers.map(t => [...t]);
        newTowers[i].push(newTowers[selected].pop());
        setTowers(newTowers);
        setMoves(m => m + 1);
        setSelected(null);
        if (newTowers[2].length === numDisks) {
          setTimeout(() => onComplete(moves + 1, minMoves), 300);
        }
      } else {
        setSelected(i);
      }
    }
  };

  const maxDisk = numDisks;
  return (
    <div>
      <div style={{ fontSize: '12px', color: C.textMuted, textAlign: 'center', marginBottom: '10px' }}>
        Move all {numDisks} disks to the right tower. Never place a larger disk on a smaller one. Optimal: {minMoves} moves.
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '160px', marginBottom: '14px' }}>
        {towers.map((tower, i) => (
          <div key={i} onClick={() => clickTower(i)} style={{
            width: '30%', height: '100%', display: 'flex', flexDirection: 'column-reverse', alignItems: 'center',
            justifyContent: 'flex-start', cursor: 'pointer', position: 'relative', paddingBottom: '4px',
            borderBottom: `3px solid ${selected === i ? C.amber : C.line}`,
          }}>
            {tower.map((disk, j) => (
              <div key={j} style={{
                width: `${30 + (disk / maxDisk) * 60}%`, height: '16px', marginBottom: '3px',
                background: selected === i && j === tower.length - 1 ? C.amber : '#7B9FD9',
                borderRadius: '4px', opacity: selected === i && j === tower.length - 1 ? 1 : 0.85,
              }} />
            ))}
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', fontFamily: F.mono, fontSize: '13px', color: C.amber }}>Moves: {moves}</div>
    </div>
  );
}

function PlanningTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [key, setKey] = useState(0);
  const [result, setResult] = useState(null);

  const onComplete = (moves, minMoves) => {
    const efficiency = Math.round((minMoves / moves) * 100);
    addCognitiveResult('planning', level, Math.min(100, efficiency), { moves, minMoves });
    setResult({ moves, minMoves, efficiency: Math.min(100, efficiency) });
  };

  const playAgain = () => { setResult(null); setKey(k => k + 1); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Route} text="Tower of Hanoi — the classic forward-planning task. Solving it optimally requires thinking several moves ahead before you act." />
      <div style={cogCardStyle}>
        <CogHeader title="Multi-Step Planning" sub="Each added disk roughly doubles the moves needed — forcing you to plan further ahead rather than move-by-move." />
        <LevelBadgeRow level={level} onLevelChange={(l) => { setLevel(Math.max(1, Math.min(5, l))); setResult(null); setKey(k => k + 1); }} maxLevel={5} />

        {!result ? (
          <HanoiTrainer key={key} level={level} onComplete={onComplete} />
        ) : (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontFamily: F.mono, fontSize: '36px', fontWeight: 700, color: result.efficiency >= 80 ? C.sage : result.efficiency >= 50 ? C.amber : C.rust }}>{result.efficiency}%</div>
            <div style={{ fontSize: '11.5px', color: C.textMuted, marginBottom: '6px' }}>efficiency</div>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>{result.moves} moves used · optimal was {result.minMoves}</div>
            <button onClick={playAgain} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '10px 24px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <RotateCcw size={15} /> Try again
            </button>
          </div>
        )}
        <CogHistoryStrip progress={progress} gameKey="planning" labelFn={h => `Level ${h.level}: ${h.accuracy}% efficient`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PATTERN MATRICES — Raven's-style holistic abstract reasoning
// ─────────────────────────────────────────────────────────────
function generateMatrix(level, seed) {
  let s = seed;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const shapes = ['circle', 'square', 'triangle', 'diamond'];
  const colors = [C.amber, C.sage, '#7B9FD9', C.rust];

  const complexity = level;
  const grid = [];
  const baseShape = shapes[Math.floor(rand() * shapes.length)];
  const baseColor = colors[Math.floor(rand() * colors.length)];

  for (let row = 0; row < 3; row++) {
    const rowCells = [];
    for (let col = 0; col < 3; col++) {
      let shapeIdx = shapes.indexOf(baseShape);
      let colorIdx = colors.indexOf(baseColor);
      let count = 1;

      if (complexity >= 1) count = col + 1;
      if (complexity >= 2) shapeIdx = (shapes.indexOf(baseShape) + row) % shapes.length;
      if (complexity >= 3) colorIdx = (colors.indexOf(baseColor) + col) % colors.length;

      rowCells.push({ shape: shapes[((shapeIdx % shapes.length) + shapes.length) % shapes.length], color: colors[((colorIdx % colors.length) + colors.length) % colors.length], count });
    }
    grid.push(rowCells);
  }

  const answer = grid[2][2];
  const distractors = [];
  const usedKeys = new Set([JSON.stringify(answer)]);
  while (distractors.length < 3) {
    const d = {
      shape: shapes[Math.floor(rand() * shapes.length)],
      color: colors[Math.floor(rand() * colors.length)],
      count: Math.max(1, Math.min(3, answer.count + (Math.floor(rand() * 3) - 1))),
    };
    const key = JSON.stringify(d);
    if (!usedKeys.has(key)) { distractors.push(d); usedKeys.add(key); }
  }
  const options = [answer, ...distractors];
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  const correctIdx = options.findIndex(o => JSON.stringify(o) === JSON.stringify(answer));

  return { grid, options, correctIdx };
}

function ShapeIcon({ shape, color, size = 22 }) {
  const cx = size / 2, cy = size / 2, r = size / 2 - 3;
  if (shape === 'circle') return <circle cx={cx} cy={cy} r={r} fill={color} />;
  if (shape === 'square') return <rect x={3} y={3} width={size - 6} height={size - 6} rx={3} fill={color} />;
  if (shape === 'triangle') return <polygon points={`${cx},3 ${size - 3},${size - 3} 3,${size - 3}`} fill={color} />;
  if (shape === 'diamond') return <polygon points={`${cx},2 ${size - 2},${cy} ${cx},${size - 2} 2,${cy}`} fill={color} />;
  return null;
}

function MatrixCell({ cell, cellSize = 70 }) {
  if (!cell) return <div style={{ width: cellSize, height: cellSize, borderRadius: '8px', background: C.line }} />;
  const iconSize = 20;
  return (
    <div style={{ width: cellSize, height: cellSize, borderRadius: '8px', background: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', flexWrap: 'wrap', padding: '6px' }}>
      {Array.from({ length: cell.count }).map((_, i) => (
        <svg key={i} width={iconSize} height={iconSize} viewBox={`0 0 ${iconSize} ${iconSize}`}>
          <ShapeIcon shape={cell.shape} color={cell.color} size={iconSize} />
        </svg>
      ))}
    </div>
  );
}

function MatrixTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(0);
  const [checked, setChecked] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);

  const puzzle = useMemo(() => generateMatrix(level, Date.now() % 100000 + round * 53), [level, round]);

  const choose = (i) => {
    setSelectedIdx(i);
    setChecked(true);
    setSessionTotal(t => t + 1);
    if (i === puzzle.correctIdx) setSessionCorrect(c => c + 1);
  };

  const next = () => {
    const newTotal = sessionTotal;
    if (newTotal > 0 && newTotal % 5 === 0) {
      addCognitiveResult('matrices', level, Math.round((sessionCorrect / newTotal) * 100));
    }
    setRound(r => r + 1);
    setChecked(false);
    setSelectedIdx(null);
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Grid3x3} text="Holistic abstract reasoning — the skill behind Raven's Progressive Matrices. Spot the rule governing the whole grid, then find what completes it." />
      <div style={cogCardStyle}>
        <CogHeader title="Pattern Matrices" sub="Figure out the rule that governs shape, color, and count across the grid, then choose the missing piece." />
        <LevelBadgeRow level={level} onLevelChange={(l) => { setLevel(Math.max(1, Math.min(3, l))); setRound(r => r + 1); setChecked(false); setSelectedIdx(null); }} maxLevel={3} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 70px)', gap: '6px', justifyContent: 'center', marginBottom: '20px' }}>
          {puzzle.grid.map((row, r) => row.map((cell, c) => (
            <MatrixCell key={`${r}-${c}`} cell={(r === 2 && c === 2) ? null : cell} />
          )))}
        </div>

        <div style={{ fontSize: '11px', color: C.textMuted, textAlign: 'center', marginBottom: '10px' }}>Which option completes the bottom-right cell?</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
          {puzzle.options.map((opt, i) => {
            const isCorrect = i === puzzle.correctIdx;
            const isSelected = i === selectedIdx;
            let border = C.line, bg = C.ink;
            if (checked && isSelected) { border = isCorrect ? C.sage : C.rust; bg = isCorrect ? C.sageDim : C.rustDim; }
            else if (checked && isCorrect) { border = C.sage; bg = C.sageDim; }
            return (
              <button key={i} onClick={() => !checked && choose(i)} disabled={checked} style={{
                border: `1.5px solid ${border}`, background: bg, borderRadius: '8px', padding: '4px',
                cursor: checked ? 'default' : 'pointer', display: 'flex', justifyContent: 'center',
              }}>
                <MatrixCell cell={opt} cellSize={56} />
              </button>
            );
          })}
        </div>

        {checked && (
          <button onClick={next} style={{ ...btnStyle, width: '100%', marginTop: '14px', background: C.amber, color: C.ink, borderColor: C.amber }}>
            Next pattern <ChevronRight size={15} />
          </button>
        )}

        <div style={{ marginTop: '12px', fontSize: '11px', color: C.textMuted, textAlign: 'center' }}>
          This session: {sessionCorrect}/{sessionTotal} correct
        </div>
        <CogHistoryStrip progress={progress} gameKey="matrices" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// TASK SWITCHING — Stroop-style cognitive flexibility (the classic executive-function measure)
// Rules alternate unpredictably: sometimes match by WORD, sometimes by COLOR — forcing rapid rule updating
// ─────────────────────────────────────────────────────────────
const STROOP_COLORS = [
  { name: 'RED', hex: '#E15A5A' }, { name: 'BLUE', hex: '#5A8FE1' },
  { name: 'GREEN', hex: '#5AB87A' }, { name: 'YELLOW', hex: '#E1C15A' },
];

function TaskSwitchTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState('ready');
  const [trial, setTrial] = useState(null);
  const [trialNum, setTrialNum] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [reactionTimes, setReactionTimes] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const trialStartRef = useRef(null);
  const totalTrials = 15 + level * 3;

  const genTrial = () => {
    const word = STROOP_COLORS[Math.floor(Math.random() * STROOP_COLORS.length)];
    let ink = STROOP_COLORS[Math.floor(Math.random() * STROOP_COLORS.length)];
    // higher levels force more word/ink mismatches (harder inhibition)
    const mismatchChance = 0.4 + level * 0.1;
    if (Math.random() < mismatchChance && ink.name === word.name) {
      ink = STROOP_COLORS[(STROOP_COLORS.indexOf(ink) + 1) % STROOP_COLORS.length];
    }
    const rule = Math.random() < 0.5 ? 'word' : 'color'; // the rule that determines correct answer THIS trial
    return { word, ink, rule };
  };

  const start = () => {
    setTrialNum(0); setCorrectCount(0); setTotalCount(0); setReactionTimes([]);
    setPhase('running');
    const t = genTrial();
    setTrial(t);
    trialStartRef.current = Date.now();
  };

  const answer = (colorName) => {
    if (!trial) return;
    const rt = Date.now() - trialStartRef.current;
    const correctAnswer = trial.rule === 'word' ? trial.word.name : trial.ink.name;
    const isCorrect = colorName === correctAnswer;
    setTotalCount(c => c + 1);
    if (isCorrect) { setCorrectCount(c => c + 1); setReactionTimes(rts => [...rts, rt]); }
    setFeedback(isCorrect ? 'correct' : 'wrong');
    setTimeout(() => {
      setFeedback(null);
      const nextNum = trialNum + 1;
      if (nextNum >= totalTrials) {
        finish();
      } else {
        setTrialNum(nextNum);
        const t = genTrial();
        setTrial(t);
        trialStartRef.current = Date.now();
      }
    }, 250);
  };

  const finish = () => {
    setPhase('result');
  };

  const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const avgRt = reactionTimes.length ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : 0;

  useEffect(() => {
    if (phase === 'result') {
      addCognitiveResult('switching', level, accuracy, { avgRt });
    }
    // eslint-disable-next-line
  }, [phase]);

  const reset = () => { setPhase('ready'); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Shuffle} text="Cognitive flexibility — the rule changes every trial without warning. Read the instruction each time, don't go on autopilot." />
      <div style={cogCardStyle}>
        <CogHeader title="Task Switching (Stroop)" sub="Sometimes you match the WORD meaning, sometimes the INK color — watch the instruction at the top of each trial." />
        <LevelBadgeRow level={level} onLevelChange={setLevel} maxLevel={5} disabled={phase === 'running'} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>{totalTrials} trials · rule switches unpredictably</div>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start
            </button>
          </div>
        )}

        {phase === 'running' && trial && (
          <div>
            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
              <span style={{
                fontSize: '11px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '.05em',
                background: trial.rule === 'word' ? '#2A2450' : C.amberDim, color: trial.rule === 'word' ? '#9D8FE8' : C.amber,
              }}>
                Match the {trial.rule === 'word' ? 'WORD meaning' : 'INK color'}
              </span>
            </div>
            <div style={{
              textAlign: 'center', padding: '30px 0', background: feedback === 'correct' ? C.sageDim : feedback === 'wrong' ? C.rustDim : C.ink,
              borderRadius: '12px', marginBottom: '14px', transition: 'background .15s',
            }}>
              <div style={{ fontFamily: F.serif, fontSize: '42px', fontWeight: 700, color: trial.ink.hex }}>{trial.word.name}</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {STROOP_COLORS.map(c => (
                <button key={c.name} onClick={() => answer(c.name)} style={{
                  padding: '12px', borderRadius: '10px', border: `1.5px solid ${C.line}`, background: C.ink,
                  color: c.hex, fontWeight: 700, fontSize: '13px', cursor: 'pointer', fontFamily: F.sans,
                }}>{c.name}</button>
              ))}
            </div>
            <div style={{ textAlign: 'center', fontFamily: F.mono, fontSize: '11px', color: C.textMuted, marginTop: '10px' }}>
              trial {trialNum + 1} / {totalTrials}
            </div>
          </div>
        )}

        {phase === 'result' && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              <MetricCard label="Accuracy" value={`${accuracy}%`} sub="rule-switch accuracy" color={accuracy >= 80 ? C.sage : accuracy >= 50 ? C.amber : C.rust} />
              <MetricCard label="Avg reaction" value={`${avgRt}ms`} sub="on correct trials" color="#7B9FD9" />
            </div>
            <button onClick={reset} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '10px 24px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <RotateCcw size={15} /> Run again
            </button>
          </div>
        )}

        <CogHistoryStrip progress={progress} gameKey="switching" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
      <div style={{ marginTop: '14px', fontSize: '11.5px', color: C.textMuted, lineHeight: 1.6, background: C.inkSoft, borderRadius: '10px', padding: '12px' }}>
        <strong style={{ color: C.paper }}>What this actually trains:</strong> The Stroop task measures inhibitory control and cognitive flexibility — your ability to suppress an automatic response (reading the word) in favor of a less automatic one (naming the ink color), and to switch which rule applies from trial to trial. This is one of the most robust, replicated measures in cognitive psychology. It's a good proxy for how well you can redirect attention when instructions or priorities suddenly change — genuinely useful for real-world task switching, though it doesn't transfer into a general "smarter" outcome.
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PROCESSING SPEED — rapid symbol/pattern matching (digit-symbol substitution style)
// ─────────────────────────────────────────────────────────────
const PS_SYMBOLS = ['◆', '●', '▲', '■', '★', '✚', '◉', '▶'];

function ProcessingSpeedTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState('ready');
  const [key, setKey] = useState([]); // number -> symbol mapping
  const [current, setCurrent] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef(null);
  const numOptions = 3 + level; // more symbols in the key = harder lookup

  const buildKey = () => {
    const symbols = [...PS_SYMBOLS].sort(() => Math.random() - 0.5).slice(0, numOptions);
    return symbols.map((s, i) => ({ num: i + 1, symbol: s }));
  };

  const genTrial = (k) => {
    const target = k[Math.floor(Math.random() * k.length)];
    // build 4 answer options including the correct number
    const wrongNums = k.map(x => x.num).filter(n => n !== target.num);
    const opts = [target.num, ...wrongNums.sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
    return { symbol: target.symbol, correctNum: target.num, options: opts };
  };

  const start = () => {
    const k = buildKey();
    setKey(k);
    setCurrent(genTrial(k));
    setCorrectCount(0); setTotalCount(0);
    setTimeLeft(60);
    setPhase('running');
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); finish(); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  const answer = (num) => {
    setTotalCount(c => c + 1);
    if (num === current.correctNum) setCorrectCount(c => c + 1);
    setCurrent(genTrial(key));
  };

  const [finalScore, setFinalScore] = useState(null);
  const finish = () => {
    setPhase('result');
    setFinalScore({ correct: correctCountRef.current, total: totalCountRef.current });
  };
  const correctCountRef = useRef(0); const totalCountRef = useRef(0);
  useEffect(() => { correctCountRef.current = correctCount; }, [correctCount]);
  useEffect(() => { totalCountRef.current = totalCount; }, [totalCount]);
  useEffect(() => {
    if (phase === 'result' && finalScore) {
      const acc = finalScore.total > 0 ? Math.round((finalScore.correct / finalScore.total) * 100) : 0;
      addCognitiveResult('procspeed', level, acc, { itemsPerMin: finalScore.total });
    }
    // eslint-disable-next-line
  }, [phase, finalScore]);

  useEffect(() => () => clearInterval(timerRef.current), []);
  const reset = () => { setPhase('ready'); clearInterval(timerRef.current); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Zap} text="Digit-symbol substitution — one of the most-used processing speed measures in clinical neuropsychology. Pure speed, no reasoning needed." />
      <div style={cogCardStyle}>
        <CogHeader title="Processing Speed" sub="Memorize the key below, then match symbols to numbers as fast as possible for 60 seconds." />
        <LevelBadgeRow level={level} onLevelChange={setLevel} maxLevel={5} disabled={phase === 'running'} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>60 second sprint · {numOptions} symbols to track</div>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start 60s sprint
            </button>
          </div>
        )}

        {phase === 'running' && current && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontFamily: F.mono, fontSize: '13px', color: C.textMuted }}>{correctCount}/{totalCount} correct</span>
              <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: timeLeft <= 10 ? C.rust : C.amber }}>{timeLeft}s</span>
            </div>
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginBottom: '20px', flexWrap: 'wrap', background: C.ink, borderRadius: '10px', padding: '10px' }}>
              {key.map(k => (
                <div key={k.num} style={{ textAlign: 'center', padding: '4px 8px' }}>
                  <div style={{ fontSize: '20px', color: C.amber }}>{k.symbol}</div>
                  <div style={{ fontFamily: F.mono, fontSize: '11px', color: C.textMuted }}>{k.num}</div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', fontSize: '48px', marginBottom: '16px' }}>{current.symbol}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {current.options.map(n => (
                <button key={n} onClick={() => answer(n)} style={{ ...btnStyle, background: C.ink, color: C.paper, borderColor: C.line, fontFamily: F.mono, fontSize: '16px' }}>{n}</button>
              ))}
            </div>
          </div>
        )}

        {phase === 'result' && finalScore && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontFamily: F.mono, fontSize: '40px', fontWeight: 700, color: C.amber }}>{finalScore.total}</div>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '6px' }}>items completed in 60s</div>
            <div style={{ fontSize: '13px', color: C.sage, marginBottom: '16px' }}>{finalScore.correct} correct ({finalScore.total > 0 ? Math.round((finalScore.correct/finalScore.total)*100) : 0}% accuracy)</div>
            <button onClick={reset} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '10px 24px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <RotateCcw size={15} /> Run again
            </button>
          </div>
        )}

        <CogHistoryStrip progress={progress} gameKey="procspeed" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// VERBAL FLUENCY — rapid categorical word retrieval (distinct from vocabulary knowledge)
// ─────────────────────────────────────────────────────────────
const FLUENCY_CATEGORIES = [
  { name: 'Animals', sample: ['dog', 'cat', 'elephant', 'lion'] },
  { name: 'Countries', sample: ['France', 'Japan', 'Brazil', 'Kenya'] },
  { name: 'Fruits', sample: ['apple', 'mango', 'banana', 'kiwi'] },
  { name: 'Professions', sample: ['doctor', 'teacher', 'engineer', 'chef'] },
  { name: 'Things that are round', sample: ['ball', 'wheel', 'coin', 'orange'] },
  { name: 'Words starting with "S"', sample: ['sun', 'ship', 'silver', 'system'] },
  { name: 'Emotions', sample: ['joy', 'anger', 'fear', 'pride'] },
  { name: 'Modes of transport', sample: ['car', 'train', 'bicycle', 'ferry'] },
];

function VerbalFluencyTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState('ready');
  const [category, setCategory] = useState(null);
  const [input, setInput] = useState('');
  const [words, setWords] = useState([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const timerRef = useRef(null);
  const duration = 90 - level * 10; // higher levels = less time, forcing faster retrieval

  const start = () => {
    const cat = FLUENCY_CATEGORIES[Math.floor(Math.random() * FLUENCY_CATEGORIES.length)];
    setCategory(cat);
    setWords([]);
    setInput('');
    setTimeLeft(duration);
    setPhase('running');
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase('result'); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  const submitWord = () => {
    const w = input.trim().toLowerCase();
    if (w && !words.includes(w)) {
      setWords(ws => [...ws, w]);
    }
    setInput('');
  };

  useEffect(() => {
    if (phase === 'result') {
      // rough scoring: word count relative to a reasonable target scaled by time available
      const target = Math.max(5, Math.round(duration / 6));
      const accuracy = Math.min(100, Math.round((words.length / target) * 100));
      addCognitiveResult('fluency', level, accuracy, { wordCount: words.length, category: category?.name });
    }
    // eslint-disable-next-line
  }, [phase]);

  useEffect(() => () => clearInterval(timerRef.current), []);
  const reset = () => { setPhase('ready'); clearInterval(timerRef.current); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={MessageSquare} text="Verbal fluency tests rapid retrieval from long-term memory under time pressure — a different skill from knowing a word's definition." />
      <div style={cogCardStyle}>
        <CogHeader title="Verbal Fluency" sub="Name as many items in the category as you can before time runs out. No repeats, no pausing to think too long on one word." />
        <LevelBadgeRow level={level} onLevelChange={setLevel} maxLevel={5} disabled={phase === 'running'} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>{duration} seconds · category revealed at start</div>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start
            </button>
          </div>
        )}

        {phase === 'running' && category && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ fontFamily: F.serif, fontSize: '17px', fontWeight: 600, color: C.amber }}>{category.name}</span>
              <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: timeLeft <= 10 ? C.rust : C.paper }}>{timeLeft}s</span>
            </div>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && submitWord()}
              placeholder="Type a word, press Enter…"
              autoFocus
              style={{ width: '100%', padding: '12px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '14px', fontFamily: F.sans, marginBottom: '12px' }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', maxHeight: '120px', overflowY: 'auto' }}>
              {words.map((w, i) => (
                <span key={i} style={{ fontSize: '12px', background: C.sageDim, color: C.sage, padding: '4px 10px', borderRadius: '14px' }}>{w}</span>
              ))}
            </div>
            <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '10px', textAlign: 'center' }}>{words.length} words so far</div>
          </div>
        )}

        {phase === 'result' && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontFamily: F.mono, fontSize: '40px', fontWeight: 700, color: C.amber }}>{words.length}</div>
            <div style={{ fontSize: '11px', color: C.textMuted, marginBottom: '14px' }}>words for "{category?.name}"</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginBottom: '16px' }}>
              {words.map((w, i) => <span key={i} style={{ fontSize: '11px', background: C.ink, color: C.textMuted, padding: '3px 9px', borderRadius: '12px' }}>{w}</span>)}
            </div>
            <button onClick={reset} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '10px 24px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <RotateCcw size={15} /> Try another category
            </button>
          </div>
        )}

        <CogHistoryStrip progress={progress} gameKey="fluency" labelFn={h => `Level ${h.level}: ${h.wordCount || 0} words`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// NUMERICAL REASONING — mental math + number pattern sequences
// ─────────────────────────────────────────────────────────────
function genArithmetic(level) {
  const ops = level >= 3 ? ['+', '-', '×'] : ['+', '-'];
  const op = ops[Math.floor(Math.random() * ops.length)];
  const range = level * 10 + 10;
  let a = Math.floor(Math.random() * range) + 1;
  let b = Math.floor(Math.random() * range) + 1;
  if (op === '×') { a = Math.floor(Math.random() * (5 + level * 2)) + 2; b = Math.floor(Math.random() * (5 + level * 2)) + 2; }
  if (op === '-' && b > a) [a, b] = [b, a];
  let answer;
  if (op === '+') answer = a + b;
  else if (op === '-') answer = a - b;
  else answer = a * b;
  return { text: `${a} ${op} ${b}`, answer };
}

function genSequence(level) {
  const type = Math.floor(Math.random() * (level >= 2 ? 3 : 2));
  const start = Math.floor(Math.random() * 10) + 1;
  let seq = [], answer;
  if (type === 0) { // arithmetic sequence
    const step = Math.floor(Math.random() * (3 + level)) + 1;
    seq = Array.from({ length: 4 }, (_, i) => start + i * step);
    answer = start + 4 * step;
  } else if (type === 1) { // geometric sequence
    const ratio = 2 + Math.floor(Math.random() * 2);
    seq = Array.from({ length: 4 }, (_, i) => start * Math.pow(ratio, i));
    answer = start * Math.pow(ratio, 4);
  } else { // fibonacci-like
    seq = [start, start + Math.floor(Math.random()*3)+1];
    for (let i = 2; i < 4; i++) seq.push(seq[i-1] + seq[i-2]);
    answer = seq[3] + seq[2];
  }
  return { seq, answer };
}

function NumericalTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [mode, setMode] = useState('arithmetic'); // arithmetic | sequence
  const [phase, setPhase] = useState('ready');
  const [problem, setProblem] = useState(null);
  const [input, setInput] = useState('');
  const [checked, setChecked] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [rt, setRt] = useState(0);
  const startTimeRef = useRef(null);

  const genProblem = () => mode === 'arithmetic' ? genArithmetic(level) : genSequence(level);

  const start = () => {
    setProblem(genProblem());
    setInput(''); setChecked(false); setPhase('running');
    startTimeRef.current = Date.now();
  };

  const submit = () => {
    if (!input.trim()) return;
    const correct = Number(input) === problem.answer;
    setChecked(true);
    setSessionTotal(t => t + 1);
    setRt(Date.now() - startTimeRef.current);
    if (correct) setSessionCorrect(c => c + 1);
  };

  const next = () => {
    const newTotal = sessionTotal;
    if (newTotal > 0 && newTotal % 5 === 0) {
      addCognitiveResult('numerical', level, Math.round((sessionCorrect / newTotal) * 100));
    }
    start();
  };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Calculator} text="Numerical reasoning under time pressure — mental arithmetic and pattern extrapolation, both core components of fluid intelligence tests." />
      <div style={cogCardStyle}>
        <CogHeader title="Numerical Reasoning" sub="Solve as quickly and accurately as you can. Sequences require spotting the underlying rule before extrapolating." />
        <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
          <button onClick={() => { setMode('arithmetic'); setPhase('ready'); }} style={{ ...tabPillStyle, ...(mode === 'arithmetic' ? tabPillActive : {}) }}>Mental math</button>
          <button onClick={() => { setMode('sequence'); setPhase('ready'); }} style={{ ...tabPillStyle, ...(mode === 'sequence' ? tabPillActive : {}) }}>Number sequences</button>
        </div>
        <LevelBadgeRow level={level} onLevelChange={(l) => { setLevel(Math.max(1, Math.min(5, l))); setPhase('ready'); }} maxLevel={5} disabled={phase === 'running' && !checked} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start
            </button>
          </div>
        )}

        {phase === 'running' && problem && (
          <div>
            <div style={{ background: C.ink, borderRadius: '10px', padding: '20px', textAlign: 'center', marginBottom: '14px' }}>
              {mode === 'arithmetic' ? (
                <div style={{ fontFamily: F.mono, fontSize: '32px', fontWeight: 700, color: C.paper }}>{problem.text} = ?</div>
              ) : (
                <div style={{ fontFamily: F.mono, fontSize: '26px', fontWeight: 700, color: C.paper }}>
                  {problem.seq.join(',  ')},  ?
                </div>
              )}
            </div>
            {!checked ? (
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && submit()}
                  type="number"
                  placeholder="Your answer…"
                  autoFocus
                  style={{ flex: 1, padding: '12px', borderRadius: '10px', border: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontSize: '15px', fontFamily: F.mono, textAlign: 'center' }}
                />
                <button onClick={submit} style={{ ...btnStyle, width: 'auto', padding: '12px 20px', background: C.amber, color: C.ink, borderColor: C.amber }}>Check</button>
              </div>
            ) : (
              <div>
                <div style={{
                  padding: '14px', borderRadius: '10px', marginBottom: '12px', textAlign: 'center',
                  background: Number(input) === problem.answer ? C.sageDim : C.rustDim,
                  border: `1px solid ${Number(input) === problem.answer ? C.sage : C.rust}`,
                }}>
                  <div style={{ fontFamily: F.mono, fontSize: '20px', fontWeight: 700, color: Number(input) === problem.answer ? C.sage : C.rust }}>
                    {Number(input) === problem.answer ? 'Correct' : `Answer: ${problem.answer}`}
                  </div>
                  <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '4px' }}>{rt}ms</div>
                </div>
                <button onClick={next} style={{ ...btnStyle, width: '100%', background: C.amber, color: C.ink, borderColor: C.amber }}>
                  Next problem <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: '12px', fontSize: '11px', color: C.textMuted, textAlign: 'center' }}>
          This session: {sessionCorrect}/{sessionTotal} correct
        </div>
        <CogHistoryStrip progress={progress} gameKey="numerical" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// DIVIDED ATTENTION — genuine dual-task drill (track a moving target while doing rapid arithmetic)
// ─────────────────────────────────────────────────────────────
function DualTaskTrainer({ progress, addCognitiveResult }) {
  const [level, setLevel] = useState(1);
  const [phase, setPhase] = useState('ready');
  const [targetPos, setTargetPos] = useState(50);
  const [clicksOnTarget, setClicksOnTarget] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [mathProblem, setMathProblem] = useState(null);
  const [mathCorrect, setMathCorrect] = useState(0);
  const [mathTotal, setMathTotal] = useState(0);
  const [mathInput, setMathInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(45);
  const moveRef = useRef(null);
  const timerRef = useRef(null);
  const duration = 45;
  const targetSpeed = 800 - level * 100; // ms between target jumps — faster at higher levels

  const start = () => {
    setPhase('running');
    setClicksOnTarget(0); setTotalClicks(0); setMathCorrect(0); setMathTotal(0);
    setTimeLeft(duration);
    setMathProblem(genArithmetic(Math.min(level, 3)));
    setMathInput('');
    moveTarget();
    clearInterval(moveRef.current);
    moveRef.current = setInterval(moveTarget, targetSpeed);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { finish(); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  const moveTarget = () => setTargetPos(Math.floor(Math.random() * 80) + 10);

  const clickTarget = () => {
    setTotalClicks(c => c + 1);
    setClicksOnTarget(c => c + 1); // clicking the visible target box always counts as a hit while it's rendered there
  };

  const submitMath = () => {
    if (!mathInput.trim() || !mathProblem) return;
    setMathTotal(t => t + 1);
    if (Number(mathInput) === mathProblem.answer) setMathCorrect(c => c + 1);
    setMathProblem(genArithmetic(Math.min(level, 3)));
    setMathInput('');
  };

  const finish = () => {
    clearInterval(moveRef.current); clearInterval(timerRef.current);
    setPhase('result');
  };

  useEffect(() => {
    if (phase === 'result') {
      const trackScore = totalClicks > 0 ? 100 : 0; // simplified: full credit per registered click since target must be clicked to register
      const mathScore = mathTotal > 0 ? Math.round((mathCorrect / mathTotal) * 100) : 0;
      const combined = Math.round((trackScore * 0.5 + mathScore * 0.5));
      addCognitiveResult('dualtask', level, combined, { clicksOnTarget: totalClicks, mathCorrect, mathTotal });
    }
    // eslint-disable-next-line
  }, [phase]);

  useEffect(() => () => { clearInterval(moveRef.current); clearInterval(timerRef.current); }, []);
  const reset = () => { setPhase('ready'); clearInterval(moveRef.current); clearInterval(timerRef.current); };

  return (
    <div style={{ animation: 'fadeUp .3s ease' }}>
      <InfoChip icon={Split} text="True divided attention — click the moving target AND solve math problems simultaneously. This is genuinely harder than either task alone." />
      <div style={cogCardStyle}>
        <CogHeader title="Divided Attention" sub="Click the target box whenever it appears in a new spot, while also solving the math problems below as fast as you can." />
        <LevelBadgeRow level={level} onLevelChange={setLevel} maxLevel={5} disabled={phase === 'running'} />

        {phase === 'ready' && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '12px', color: C.textMuted, marginBottom: '16px' }}>{duration}s · target moves every {(targetSpeed/1000).toFixed(1)}s</div>
            <button onClick={start} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '12px 28px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <Play size={16} /> Start dual task
            </button>
          </div>
        )}

        {phase === 'running' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontFamily: F.mono, fontSize: '11px', color: C.textMuted }}>Target hits: {totalClicks}</span>
              <span style={{ fontFamily: F.mono, fontSize: '15px', fontWeight: 700, color: timeLeft <= 10 ? C.rust : C.amber }}>{timeLeft}s</span>
            </div>
            <div style={{ position: 'relative', height: '70px', background: C.ink, borderRadius: '10px', marginBottom: '14px', overflow: 'hidden' }}>
              <button onClick={clickTarget} style={{
                position: 'absolute', left: `${targetPos}%`, top: '50%', transform: 'translate(-50%, -50%)',
                width: '44px', height: '44px', borderRadius: '10px', background: C.amber, border: 'none', cursor: 'pointer',
                transition: 'left .15s ease',
              }} />
            </div>
            <div style={{ background: C.ink, borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '10.5px', color: C.textMuted, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '.05em' }}>Meanwhile, solve:</div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ fontFamily: F.mono, fontSize: '18px', color: C.paper, flexShrink: 0 }}>{mathProblem?.text} =</span>
                <input
                  value={mathInput}
                  onChange={e => setMathInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && submitMath()}
                  type="number"
                  style={{ flex: 1, padding: '8px', borderRadius: '8px', border: `1px solid ${C.line}`, background: C.inkSoft, color: C.paper, fontSize: '14px', fontFamily: F.mono }}
                />
                <button onClick={submitMath} style={{ ...btnStyle, width: 'auto', padding: '8px 14px', background: C.amber, color: C.ink, borderColor: C.amber, flexShrink: 0 }}>✓</button>
              </div>
              <div style={{ fontSize: '11px', color: C.textMuted, marginTop: '8px' }}>{mathCorrect}/{mathTotal} correct</div>
            </div>
          </div>
        )}

        {phase === 'result' && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              <MetricCard label="Target hits" value={totalClicks} sub="clicks registered" color={C.amber} />
              <MetricCard label="Math accuracy" value={`${mathTotal > 0 ? Math.round((mathCorrect/mathTotal)*100) : 0}%`} sub={`${mathCorrect}/${mathTotal} solved`} color={C.sage} />
            </div>
            <button onClick={reset} style={{ ...btnStyle, width: 'auto', margin: '0 auto', padding: '10px 24px', background: C.amber, color: C.ink, borderColor: C.amber }}>
              <RotateCcw size={15} /> Run again
            </button>
          </div>
        )}

        <CogHistoryStrip progress={progress} gameKey="dualtask" labelFn={h => `Level ${h.level}: ${h.accuracy}%`} />
      </div>
      <div style={{ marginTop: '14px', fontSize: '11.5px', color: C.textMuted, lineHeight: 1.6, background: C.inkSoft, borderRadius: '10px', padding: '12px' }}>
        <strong style={{ color: C.paper }}>What this actually trains:</strong> Divided attention — genuinely maintaining two active tasks at once — is a distinct executive function from either task alone. Research on true multitasking is sobering: humans don't parallel-process, we rapidly switch, and switching costs (time and errors) increase with task similarity and complexity. This drill won't make you "multitask better" in a general sense, but it does build tolerance for maintaining performance under divided load, which is a realistic and useful skill for busy environments.
      </div>
    </div>
  );
}
