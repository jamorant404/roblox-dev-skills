# `local` vs `const` Deep Dive (EN / ID)

## Bahasa Indonesia — Pengertian `local` dan `const`

### 1. Apa itu `const`?
`const` adalah kata kunci deklarasi variabel di Luau modern untuk membuat **binding lokal yang tidak dapat di-assign ulang (immutable binding)**.
- Setelah `const NAMA = nilai` dibuat, kamu **tidak bisa** menulis `NAMA = nilaiLain` lagi di scope yang sama.
- Cocok untuk:
  - Mengambil service: `const Players = game:GetService("Players")`
  - Mengimpor module: `const ShopController = require(...)`
  - Referensi UI / Folder yang tetap: `const HUD = playerGui:WaitForChild("HUD")`
  - Konstanta & konfigurasi: `const MAX_SLOTS = 20`, `const CONFIG = table.freeze({ ... })`
  - Fungsi helper: `const function hitungHarga(jumlah: number): number ... end`

> **Catatan Penting (`table.freeze`)**: `const` hanya mengunci *variabelnya*, bukan isi tabel di dalamnya. Jika kamu ingin isi tabel juga tidak bisa diubah, wajib gunakan `const DATA = table.freeze({ ... })`.

### 2. Apa itu `local`?
`local` adalah kata kunci deklarasi variabel lokal yang **bersifat mutable (nilainya boleh diubah / di-assign ulang)**.
- Cocok untuk:
  - Status yang berubah-ubah: `local isOpen: boolean = false`
  - Penghitung / skor / timer: `local coins: number = 0`, `local cooldown: number = 3`
  - Variabel yang nilainya diisi nanti atau diganti: `local activeTarget: Model? = nil`

### 3. Ringkasan Kapan Pakai `const` vs `local`
- **Tanya diri sendiri:** "Apakah variabel ini perlu di-assign ulang (`x = ...`) nanti?"
  - **Tidak perlu** -> Gunakan **`const`**.
  - **Perlu diubah** -> Gunakan **`local`**.

---

## English — Rules & Edge Cases

### Shadowing & Scopes
Both `const` and `local` are lexically scoped to the enclosing block (`do ... end`, `if ... then ... end`, `for ... do ... end`, `function ... end`). You can shadow an outer `const` inside a narrower inner block when narrowing an optional value:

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

### Checklist Before Finishing Any Luau Script
1. Every service (`game:GetService(...)`) uses `const`.
2. Every `require(...)` uses `const`.
3. Every static config table uses `const` + `table.freeze(...)`.
4. Every helper function that isn't reassigned uses `const function`.
5. Only genuinely mutable state variables use `local`.
