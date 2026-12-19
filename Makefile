DIST := dist/pomodoro-tdah/browser
WWW  := www
SOUNDS := resources/sounds
ANDROID_RAW := android/app/src/main/res/raw
NODE_TS := node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON
ELECTRON_DIR := dist/electron
APP_VERSION = $(shell node -p "require('./package.json').version")
ELECTRON_VERSION = $(shell node -p "require('./node_modules/electron/package.json').version")

.DEFAULT_GOAL := help
.PHONY: help install update dev build watch test test-a11y sync sounds icons ui-icons clean android open-android electron-dev electron-package

help: ## Affiche cette aide
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-14s\033[0m %s\n", $$1, $$2}'

install: ## Installe les dépendances
	npm install

update: ## Met à jour les dépendances (patch et mineures) puis lance l'audit de sécurité
	npx -y npm-check-updates -u --target minor --reject @axe-core/playwright
	npm install
	-npm audit

dev: ## Lance le serveur de dev (http://localhost:4200)
	npx ng serve --open

build: ## Build de production
	npx ng build

watch: ## Build en mode watch (développement)
	npx ng build --watch --configuration development

test: ## Lance les tests unitaires
	npx ng test

test-a11y: ## Lance les tests d'accessibilité (axe-core + clavier)
	npx playwright test

sync: build ## Build puis copie dans www/ et synchronise Capacitor
	rm -rf $(WWW)
	mkdir -p $(WWW)
	cp -r $(DIST)/. $(WWW)/
	npx cap sync
	@$(MAKE) --no-print-directory sounds

sounds: ## Génère les sons de notification (WAV) et les copie dans Android
	$(NODE_TS) scripts/generate-sounds.ts $(SOUNDS)
	@if [ -d android ]; then mkdir -p $(ANDROID_RAW) && cp $(SOUNDS)/*.wav $(ANDROID_RAW)/ && echo "✓ sons copiés dans $(ANDROID_RAW)"; fi

icons: ## Génère icônes et écrans de lancement (Android, web) depuis resources/*.svg
	$(NODE_TS) scripts/generate-icons.ts

ui-icons: ## Régénère les icônes de l'interface depuis Lucide (lucide-static)
	node scripts/generate-lucide-icons.mjs

android: ## Ajoute la plateforme Android (une seule fois)
	npx cap add android

open-android: sync ## Build, sync et ouvre Android Studio
	npx cap open android

electron-dev: ## Build puis lance l'app Electron (macOS)
	npm run electron:dev

electron-package: build ## Package macOS (arm64) et Windows (x64), non signés, archives dans dist/electron/release
	rm -rf $(ELECTRON_DIR)
	mkdir -p $(ELECTRON_DIR)/stage/dist/pomodoro-tdah
	cp -R electron $(ELECTRON_DIR)/stage/
	cp -R $(DIST) $(ELECTRON_DIR)/stage/dist/pomodoro-tdah/
	sed -i '' 's|<base href="/">|<base href="./">|' $(ELECTRON_DIR)/stage/dist/pomodoro-tdah/browser/index.html # file:// : assets relatifs
	node -e 'const p=require("./package.json");require("fs").writeFileSync(process.argv[1],JSON.stringify({name:"pomodoro-tdah",productName:"Pomodoro Accessibilité",version:p.version,main:"electron/main.js",private:true},null,2))' $(ELECTRON_DIR)/stage/package.json
	npx -y @electron/packager $(ELECTRON_DIR)/stage "Pomodoro Accessibilité" --electron-version=$(ELECTRON_VERSION) --platform=darwin --arch=arm64 --asar --icon=electron/icon --out=$(ELECTRON_DIR)/out --overwrite
	npx -y @electron/packager $(ELECTRON_DIR)/stage "Pomodoro Accessibilité" --electron-version=$(ELECTRON_VERSION) --platform=win32 --arch=x64 --asar --icon=electron/icon --out=$(ELECTRON_DIR)/out --overwrite
	codesign --force --deep --sign - "$(ELECTRON_DIR)/out/Pomodoro Accessibilité-darwin-arm64/Pomodoro Accessibilité.app"
	mkdir -p $(ELECTRON_DIR)/release
	cd $(ELECTRON_DIR)/out && ditto -c -k --sequesterRsrc --keepParent "Pomodoro Accessibilité-darwin-arm64" "../release/Pomodoro-Accessibilite-$(APP_VERSION)-mac-arm64.zip"
	cd $(ELECTRON_DIR)/out && ditto -c -k --sequesterRsrc --keepParent "Pomodoro Accessibilité-win32-x64" "../release/Pomodoro-Accessibilite-$(APP_VERSION)-win-x64.zip"
	cd $(ELECTRON_DIR)/release && shasum -a 256 * > SHA256SUMS
	@echo "✓ archives et SHA256SUMS dans $(ELECTRON_DIR)/release"

clean: ## Supprime les artefacts de build
	rm -rf dist $(WWW) .angular/cache
