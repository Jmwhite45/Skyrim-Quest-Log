# Skyrim Quest Log for Foundry VTT

A Skyrim-inspired quest journal for Foundry VTT, built as an independent, system-agnostic module.

## Included in this MVP
- Parchment / Nordic-inspired quest journal UI
- In Progress, Completed, and Failed quest sections
- GM quest creation and editing
- Quest title, category, giver, location, description, objectives, rewards, and status
- GM-controlled player visibility
- Primary quest marker
- GM objective completion checkboxes
- Keyboard shortcut: Shift+J (configurable in Foundry Keybindings)
- `game.skyrimQuestLog.open()` and `game.skyrimQuestLog.getQuests()` helper API
- A sample quest to preview the interface

## Install
1. Extract the `skyrim-quest-log` folder from the ZIP.
2. Copy it into your Foundry `Data/modules/` directory.
3. Restart Foundry (or reload packages).
4. Enable **Skyrim Quest Log** in Manage Modules.
5. Open the journal with **Shift+J**, or click the button at the bottom of the Journal directory.

## Notes / limitations in this prototype
- Designed for Foundry VTT v13 and v14 and does not require a specific game system.
- This is a first-pass MVP, not a complete replacement for every Forien's Quest Log feature.
- Quest data is stored in a world setting. Only the GM should create/edit quests or mark objectives complete in this version.
- Player-facing objective completion, draggable item rewards, quest giver document links, quest branching, splash art, and importing existing Forien's Quest Log data are not implemented yet.
- Test in a copy of your world before using it in a live campaign.
