# `local` vs `const` Deep Dive

## 1. What is `const`?
`const` declares an **immutable local binding** in modern Luau. Once `const NAME = value` is initialized, reassigning `NAME = otherValue` in the same scope throws a compile/type error.

Use `const` for:
- Engine services: `const Players = game:GetService("Players")`
- Required modules: `const ShopController = require(...)`
- Fixed UI / instance references: `const HUD = playerGui:WaitForChild("HUD")`
- Constants & frozen configs: `const MAX_SLOTS = 20`, `const CONFIG = table.freeze({ ... })`
- Pure or helper functions: `const function calculateTotal(price: number, qty: number): number ... end`

> **Important (`table.freeze`)**: `const` locks the *variable binding*, not the contents of a mutable table. Whenever a table's contents must also be read-only, combine `const` with `table.freeze({ ... })`.

## 2. What is `local`?
`local` declares a **mutable local variable** whose value is expected to change during execution.

Use `local` for:
- Runtime state flags: `local isOpen: boolean = false`
- Counters, scores, and timers: `local coins: number = 0`, `local cooldown: number = 3`
- Late-initialized or replaceable handles: `local activeTarget: Model? = nil`

## 3. Quick Decision Rule
Ask yourself: **"Will this variable ever be reassigned (`x = ...`)?"**
- **No** -> Use **`const`**.
- **Yes** -> Use **`local`**.

---

## 4. Scoping, Narrowing & `pcall` Patterns

### Shadowing & Optional Narrowing
Both `const` and `local` are lexically scoped to their enclosing block (`do ... end`, `if ... then ... end`, `for ... do ... end`, `function ... end`). You can create a narrowed `const` binding inside a conditional branch:

```luau
--!strict
local selectedItem: string? = "GoldenSword"

if selectedItem then
	const itemName: string = selectedItem -- safely narrowed immutable binding
	print(`Equipping {itemName}`)
end
```

### Multi-Return `pcall` Pattern
Use `const` for the immediate `pcall` result in each block:

```luau
--!strict
const DataStoreService = game:GetService("DataStoreService")
const store = DataStoreService:GetDataStore("PlayerProfiles")

const function loadProfile(userId: number): (boolean, any)
	const ok, data = pcall(function()
		return store:GetAsync(`Player_{userId}`)
	end)
	return ok, data
end
```

### Pre-Commit Checklist
1. Every `game:GetService(...)` uses `const`.
2. Every `require(...)` uses `const`.
3. Every static config table uses `const` + `table.freeze(...)`.
4. Every helper function that is never reassigned uses `const function`.
5. Only genuinely mutable state variables use `local`.
