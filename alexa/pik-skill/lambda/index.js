/* Pick House: an Alexa skill that hands everything you say to Pik (the Pik House hub's Claude agent)
 * and speaks Pik's answer. "Alexa, ask Pick House to put on Judy Justice" / "Alexa, open Pick House".
 *
 * Alexa-hosted (Amazon runs it; no AWS account). It starts script.pik_alexa_ask in Home Assistant and
 * watches sensor.pik_alexa_reply for the answer. Alexa waits about 8 seconds for a skill; if Pik needs
 * longer, the skill says "Pik's on it" and the hub says the answer on the Echo when it's ready.
 *
 * Two settings below. HA_TOKEN is a Home Assistant long-lived access token that Tyler pastes in himself
 * (Home Assistant > your profile > Security > Long-lived access tokens). It never goes in the repo.
 */
const HA_URL = "PASTE_HOME_ASSISTANT_URL_HERE";   // e.g. the Nabu Casa remote address, no trailing slash
const HA_TOKEN = "PASTE_TOKEN_HERE";

const VOICE = "Matthew";      // Pik's voice (an Amazon Polly voice); "" for Alexa's own
const BUDGET_MS = 6300;       // how long to wait for Pik before handing off to the hub

const https = require("https");

function call(method, path, body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const u = new URL(HA_URL + path);
    const data = body ? JSON.stringify(body) : null;
    const req = https.request({
      method, hostname: u.hostname, port: u.port || 443, path: u.pathname + u.search,
      headers: { Authorization: "Bearer " + HA_TOKEN, "Content-Type": "application/json", ...(data ? { "Content-Length": Buffer.byteLength(data) } : {}) },
      timeout: timeoutMs,
    }, (res) => {
      let s = ""; res.on("data", (c) => (s += c));
      res.on("end", () => (res.statusCode >= 200 && res.statusCode < 300 ? resolve(s ? JSON.parse(s) : null) : reject(new Error("HA " + res.statusCode))));
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Pik writes for a screen sometimes: drop markdown, links and emoji before Alexa reads it
const plain = (s) => String(s || "")
  .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_#`>~|]/g, "")
  .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").replace(/\s+/g, " ").trim().slice(0, 6000);

function reply(text, { open = false, attrs = {} } = {}) {
  const t = esc(plain(text));
  const ssml = "<speak>" + (VOICE ? `<voice name="${VOICE}">${t}</voice>` : t) + "</speak>";
  const r = { outputSpeech: { type: "SSML", ssml }, shouldEndSession: !open };
  if (open) r.reprompt = { outputSpeech: { type: "SSML", ssml: "<speak>" + (VOICE ? `<voice name="${VOICE}">Anything else?</voice>` : "Anything else?") + "</speak>" } };
  return { version: "1.0", sessionAttributes: attrs, response: r };
}

async function askPik(text, attrs) {
  const started = Date.now();
  const id = "a" + started.toString(36) + Math.random().toString(36).slice(2, 7);
  try {
    await call("POST", "/api/services/script/turn_on", {
      entity_id: "script.pik_alexa_ask",
      variables: { text, request_id: id, conversation_id: attrs.conversation_id || "" },
    }, 3000);
  } catch (e) {
    console.log("start failed", e.message);
    return reply("I can't reach the house right now.");
  }
  while (Date.now() - started < BUDGET_MS) {
    await sleep(300);
    try {
      const s = await call("GET", "/api/states/sensor.pik_alexa_reply", null, 1500);
      if (s && s.state === id) {
        const a = s.attributes || {};
        const said = plain(a.speech);
        // a question back keeps the conversation open, so you can answer without "Alexa"
        const bye = /^(thanks|thank you|never ?mind|that's all|that's it|nothing|no thanks|goodbye|bye)\b/i.test(text.trim());
        const open = !bye && (/\?\s*$/.test(said) || !!attrs.chatting);
        return reply(said || "Done.", { open, attrs: { ...attrs, conversation_id: a.conversation_id || attrs.conversation_id || "" } });
      }
    } catch (e) { console.log("poll", e.message); }
  }
  return reply("Pik's on it.", { open: false, attrs });
}

exports.handler = async (event) => {
  const req = event.request || {};
  const attrs = (event.session && event.session.attributes) || {};
  if (req.type === "LaunchRequest") return reply("Pik here. What do you need?", { open: true, attrs: { ...attrs, chatting: true } });
  if (req.type === "SessionEndedRequest") return { version: "1.0", response: {} };
  if (req.type !== "IntentRequest") return reply("Sorry, I didn't catch that.");
  const name = req.intent && req.intent.name;
  if (name === "AMAZON.StopIntent" || name === "AMAZON.CancelIntent" || name === "AMAZON.NavigateHomeIntent") return reply("Okay.");
  if (name === "AMAZON.HelpIntent") return reply("Just say what you want, like: put Judy Justice on, or what's on the calendar this week.", { open: true, attrs });
  const slot = req.intent && req.intent.slots && req.intent.slots.query;
  const text = slot && slot.value;
  if (name !== "AskPikIntent" || !text) return reply("Sorry, I didn't catch that. Try again?", { open: true, attrs });
  return askPik(text, attrs);
};
