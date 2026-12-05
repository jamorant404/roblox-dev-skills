# Reference Templates (`roblox-studio-architect`)

All templates strictly apply `--!strict`, `const` for immutable bindings, and `local` for mutable state.

---

## 1. `ServerScriptService.Service.AssetLoaderService` (ModuleScript)

```luau
--!strict
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const ServerStorage = game:GetService("ServerStorage")

const serverAssetsRoot = ServerStorage:WaitForChild("Assets")
const replicatedAssetsRoot = ReplicatedStorage:WaitForChild("Assets")

const activeRefCounts: { [string]: number } = {}

const AssetLoaderService = {}

const function makeKey(category: string, assetName: string): string
	return `{category}/{assetName}`
end

const function getOrCreateCategoryFolder(root: Instance, category: string): Folder
	const existing = root:FindFirstChild(category)
	if existing and existing:IsA("Folder") then
		return existing
	end

	const folder = Instance.new("Folder")
	folder.Name = category
	folder.Parent = root
	return folder
end

function AssetLoaderService.RequestAsset(category: string, assetName: string): Instance?
	const sourceCategory = serverAssetsRoot:FindFirstChild(category)
	if not sourceCategory then
		warn(`[AssetLoaderService] Missing ServerStorage.Assets category: {category}`)
		return nil
	end

	const sourceAsset = sourceCategory:FindFirstChild(assetName)
	if not sourceAsset then
		warn(`[AssetLoaderService] Missing asset "{assetName}" in ServerStorage.Assets.{category}`)
		return nil
	end

	const targetCategory = getOrCreateCategoryFolder(replicatedAssetsRoot, category)
	const key = makeKey(category, assetName)
	const existingReplica = targetCategory:FindFirstChild(assetName)

	local refCount: number = activeRefCounts[key] or 0
	refCount += 1
	activeRefCounts[key] = refCount

	if existingReplica then
		return existingReplica
	end

	const cloned = sourceAsset:Clone()
	cloned.Parent = targetCategory
	return cloned
end

function AssetLoaderService.ReleaseAsset(category: string, assetName: string): ()
	const key = makeKey(category, assetName)
	local refCount: number? = activeRefCounts[key]
	if not refCount then
		return
	end

	refCount -= 1
	if refCount > 0 then
		activeRefCounts[key] = refCount
		return
	end

	activeRefCounts[key] = nil
	const targetCategory = replicatedAssetsRoot:FindFirstChild(category)
	if targetCategory then
		const replica = targetCategory:FindFirstChild(assetName)
		if replica then
			replica:Destroy()
		end
	end
end

return AssetLoaderService
```

---

## 2. `ServerScriptService.Service.Main` (Script)

```luau
--!strict
const ServerScriptService = game:GetService("ServerScriptService")

const serviceFolder = ServerScriptService:WaitForChild("Service")
const AssetLoaderService = require(serviceFolder:WaitForChild("AssetLoaderService") :: ModuleScript)

export type ServiceModule = {
	Init: (() -> ())?,
	Start: (() -> ())?,
}

const loadedServices: { ServiceModule } = {}

for _, child in serviceFolder:GetChildren() do
	if child:IsA("ModuleScript") then
		const ok, mod = pcall(require, child)
		if ok and type(mod) == "table" then
			table.insert(loadedServices, mod :: ServiceModule)
		elseif not ok then
			warn(`[Main] Failed to require service {child.Name}: {mod}`)
		end
	end
end

for _, service in loadedServices do
	if service.Init then
		service.Init()
	end
end

for _, service in loadedServices do
	if service.Start then
		task.spawn(service.Start)
	end
end

assert(AssetLoaderService ~= nil, "AssetLoaderService must be initialized")
```

---

## 3. `StarterPlayer.StarterPlayerScripts.ClientMain` (LocalScript)

```luau
--!strict
const Players = game:GetService("Players")
const ReplicatedStorage = game:GetService("ReplicatedStorage")

const localPlayer = Players.LocalPlayer
const playerGui = localPlayer:WaitForChild("PlayerGui")
const hud = playerGui:WaitForChild("HUD") :: ScreenGui
const frames = hud:WaitForChild("Frames")
const centerFrames = frames:WaitForChild("Center")

const controllersFolder = ReplicatedStorage:WaitForChild("Controllers")

export type UIController = {
	Init: (centerRoot: Instance) -> (),
	Open: (() -> ())?,
	Close: (() -> ())?,
}

const loadedControllers: { [string]: UIController } = {}
local loadedCount: number = 0

for _, moduleScript in controllersFolder:GetChildren() do
	if moduleScript:IsA("ModuleScript") then
		const ok, controller = pcall(require, moduleScript)
		if ok and type(controller) == "table" then
			const typedController = controller :: UIController
			if typedController.Init then
				loadedControllers[moduleScript.Name] = typedController
				loadedCount += 1
				typedController.Init(centerFrames)
			end
		elseif not ok then
			warn(`[ClientMain] Failed to require {moduleScript.Name}: {controller}`)
		end
	end
end

print(`[ClientMain] Initialized {loadedCount} Controllers`)
```

---

## 4. `ReplicatedStorage.Controllers.ShopController` (ModuleScript)

```luau
--!strict
const CONFIG = table.freeze({
	FrameName = "Shop",
})

local shopFrame: GuiObject? = nil
local isOpen: boolean = false

const ShopController = {}

function ShopController.Init(centerRoot: Instance): ()
	const found = centerRoot:FindFirstChild(CONFIG.FrameName)
	if found and found:IsA("GuiObject") then
		shopFrame = found
		found.Visible = false
	else
		warn(`[ShopController] Frame "{CONFIG.FrameName}" not found under HUD.Frames.Center`)
	end
end

function ShopController.Open(): ()
	if not shopFrame or isOpen then
		return
	end
	isOpen = true
	shopFrame.Visible = true
end

function ShopController.Close(): ()
	if not shopFrame or not isOpen then
		return
	end
	isOpen = false
	shopFrame.Visible = false
end

function ShopController.Toggle(): ()
	if isOpen then
		ShopController.Close()
	else
		ShopController.Open()
	end
end

function ShopController.IsOpen(): boolean
	return isOpen
end

return ShopController
```
