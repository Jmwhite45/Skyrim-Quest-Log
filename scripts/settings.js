const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

import { category, banner, quest, objective } from "./models.js";
import { BANNERPATH, MODULE_ID } from "./models.js";
import { SkyrimQuestJournal } from "./skyrim-quest-log.js";

export async function registerSettings() {
  game.settings.register(MODULE_ID, "quests", {
    name: "Quest Data",
    scope: "world",
    config: false,
    type: Array,
    default: [],
  });


  game.keybindings.register(MODULE_ID, "openJournal", {
    name: "Open Skyrim Quest Journal",
    hint: "Open the Skyrim-inspired quest journal.",
    editable: [{ key: "KeyJ", modifiers: ["SHIFT"] }],
    onDown: () => {
      new SkyrimQuestJournal().render(true);
      return true;
    },
    restricted: false,
  });

  game.settings.register(MODULE_ID, "questCats", {
    name: "Quest Categories",
    label: "Quest Categories",
    scope: "world",
    config: false,
    type: Array,
    default: [],
  });

  game.settings.registerMenu(MODULE_ID, "CategoryMenu", {
    name: "Quest Categories",
    label: "Quest Categories",
    scope: "world",
    config: true,
    type: SkyrimCategorySettings,
    default: false,
    restricted: true,
  });

  game.settings.registerMenu(MODULE_ID, "export", {
    name: "Export Data",
    label: "Export Data",
    scope: "world",
    config: true,
    type: questExporter,
    default: "",
    restricted: true,
  });

  game.settings.registerMenu(MODULE_ID, "import", {
    name: "Import Data",
    label: "Import Data",
    scope: "world",
    config: true,
    type: questImporter,
    default: "",
    restricted: true,
  });

  game.settings.register(MODULE_ID, "permNewQuests", {
    name: "Permissions: New Quests",
    scope: "world",
    config: true,
    type: Number,
    default: 4,
    restricted: true,
    choices: {
      1: "Player",
      2: "Trusted Player",
      3: "Assistant GM",
      4: "Game Master"
    },
  });

  game.settings.register(MODULE_ID, "permEditQuests", {
    name: "Permissions: Edit Quests",
    scope: "world",
    config: true,
    type: Number,
    default: 4,
    restricted: true,
    choices: {
      1: "Player",
      2: "Trusted Player",
      3: "Assistant GM",
      4: "Game Master"
    },
  });

  game.settings.register(MODULE_ID, "permCompleteObj", {
    name: "Permissions: complete Objectives",
    scope: "world",
    config: true,
    type: Number,
    default: 4,
    restricted: true,
    choices: {
      1: "Player",
      2: "Trusted Player",
      3: "Assistant GM",
      4: "Game Master"
    },
  });

  game.settings.register(MODULE_ID, "permViewHiddenQuests", {
    name: "Permissions: View Hidden Quests",
    scope: "world",
    config: true,
    type: Number,
    default: 4,
    restricted: true,
    choices: {
      1: "Player",
      2: "Trusted Player",
      3: "Assistant GM",
      4: "Game Master"
    },
  });

  game.settings.register(MODULE_ID, "permViewHiddenObj", {
    name: "Permissions: View Hidden Objectives",
    scope: "world",
    config: true,
    type: Number,
    default: 4,
    restricted: true,
    choices: {
      1: "Player",
      2: "Trusted Player",
      3: "Assistant GM",
      4: "Game Master"
    },
  });

  game.settings.register(MODULE_ID, "Banners", {
    name: "Quest Banners",
    label: "Quest Banners",
    scope: "world",
    config: false,
    type: Array,
    default: [],
  });

  game.settings.register(MODULE_ID, "version", {
    name: "Module Version",
    scope: "world",
    config: false,
    type: String,
    default: "NewModInstall",
  });

  const response = await fetch("modules/skyrim-quest-log/html/Partials/EditObjective.hbs");
  const fileData = await response.text();
  Handlebars.registerPartial("skyrim-edit-objective-tblRow", fileData);
}

export function migrateSettings() {
  // Implement the migration logic here
  // migrate banners
  var oldBanners = game.settings.get(MODULE_ID, "Banners");
  var newBanners = oldBanners.map(banner => new banner({
    id: banner.id,
    name: banner.name,
    left: banner.left,
    right: banner.right,
  }));
  game.settings.set(MODULE_ID, "Banners", newBanners);

  // migrate categories
  var oldCategories = game.settings.get(MODULE_ID, "questCats");
  var newCategories = oldCategories.map(category => new category({
    id: category.id,
    name: category.name,
    bannerLeft: category.bannerLeft,
    bannerRight: category.bannerRight,
    linkBanners: category.linkBanners,
  }));
  game.settings.set(MODULE_ID, "questCats", newCategories);


  // migrate quests and objectives
  var oldQuests = game.settings.get(MODULE_ID, "quests");
  var newQuests = oldQuests.map(quest => new quest({
    id: quest.id,
    title: quest.title,
    description: quest.description,
    category: quest.category,
    giver: quest.giver,
    location: quest.location,
    status: quest.status,
    visible: quest.visible,
    primary: quest.primary,
    rewards: quest.rewards,
    objectives: quest.objectives.map(objective => new objective({
      id: objective.id,
      text: objective.text,
      visible: objective.visible,
      completed: objective.completed,
      location: objective.location,
    })),
  }));
  game.settings.set(MODULE_ID, "quests", newQuests);


}

export class SkyrimCategorySettings extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "skyrim-category-settings",
    title: "Skyrim Quest Categories",
    position: { width: 1174, height: 652 },
    window: {
      icon: "fas fa-cog",
      title: "Quest Categories",
      resizeable: true,
    },
    actions: {
      addCategory: SkyrimCategorySettings.addCategory,
      saveCategories: SkyrimCategorySettings.saveCategories,
      deleteCategory: SkyrimCategorySettings.deleteCategory,
    },
  };

  static PARTS = {
    main: {
      template: "modules/skyrim-quest-log/html/CategorySettings.hbs",
    },
  };

  async _prepareContext() {
    var banners = await game.settings.get(MODULE_ID, "Banners");
    var contextBanners = {left: {}, right:{}}
    banners.forEach(banner => {
      contextBanners.left[banner.name] = banner.left;
      contextBanners.right[banner.name] = banner.right;
    });

    var categories = game.settings.get(MODULE_ID, "questCats") || [
      new category({
        name: "Main Quest",
        bannerLeft:
          BANNERPATH + "MainQuest_left.webp",
        bannerRight:
          BANNERPATH + "MainQuest_right.webp",
      }),
    ];

    var context = {
      categories: categories,
      bannersLeft: contextBanners.left, 
      bannersRight: contextBanners.right, 
    }

    //console.log(context)
    return context;
  }

  static addCategory(event, target) {
    var categories = game.settings.get(MODULE_ID, "questCats") || [];
    //console.log("DEBUG1: ", categories.length);

    var newCategory = new category({
      name: "New Category",
      bannerLeft:
        BANNERPATH + "MainQuest_left.webp",
      bannerRight:
        BANNERPATH + "MainQuest_right.webp",
    });
    categories.push(newCategory);
    game.settings.set(MODULE_ID, "questCats", categories);
    //console.log("DEBUG1: ", categories.length, categories);

    this.save(event, target);
    //console.log("DEBUG1: ", categories.length);
  }

  static saveCategories(event, target) {
    this.save(event, target);
    this.close();
  }

  save(event, target) {
    var categories = game.settings.get(MODULE_ID, "questCats") || [];

    var categoryRows = this.element.querySelectorAll("tr.skyrim-category-row");

    categoryRows.forEach((row, index) => {
      var nameInput = row.querySelector("input[name='category-name']");
      var bannerLeftInput = row.querySelector("select[name='banner-left']");
      var bannerRightInput = row.querySelector("select[name='banner-right']");
      var linkBanners = row.querySelector(`input[name='category-link-${row.dataset.catid}']`);
      
      const categoryData = new category({
        id: row.dataset.catid,
        name: nameInput.value,
        bannerLeft: bannerLeftInput.value,
        bannerRight: bannerRightInput.value,
        linkBanners: linkBanners.checked, 
      });

      const prevCategory = categories.find(
        (cat) => cat.id === row.dataset.catid,
      );
      if (prevCategory) {
        Object.assign(prevCategory, categoryData);
      } else {
        categories.push(categoryData);
      }
    });

    game.settings.set(MODULE_ID, "questCats", categories);
    
    //this.close();
    this.render({ force: true });
  }

  static deleteCategory(event, target) {
    const categoryId = target.dataset.catid;
    this.element.querySelector(`tr[data-catid="${categoryId}"]`)?.remove();

    var categories = game.settings.get(MODULE_ID, "questCats") || [];
    categories = categories.filter((x) => x.id != categoryId);
    game.settings.set(MODULE_ID, "questCats", categories);
  }

  _onRender() {

    var selectors = this.element.querySelectorAll(
      "select[name='banner-left'], select[name='banner-right']",
    );
    selectors.forEach((select) => {
      select.addEventListener("change", (event) => {
        const id = select.getAttribute("data-for").split("_")[0];
        const linkBanners = this.element.querySelector(`input[name="category-link-${id}"]`);

        const value = select.value;

        if(linkBanners.checked) {
          const rightImg = this.element.querySelector(`img[name="${id}_right"]`);
          const leftImg = this.element.querySelector(`img[name="${id}_left"]`);
          const rightSelect = this.element.querySelector(`select[name="banner-right"][data-for="${id}_right"]`);
          const leftSelect = this.element.querySelector(`select[name="banner-left"][data-for="${id}_left"]`);

          if(rightImg){
            rightImg.src = value.replace("_left", "_right");
          }
          if(leftImg){
            leftImg.src = value.replace("_right", "_left");
          }
          if(rightSelect){
            rightSelect.value = value.replace("_left", "_right");
          }
          if(leftSelect){
            leftSelect.value = value.replace("_right", "_left");
          }
        }    
        else{
          const imgName = select.getAttribute("data-for");
          const imgElement = this.element.querySelector(`img[name="${imgName}"]`);

          if (imgElement) {
            imgElement.src = value;
          }
        }     
      });
    });
  }
}

export class questExporter extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "skyrim-quest-export",
    title: "Export Data",
    position: { width: 400, height: 300 },
    window: {
      icon: "fas fa-file-export",
      title: "Export Data",
      resizeable: false,
    },
    actions: {
      exportQuests: questExporter.export,
    },
  };

  static PARTS = {
    main: {
      template: "modules/skyrim-quest-log/html/ExportOptions.hbs",
    },
  };

  static export(event, target) {
    let exportQuests = this.element.querySelector('input[name="ExportQuests"]').checked; 
    let exportCats = this.element.querySelector('input[name="ExportCategories"]').checked; 

    if(exportQuests){
      var quests = game.settings.get(MODULE_ID, "quests") || [];
      foundry.utils.saveDataToFile(JSON.stringify(quests), "text/json", "skyrim-quests.json");
    }
    if(exportCats){
      var cats = game.settings.get(MODULE_ID, "questCats") || [];
      foundry.utils.saveDataToFile(JSON.stringify(cats), "text/json", "skyrim-cats.json");
    }
  }
}

export class questImporter extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "skyrim-quest-import",
    title: "Import Data",
    position: { width: 200, height: 200 },
    window: {
      icon: "fas fa-file-import",
      title: "Import Data",
      resizeable: false,
    },
    actions: {
      importQuestsJson: questImporter.import,
    },
  };

  static PARTS = {
    main: {
      template: "modules/skyrim-quest-log/html/Importer.hbs",
    },
  };

  static async import(event, target) {
    let file = this.element.querySelector('input[name="questFile"]').files[0];
    let ext = file.name.split('.').pop().toLowerCase();

    //console.log(file, ext)

    switch(ext) {
      case "json":
        await questImporter.importJson(file);
        break;
      default:
        ui.notifications.error("Invalid file type. Please select a JSON file.");
        break;
    }

    this.close();
  }

  static async importJson(file){
    const content = await foundry.utils.readTextFromFile(file);
    const importers = {
      "skyrim-quest": {funct: quest, setting: "quests"},
      "skyrim-category": {funct: category, setting: "questCats"},
      "": null
    }

    let importedJson = JSON.parse(content);
    let importer = importers[importedJson[0]?.dataType || ""];

    if(!importer) {
      ui.notifications.error("Invalid data type");
      return;
    }

    let importedData = importedJson.map(i => new importer.funct(i));
    game.settings.set(MODULE_ID, importer.setting, importedData);


    // include quest/data visualizer to verify
  }
}

// TODO
class SkyrimBannerSelect extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    id: "skyrim-banner-select",
    title: "Select Banner",
  };
}
