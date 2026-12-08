export interface WwjdCategory {
  id: string;
  name: string;
}

export interface WwjdEntry {
  id: string;
  category: string;
  question: string;
  /** The answer in one or two sentences. */
  summary: string;
  /** The fuller answer, one paragraph per item. */
  body: string[];
  /** Gospel passages the answer rests on, shown in full beneath it. */
  refs: string[];
}

export const WWJD_CATEGORIES: WwjdCategory[] = [
  { id: "life", name: "Personal Struggles & Daily Life" },
  { id: "relationships", name: "Relationships & Social Interactions" },
  { id: "ethics", name: "Moral Dilemmas & Ethics" },
  { id: "compassion", name: "Compassion & Service" },
  { id: "faith", name: "Spiritual Growth & Faith" },
];

// A fixed set of answers, each drawn only from Matthew, Mark, Luke and John (KJV).
export const WWJD: WwjdEntry[] = [
  {
    id: "anxiety-and-depression",
    category: "life",
    question: "How would Jesus handle anxiety and depression?",
    summary:
      "He would come close rather than scold. He invites the weary to rest in him and tells the anxious that the Father knows what they need.",
    body: [
      "Jesus knew deep sorrow himself. In Gethsemane he said his soul was exceeding sorrowful, asked his friends to stay near, and prayed honestly that the cup might pass. He never treats distress as a failure of faith.",
      "He teaches us to bring one day's trouble at a time to the Father, and he healed through presence, touch and other people. Depression is also an illness: seeing a doctor or counsellor fits his own words that the sick need a physician.",
    ],
    refs: ["Matthew 11:28-30", "Matthew 6:31-34", "Matthew 26:36-39", "Mark 2:17"],
  },
  {
    id: "addiction-recovery",
    category: "life",
    question: "What would Jesus say about addiction recovery?",
    summary:
      "That you are not beyond reach. He came for the sick, he sets captives free, and he welcomes the one who turns back.",
    body: [
      "Jesus speaks of sin as a kind of slavery and of himself as the one who makes free indeed. He asked a man who had been ill for thirty-eight years whether he wanted to be made whole: recovery begins with wanting it, and then getting up, usually with help.",
      "The prodigal son came to himself and went home to a father who ran to meet him. A relapse is not the end; Peter fell badly and was restored. Jesus also tells us to cut off what makes us stumble, which means real distance from whatever feeds the addiction.",
    ],
    refs: ["John 8:34-36", "John 5:5-9", "Luke 15:17-24", "Matthew 5:29-30"],
  },
  {
    id: "career-decisions",
    category: "life",
    question: "How would Jesus approach career decisions?",
    summary:
      "Seek first the kingdom of God, then choose the work where you can serve faithfully with what you have been given.",
    body: [
      "Jesus was known as a carpenter and called fishermen and a tax collector, so ordinary work is honourable. His question is what the work does to your soul: there is no profit in gaining the whole world and losing yourself.",
      "The parable of the talents praises those who use what was entrusted to them instead of burying it out of fear. He advises counting the cost before building, and he himself prayed all night before a great decision.",
    ],
    refs: ["Matthew 6:33", "Mark 8:36", "Matthew 25:20-21", "Luke 14:28-30", "Luke 6:12-13"],
  },
  {
    id: "financial-difficulties",
    category: "life",
    question: "What would Jesus do about financial difficulties?",
    summary:
      "Trust the Father for daily bread, stay honest and faithful in small things, and refuse to let money become your master.",
    body: [
      "Jesus was poor; he said the Son of man had nowhere to lay his head. He does not promise riches. He promises that the Father who feeds the ravens knows what you need, and he noticed the widow whose two mites were all she had.",
      "He asks for faithfulness in little, and he lived from a shared purse and the help of others, so there is no shame in asking for help or in giving it.",
    ],
    refs: ["Luke 12:22-24", "Luke 16:10-13", "Mark 12:41-44", "Luke 9:58"],
  },
  {
    id: "loneliness",
    category: "life",
    question: "How would Jesus handle feelings of loneliness?",
    summary:
      "He knows loneliness from the inside and promises his presence, and he draws lonely people into a family.",
    body: [
      "Jesus was misunderstood by his own relatives and deserted by his friends, yet he said he was not alone because the Father was with him. His last promise in Matthew is to be with us always.",
      "He also makes a new household: whoever does the will of God is his brother, sister and mother. From the cross he gave his mother and his friend to each other. So seek out his people, and look for someone else who is alone.",
    ],
    refs: ["John 16:32", "Matthew 28:20", "Mark 3:33-35", "John 19:26-27"],
  },
  {
    id: "past-trauma",
    category: "life",
    question: "What would Jesus say about dealing with past trauma?",
    summary:
      "He does not hurry past wounds. He sees, he listens to the whole story, and he restores dignity; his own risen body still bore its scars.",
    body: [
      "When a woman who had suffered for twelve years touched him, Jesus stopped a whole crowd to hear all the truth from her and called her Daughter. He said he was sent to heal the brokenhearted and to set at liberty them that are bruised.",
      "He never blames the wounded: of the man born blind he said neither he nor his parents had sinned. The risen Jesus showed Thomas his wounds, so healing does not mean the past is erased. It can take time and the help of others.",
    ],
    refs: ["Mark 5:32-34", "Luke 4:18", "John 9:1-3", "John 20:26-27"],
  },
  {
    id: "work-life-balance",
    category: "life",
    question: "How would Jesus approach work-life balance?",
    summary:
      "He worked hard and rested without guilt. He withdrew to pray, told his tired disciples to come apart and rest, and said the sabbath was made for man.",
    body: [
      "His days were full of crowds, yet he rose early to pray alone, slept in the boat and sat at table with friends. When the disciples had no time even to eat, he took them away to a quiet place.",
      "To Martha, busy and anxious about much serving, he said that one thing is needful. Rest is a gift from God, and your worth does not rest on how much you get done.",
    ],
    refs: ["Mark 6:30-32", "Mark 1:35", "Luke 10:40-42", "Mark 2:27"],
  },
  {
    id: "boundaries-with-toxic-relatives",
    category: "life",
    question: "What would Jesus say about setting boundaries with toxic relatives?",
    summary:
      "Love and honour your family, but you need not be controlled or harmed by them. Jesus did both.",
    body: [
      "When his relatives came to take hold of him, saying he was beside himself, he did not go with them. When his brothers pressed him to act on their timing, he said no. When a crowd in his home town turned violent, he walked away.",
      "Yet he honoured his mother to the end. A boundary is not hatred: he tells us to bless and pray for those who treat us badly, and he also told his disciples that where they are not received they may leave and shake off the dust.",
    ],
    refs: ["Mark 3:20-21", "John 7:3-6", "Luke 4:28-30", "Matthew 10:14", "Luke 6:27-28"],
  },
  {
    id: "conflicts-in-marriage",
    category: "life",
    question: "How would Jesus handle conflicts in marriage?",
    summary:
      "Begin with your own fault, be reconciled quickly, forgive again and again, and remember that the two are one flesh.",
    body: [
      "Jesus tells us to take the beam out of our own eye before the mote out of another's, and to make peace before bringing a gift to the altar. He set no limit on forgiving, and he showed what love looks like by washing his disciples' feet.",
      "He holds husband and wife together as one flesh joined by God. Forgiving does not mean accepting violence: where someone is in danger, getting to safety and getting help comes first.",
    ],
    refs: ["Matthew 7:3-5", "Matthew 5:23-24", "Matthew 18:21-22", "Mark 10:6-9", "John 13:14-15"],
  },
  {
    id: "parenting-in-the-digital-age",
    category: "life",
    question: "What would Jesus say about parenting in the digital age?",
    summary:
      "The Gospels know nothing of screens, but Jesus is clear about children: welcome them, give them your attention, and guard what enters the eye and the heart.",
    body: [
      "He took children in his arms when the adults thought them an interruption, and he gave a grave warning against causing a little one to stumble.",
      "He calls the eye the light of the body: what we keep looking at fills us, parent and child alike. A father gives bread, not a stone, so be present, set limits out of love, and keep them yourself.",
    ],
    refs: ["Mark 10:13-16", "Matthew 18:5-6", "Matthew 6:22-23", "Matthew 7:9-11"],
  },

  {
    id: "difficult-family-relationship",
    category: "relationships",
    question: "How would Jesus handle a difficult family relationship?",
    summary:
      "With patience and truth: love them, pray for them, take the first step toward peace, and do not be surprised, because he had it too.",
    body: [
      "Jesus said a prophet is without honour among his own kin, and John records that his brothers did not believe in him.",
      "In the parable of the prodigal son the father goes out to both sons, the wasteful one and the resentful one. Keep the door open, speak honestly, and go on loving even when it is not returned.",
    ],
    refs: ["Mark 6:3-4", "John 7:5", "Luke 15:28-32", "Matthew 5:44-45"],
  },
  {
    id: "divorce-and-remarriage",
    category: "relationships",
    question: "What would Jesus say about divorce and remarriage?",
    summary:
      "Jesus holds marriage very high (what God has joined, let not man put asunder) and he meets divorced people with truth and mercy, not contempt.",
    body: [
      "Asked about divorce, he pointed back to creation. Moses allowed it, he said, because of the hardness of men's hearts. He calls remarriage after divorce adultery, and Matthew records an exception for unfaithfulness. Churches apply these words differently, so talk with your pastor about your own situation.",
      "Look also at how he treated people. He spoke plainly with the Samaritan woman who had had five husbands and offered her living water, and to the woman taken in adultery he said that he did not condemn her and that she should sin no more.",
    ],
    refs: ["Mark 10:6-12", "Matthew 19:8-9", "John 4:16-18", "John 8:10-11"],
  },
  {
    id: "new-girl-being-mocked",
    category: "relationships",
    question: "How would Jesus handle a new girl in school who is being mocked?",
    summary: "He would go and sit with her.",
    body: [
      "Again and again Jesus crossed over to the person the crowd looked down on. He called Zacchaeus by name and went to his house while everyone murmured. He says that what we do for the least of his brethren we do for him.",
      "So say hello, learn her name, sit with her at lunch, and do not laugh along. If it goes on, tell the others to stop and tell a teacher. Treat her as you would want to be treated on your first day.",
    ],
    refs: ["Luke 19:5-7", "Matthew 25:40", "Matthew 7:12"],
  },
  {
    id: "friends-dad-insults-christians",
    category: "relationships",
    question: "What would Jesus do when a friend's dad insults Christians?",
    summary: "Stay calm, do not insult back, and keep being kind to your friend and to his dad.",
    body: [
      "Jesus said this would happen and called those who are reviled for his sake blessed. When a village would not receive him, his disciples wanted to call down fire, and he rebuked them.",
      "Pray for the man, answer politely if you are asked a question, and let the way you live speak for you. Do not drop the friendship over it.",
    ],
    refs: ["Matthew 5:11-12", "Luke 9:52-56", "Matthew 5:44", "Matthew 5:16"],
  },
  {
    id: "classmate-stole-lunch-money",
    category: "relationships",
    question: "How would Jesus respond to a classmate who stole your lunch money and apologized?",
    summary: "Forgive him, and mean it.",
    body: [
      "Jesus says that if your brother wrongs you and repents, you forgive him, even seven times in a day. In the Lord's Prayer we ask to be forgiven as we forgive.",
      "Zacchaeus shows that being truly sorry includes giving back, so it is fair to accept the money. Forgiving does not mean pretending it never happened. It means not holding it against him and letting him start again.",
    ],
    refs: ["Luke 17:3-4", "Matthew 6:12", "Matthew 6:14-15", "Luke 19:8"],
  },
  {
    id: "elderly-neighbor-struggling",
    category: "relationships",
    question: "What would Jesus do for an elderly neighbor who is struggling?",
    summary: "He would stop, go to them, and do the practical thing that is needed.",
    body: [
      "The Good Samaritan saw the man, had compassion, went to him, bound up his wounds and paid for his care. Jesus went to Peter's sick mother-in-law and took her by the hand, and he criticised people who used religion as an excuse not to care for their ageing parents.",
      "So knock on the door and ask. Shop, drive, mend, or simply sit and listen. His word at the end of the parable is to go and do likewise.",
    ],
    refs: ["Luke 10:33-37", "Mark 1:30-31", "Mark 7:10-13", "Matthew 25:35-36"],
  },
  {
    id: "friend-bad-at-video-game",
    category: "relationships",
    question: "How would Jesus handle a friend who is bad at a video game you are playing?",
    summary:
      "Be patient, encourage them, help them get better, and care more about your friend than about winning.",
    body: [
      "The disciples were slow learners and often got things wrong. Jesus kept teaching them as they were able to bear it and did not swap them for better ones. He says that whoever wants to be great must be the servant.",
      "So do not mock. Share what you know, cheer the small wins, and now and then pick a game they are good at. Think how you would want to be treated when you are the weakest player.",
    ],
    refs: ["Mark 4:33-34", "Mark 10:43-45", "Luke 6:31", "Matthew 11:29"],
  },
  {
    id: "grandparents-visit",
    category: "relationships",
    question: "What would Jesus do when your grandparents visit but you want to play games?",
    summary: "Put the game down and give them your time.",
    body: [
      "Jesus upheld the commandment to honour father and mother, and as a boy he went home with his parents and was subject to them.",
      "When Mary left her tasks to sit and listen, he called it the good part. A game can be paused; a visit cannot. Sit with them, ask about their lives, or invite them to play something with you.",
    ],
    refs: ["Luke 2:51-52", "Mark 7:10", "Luke 10:38-39"],
  },
  {
    id: "friends-watching-horror-movie",
    category: "relationships",
    question:
      "How would Jesus respond to friends watching a horror movie you aren't allowed to see?",
    summary:
      "Keep your parents' rule even when nobody would find out, and say so plainly without looking down on your friends.",
    body: [
      "Jesus was subject to his parents, and he says that whoever is faithful in what is least is faithful also in much. Let your yes be yes and your no be no.",
      "You can say that you are not allowed and suggest something else, or go to another room or home. Do not lie about it afterwards, and do not judge your friends. He also reminds us that what the eye takes in fills the whole person.",
    ],
    refs: ["Luke 2:51", "Luke 16:10", "Matthew 5:37", "Matthew 6:22-23"],
  },
  {
    id: "sisters-friends-smoking",
    category: "relationships",
    question: "What would Jesus do if your sister's friends were smoking?",
    summary:
      "Do not join in, do not pretend you saw nothing, and care about your sister enough to talk to her.",
    body: [
      "Jesus sat with all kinds of people without copying them and without despising them. He says that if your brother does wrong you should speak to him alone first.",
      "So talk to your sister privately rather than lecturing her friends. If she is being drawn into something harmful, telling a parent is love, not betrayal: the good shepherd goes after the one sheep that is straying.",
    ],
    refs: ["Mark 2:16-17", "Matthew 18:15", "Matthew 18:12-14", "Matthew 7:1-2"],
  },
  {
    id: "what-jesus-said-about-being-gay",
    category: "relationships",
    question: "What did Jesus say about being Gay?",
    summary:
      "In the four Gospels Jesus says nothing directly about being gay. What he does say about marriage, and how he treated people, is what Christians draw on, and they do not all reach the same conclusion.",
    body: [
      "No saying of Jesus on the subject is recorded in Matthew, Mark, Luke or John. When he was asked about marriage he went back to creation: God made them male and female, and the two become one flesh. In the same conversation he said that not everyone is made for marriage. Many Christians, including the historic Lutheran teaching, conclude from this and from other parts of the Bible that marriage is between a man and a woman. Others believe the Gospels leave room to bless faithful same-sex relationships. It is honest to say that churches disagree.",
      "What is not in doubt is how he treated people. He ate with those the religious kept at a distance and was criticised for it. He gave the two great commandments, love of God and love of neighbour, as the measure of everything, and he warned against judging others. Nothing he said permits contempt or cruelty toward gay people.",
    ],
    refs: ["Mark 10:6-9", "Matthew 19:10-12", "Luke 15:1-2", "Matthew 22:37-40", "Matthew 7:1-2"],
  },
  {
    id: "does-jesus-accept-me-as-gay",
    category: "relationships",
    question: "Does Jesus accept me as gay?",
    summary:
      "Yes, Jesus receives you. He says that whoever comes to him he will in no wise cast out, and he puts no condition of that kind on coming.",
    body: [
      "God so loved the world that he gave his Son, and that includes you, as you are, today. Jesus says he came to seek and to save, not to condemn, and his invitation is to all who labour and are heavy laden. You do not have to become someone else before you may pray, read the Gospels, or belong among his people.",
      "He also calls everyone who comes to follow him: to take up the cross daily and let him shape the whole of life, relationships included. That call is the same for every disciple. What it means for a gay Christian is where churches differ, some holding that marriage is for a man and a woman, others blessing faithful same-sex partnerships. Work that out with him in prayer, with Scripture and with a pastor you trust. His welcome is not in question while you do.",
    ],
    refs: ["John 6:37", "John 3:16-17", "Matthew 11:28-30", "Luke 19:10", "Luke 9:23"],
  },

  {
    id: "genetic-engineering",
    category: "ethics",
    question: "What would Jesus say about genetic engineering?",
    summary:
      "The Gospels are silent on genetics. Jesus gives measures to judge it by: healing is good, every person is precious, and power must serve the weak.",
    body: [
      "Much of his ministry was healing the blind, the lame and lepers, and he never treated illness as something to accept when it could be relieved. Curing disease sits well with that.",
      "He also refused to rank people by strength or usefulness. The man born blind was not a mistake, and not a sparrow is forgotten before God. His questions would be: does this heal, or does it serve pride and profit? Does it treat anyone as worth less? Who is left out? Christians answer the details differently.",
    ],
    refs: ["Matthew 11:4-5", "John 9:1-3", "Matthew 10:29-31", "Luke 22:25-26"],
  },
  {
    id: "end-of-life-care",
    category: "ethics",
    question: "How would Jesus approach end-of-life care decisions?",
    summary:
      "Stay with the dying, relieve suffering, do not abandon anyone, and entrust life and death to the Father.",
    body: [
      "Jesus wept at the grave of Lazarus. Facing his own death he asked friends to watch with him, prayed that the cup might pass and then yielded to his Father's will, provided for his mother from the cross, and died saying that he commended his spirit into the Father's hands.",
      "He promises that death is not the end: he is the resurrection and the life and goes to prepare a place. The Gospels give no rule about particular treatments. Those decisions belong with doctors, family and a pastor, made in mercy and in hope.",
    ],
    refs: ["John 11:33-36", "Matthew 26:39", "Luke 23:46", "John 11:25-26", "John 14:1-3"],
  },
  {
    id: "corporate-ethics",
    category: "ethics",
    question: "What would Jesus do about corporate ethics and responsibility?",
    summary:
      "He would hold a business to the same law as a person: honest dealing, fair treatment of people, and no profit that costs your soul.",
    body: [
      "Jesus overturned the tables in the temple when trade had turned into robbery. When Zacchaeus met him, the change showed in the accounts: half given to the poor and fourfold restored to anyone he had cheated.",
      "He warns that a life does not consist in the abundance of possessions, and that to whom much is given, of him much shall be required. The more power a company has, the more it owes to those it affects.",
    ],
    refs: ["Mark 11:15-17", "Luke 19:8-9", "Luke 12:15", "Luke 12:48"],
  },
  {
    id: "whistleblowing",
    category: "ethics",
    question: "How would Jesus handle whistleblowing?",
    summary:
      "He would tell the truth: first to the person directly, then openly if that fails, and he would accept the cost.",
    body: [
      "Jesus gives an order to follow: speak to the person alone, then with witnesses, then to the wider community. He himself publicly named leaders who devoured widows' houses, knowing what it would bring.",
      "He says nothing is covered that shall not be revealed, and he told his disciples to be wise as serpents and harmless as doves. So check your motive (truth and the protection of those harmed, not revenge), count the cost, and act carefully.",
    ],
    refs: ["Matthew 18:15-17", "Mark 12:38-40", "Luke 12:2-3", "Matthew 10:16", "John 18:37"],
  },
  {
    id: "animal-rights-and-factory-farming",
    category: "ethics",
    question: "What would Jesus say about animal rights and factory farming?",
    summary:
      "Jesus did not speak about farming methods. He did say that God forgets not one sparrow, and he took it for granted that a decent person helps an animal in distress.",
    body: [
      "He ate fish and the Passover lamb, and he said people are of more value than many sparrows. That builds on the worth of animals; it does not deny it. God feeds the birds.",
      "Arguing about the sabbath, he assumed everyone would lift a sheep out of a pit and lead an ox to water. He contrasts the good shepherd with the hireling who cares only for his pay. Cruelty for the sake of cheapness fits badly with that. Christians differ about what follows in practice.",
    ],
    refs: ["Luke 12:6-7", "Matthew 6:26", "Matthew 12:11-12", "Luke 13:15", "John 10:11-13"],
  },
  {
    id: "bioethical-decisions",
    category: "ethics",
    question: "How would Jesus approach bioethical decisions?",
    summary:
      "He gives no rulebook but a compass: love of God and neighbour, special care for the weakest, mercy toward the person in front of you, and humility.",
    body: [
      "When healing on the sabbath he asked whether it is lawful to do good or to do evil, to save life or to kill. He quotes the prophet: God desires mercy and not sacrifice.",
      "Every person matters to the Father, the smallest most of all; it is not his will that one of these little ones should perish. Ask what you would want if you were the one with the least voice in the decision. Faithful Christians disagree on hard cases, so pray and seek counsel.",
    ],
    refs: ["Mark 3:4", "Matthew 9:13", "Matthew 18:14", "Matthew 22:37-40", "Luke 6:31"],
  },
  {
    id: "social-media-and-mental-health",
    category: "ethics",
    question: "What would Jesus say about social media's influence on mental health?",
    summary:
      "He would ask whose approval you are living for, and call you back to the secret place, to rest and to real neighbours.",
    body: [
      "Jesus warned against doing good in order to be seen by others, and asked how people can believe while they seek honour from one another. When Peter compared himself with another disciple, Jesus answered: what is that to thee? Follow thou me.",
      "He regularly left the crowds to rest. He also says we answer for every idle word, and that applies to what we post. If it is harming you, step away, pray, and see people face to face.",
    ],
    refs: ["Matthew 6:1", "John 5:44", "John 21:21-22", "Matthew 12:36-37", "Mark 6:31"],
  },
  {
    id: "political-polarization",
    category: "ethics",
    question: "How would Jesus address political polarization in modern society?",
    summary:
      "He refuses to be captured by any party, he commands love of enemies, and he puts God above Caesar.",
    body: [
      "Among the twelve were Matthew, who had collected taxes for Rome, and Simon called Zelotes: opposite ends of the politics of their day at one table. Asked a trap question about tribute, he gave neither side its slogan. When a crowd wanted to make him king by force, he withdrew.",
      "He says his kingdom is not of this world, blesses the peacemakers, and warns that a house divided cannot stand. That is not having no convictions. It is holding them without hatred.",
    ],
    refs: [
      "Luke 6:15",
      "Matthew 22:17-21",
      "John 6:15",
      "John 18:36",
      "Matthew 5:9",
      "Mark 3:24-25",
    ],
  },
  {
    id: "artificial-intelligence",
    category: "ethics",
    question: "What would Jesus say about artificial intelligence and its impact on society?",
    summary:
      "The Gospels say nothing about machines. Jesus would ask what it does to truth, to the poor and to our hearts.",
    body: [
      "A tree is known by its fruit, and tools are judged the same way. Truth matters to him: he calls himself the truth and says the truth makes free, so deception and fakery are never neutral.",
      "People are not replaceable. He says the labourer is worthy of his hire, which is a concern for those whose work is taken away. The rich fool had cleverness and bigger barns and was not rich toward God. No machine can love your neighbour for you.",
    ],
    refs: ["Matthew 7:16-18", "John 8:31-32", "John 14:6", "Luke 10:7", "Luke 12:18-21"],
  },
  {
    id: "global-wealth-inequality",
    category: "ethics",
    question: "How would Jesus approach the growing global wealth inequality?",
    summary: "He stands with the poor and gives urgent warnings to the rich.",
    body: [
      "He blesses the poor and pronounces woe on the rich who have already received their comfort. In the parable of the rich man and Lazarus, the rich man's sin is a beggar lying at his gate, unnoticed.",
      "He told a wealthy ruler to sell and give, and said it is hard for the rich to enter the kingdom. He names judgment, mercy and faith as the weightier matters and says no one can serve God and mammon. He offers no political programme, but he leaves no doubt about generosity and justice, starting at your own gate.",
    ],
    refs: ["Luke 6:20-25", "Luke 16:19-21", "Mark 10:21-25", "Matthew 23:23", "Matthew 6:24"],
  },

  {
    id: "humanitarian-crisis-in-gaza",
    category: "compassion",
    question: "What would Jesus do about the humanitarian crisis in Gaza?",
    summary:
      "He would weep with those who suffer, on every side, care for the people in front of him, and call for peace.",
    body: [
      "Jesus lived in this same land under military occupation. He wept over Jerusalem because it did not know the things that belong to its peace, and he refused the sword even in his own defence.",
      "He crossed the lines of his day, healing the daughter of a woman of Canaan, and he tells us to love our enemies. He counts the hungry, the sick, the stranger and the prisoner as himself, so Palestinian and Israeli are both our neighbours. The Gospels give no political settlement. They do give us work: pray, give to relief, speak up for civilians, and refuse to hate either people.",
    ],
    refs: [
      "Luke 19:41-42",
      "Matthew 26:51-52",
      "Matthew 15:25-28",
      "Matthew 5:43-45",
      "Matthew 25:35-36",
    ],
  },
  {
    id: "climate-change",
    category: "compassion",
    question: "How would Jesus address the climate change crisis?",
    summary:
      "Jesus did not speak about climate. He taught that we are stewards who must give account, and that love of neighbour includes those harmed by how we live.",
    body: [
      "He looked closely at creation: lilies, birds, seed, the signs of the sky. In his parables the servants manage what belongs to their lord and answer to him for it. After feeding the five thousand he had the fragments gathered so that nothing would be lost.",
      "He warns against greed, since life is more than possessions, and the poorest are usually harmed first. Christians differ about policies. Care for what God made and for the neighbour who suffers is not optional.",
    ],
    refs: ["Matthew 6:28-29", "Luke 12:42-44", "Luke 12:54-56", "John 6:12", "Luke 12:15"],
  },
  {
    id: "homeless-person-in-need",
    category: "compassion",
    question: "What would Jesus do if he saw a homeless person in need?",
    summary: "He would stop, speak to them as a person, and give what was needed.",
    body: [
      "Jesus had no home of his own. He says to give to the one who asks, and that when we take in a stranger we take in him.",
      "He gave more than coins. He stopped for blind Bartimaeus when the crowd told him to be quiet, and asked what he wanted. So stop, ask, listen, learn a name. He also tells us to invite to our table those who cannot repay us.",
    ],
    refs: ["Luke 9:58", "Matthew 5:42", "Mark 10:49-51", "Luke 14:13-14", "Matthew 25:37-40"],
  },
  {
    id: "boy-bullied-for-appearance",
    category: "compassion",
    question: "How would Jesus respond to a boy being bullied for his appearance?",
    summary: "He would stand next to him and tell him the truth about his worth.",
    body: [
      "Jesus touched lepers, people shunned for how they looked. He says not to judge by appearance, and that the very hairs of our head are numbered.",
      "When a crowd surrounded a woman with stones in their hands, he stood between them and made the accusers look at themselves. So stand with the boy, tell them to stop, get an adult, and be his friend afterwards. Jesus would want the bullies changed, not crushed.",
    ],
    refs: ["Mark 1:40-42", "John 7:24", "John 8:7", "Luke 12:7"],
  },
  {
    id: "friend-who-cannot-hear",
    category: "compassion",
    question: "What would Jesus do if a friend couldn't hear you while playing cards?",
    summary:
      "Be patient and make it easy for them: face them, speak clearly, repeat gladly, and never joke at their expense.",
    body: [
      "When a deaf man was brought to him, Jesus took him aside from the crowd, which spared him embarrassment, and used touch and signs the man could follow. He fits himself to the person.",
      "He wants the people who usually get left out brought in to the feast. So show the cards, use gestures, turn down the noise, and treat your friend as you would want to be treated.",
    ],
    refs: ["Mark 7:32-35", "Luke 14:21", "Luke 6:31"],
  },
  {
    id: "new-student-from-different-culture",
    category: "compassion",
    question: "How would Jesus treat a new student from a different culture?",
    summary:
      "He would welcome them as he welcomed foreigners: go first, be curious, share a table.",
    body: [
      "Jesus talked with a Samaritan woman when his people had no dealings with Samaritans. He praised a Roman centurion's faith, and when ten were healed he pointed out that the one who came back to give thanks was a stranger.",
      "He says that many shall come from the east and the west into the kingdom, and that welcoming a stranger is welcoming him. So learn to say their name properly, ask about their home, sit together, and stop the jokes.",
    ],
    refs: ["John 4:7-9", "Matthew 8:10-11", "Luke 17:15-18", "Matthew 25:35"],
  },
  {
    id: "valuable-item-in-parking-lot",
    category: "compassion",
    question: "What would Jesus do if you found a valuable item in the parking lot?",
    summary: "Try to get it back to its owner.",
    body: [
      "Do to others what you would want done to you. Jesus asks whether we are faithful in what belongs to another person. His parable of the lost coin describes the joy of finding what was lost, and you can give someone that joy.",
      "Nobody may be watching, but the Father sees in secret. Hand it in to the staff or the police and do not keep it. He tells us to lay up treasure in heaven.",
    ],
    refs: ["Matthew 7:12", "Luke 16:10-12", "Luke 15:8-9", "Matthew 6:19-21"],
  },
  {
    id: "extra-food-to-share",
    category: "compassion",
    question: "How would Jesus handle a situation where you have extra food to share?",
    summary: "Share it gladly and without making a show of it.",
    body: [
      "A boy's five barley loaves and two small fishes, handed over, fed a multitude with baskets left over. Jesus says: give, and it shall be given unto you, and I was an hungred, and ye gave me meat.",
      "He tells us to give so quietly that the left hand does not know what the right is doing, and to think first of those who cannot give anything back.",
    ],
    refs: ["John 6:9-13", "Luke 6:38", "Matthew 25:35", "Matthew 6:3-4"],
  },
  {
    id: "unfair-treatment-at-work",
    category: "compassion",
    question: "What would Jesus do if you saw someone being treated unfairly at work?",
    summary:
      "Do not look away. Stand with the person wronged and speak truthfully to those responsible.",
    body: [
      "In the synagogue Jesus noticed a man the others were using as a test case, was grieved at the hardness of their hearts, and acted. In the parable of the Good Samaritan the fault of the priest and the Levite was that they passed by.",
      "He says judgment and the love of God must not be left undone. So support your colleague, be a truthful witness, and raise it with the person concerned or with a manager, without hatred. It may cost you; he calls those who suffer for righteousness' sake blessed.",
    ],
    refs: ["Mark 3:3-5", "Luke 10:31-33", "Luke 11:42", "Matthew 5:10"],
  },
  {
    id: "lonely-neighbor",
    category: "compassion",
    question: "How would Jesus respond to a neighbor who is lonely?",
    summary: "He would go to them, and bring them to the table.",
    body: [
      "Jesus invited himself to the house of Zacchaeus. At Nain he noticed a widow in a funeral crowd and had compassion on her. Among the things he counts as done to himself is: I was sick, and ye visited me.",
      "A neighbour, he says, is the one who shows mercy. So knock, stay for a cup of tea, invite them to a meal, and come back.",
    ],
    refs: ["Luke 19:5-6", "Luke 7:12-13", "Matthew 25:36", "Luke 10:36-37"],
  },

  {
    id: "daily-spiritual-practice",
    category: "faith",
    question: "How would Jesus approach daily spiritual practice?",
    summary:
      "Simply and without show: daily prayer to the Father, the Scriptures, and worship with others.",
    body: [
      "He rose a great while before day to pray in a solitary place, and it was his custom to be in the synagogue on the sabbath. He knew the Scriptures well enough to answer temptation with them.",
      "He teaches us to pray in secret, without piling up words, and gives the Lord's Prayer, which asks for bread one day at a time. Following him is also daily: take up your cross each day. Luther's morning and evening prayers follow the same pattern.",
    ],
    refs: ["Mark 1:35", "Luke 4:16", "Matthew 6:6-8", "Matthew 6:9-13", "Luke 9:23"],
  },
  {
    id: "interfaith-dialogue",
    category: "faith",
    question: "What would Jesus say about interfaith dialogue?",
    summary: "Meet others with respect and real listening, and do not hide who he is.",
    body: [
      "With the Samaritan woman he asked for a drink, took her questions about worship seriously, and then told her plainly that he is the Messiah. He rebuked disciples who wanted to forbid an outsider, and those who wanted to call down fire on a village that refused him.",
      "He also says: I am the way, the truth, and the life: no man cometh unto the Father, but by me. So love, listen, learn, and bear honest witness, without contempt and without force.",
    ],
    refs: ["John 4:21-26", "Mark 9:38-40", "Luke 9:54-56", "John 14:6"],
  },
  {
    id: "doubts-about-faith",
    category: "faith",
    question: "How would Jesus handle doubts about faith?",
    summary: "He goes to meet the doubter. He does not drive them away.",
    body: [
      "For Thomas he came back a week later and offered exactly what Thomas had asked for. A father cried, Lord, I believe; help thou mine unbelief, and Jesus healed his son. When John the Baptist sent from prison to ask whether he was the one, Jesus answered with what could be seen and heard.",
      "When Peter began to sink, Jesus caught him first and asked his question afterwards. On the mountain some doubted, and he gave his commission to all of them. Bring your doubts to him in prayer, stay among his people, and keep reading the Gospels.",
    ],
    refs: ["John 20:27-29", "Mark 9:23-24", "Matthew 11:2-5", "Matthew 14:30-31", "Matthew 28:17"],
  },
  {
    id: "deepen-relationship-with-god",
    category: "faith",
    question: "What would Jesus do to deepen one's relationship with God?",
    summary: "Abide in him: pray as a child to a Father, keep his words, and love.",
    body: [
      "He describes himself as the vine and us as the branches, which bear fruit only by staying joined to him. Whoever loves him keeps his words, and the Father and the Son make their home with that person.",
      "He tells us to ask, seek and knock, and he gave his Supper to be received in remembrance of him. He calls knowing the only true God, and Jesus Christ whom he sent, eternal life.",
    ],
    refs: ["John 15:4-5", "John 14:23", "Matthew 7:7-8", "Luke 22:19-20", "John 17:3"],
  },
  {
    id: "bible-study",
    category: "faith",
    question: "How would Jesus approach Bible study?",
    summary:
      "As someone who expects to meet God there and to find Christ at the centre, and who then does what it says.",
    body: [
      "At twelve he was in the temple listening and asking questions. He answered the tempter with It is written. On the road to Emmaus he explained from all the Scriptures the things concerning himself.",
      "He warned the scholars that it is possible to search the Scriptures and still not come to him. Hearing must become doing, like a house built on rock. So read whole passages, ask what they show about Christ, pray, read with others, and obey.",
    ],
    refs: ["Luke 2:46-47", "Matthew 4:4", "Luke 24:25-27", "John 5:39-40", "Matthew 7:24-25"],
  },
  {
    id: "spiritual-purpose",
    category: "faith",
    question: "What would Jesus say about finding your spiritual purpose?",
    summary:
      "Your purpose is not hidden: love God, love your neighbour and follow him. Your particular calling grows out of that.",
    body: [
      "He names the two great commandments, and he called people with two words, Follow me, in the middle of their ordinary work. He says he has chosen his disciples to go and bring forth fruit, and calls them the light of the world.",
      "He also says that whoever loses his life for his sake will find it. Purpose is found by giving yourself, not by searching inside yourself. Begin with being faithful where you already are.",
    ],
    refs: ["Matthew 22:37-40", "Mark 1:16-18", "John 15:16", "Matthew 5:14-16", "Matthew 16:24-25"],
  },
  {
    id: "afraid-to-share-faith",
    category: "faith",
    question: "How would Jesus respond if you were afraid to share your faith?",
    summary: "He would say, Fear not, and promise that you will not be alone or without words.",
    body: [
      "He knows the fear. Peter denied him three times and was forgiven and sent out again. Jesus promises that the Spirit will give you what to say, and that he is with you always.",
      "Start simply. He told a healed man to go home to his friends and tell what the Lord had done for him, and Philip said only, Come and see. He does say that confessing him matters, and he says it right after reminding us that we are worth more than many sparrows.",
    ],
    refs: ["Matthew 10:19-20", "Matthew 10:31-32", "Mark 5:19", "John 1:45-46", "Matthew 28:19-20"],
  },
  {
    id: "tempted-to-lie",
    category: "faith",
    question: "What would Jesus do if you were tempted to lie to protect your image?",
    summary: "Tell the truth and let the image go.",
    body: [
      "Jesus says to let your word be yes or no. His hardest words were for people who kept up an appearance, like whited sepulchres that look beautiful outside. He says nothing is secret that shall not be made manifest.",
      "Peter lied to protect himself and wept bitterly, and Jesus restored him. A failure you own can be forgiven. An image kept up by lies has to be defended for ever. The truth, he says, shall make you free.",
    ],
    refs: ["Matthew 5:37", "Matthew 23:27-28", "Luke 8:17", "Luke 22:60-62", "John 8:31-32"],
  },
  {
    id: "disagreement-within-church-group",
    category: "faith",
    question: "How would Jesus handle a disagreement within a church group?",
    summary: "Go to the person, not around them. Try to be the servant, not the winner. Stay one.",
    body: [
      "When the disciples argued about who was greatest, he said that whoever wants to be first must be last of all and servant of all. He gives a way to handle wrongs: privately first, then with one or two others, then before the church.",
      "He promises to be present where two or three gather in his name, gives love for one another as the mark of his disciples, and prayed that they all may be one.",
    ],
    refs: [
      "Mark 9:33-35",
      "Matthew 18:15-17",
      "Matthew 18:19-20",
      "John 13:34-35",
      "John 17:20-21",
    ],
  },
  {
    id: "importance-of-forgiveness",
    category: "faith",
    question: "What would Jesus say about the importance of forgiveness?",
    summary:
      "It is central. We live by being forgiven, and we are to forgive as we have been forgiven.",
    body: [
      "In the prayer he taught, forgiveness is the one petition he comes back to explain. His parable of the unforgiving servant shows a man released from a huge debt who will not release a small one. He told a woman her sins were forgiven, and on the cross he prayed, Father, forgive them; for they know not what they do.",
      "He says his blood is shed for many for the remission of sins. Forgiving is not saying the wrong was right, and it does not require trusting someone who is unsafe. It is handing the debt over to God.",
    ],
    refs: ["Matthew 6:14-15", "Matthew 18:32-35", "Luke 7:47-48", "Luke 23:34", "Matthew 26:27-28"],
  },
];
