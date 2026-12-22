export const BANNERPATH = "modules/skyrim-quest-log/Assets/Banners/";
export const MODULE_ID = "skyrim-quest-log";
export const MODULE_VERSION = "0.1.1";


export class quest{
    constructor(data= {}) {
        this.id = data.id ?? foundry.utils.randomID();
        this.title = data.title ?? "New Quest";
        this.category = data.category ?? "";
        this.description = data.description ?? "";
        this.giver = data.giver ?? "Quest Giver";
        this.location = data.location ?? "location";
        this.status = data.status ?? "available";
        this.visible = data.visible ?? true;
        this.primary = data.primary ?? false;
        this.rewards = data.rewards ?? ""; // TODO Maybe
        this.objectives = data.objectives ?? []; 
        this.dataType = "skyrim-quest"
    }
}

export class objective{
    constructor(data= {}) {
        this.id = data.id ?? foundry.utils.randomID(); // maybe TODO link to quest
        this.text = data.text ?? "New Objective";
        this.visible = data.visible ?? true; // TODO
        this.location = data.location ?? ""; // TODO
        this.completed = data.completed ?? false;
        this.dataType = "skyrim-objective"
    }

    get display() {
        return this.visible || game.user?.isGM;
    }
}

export class banner{
    constructor(data= {}) {
        this.id = data.id ?? foundry.utils.randomID();
        this.name = data.name ?? "New Banner";
        this.left = data.left ?? "";
        this.right = data.right ?? "";
        this.dataType = "skyrim-banner"
    }
}
export const questStatuses = ["available", "active", "completed", "failed"];

export class category{
    constructor(data= {}) {
        this.id = data.id ?? foundry.utils.randomID();
        this.name = data.name ?? "New Category";
        this.bannerLeft = data.bannerLeft ?? BANNERPATH + "MainQuest_left.webp";
        this.bannerRight = data.bannerRight ?? BANNERPATH + "MainQuest_right.webp";
        this.linkBanners = data.linkBanners ?? true;
        this.dataType = "skyrim-category"
    }
}

export function migrateSettings() {
    let oldQuests = game.settings.get(MODULE_ID, "quests");
    let oldBanners = game.settings.get(MODULE_ID, "Banners");
    let oldCategories = game.settings.get(MODULE_ID, "questCats");

    let newQuests = oldQuests?.map(q => new quest(q)) ?? [];
    let newBanners = oldBanners?.map(b => new banner(b)) ?? [];
    let newCategories = oldCategories?.map(c => new category(c)) ?? [];

    game.settings.set(MODULE_ID, "quests", newQuests);
    game.settings.set(MODULE_ID, "Banners", newBanners);
    game.settings.set(MODULE_ID, "questCats", newCategories);
}