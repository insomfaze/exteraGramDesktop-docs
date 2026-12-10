# Publishing to the catalog

exteraGram Desktop has a plugin catalog: **Settings → exteraGram → Plugins → Plugin Catalog**.
Plugins from the catalog install in one click, update from the same window and are marked as
**Trusted source**. The exteraGram Desktop team reviews every version before it is published.

This page explains how to get there: what to prepare, how to send a plugin, what is checked and how
to update it later.

## In short

1. Build a `.plugin` (see [Your first plugin](./getting-started.md)). Make sure it installs and works
   for you.
2. Open the bot [@ExteraGramDesktopApp](https://t.me/ExteraGramDesktopApp) and send the file. In the
   file caption, write what is new in this version.
3. The bot immediately shows the result of the automatic check. Then the version is reviewed by hand.
4. The bot tells you when the version is approved or rejected. Once approved, the plugin appears in the
   catalog.

## Before sending

**`metainfo.json`**

- `id` is the permanent identifier of the plugin. The catalog uses it to tell an update of the same
  plugin from a new one. Pick it once and never change it.
- `name`, `description`, `author` are what users see in the catalog. Write the description for people:
  what the plugin does and where to find it in the interface.
- `version`: every submission has its own version, and it must be greater than the last published one:
  `1.0.0` → `1.0.1` → `1.1.0`. Versions are compared part by part as numbers.

**Icon.** Put a square image into the archive and reference it in `metainfo.json` (`"icon": "icon.png"`).
PNG, JPEG and SVG up to 512 KB are accepted. Without an icon the catalog shows a default one.

**Archive**

- `metainfo.json` and `main.py` are at the root of the archive. Other files can go into folders.
- The archive is up to 20 MB, up to 64 MB unpacked.
- Python files must be UTF-8.
- Do not put prebuilt `.dll`, `.pyd`, `.exe` or scripts (`.bat`, `.ps1`, `.js` and so on) into the
  archive: their code cannot be reviewed. See below about DLLs.

## Sending through the bot

The bot is your author cabinet. It has four buttons at the bottom:

| Button | What it shows |
|---|---|
| **Кабинет** (Cabinet) | How many times your plugins were downloaded, how many of them are in the catalog, how many versions you sent, the dates of your last submission and last new plugin |
| **Мои плагины** (My plugins) | Your plugins. Tap a plugin to see its status and version, update it, change its name or description, or ask to remove it from the catalog |
| **Мои запросы** (My requests) | The status of every version and request you sent. Rejected ones show the reason |
| **Отправить плагин** (Send a plugin) | A reminder of how to send one |

A new plugin is sent simply as a file in the chat with the bot. Whoever first sends a plugin with a new
`id` becomes its author: updates of that plugin are accepted only from them.

If another author already has a plugin with this `id`, the bot refuses. Change the `id` then.

The limit is 10 submissions a day.

## Automatic check

Right after you send a plugin, the analyzer checks it. It is the same analyzer that runs in the client's
install window. It does not run the code: it reads it and lists what the plugin gets access to. For each
finding the bot shows where it was found, for example `main.py:42`.

Findings have three levels:

- **Critical**: access that can do serious harm: Telegram session files, signing in to the account
  from another device, custom DLLs, direct access to the client's memory, sending data to a bot or a
  webhook.
- **Dangerous**: noticeable changes of behavior: intercepting internal client functions, deleting
  messages, joining chats on the user's behalf, ghost mode.
- **Notice**: things that are normal for plugins but worth knowing: network access, reading message
  history, writing files.

**A finding is not a rejection.** Many good plugins intercept client functions or use the network.
The check tells the reviewer where to look and lets users understand what they install. But if your
plugin does not actually need some access, remove it: the review will go faster.

What the analyzer reports:

| Finding | When it appears |
|---|---|
| Prebuilt DLLs or scripts | The archive contains `.dll`, `.pyd`, `.exe`, `.bat`, `.ps1`, `.js` and similar |
| Loads its own DLLs into the client | Uses `extera.extensions` |
| Direct client memory access | Uses `extera.memory` |
| Intercepts client functions | `extera.hooks`, `hook_method`; the function names are shown, for example `Data::OnlineText` |
| Calls client functions | `extera.native` |
| Calls Windows directly | `ctypes`, `cffi`, `winreg` and similar |
| Code that is not in the files | `exec`/`eval` of data, `marshal`, `pickle`, loading code at run time |
| Encoded data | Large base64 blocks, `base64.b64decode`, `zlib.decompress`, `bytes.fromhex` |
| Starts programs | `subprocess`, `os.system`, `os.startfile` |
| Uses the network | `requests`, `urllib`, `socket` and so on; addresses found in the code are shown |
| Sends data to a bot or webhook | Network plus `api.telegram.org`, Discord or webhook.site addresses |
| Telegram session files | Paths to `tdata` |
| Reads messages or contacts and uses the network | Reading history or contacts in a plugin that also uses the network |
| Signs in from another device | `auth.exportAuthorization` and similar methods |
| Stars, gifts, payments | `payments.*` methods |
| Deletes messages, chats, contacts | `messages.deleteMessages`, `channels.deleteChannel` and so on |
| Joins chats | `channels.joinChannel`, `messages.importChatInvite` |
| Ghost mode | A request hook reacts to `messages.readHistory`, `account.updateStatus`, `messages.setTyping` |
| Computer info, clipboard | `os.environ`, `platform`, `getpass`, reading the clipboard |
| Files outside the plugin folder | Paths to `AppData`, `Desktop`, `Documents`, `Path.home()` |

## Manual review

The reviewer reads the whole code. For updates they see exactly what changed since the last approved
version, so small updates are reviewed quickly.

A version is rejected if the plugin:

- hides what it does: obfuscated code, code downloaded from the internet;
- sends user data anywhere without explicit consent;
- bypasses Telegram restrictions: protected, paid or view-once content;
- enables ghost mode;
- does not work, breaks the client or does something other than its description says.

If a version is rejected, the bot sends the reason. Fix it and send **the same version again**: the
previous attempt is forgotten, you do not need to raise the version number.

## Plugins with DLLs

If a plugin needs its own native code ([extera.extensions](./native-extensions.md)), the catalog does
not publish a DLL built by the author. Instead:

1. Send the `.plugin` with the DLL as usual. The bot detects the DLL and asks for the sources.
2. Send the sources as one `.zip`: the code (`.c`, `.cpp`, `.h`, `.rs` and so on) and a build file
   (`CMakeLists.txt`, `.vcxproj` or `build.bat`). No prebuilt `.dll`, `.obj`, `.lib` or `.pdb` in it.
3. The team builds the DLL from your sources and puts it into the package in place of yours. That build
   is what gets published.

Until the sources arrive, the version waits and is not reviewed. The "waiting for DLL sources" status is
shown in **Мои запросы**.

## Updates

1. Raise `version` in `metainfo.json`. Keep the `id`.
2. In the bot: **Мои плагины** → the plugin → **Обновить** (Update), then send the file. Write what is new
   in the caption: users will see it.
3. Once approved, the new version replaces the old one in the catalog. People who installed the plugin
   get an **Update** button in the catalog.

While a new version is under review, users keep getting the previous one.

## Name, description, removal

In **Мои плагины** → the plugin:

- **Изменить название**, **Изменить описание** (change name or description) change what the catalog
  shows without a new version.
- **Попросить убрать из каталога** (ask to remove from the catalog): the plugin disappears from the
  catalog, and people who installed it see a warning that it was revoked.

These are requests: the team confirms them too. Their status is in **Мои запросы**.

## Trusted source

The client treats a plugin as trusted only if its file exactly matches an approved version from the
catalog (by SHA-256). The list of approved versions is signed with the catalog key, and the client checks
the signature. So:

- any change to the file after publishing, even one byte, makes the plugin **Unknown source**;
- **Trusted source** cannot be obtained by renaming the file or editing `metainfo.json`.

A trusted plugin gets native access ([extera.native](./hook-engine.md), [extera.memory](./memory-api.md),
[extera.extensions](./native-extensions.md)) without asking the user separately: its code has already
been reviewed. A plugin from another source asks for permission the first time it needs it.

If a plugin is removed from the catalog, people who installed it see a warning with the reason in their
plugin list.

## New plugins channel

Approved plugins and updates are posted to the exteraGram Desktop channel: a post with the description
and the `.plugin` file itself. A file from the channel installs the same way, with a tap, and is also
marked as Trusted source.
