const TAG_KEY = "hide";
const VALUE_1 = "anyai";
const VALUE_2 = "genai";
const RULE_ID = 1;

async function applyTagValue(tagValue) {
  await browser.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: [
      {
        id: RULE_ID,
        priority: 1,
        action: {
          type: "redirect",
          redirect: {
            transform: {
              queryTransform: {
                addOrReplaceParams: [
                  { key: TAG_KEY, value: tagValue }
                ]
              }
            }
          }
        },
        condition: {
          urlFilter: "||content.luanti.org",
          resourceTypes: ["main_frame"]
        }
      }
    ]
  });

  await browser.action.setBadgeText({ text: tagValue === VALUE_1 ? "any" : "gen" });
  await browser.action.setTitle({ title: `Active tag: ${tagValue}` });
}

browser.runtime.onInstalled.addListener(async () => {
  await browser.storage.local.set({ currentTag: VALUE_1 });
  await applyTagValue(VALUE_1);
});

browser.action.onClicked.addListener(async () => {
  const { currentTag } = await browser.storage.local.get("currentTag");
  const nextTag = currentTag === VALUE_1 ? VALUE_2 : VALUE_1;

  await browser.storage.local.set({ currentTag: nextTag });
  await applyTagValue(nextTag);
});
