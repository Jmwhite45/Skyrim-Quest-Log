# Skyrim Quest Log for Foundry VTT

A Skyrim-style quest journal for Foundry VTT, built as an independent, system-agnostic module.

## Features
- Skyrim style quest journal UI
- Active/Available, Completed, and Failed quest sections
- GM quest creation and editing
- Quest title, category, giver, location, description, objectives, and status
- GM-controlled player visibility
- Primary quest marker
- objective completion and visibility
- Keyboard shortcut: Shift+J (configurable in Foundry Keybindings)
- 37 Banners to create custom quest categories with
- import and export Quests via json
- Permission settings to allow for other player to modify quests

## API
- `game.skyrimQuestLog.open()` opens the quest log
- `game.skyrimQuestLog.getQuests()` get the quests

## Install
Manifest URL: `https://github.com/Jmwhite45/Skyrim-Quest-Log/releases/latest/download/module.json`

### Manual
1. Extract the `skyrim-quest-log` folder from the ZIP.
2. Copy it into your Foundry `Data/modules/` directory.
3. Restart Foundry (or reload packages).
4. Enable **Skyrim Quest Log** in Manage Modules.
5. Open the journal with **Shift+J**, or click the button at the bottom of the Journal directory.

## Future Features
- CSV quest export
- Import/Export Categories
- Custom Banners
- Rewards(maybe)
- Quest Markers for Maps
- And more... Suggestions welcome

## GM View
Viewing a Quest
<img width="1090" height="664" alt="image" src="https://github.com/user-attachments/assets/1c059b5c-e7e7-4f57-a002-1620f9b11897" />

Editing a quest
<img width="1087" height="663" alt="image" src="https://github.com/user-attachments/assets/182423cf-d022-4e8a-ba3d-ef33d6e022ae" />

Category Settings
<img width="1175" height="634" alt="image" src="https://github.com/user-attachments/assets/c8da65d7-6b32-4d79-96aa-fd78eeeac997" />


## Player View
<img width="1082" height="657" alt="image" src="https://github.com/user-attachments/assets/031437aa-85c5-4eec-b01a-4447075ad75a" />

