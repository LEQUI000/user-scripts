# user-scripts

A collection of userscripts I use to make my working life easier.

## Scripts

| Script | What it does | Install |
| --- | --- | --- |
| [Ubersmith Shift-Click Select](ubersmith-selector.user.js) | Restores shift-click range selection of tickets in any Ubersmith ticket list. | [Install](https://github.com/LEQUI000/user-scripts/raw/main/ubersmith-selector.user.js) |

## Installing

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Click the **Install** link for the script in the table above.
3. Confirm the install prompt your userscript manager opens.

To pick up changes, bump `@version` in the script's header; userscript managers only update when the version number increases.

## Ubersmith Shift-Click Select

`ubersmith-selector.user.js` · v1.1.0

**Usage:** click one ticket checkbox, then hold **Shift** and click another. Every ticket between the two is set to match the second click, so the same move works for checking or unchecking a range.

**How it behaves**

- Runs on any page whose path contains `admin/supportmgr/`, so it works on any Ubersmith host without editing a hostname.
- Only counts **visible, enabled** ticket checkboxes (`selected_ticket[...]`); hidden or disabled rows are skipped.
- Fires `input` and `change` events on each checkbox it changes, so Ubersmith's own selection counter and bulk-action controls update as if you had clicked each one.
- Stops the browser from highlighting page text during a Shift+click.
- Needs no special permissions (`@grant none`) and makes no network requests.
