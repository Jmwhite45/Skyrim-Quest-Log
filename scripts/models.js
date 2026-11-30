export const BANNERPATH = "modules/skyrim-quest-log/Assets/Banners/";
export const MODULE_ID = "skyrim-quest-log";
export const MODULE_VERSION = "0.1.0";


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
    }
}

export class objective{
    constructor(data= {}) {
        this.id = data.id ?? foundry.utils.randomID(); // maybe TODO link to quest
        this.text = data.text ?? "New Objective";
        this.visible = data.visible ?? true; // TODO
        this.location = data.location ?? ""; // TODO
        this.completed = data.completed ?? false;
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
    }
}