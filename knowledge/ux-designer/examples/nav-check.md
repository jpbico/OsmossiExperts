# Example: navigation check against the tab-bar rules

Rule used: docs/hig-tab-bars.md (navigation not actions, always visible, clear labels, no overflow).

ERP PWA proposal: bottom bar `Home | Marketing | Finance | + New post`.
- `+ New post` is an action, so it moves out of the bar into the Marketing screen header. **Change.**
- Four labelled sections fit; no "More" tab needed. **OK.**
- The bar must stay visible inside Marketing > Calendar. **Check in QA.**
