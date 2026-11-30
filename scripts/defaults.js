import { category, banner, quest, objective } from "./models.js";
import { BANNERPATH } from "./models.js";


export const bannerDefaults = [
  new banner({
    name: "Main Quest",
    left: BANNERPATH + "MainQuest_left.webp",
    right: BANNERPATH + "MainQuest_right.webp",
  }),
  new banner({
    name: "College of Winterhold Quest",
    left: BANNERPATH + "CollegeOfWinterholdQuest_left.webp",
    right: BANNERPATH + "CollegeOfWinterholdQuest_right.webp",
  }),
  new banner({
    name: "Companions Quest",
    left: BANNERPATH + "CompanionsQuest_left.webp",
    right: BANNERPATH + "CompanionsQuest_right.webp",
  }),
  new banner({
    name: "Daedric Quest",
    left: BANNERPATH + "DaedricQuest_left.webp",
    right: BANNERPATH + "DaedricQuest_right.webp",
  }),
  new banner({
    name: "Dark Brotherhood Quest",
    left: BANNERPATH + "DarkBrotherhoodQuest_left.webp",
    right: BANNERPATH + "DarkBrotherhoodQuest_right.webp",
  }),
  new banner({
    name: "Dawnguard Quest",
    left: BANNERPATH + "DawnguardQuest_left.webp",
    right: BANNERPATH + "DawnguardQuest_right.webp",
  }),
  new banner({
    name: "Side Quest",
    left: BANNERPATH + "SideQuest_left.webp",
    right: BANNERPATH + "SideQuest_right.webp",
  }),
  new banner({
    name: "Thieves Guild Quest",
    left: BANNERPATH + "ThievesGuildQuest_left.webp",
    right: BANNERPATH + "ThievesGuildQuest_right.webp",
  }),
  new banner({
    name: "Dragonborn Quest",
    left: BANNERPATH + "DragonbornQuest_left.webp",
    right: BANNERPATH + "DragonbornQuest_right.webp",
  }),
  new banner({
    name: "Favor Quest",
    left: BANNERPATH + "FavorQuest_left.webp",
    right: BANNERPATH + "FavorQuest_right.webp",
  }),
  new banner({
    name: "Imperial Quest",
    left: BANNERPATH + "ImperialQuest_left.webp",
    right: BANNERPATH + "ImperialQuest_right.webp",
  }),
  new banner({
    name: "Stormcloaks Quest",
    left: BANNERPATH + "StormcloaksQuest_left.webp",
    right: BANNERPATH + "StormcloaksQuest_right.webp",
  }),
  new banner({
    name: "Vampire Quest",
    left: BANNERPATH + "VampireQuest_left.webp",
    right: BANNERPATH + "VampireQuest_right.webp",
  }),
  new banner({
    name: "Apocrypha Quest",
    left: BANNERPATH + "ApocryphaQuest_left.webp",
    right: BANNERPATH + "ApocryphaQuest_right.webp",
  }),
  new banner({
    name: "Bard Quest",
    left: BANNERPATH + "BardQuest_left.webp",
    right: BANNERPATH + "BardQuest_right.webp",
  }),
  new banner({
    name: "Bloodfire Quest",
    left: BANNERPATH + "BloodfireQuest_left.webp",
    right: BANNERPATH + "BloodfireQuest_right.webp",
  }),
  new banner({
    name: "Cogs Quest",
    left: BANNERPATH + "CogsQuest_left.webp",
    right: BANNERPATH + "CogsQuest_right.webp",
  }),
  new banner({
    name: "College of Whispers Quest",
    left: BANNERPATH + "CollegeOfWhispersQuest_left.webp",
    right: BANNERPATH + "CollegeOfWhispersQuest_right.webp",
  }),
  new banner({
    name: "Cronvangr Quest",
    left: BANNERPATH + "CronvangrQuest_left.webp",
    right: BANNERPATH + "CronvangrQuest_right.webp",
  }),
  new banner({
    name: "Cyrodiil Quest",
    left: BANNERPATH + "CyrodiilQuest_left.webp",
    right: BANNERPATH + "CyrodiilQuest_right.webp",
  }),
  new banner({
    name: "Cyrodiil Side Quest",
    left: BANNERPATH + "CyrodiilSideQuest_left.webp",
    right: BANNERPATH + "CyrodiilSideQuest_right.webp",
  }),
  new banner({
    name: "Alternative Dark Brotherhood Quest",
    left: BANNERPATH + "DarkBrotherAltQuest_left.webp",
    right: BANNERPATH + "DarkBrotherAltQuest_right.webp",
  }),
  new banner({
    name: "Dark Heart Quest",
    left: BANNERPATH + "DarkHeartQuest_left.webp",
    right: BANNERPATH + "DarkHeartQuest_right.webp",
  }),
  new banner({
    name: "Druadach Quest",
    left: BANNERPATH + "DruadachQuest_left.webp",
    right: BANNERPATH + "DruadachQuest_right.webp",
  }),
  new banner({
    name: "East Empire Quest",
    left: BANNERPATH + "EastEmpireQuest_left.webp",
    right: BANNERPATH + "EastEmpireQuest_right.webp",
  }),
  new banner({
    name: "Explorers Guild Quest",
    left: BANNERPATH + "ExplorersGuildQuest_left.webp",
    right: BANNERPATH + "ExplorersGuildQuest_right.webp",
  }),
  new banner({
    name: "Falskaar Quest",
    left: BANNERPATH + "FalskaarQuest_left.webp",
    right: BANNERPATH + "FalskaarQuest_right.webp",
  }),
  new banner({
    name: "Fishing Quest",
    left: BANNERPATH + "FishingQuest_left.webp",
    right: BANNERPATH + "FishingQuest_right.webp",
  }),
  new banner({
    name: "Legacy of the Dragonborn Quest",
    left: BANNERPATH + "LegacyDragonbornQuest_left.webp",
    right: BANNERPATH + "LegacyDragonbornQuest_right.webp",
  }),
  new banner({
    name: "Lordbound Quest",
    left: BANNERPATH + "LordboundQuest_left.webp",
    right: BANNERPATH + "LordboundQuest_right.webp",
  }),
  new banner({
    name: "Morrowind Quest",
    left: BANNERPATH + "MorrowindQuest_left.webp",
    right: BANNERPATH + "MorrowindQuest_right.webp",
  }),
  new banner({
    name: "Penitus Oculatus Quest",
    left: BANNERPATH + "PenitusOculatusQuest_left.webp",
    right: BANNERPATH + "PenitusOculatusQuest_right.webp",
  }),
  new banner({
    name: "Quarra Quest",
    left: BANNERPATH + "QuarraQuest_left.webp",
    right: BANNERPATH + "QuarraQuest_right.webp",
  }),
  new banner({
    name: "Sea of Ghosts Quest",
    left: BANNERPATH + "SeaOfGhostsQuest_left.webp",
    right: BANNERPATH + "SeaOfGhostsQuest_right.webp",
  }),
  new banner({
    name: "Shivering Isles Quest",
    left: BANNERPATH + "ShiveringIslesQuest_left.webp",
    right: BANNERPATH + "ShiveringIslesQuest_right.webp",
  }),
  new banner({
    name: "Synod Quest",
    left: BANNERPATH + "SynodQuest_left.webp",
    right: BANNERPATH + "SynodQuest_right.webp",
  }),
  new banner({
    name: "Vigilants Quest",
    left: BANNERPATH + "VigilantsQuest_left.webp",
    right: BANNERPATH + "VigilantsQuest_right.webp",
  }),
];

export const CategoryDefaults =[
  new category({
    name: "Main Quest",
    bannerLeft: BANNERPATH + "MainQuest_left.webp",
    bannerRight: BANNERPATH + "MainQuest_right.webp",
    linkBanners: true,
  }),
  new category({
    name: "Side Quest",
    bannerLeft: BANNERPATH + "SideQuest_left.webp",
    bannerRight: BANNERPATH + "SideQuest_right.webp",
    linkBanners: true,
  }),
  new category({
    name: "Daedric Quest",
    bannerLeft: BANNERPATH + "DaedricQuest_left.webp",
    bannerRight: BANNERPATH + "DaedricQuest_right.webp",
    linkBanners: true,
  }),
]

export const defaultQuests = [

  new quest({
    id: foundry.utils.randomID(),
    title: "Before the Storm",
    category: "Main Quest",
    description: "Riverwood may be safer than Helgen, but danger is spreading across Skyrim.",
    giver: "Alvor",
    location: "Riverwood",
    status: "active",
    visible: true,
    primary: true,
    rewards: "A favor from Riverwood",
    objectives: [
      new objective({ id: foundry.utils.randomID(), text: "Talk to Gerdur in Riverwood", completed: false }),
      new objective({ id: foundry.utils.randomID(), text: "Speak to Jarl Balgruuf in Whiterun", completed: false })
    ]
  }),
  new quest({
    id: foundry.utils.randomID(),
    title: "The Golden Claw",
    category: "Side Quest",
    description: "A merchant named Lucan Valerius has had a valuable golden claw stolen. The thieves fled toward Bleak Falls Barrow.",
    giver: "Lucan Valerius",
    location: "Riverwood / Bleak Falls Barrow",
    status: "active",
    visible: true,
    primary: false,
    rewards: "Gold and the gratitude of the Riverwood Trader",
    objectives: [
      new objective({ id: foundry.utils.randomID(), text: "Retrieve the Golden Claw", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Return the Golden Claw to Lucan", completed: false })
    ]
  }),
  new quest({
    id: foundry.utils.randomID(),
    title: "Dragon Rising",
    category: "Main Quest",
    description: "A dragon has attacked the Western Watchtower. Join Irileth and the Whiterun guards to confront this terrible threat.",
    giver: "Jarl Balgruuf",
    location: "Whiterun / Western Watchtower",
    status: "completed",
    visible: true,
    primary: false,
    rewards: "The title of Thane of Whiterun and the Axe of Whiterun",
    objectives: [
      new objective({ id: foundry.utils.randomID(), text: "Meet Irileth near the Western Watchtower", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Defeat the dragon", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Absorb the dragon's soul", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Report back to Jarl Balgruuf", completed: true })
    ]
  }),
  new quest({
    id: foundry.utils.randomID(),
    title: "A Night to Remember",
    category: "Daedric Quest",
    description: "After a wild night of drinking with a mysterious stranger named Sam, you awaken in an unfamiliar temple. Your memories of the previous evening are hazy.",
    giver: "Sam Guevenne",
    location: "Morvunskar / Misty Grove",
    status: "failed",
    visible: true,
    primary: false,
    rewards: "Unknown",
    objectives: [
      new objective({ id: foundry.utils.randomID(), text: "Find Sam Guevenne", completed: false }),
      new objective({ id: foundry.utils.randomID(), text: "Discover what happened during the night", completed: false })
    ]
  }),
  new quest({
    id: foundry.utils.randomID(),
    title: "The Blessings of Nature",
    category: "Side Quest",
    description: "The Gildergreen in Whiterun is dying. Danica Pure-Spring believes that the Eldergleam Sanctuary may hold the answer to restoring the sacred tree.",
    giver: "Danica Pure-Spring",
    location: "Whiterun / Eldergleam Sanctuary",
    status: "completed",
    visible: true,
    primary: false,
    rewards: "A restored Gildergreen and the gratitude of Whiterun",
    objectives: [
      new objective({ id: foundry.utils.randomID(), text: "Speak with Danica Pure-Spring", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Travel to Eldergleam Sanctuary", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Retrieve the Eldergleam Sapling", completed: true }),
      new objective({ id: foundry.utils.randomID(), text: "Return to Danica", completed: true })
    ]
  })
];