import { App, PluginSettingTab, Setting, SettingDefinitionItem } from "obsidian";
import type DrawerExplorerPlugin from "./main";

export interface DrawerExplorerSettings {
	startInInsertMode: boolean;
	folderNavigation: boolean;
}

export const DEFAULT_SETTINGS: DrawerExplorerSettings = {
	startInInsertMode: false,
	folderNavigation: false,
};

const START_IN_INSERT_MODE = {
	name: "Start in insert mode",
	desc: "Focus the filter when the drawer opens, to type a file name right away.",
};

const FOLDER_NAVIGATION = {
	name: "Browse one folder at a time",
	desc: "Enter opens a folder as the whole list, and ../ or h goes back up, instead of expanding folders in a tree.",
};

export class DrawerExplorerSettingTab extends PluginSettingTab {
	private plugin: DrawerExplorerPlugin;

	constructor(app: App, plugin: DrawerExplorerPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{ ...START_IN_INSERT_MODE, control: { type: "toggle", key: "startInInsertMode" } },
			{ ...FOLDER_NAVIGATION, control: { type: "toggle", key: "folderNavigation" } },
		];
	}

	// Obsidian < 1.13 has no declarative settings
	display() {
		this.containerEl.empty();
		new Setting(this.containerEl)
			.setName(START_IN_INSERT_MODE.name)
			.setDesc(START_IN_INSERT_MODE.desc)
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.startInInsertMode).onChange(async (value) => {
					this.plugin.settings.startInInsertMode = value;
					await this.plugin.saveSettings();
				}),
			);
		new Setting(this.containerEl)
			.setName(FOLDER_NAVIGATION.name)
			.setDesc(FOLDER_NAVIGATION.desc)
			.addToggle((toggle) =>
				toggle.setValue(this.plugin.settings.folderNavigation).onChange(async (value) => {
					this.plugin.settings.folderNavigation = value;
					await this.plugin.saveSettings();
				}),
			);
	}
}
