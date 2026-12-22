const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

import { quest, questStatuses, objective, migrateSettings } from "./models.js";
import { registerSettings, SkyrimCategorySettings, questExporter, questImporter } from "./settings.js";
import { bannerDefaults, CategoryDefaults, defaultQuests } from "./defaults.js";
import { BANNERPATH, MODULE_ID, MODULE_VERSION } from "./models.js";

let socket;


export class SkyrimQuestJournal extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "skyrim-quest-journal",
    title: "Quest Journal",
    position:{ width: 1080, height: 688},
    window: {
      icon: "fas fa-scroll",
      title: "Quest Journal",
      resizable: false,
      controls: [
        {
          icon: "fa-regular fa-square-plus",
          label: "New",
          action: "addQuest",
          visible: () => game.user.role >= game.settings.get(MODULE_ID, "permNewQuests")
        },
        {
          icon: "fas fa-pencil",
          label: "Edit",
          action: "editQuest",
          visible: () => game.user.role >= game.settings.get(MODULE_ID, "permEditQuests")
        }
      ]
    },
    actions: {
      selectQuest: SkyrimQuestJournal.selectQuest,
      objective: SkyrimQuestJournal.objective,
      addQuest: SkyrimQuestJournal.addQuest,
      editQuest: SkyrimQuestJournal.editQuest,
      saveQuest: SkyrimQuestJournal.saveQuest,
      deleteQuest: SkyrimQuestJournal.deleteQuest,
      toggleVisibility: SkyrimQuestJournal.toggleVisibility,
      togglePrimary: SkyrimQuestJournal.togglePrimary,
      closeQuest: SkyrimQuestJournal.closeQuest,
      addObjective: SkyrimQuestJournal.addObjective,
      toggleObjectiveCompletion: SkyrimQuestJournal.toggleObjectiveCompletion,
      toggleObjectiveVisibility: SkyrimQuestJournal.toggleObjectiveVisibility,
      deleteObjective: SkyrimQuestJournal.deleteObjective,
    }
  };

  static selectedQuest = -1;
  static edit = false;

  static PARTS = {
    main: {
      template: "modules/skyrim-quest-log/html/QuestLog.hbs"
    }
  };

  async _prepareContext(){
    var quests = await this.getQuests();

    var questList = quests.map(q => ({
      id: q.id,
      title: q.title,
      isActive: q.status=="active",
      status: q.status, 
      visible: q.visible, 
      isDisplayed: game.user.role>=game.settings.get(MODULE_ID, "permViewHiddenQuests") || q.visible, 
      primary: q.primary}
    ));
    
    var primaryQuests = questList.filter(q => q.primary);
    var completedQuests = questList.filter(q => q.status === "completed");
    var failedQuests = questList.filter(q => q.status === "failed");
    var questList = questList.filter(q => q.status !== "completed" && q.status !== "failed" && !q.primary);

    var selectedQuest = await quests.find(q => q.id === this.selectedQuest) ?? await quests.find(q => q.id === quests[0].id) ;

    selectedQuest.objectives.forEach(o => o.asdf =="test")

    var questCategories = game.settings.get(MODULE_ID, "questCats") ?? [];
    var CategoryData = {}
    questCategories.forEach(cat => {
      CategoryData[cat.name] = cat.name});

    var statusData = {}
    questStatuses.forEach(status => {
      statusData[status] = status;});

    var Banner = {
      left: selectedQuest?.category ? questCategories.find(cat => cat.name === selectedQuest.category)?.bannerLeft : "modules/skyrim-quest-log/Assets/Quest Icons/MainQuest_left.webp",
      right: selectedQuest?.category ? questCategories.find(cat => cat.name === selectedQuest.category)?.bannerRight : "modules/skyrim-quest-log/Assets/Quest Icons/MainQuest_right.webp"
    }

    var objVis = game.user.role>=game.settings.get(MODULE_ID, "permViewHiddenObj");
    var questVis = game.user.role>=game.settings.get(MODULE_ID, "permViewHiddenQuests");


    var context = {
      temp: "QUEST LOG", 
      quests: questList, 
      primaryQuests: primaryQuests, 
      selected: selectedQuest, 
      objVis: objVis,
      questVis: questVis,
      Banner: Banner, 
      completedQuests: completedQuests, 
      failedQuests: failedQuests,
      isEditable: this.edit,
      categories: CategoryData,
      questStatuses: statusData,
    }
    
    //console.log("[DEBUG] selectedQuest:", context)

    return context
  }

  static selectQuest(event, target) {
    if(this.edit){
      this.saveQuest(event, target, false, "permEditQuests");
    }
    this.selectedQuest = target.dataset.id;
    this.render()
  }

  static async addQuest(event, target) {
    var newQuest = new quest();
    const quests = await this.getQuests();
    quests.push(newQuest);
    await this.saveQuests(quests,"permEditQuests");
    this.edit = true;
    this.selectedQuest = newQuest.id
    this.render();
  }

  static async saveQuest(event, target, render = true, newThis = this, permSetting = "permEditQuests") {
    const form = newThis.element.querySelector("#skyrim-edit")

    var questData = {
      id: form.dataset.questid,
      category: form.querySelector("#skyrim-edit-category").value,
      title: form.querySelector("#skyrim-edit-title").value,
      giver: form.querySelector("#skyrim-edit-giver").value,
      location: form.querySelector("#skyrim-edit-location").value,
      description: form.querySelector("#skyrim-edit-description").value,
      status: form.querySelector("#skyrim-edit-status").value,
      visible: form.querySelector("#skyrim-edit-visibility").dataset.value === "true",
      primary: form.querySelector("#skyrim-edit-primary").dataset.value === "true",

      objectives: Array.from(form.querySelectorAll(".skyrim-edit-objective")).map(obj => (new objective({
        id: obj.querySelector("[data-action='toggleObjectiveCompletion']").dataset?.objid ?? foundry.utils.randomID(),
        text: obj.querySelector("input[type='text']").value,
        completed: obj.querySelector("[data-action='toggleObjectiveCompletion']").dataset.value === "true",
        visible: obj.querySelector("[data-action='toggleObjectiveVisibility']").dataset.value === "true"
      }))).filter(x => x.text !== "")
    }

    //console.log("[Skyrim | DEBUG] Quest Data: ", questData, form.querySelector("#skyrim-edit-visibility").dataset.value);

    const quests = await newThis.getQuests();
    const quest = quests.find(q => q.id === questData.id);
    if (quest) {
      Object.assign(quest, questData);
      await newThis.saveQuests(quests,permSetting).then((ret) => {
        if(render) {
          newThis.edit = false;
        }

        //console.log("Saved quest", ret)

        //newThis.render();
        socket.executeForEveryone("rerenderQuestJournal");
    });

    }
  }

  static async editQuest(event, target) {
    this.edit = true;
    this.render();
  }

  static async deleteQuest(event, target) {
    const questId = this.element.querySelector("#skyrim-edit").dataset.questid;
    const quests = await this.getQuests();
    const index = quests.findIndex(q => q.id === questId);
    const quest = quests.find(q => q.id === questId);
    if (quest) {
      const confirmed = await Dialog.confirm({ title: "Delete Quest", content: "<p>Delete this quest permanently?</p>" });
      if (!confirmed) return;
      const updatedQuests = quests.filter(q => q.id !== questId);
      await this.saveQuests(updatedQuests, "permEditQuests");
      this.selectedQuest = updatedQuests[index-1]?.id;
      this.edit = false
      this.render();
    }
  }

  static async toggleObjectiveCompletion(event, target) {
    if (game.user.role<game.settings.get(MODULE_ID, "permCompleteObj")) return;
    const objectiveId = target.dataset.objid;
    const element = this.element.querySelector(`[data-action="toggleObjectiveCompletion"][data-objid="${objectiveId}"][data-value]`);
    //console.log("Toggling objective completion:", objectiveId, `[data-action="toggleObjectiveCompletion"][data-objid="${objectiveId}"]`, this.element);
    var value = element.dataset.value === "true"
    element.dataset.value = (!value).toString();

    await SkyrimQuestJournal.saveQuest(event,target,false,this, "permCompleteObj");
  }

  static async toggleObjectiveVisibility(event, target) {
    if (game.user.role<game.settings.get(MODULE_ID, "permEditQuests")) return;
    const objectiveId = target.dataset.objid;
    const element = this.element.querySelector(`[data-action="toggleObjectiveVisibility"][data-objid="${objectiveId}"]`);
    var value = element.dataset.value === "true"
    element.dataset.value = (!value).toString();

    await SkyrimQuestJournal.saveQuest(event,target,false,this, "permEditQuests");  
  }

  static async deleteObjective(event, target) {
    const objectiveId = target.dataset.objid;
    const row = this.element.querySelector(`tr[data-objid="${objectiveId}"]`);
    if (row) {
      row.remove();
    }
  }

  static async toggleVisibility(event, target) {
    var value = this.element.querySelector("#skyrim-edit-visibility").dataset.value === "true"
    this.element.querySelector("#skyrim-edit-visibility").dataset.value = (!value).toString()

    await SkyrimQuestJournal.saveQuest(event,target,false,this, "permEditQuests");
  }

  static async togglePrimary(event, target) {
    var value = this.element.querySelector("#skyrim-edit-primary").dataset.value === "true"
    this.element.querySelector("#skyrim-edit-primary").dataset.value = (!value).toString()

    await SkyrimQuestJournal.saveQuest(event,target,false,this);
  }

  static async addObjective(event, target) {
    //console.log(this, this.element, event,target)

    const tbody = this.element.querySelector(".skyrim-objectives tbody");
    const newRow = document.createElement("tr");
    newRow.className = "skyrim-edit-objective";
    newRow.innerHTML = Handlebars.partials["skyrim-edit-objective-tblRow"](new objective());
    tbody.appendChild(newRow);
  }

  async getQuests() {
    return foundry.utils.deepClone(game.settings.get(MODULE_ID, "quests") ?? []);
  }

  async saveQuests(quests, permSetting) {
    let ret = ""
    if(game.user.isGM)
    {
      await game.settings.set(MODULE_ID, "quests", quests);
    }
    else
    {
      ret = await socket.executeAsGM("updateQuests", quests, game.user.id, permSetting)
    }
    return ret;
  }
 
  static async closeQuest(event, target) {
    this.edit = false;
    this.render();  
  }

  get isGM() { return game.user?.isGM ?? false; }


  _onRender(context, options){
    if(!this.edit) {return}

    const objectives = this.element.querySelectorAll(".skyrim-edit-objective");
    objectives.forEach(objective => {
      objective.addEventListener("change", async (event) => {
        if (!this.isGM) return;
        if (event.currentTarget.tagName != "LI") return; 

        SkyrimQuestJournal.saveQuest(event, "target", false, this, "permEditQuests");
      });
    });
  }
}

Hooks.once("init", () => {
  registerSettings()
});

Hooks.once("ready", () => {
  // Seed a sample quest in a new world so the journal can be previewed immediately.

  if (game.user.isGM) {
    var modVersion = game.settings.get(MODULE_ID, "version") || "NewModInstall";

    if (modVersion == "NewModInstall") {
      game.settings.set(MODULE_ID, "quests", defaultQuests);
      game.settings.set(MODULE_ID, "Banners", bannerDefaults);
      game.settings.set(MODULE_ID, "questCats", CategoryDefaults);
      game.settings.set(MODULE_ID, "version", MODULE_VERSION);
    }
    else if (modVersion != MODULE_VERSION) {
      migrateSettings();
      ui.notifications.info("Skyrim Quest Log: Data migrated");
      game.settings.set(MODULE_ID, "version", MODULE_VERSION);
    }
  }

  game.skyrimQuestLog = {
    open: () => new SkyrimQuestJournal().render(true),
    getQuests: () => foundry.utils.deepClone(game.settings.get(MODULE_ID, "quests") || [])
  };
  Hooks.on("activateJournalDirectory", (JournalDirectory) => {
    var html = JournalDirectory.element;
    //console.log("TESTING | renderJournalDirectory hook called");
    const root = html instanceof jQuery ? html : $(html);``
    if (root.find(".skyrim-quest-open").length) return;
    const button = $(`<button type="button" class="skyrim-quest-open"><i class="fas fa-book-open"></i> Quest Journal</button>`);
    button.on("click", () => new SkyrimQuestJournal().render(true));
    root.find(".directory-footer").first().append(button);
  });

  //new SkyrimQuestJournal().render(true)
  //new SkyrimCategorySettings().render(true)
  //new questExporter().render(true);
  //new questImporter().render(true);
});

Hooks.once("socketlib.ready", () => {
  socket = socketlib.registerModule(MODULE_ID);
  socket.register("rerenderQuestJournal", () => {
    foundry.applications.instances.get("skyrim-quest-journal")?.render()
  });

  socket.register("updateQuests", async (quests, userId, PermSetting) => {
    let user = game.users.get(userId)
    if (!user) return;

    if(user.role>=game.settings.get(MODULE_ID, PermSetting))
    {
      await game.settings.set(MODULE_ID, "quests", quests);
    }
    else console.log("no permission", user, user.role, game.settings.get(MODULE_ID, PermSetting))
    return user.id
  }); 
});