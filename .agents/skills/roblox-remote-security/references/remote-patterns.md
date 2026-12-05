# Secure RemoteEvent Patterns (`roblox-remote-security`)

## 1. Centralized Typed Remotes (`ReplicatedStorage.Modules.Remotes`)

```luau
--!strict
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const RunService = game:GetService("RunService")

const FOLDER_NAME: string = "RemoteInstances"
const IS_SERVER: boolean = RunService:IsServer()

const function resolveFolder(): Folder
	if IS_SERVER then
		const existing = ReplicatedStorage:FindFirstChild(FOLDER_NAME)
		if existing and existing:IsA("Folder") then
			return existing
		end
		const folder = Instance.new("Folder")
		folder.Name = FOLDER_NAME
		folder.Parent = ReplicatedStorage
		return folder
	end
	return ReplicatedStorage:WaitForChild(FOLDER_NAME) :: Folder
end

const remoteFolder = resolveFolder()

const function getRemoteEvent(name: string): RemoteEvent
	if IS_SERVER then
		const existing = remoteFolder:FindFirstChild(name)
		if existing and existing:IsA("RemoteEvent") then
			return existing
		end
		const event = Instance.new("RemoteEvent")
		event.Name = name
		event.Parent = remoteFolder
		return event
	end
	return remoteFolder:WaitForChild(name) :: RemoteEvent
end

const Remotes = table.freeze({
	RequestBuyItem = getRemoteEvent("RequestBuyItem"),
	PurchaseResult = getRemoteEvent("PurchaseResult"),
})

return Remotes
```

---

## 2. Hardened Shop Purchase Handler (`ServerScriptService.Service.ShopService`)

```luau
--!strict
const Players = game:GetService("Players")
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const ServerScriptService = game:GetService("ServerScriptService")

const modulesFolder = ReplicatedStorage:WaitForChild("Modules")
const serviceFolder = ServerScriptService:WaitForChild("Service")

const Remotes = require(modulesFolder:WaitForChild("Remotes") :: ModuleScript)
const RemoteValidator = require(serviceFolder:WaitForChild("RemoteValidator") :: ModuleScript)

const SHOP_CATALOG = table.freeze({
	WoodenSword = table.freeze({ Price = 100 }),
	IronShield = table.freeze({ Price = 250 }),
})

const COOLDOWN_SECONDS: number = 0.35
const lastRequestByPlayer: { [Player]: number } = {}
const playerCoins: { [Player]: number } = {}

Players.PlayerAdded:Connect(function(player: Player)
	playerCoins[player] = 500
end)

Players.PlayerRemoving:Connect(function(player: Player)
	lastRequestByPlayer[player] = nil
	playerCoins[player] = nil
end)

Remotes.RequestBuyItem.OnServerEvent:Connect(function(player: Player, rawItemId: unknown, rawQuantity: unknown)
	-- 1. Rate limit first
	const now: number = os.clock()
	local lastTime: number = lastRequestByPlayer[player] or 0
	if now - lastTime < COOLDOWN_SECONDS then
		return
	end
	lastRequestByPlayer[player] = now

	-- 2. Validate every client input as unknown
	const itemId = RemoteValidator.safeString(rawItemId, 40)
	const quantity = RemoteValidator.integer(rawQuantity, 1, 10)
	if not itemId or not quantity then
		return
	end

	-- 3. Authoritative server catalog lookup (never accept price from client!)
	const itemData = (SHOP_CATALOG :: { [string]: { Price: number } })[itemId]
	if not itemData then
		return
	end

	const totalCost: number = itemData.Price * quantity
	local balance: number = playerCoins[player] or 0
	if balance < totalCost then
		Remotes.PurchaseResult:FireClient(player, false, "Insufficient coins")
		return
	end

	-- 4. Mutate state atomically on server, then notify client
	balance -= totalCost
	playerCoins[player] = balance
	Remotes.PurchaseResult:FireClient(player, true, itemId, quantity, balance)
end)

return {}
```
