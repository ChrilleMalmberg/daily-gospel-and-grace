export interface Moment {
  id: string;
  name: string;
  blurb: string;
}

export interface Prayer {
  id: string;
  moment: string;
  title: string;
  text: string[];
  source: string;
  /** A passage to read alongside the prayer. */
  ref?: string;
}

export const MOMENTS: Moment[] = [
  { id: "morning", name: "Morning", blurb: "On rising, before the day begins." },
  { id: "evening", name: "Evening", blurb: "Before sleep, laying the day down." },
  { id: "table", name: "At table", blurb: "Before and after a meal." },
  { id: "daily", name: "Every day", blurb: "The prayer our Lord taught, and the faith confessed." },
  { id: "trouble", name: "In trouble", blurb: "Anxiety, illness, grief and temptation." },
  { id: "forgiveness", name: "Forgiveness", blurb: "Confessing sin and resting in grace." },
  { id: "thanks", name: "Thanksgiving", blurb: "Giving thanks for what God has given." },
  { id: "others", name: "For others", blurb: "Family, the sick, the church and the world." },
  { id: "work", name: "Work and travel", blurb: "Before labour, study and a journey." },
];

const LUTHER = "Martin Luther, Small Catechism (1529)";
const OWN = "Written for My Faith";

export const PRAYERS: Prayer[] = [
  {
    id: "luther-morning",
    moment: "morning",
    title: "Luther\u2019s Morning Prayer",
    text: [
      "I thank Thee, my heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast kept me this night from all harm and danger; and I pray Thee that Thou wouldst keep me this day also from sin and every evil, that all my doings and life may please Thee.",
      "For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the wicked foe may have no power over me. Amen.",
    ],
    source: LUTHER,
    ref: "Psalms 5:3",
  },
  {
    id: "morning-offering",
    moment: "morning",
    title: "For the day ahead",
    text: [
      "Lord God, Thou hast brought me to the beginning of this day. Go before me in all that I must do; give me a quiet mind, honest hands and a ready heart, that I may serve my neighbour and glorify Thy name; through Jesus Christ, my Lord. Amen.",
    ],
    source: OWN,
    ref: "Lamentations 3:22-23",
  },
  {
    id: "luther-evening",
    moment: "evening",
    title: "Luther\u2019s Evening Prayer",
    text: [
      "I thank Thee, my heavenly Father, through Jesus Christ, Thy dear Son, that Thou hast graciously kept me this day; and I pray Thee that Thou wouldst forgive me all my sins where I have done wrong, and graciously keep me this night.",
      "For into Thy hands I commend myself, my body and soul, and all things. Let Thy holy angel be with me, that the wicked foe may have no power over me. Amen.",
    ],
    source: LUTHER,
    ref: "Psalms 4:8",
  },
  {
    id: "evening-rest",
    moment: "evening",
    title: "For a restless night",
    text: [
      "Lord Jesus Christ, Thou didst sleep in the storm and wake to still it. Quiet the thoughts that keep me from rest; take from me the cares of this day, and let me lie down in peace, for Thou only makest me dwell in safety. Amen.",
    ],
    source: OWN,
    ref: "Mark 4:35-41",
  },
  {
    id: "table-before",
    moment: "table",
    title: "Asking a blessing",
    text: [
      "The eyes of all wait upon Thee, O Lord; and Thou givest them their meat in due season. Thou openest Thine hand, and satisfiest the desire of every living thing.",
      "Lord God, heavenly Father, bless us and these Thy gifts which we receive from Thy bountiful goodness, through Jesus Christ, our Lord. Amen.",
    ],
    source: LUTHER,
    ref: "Psalms 145:15-16",
  },
  {
    id: "table-after",
    moment: "table",
    title: "Returning thanks",
    text: [
      "O give thanks unto the Lord, for He is good; for His mercy endureth for ever.",
      "We thank Thee, Lord God, heavenly Father, through Jesus Christ, our Lord, for all Thy benefits, who livest and reignest for ever and ever. Amen.",
    ],
    source: LUTHER,
    ref: "Psalms 136:1",
  },
  {
    id: "lords-prayer",
    moment: "daily",
    title: "The Lord\u2019s Prayer",
    text: [
      "Our Father which art in heaven, Hallowed be thy name. Thy kingdom come. Thy will be done in earth, as it is in heaven.",
      "Give us this day our daily bread. And forgive us our debts, as we forgive our debtors. And lead us not into temptation, but deliver us from evil:",
      "For thine is the kingdom, and the power, and the glory, for ever. Amen.",
    ],
    source: "Matthew 6:9\u201313, King James Version",
    ref: "Matthew 6:5-15",
  },
  {
    id: "apostles-creed",
    moment: "daily",
    title: "The Apostles\u2019 Creed",
    text: [
      "I believe in God the Father Almighty, Maker of heaven and earth.",
      "And in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Ghost, born of the Virgin Mary; suffered under Pontius Pilate, was crucified, dead, and buried; He descended into hell; the third day He rose again from the dead; He ascended into heaven, and sitteth on the right hand of God the Father Almighty; from thence He shall come to judge the quick and the dead.",
      "I believe in the Holy Ghost; the holy Christian Church, the communion of saints; the forgiveness of sins; the resurrection of the body; and the life everlasting. Amen.",
    ],
    source: "Traditional, as in Luther\u2019s Small Catechism",
  },
  {
    id: "before-scripture",
    moment: "daily",
    title: "Before reading Scripture",
    text: [
      "Blessed Lord, who hast caused all holy Scriptures to be written for our learning: open mine eyes, that I may behold wondrous things out of Thy law; and grant that what I read I may believe, and what I believe I may live; through Jesus Christ, the Word made flesh. Amen.",
    ],
    source: OWN,
    ref: "Psalms 119:18",
  },
  {
    id: "anxiety",
    moment: "trouble",
    title: "When anxious",
    text: [
      "Heavenly Father, Thou knowest what I need before I ask. My heart is troubled and my thoughts run ahead of me. Teach me to cast all my care upon Thee, for Thou carest for me; and let Thy peace, which passeth all understanding, keep my heart and mind through Christ Jesus. Amen.",
    ],
    source: OWN,
    ref: "Philippians 4:6-7",
  },
  {
    id: "illness",
    moment: "trouble",
    title: "In illness",
    text: [
      "Lord Jesus, Thou didst lay Thy hands on the sick and heal them. Look in mercy on my weakness. Give skill to those who care for me, patience while I wait, and healing according to Thy good and gracious will. And whether I am made well soon or late, keep me in the faith that I am Thine. Amen.",
    ],
    source: OWN,
    ref: "Psalms 103:1-2",
  },
  {
    id: "grief",
    moment: "trouble",
    title: "In grief",
    text: [
      "O God of all comfort, Thy Son wept at the grave of His friend. Be near to me in my sorrow. Hold the one I have lost in Thy keeping, and hold me also; and lift mine eyes to the day when Thou shalt wipe away all tears, and death shall be no more; through Jesus Christ, the resurrection and the life. Amen.",
    ],
    source: OWN,
    ref: "John 11:25-26",
  },
  {
    id: "temptation",
    moment: "trouble",
    title: "In temptation",
    text: [
      "Lord Jesus Christ, Thou wast tempted in all points like as we are, yet without sin. I am weak and the trial is strong. Make a way to escape, that I may be able to bear it; put Thy Word in my mouth, and keep me from falling. Amen.",
    ],
    source: OWN,
    ref: "1 Corinthians 10:13",
  },
  {
    id: "confession",
    moment: "forgiveness",
    title: "Confession of sins",
    text: [
      "Almighty God, merciful Father, I, a poor sinner, confess unto Thee all my sins and iniquities. I have sinned against Thee in thought, word and deed, by what I have done and by what I have left undone.",
      "I am heartily sorry for them and sincerely repent; and I pray Thee of Thy boundless mercy, and for the sake of the holy, innocent, bitter sufferings and death of Thy beloved Son, Jesus Christ, to be gracious and merciful to me. Amen.",
    ],
    source: "Adapted from the traditional Lutheran confession",
    ref: "1 John 1:9",
  },
  {
    id: "forgiving-others",
    moment: "forgiveness",
    title: "To forgive another",
    text: [
      "Father, Thou hast forgiven me a debt I could never pay. Soften my heart toward the one who has wronged me. Take away bitterness and the wish to repay evil, and teach me to forgive as I have been forgiven, for Jesus\u2019 sake. Amen.",
    ],
    source: OWN,
    ref: "Matthew 18:21-35",
  },
  {
    id: "thanksgiving",
    moment: "thanks",
    title: "A general thanksgiving",
    text: [
      "I thank Thee, Lord God, for life and breath, for food and home, for those I love, and for every good and perfect gift that cometh down from above. Above all I thank Thee for Thy Son, who loved me and gave Himself for me. Let my thanks be seen in my living as well as heard in my words. Amen.",
    ],
    source: OWN,
    ref: "Psalms 100:4-5",
  },
  {
    id: "family",
    moment: "others",
    title: "For my family",
    text: [
      "Heavenly Father, from whom every family in heaven and earth is named: bless my household. Keep us in Thy Word, make us patient and kind with one another, guard us from harm, and let our home be a place where Christ is known and loved. Amen.",
    ],
    source: OWN,
    ref: "Joshua 24:15",
  },
  {
    id: "the-sick",
    moment: "others",
    title: "For one who is sick",
    text: [
      "Lord of mercy, I bring before Thee one who is sick and dear to me. Ease pain, restore strength, and give peace of heart. Bless physicians and nurses in their work, and let Thy servant know that underneath are the everlasting arms. Amen.",
    ],
    source: OWN,
    ref: "Deuteronomy 33:27",
  },
  {
    id: "church",
    moment: "others",
    title: "For the church",
    text: [
      "Lord, keep us steadfast in Thy Word. Preserve Thy church in the pure Gospel, send faithful shepherds, and gather to Thyself those who do not yet know Thee, that all may confess one Lord, one faith, one baptism. Amen.",
    ],
    source: OWN,
    ref: "Ephesians 4:4-6",
  },
  {
    id: "peace",
    moment: "others",
    title: "For peace in the world",
    text: [
      "O God, Prince of Peace, turn the hearts of rulers and peoples from violence. Protect the innocent, comfort those who flee, and grant to all nations the justice and quiet in which Thy Gospel may freely run. Amen.",
    ],
    source: OWN,
    ref: "Isaiah 9:6",
  },
  {
    id: "before-work",
    moment: "work",
    title: "Before work",
    text: [
      "Lord, Thou hast given me this work to do. Let me do it heartily, as unto Thee and not unto men. Prosper the labour of my hands, keep me honest in small things, and make my calling a service to my neighbour. Amen.",
    ],
    source: OWN,
    ref: "Colossians 3:23-24",
  },
  {
    id: "study",
    moment: "work",
    title: "Before study",
    text: [
      "God of all wisdom, Thou givest to all men liberally and upbraidest not. Clear my mind, hold my attention, and let what I learn be used for good; for the fear of the Lord is the beginning of wisdom. Amen.",
    ],
    source: OWN,
    ref: "James 1:5",
  },
  {
    id: "travel",
    moment: "work",
    title: "Before a journey",
    text: [
      "Lord, preserve my going out and my coming in. Watch over me on the road, keep me alert and those around me safe, and bring me in peace to my journey\u2019s end and home again. Amen.",
    ],
    source: OWN,
    ref: "Psalms 121:7-8",
  },
];
