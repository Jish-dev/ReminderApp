export interface SyllabusSubject {
  id: string;
  part: string;
  titleMl: string;
  titleEn: string;
  marks: number;
  subtopics: string[];
}

export interface LegalSectionItem {
  section: string;
  title: string;
  category: string;
}

export interface LegalActModule {
  id: string;
  name: string;
  marks: number;
  sections: LegalSectionItem[];
}

export const EXAM_MARK_DISTRIBUTION: SyllabusSubject[] = [
  {
    id: 'history',
    part: 'I (1)',
    titleMl: 'ചരിത്രം',
    titleEn: 'History',
    marks: 5,
    subtopics: [
      'കേരളം: യൂറോപ്യൻമാരുടെ വരവ്, മാർത്താണ്ഡവർമ്മ മുതൽ ശ്രീചിത്തിരതിരുനാൾ വരെ, നവോത്ഥാന പ്രസ്ഥാനങ്ങൾ, ഐക്യകേരളം',
      'ഇന്ത്യ: ബ്രിട്ടീഷ് ആധിപത്യം, ഒന്നാം സ്വാതന്ത്ര്യസമരം, INC, ഗാന്ധിജി, സ്വാതന്ത്ര്യാനന്തര ഇന്ത്യ',
      'ലോകം: മഹത്തായ വിപ്ലവം, അമേരിക്കൻ, ഫ്രഞ്ച്, റഷ്യൻ, ചൈനീസ് വിപ്ലവങ്ങൾ, യു.എൻ',
    ],
  },
  {
    id: 'geography',
    part: 'I (2)',
    titleMl: 'ഭൂമിശാസ്ത്രം',
    titleEn: 'Geography',
    marks: 5,
    subtopics: [
      'അടിസ്ഥാന തത്വങ്ങൾ: ഭൂമിയുടെ ഘടന, അന്തരീക്ഷം, പാറകൾ, ഭൂപ്രതലരൂപങ്ങൾ, കാലാവസ്ഥ, ഋതുക്കൾ, മാപ്പുകൾ, ടോപ്പോഗ്രാഫിക് മാപ്പുകൾ, ചിഹ്നങ്ങൾ, വിദൂരസംവേദനം, GIS',
      'പരിസ്ഥിതി: വിവിധതരം മലിനീകരണം, മഹാസമുദ്രങ്ങൾ, സമുദ്രചലനങ്ങൾ, ഭൂഖണ്ഡങ്ങൾ, ലോകരാഷ്ട്രങ്ങളും അവയുടെ പ്രത്യേകതകളും',
      'ഇന്ത്യ: ഭൂപ്രകൃതി, സംസ്ഥാനങ്ങൾ, നദികൾ, കാലാവസ്ഥ, പ്രകൃതിസസ്യജാലം, കൃഷി, ധാതുക്കൾ, വ്യവസായം, റെയിൽ-റോഡ്-വായു-ജല ഗതാഗതം',
      'കേരളം: ജില്ലകൾ, ഭൂപ്രകൃതി, നദികൾ, കാലാവസ്ഥ, വന്യജീവി, കൃഷി, ഗവേഷണ സ്ഥാപനങ്ങൾ, ധാതുക്കൾ, വ്യവസായം, ഊർജ്ജസ്രോതസ്സുകൾ',
    ],
  },
  {
    id: 'economics',
    part: 'I (3)',
    titleMl: 'ധനതത്വശാസ്ത്രം',
    titleEn: 'Economics',
    marks: 5,
    subtopics: [
      'ഇന്ത്യൻ സമ്പദ്വ്യവസ്ഥ: സമ്പദ്വ്യവസ്ഥയുടെ മേഖലകൾ',
      'പഞ്ചവത്സര പദ്ധതികൾ, Planning Commission, നീതി ആയോഗ്',
      'നവസാമ്പത്തിക പരിഷ്കാരങ്ങൾ, ധനകാര്യ സ്ഥാപനങ്ങൾ',
      'കാർഷിക വിളകൾ, ധാതുക്കൾ, ഹരിതവിപ്ലവം',
    ],
  },
  {
    id: 'constitution',
    part: 'I (4)',
    titleMl: 'ഇന്ത്യൻ ഭരണഘടന',
    titleEn: 'Indian Constitution',
    marks: 8,
    subtopics: [
      'ഭരണഘടന നിർമ്മാണ സമിതി, ആമുഖം, പൗരത്വം, മൗലികാവകാശങ്ങൾ, നിർദ്ദേശക തത്വങ്ങൾ, മൗലിക കടമകൾ',
      'പ്രധാന ഭരണഘടനാ ഭേദഗതികൾ (42, 44, 52, 73, 74, 86, 91)',
      'പഞ്ചായത്തീരാജ്, ഭരണഘടനാ സ്ഥാപനങ്ങൾ, യൂണിയൻ-സ്റ്റേറ്റ്-കൺകറന്റ് ലിസ്റ്റുകൾ',
    ],
  },
  {
    id: 'kerala-admin',
    part: 'I (5)',
    titleMl: 'കേരളം - ഭരണവും ഭരണസംവിധാനങ്ങളും',
    titleEn: 'Kerala Governance & Systems',
    marks: 3,
    subtopics: [
      'കേരള സംസ്ഥാന സിവിൽ സർവീസ്, ഭരണഘടനാ സ്ഥാപനങ്ങൾ, വിവിധ കമ്മീഷനുകൾ',
      'സാമ്പത്തിക-വാണിജ്യ അടിസ്ഥാന വിവരങ്ങൾ, ദുരന്ത നിവാരണ അതോറിറ്റി',
      'തണ്ണീർത്തട സംരക്ഷണം, തൊഴിൽ-ജോലി പദ്ധതികൾ, ദേശീയ ഗ്രാമീനതൊഴിൽ പദ്ധതികൾ',
      'ഭൂപരിഷ്കരണം, സീറ്റ് നിയമനം, കടം ഇടപാടുകൾ, സാമൂഹ്യക്ഷേമം',
      'സ്ത്രീകൾ, കുട്ടികൾ, മുതിർന്ന പൗരന്മാർ എന്നിവരുടെ സംരക്ഷണം',
    ],
  },
  {
    id: 'biology',
    part: 'I (6)',
    titleMl: 'ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും',
    titleEn: 'Biology & Public Health',
    marks: 4,
    subtopics: [
      'മനുഷ്യശരീരത്തെക്കുറിച്ചുള്ള പൊതുവിജ്ഞാനം',
      'ജീവകങ്ങളും ധാതുക്കളും; അപര്യാപ്തത മൂലമുണ്ടാകുന്ന രോഗങ്ങൾ',
      'സാംക്രമിക രോഗങ്ങൾ, രോഗകാരികൾ',
      'ജീവിതശൈലി രോഗങ്ങൾ',
      'കേരളത്തിലെ ആരോഗ്യപരിപാലന പ്രവർത്തനങ്ങൾ',
      'അടിസ്ഥാന ആരോഗ്യവിജ്ഞാനം',
      'പരിസ്ഥിതി, പരിസ്ഥിതി പ്രശ്നങ്ങൾ',
    ],
  },
  {
    id: 'physics',
    part: 'I (7)',
    titleMl: 'ഭൗതികശാസ്ത്രം',
    titleEn: 'Physics',
    marks: 3,
    subtopics: [
      'യൂണിറ്റുകളും അളവുകളും, ന്യൂട്ടന്റെ ചലന നിയമങ്ങൾ, ISRO നേട്ടങ്ങൾ',
      'പ്രകാശം (r=2f, EM സ്പെക്ട്രം), ശബ്ദം, ബലം, ആർക്കമിഡീസ് തത്വം, പാസ്ക്കൽ നിയമം, ഗുരുത്വാകർഷണം, താപം, പ്രവൃത്തി-ഊർജ്ജം-പവർ',
    ],
  },
  {
    id: 'chemistry',
    part: 'I (8)',
    titleMl: 'രസതന്ത്രം',
    titleEn: 'Chemistry',
    marks: 3,
    subtopics: [
      'ആറ്റം, തന്മാത്ര, വാതക നിയമങ്ങൾ, അക്വാറീജിയ, ആവർത്തനപട്ടിക',
      'ലോഹങ്ങളും അലോഹങ്ങളും, ലോഹസങ്കരങ്ങൾ, ആസിഡ്-ആൽക്കലി, pH മൂല്യം, ആൽക്കലോയിഡുകൾ',
    ],
  },
  {
    id: 'art-sports',
    part: 'I (9)',
    titleMl: 'കല, കായികം, സാഹിത്യം, സംസ്കാരം',
    titleEn: 'Arts, Sports, Literature & Culture',
    marks: 4,
    subtopics: [
      'കേരളത്തിലെ ദൃശ്യ-ശ്രാവ്യകലകൾ, പ്രശസ്ത കലാകാരന്മാർ',
      'കായികം: ഒളിമ്പിക്സ്, ഏഷ്യൻ/കോമൺവെൽത്ത്/ദേശീയ ഗയിംസ്, അവാർഡുകൾ, ട്രോഫികൾ',
      'സാഹിത്യം: മലയാള പ്രസ്ഥാനങ്ങൾ, തൂലികാനാമങ്ങൾ, ജ്ഞാനപീഠം ജേതാക്കൾ, മലയാള സിനിമ',
      'സംസ്കാരം: ആഘോഷങ്ങൾ, ഉത്സവങ്ങൾ, സാംസ്കാരിക നായകർ',
    ],
  },
  {
    id: 'current-affairs',
    part: 'II',
    titleMl: 'ആനുകാലിക വിഷയങ്ങൾ',
    titleEn: 'Current Affairs',
    marks: 10,
    subtopics: ['ദേശീയ, അന്തർദേശീയ, കേരള ആനുകാലിക സംഭവങ്ങൾ'],
  },
  {
    id: 'maths-reasoning',
    part: 'III',
    titleMl: 'ലഘുഗണിതവും മാനസിക ശേഷിയും',
    titleEn: 'Maths & Mental Ability',
    marks: 10,
    subtopics: [
      'ലഘുഗണിതം (5 മാർക്ക്): Numbers & Basic Operations, Fractions & Decimals, Percentage, Profit & Loss, SI/CI, Ratio & Proportion, Time & Distance, Time & Work, Average, Laws of Exponents, Mensuration, Progressions',
      'മാനസിക ശേഷി (5 മാർക്ക്): Number/Letter Series, Mathematical Signs, Syllogism, Word/Alphabet/Number Analogy, Odd Man Out, Number Problems, Coding-Decoding, Family Relations, Direction, Clock, Calendar, Clerical Ability',
    ],
  },
  {
    id: 'english',
    part: 'IV',
    titleMl: 'General English',
    titleEn: 'General English',
    marks: 10,
    subtopics: [
      'Grammar (5 Marks): Sentence types, Parts of Speech, Subject-Verb Agreement, Articles, Primary & Modal Auxiliaries, Question Tags, Infinitives & Gerunds, Tenses, Conditional Sentences, Prepositions, Correlatives, Direct/Indirect Speech, Active/Passive Voice, Sentence Correction, Degrees of Comparison',
      'Vocabulary (5 Marks): Singular/Plural, Gender, Collective Nouns, Prefix/Suffix, Compound Words, Synonyms, Antonyms, Phrasal Verbs, Foreign Words & Phrases, Confused Words, Spelling, Idioms, One Word Substitutes, Common Abbreviations',
    ],
  },
  {
    id: 'malayalam',
    part: 'V',
    titleMl: 'പ്രാദേശിക ഭാഷ (മലയാളം / കന്നഡ / തമിഴ്)',
    titleEn: 'Regional Language',
    marks: 10,
    subtopics: [
      'പദശുദ്ധി, വാക്യശുദ്ധി, പരിഭാഷ, ഒറ്റപ്പദം, പര്യായം, വിപരീതപദം, ശൈലികൾ-പഴഞ്ചൊല്ലുകൾ',
      'സമാനപദം, ചേർത്തെഴുതുക, ലിംഗം, വചനം, പിരിച്ചെഴുതൽ, ഘടകപദം',
    ],
  },
  {
    id: 'special-topics',
    part: 'VI',
    titleMl: 'Special Topics (ജോലി സ്വഭാവവുമായി ബന്ധപ്പെട്ടവ)',
    titleEn: 'Special Topics (Law & Police)',
    marks: 20,
    subtopics: [
      'Part I: BNS 2023 (4 Marks)',
      'Part II: BNSS 2023 (3 Marks)',
      'Part III: BSA 2023 (2 Marks)',
      'Part IV: Kerala Police Act 2011 (3 Marks), NDPS Act 1985 (2 Marks), POCSO Act 2012 (2 Marks), IT Act 2000 (2 Marks), RTI Act 2005 (2 Marks)',
    ],
  },
];

export const SPECIAL_TOPICS_ACTS: LegalActModule[] = [
  {
    id: 'bns-2023',
    name: 'The Bharatiya Nyaya Sanhita, 2023 (BNS)',
    marks: 4,
    sections: [
      { category: 'Definitions', section: '2(3), 2(4), 2(8), 2(13), 2(14), 2(28), 3(5)', title: 'Child, Counterfeit, Document, Harbour, Injury, Public servant, Common intention' },
      { category: 'Punishments', section: '4 & 11', title: 'Punishments' },
      { category: 'General Exceptions', section: '14–44', title: 'Mistake of fact, Judicial acts, Accident, Necessity, Infancy, Insanity, Intoxication, Consent, Trifles, Private defence' },
      { category: 'Offences Against Woman & Child', section: '63–66', title: 'Rape' },
      { category: 'Offences Against Woman & Child', section: '67–72', title: 'Separation intercourse, Authority, Deceitful means, Gang rape, Repeat offences, Disclosure of identity' },
      { category: 'Offences Against Woman & Child', section: '74–79', title: 'Outraging modesty, Sexual harassment, Disrobing, Voyeurism, Stalking, Insult to modesty' },
      { category: 'Offences Against Woman & Child', section: '80–87', title: 'Dowry death, Mock marriage, Bigamy, Fraudulent ceremony, Enticing, Cruelty (85 & 86), Kidnapping to compel marriage' },
      { category: 'Offences Against Woman & Child', section: '88–99', title: 'Miscarriage, Abandonment of child (93), Disposal of dead body (94), Hiring/Procuration/Kidnapping/Selling child' },
      { category: 'Human Body', section: '100–113', title: 'Culpable homicide, Murder, Mob lynching (103(2)), Negligence (106), Organized crime (111), Petty crime (112), Terrorist acts (113)' },
      { category: 'Human Body', section: '114–146', title: 'Hurt, Grievous hurt, Acid attack (124), Wrongful restraint (126), Confinement (127), Kidnapping (137), Abduction (138), Trafficking (143)' },
      { category: 'Public Tranquillity', section: '189–197', title: 'Unlawful assembly (189), Rioting (191), Affray (194), Promoting enmity (196), National integration (197)' },
      { category: 'Public Servants', section: '198–205', title: 'Disobeying law, Non-treatment of victim (200), Personating public servant (204), Fraudulent garb (205)' },
      { category: 'Property', section: '303–330', title: 'Theft (303), Snatching (304), Extortion (308), Robbery (309), Dacoity (310), Criminal breach of trust (316), Cheating (318), Trespass (329–330)' },
    ],
  },
  {
    id: 'bnss-2023',
    name: 'The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',
    marks: 3,
    sections: [
      { category: 'Definitions', section: '2(a)–2(z)', title: 'Audio-video electronic means, Bailable/Non-bailable, Cognizable, Complaint, Inquiry, Investigation, Summons/Warrant case' },
      { category: 'Police Powers & Aid', section: '30–34', title: 'Superior officers powers, Public assistance, Duty to report offences' },
      { category: 'Arrest of Persons', section: '35–61', title: 'Arrest without warrant (35), Procedure (36), Advocate right (38), No unnecessary restraint (46), Grounds of arrest (47), 24-hour rule (58)' },
      { category: 'Summons & Warrant', section: '63–82', title: 'Form & service of summons (63–70), Warrant form, execution & outside jurisdiction (72–82)' },
      { category: 'Search & Seizure', section: '96–110', title: 'Search warrants, Audio-video recording of search & seizure (105), Seizure of property (106)' },
      { category: 'Public Order & Prevention', section: '148–151, 168–172', title: 'Dispersal of assembly, Preventive arrest (170), Lawful directions of police (172)' },
      { category: 'Investigation & FIR', section: '173–196', title: 'Cognizable info/FIR (173), Non-cognizable (174), Witnesses (179–180), Confessions (183), Case diary (192), Final report (193), Inquest (194–196)' },
    ],
  },
  {
    id: 'bsa-2023',
    name: 'The Bharatiya Sakshya Adhiniyam, 2023 (BSA)',
    marks: 2,
    sections: [
      { category: 'Definitions', section: '2(d)–2(k)', title: 'Document, Evidence, Fact, Facts in issue, Relevant' },
      { category: 'Confession', section: '22–24', title: 'Inducement/threat (22), Confession to police officer (23), Co-accused (24)' },
      { category: 'Witness Statements', section: '26–32', title: 'Dying declaration/person dead or missing (26), Public records (29), Maps/charts (30), Law-books (32)' },
      { category: 'Expert Opinions', section: '39–45', title: 'Opinions of experts (39), Handwriting/signature (41), Custom/right (42), Relationship (44)' },
    ],
  },
  {
    id: 'kpa-2011',
    name: 'Kerala Police Act, 2011',
    marks: 3,
    sections: [
      { category: 'Core Duties', section: '1, 3, 4, 7, 8, 14, 21', title: 'Duties, functions, right to efficient service, public rights at stations, special wings' },
      { category: 'Conduct & Powers', section: '29, 31, 33, 37–39, 57, 61, 64, 69, 77, 98', title: 'Behaviour, confidentiality, audio/video records, missing persons (57), traffic (61), community policing (64), noise nuisance (77)' },
      { category: 'Penalties', section: '117–120', title: 'Interfering with police (117), Grave disorder (118), Atrocities against women (119), Nuisance (120)' },
    ],
  },
  {
    id: 'other-acts',
    name: 'NDPS (1985), POCSO (2012), IT Act & RTI (2005)',
    marks: 8,
    sections: [
      { category: 'NDPS Act, 1985 (2M)', section: '25, 27, 28, 31A, 37, 68F', title: 'Premises use, consumption, attempt, repeat death penalty, cognizable/non-bailable, property seizure' },
      { category: 'POCSO Act, 2012 (2M)', section: '1, 3–4, 7–8, 11–12, 16, 22–23', title: 'Penetrative sexual assault, sexual assault, harassment, abetment, false complaint, media procedure' },
      { category: 'IT Act (2M)', section: '43, 43A, 65–66F, 67–67B, 72, 77B, 78', title: 'Damage, data protection, identity theft (66C), cyber terrorism (66F), obscene material (67), privacy (72)' },
      { category: 'RTI Act, 2005 (2M)', section: '2(f), 8, 9, 11', title: 'Information definition, exemptions, grounds for rejection, third-party information' },
    ],
  },
];
