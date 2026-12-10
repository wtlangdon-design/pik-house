# Pick House (Alexa skill)

"Alexa, ask Pick House …" / "Alexa, open Pick House" hands everything you say to Pik.

- Skill: Alexa developer console, skill "Pick House" (custom model, English US, provision your own).
- Interaction model: `models/en-US.json` (paste into Build > JSON Editor, then Build).
- Endpoint: HTTPS, the hub's Nabu Casa remote address + `/api/pik_alexa`, "certificate from a trusted
  certificate authority". The hub answers it itself: `ha/custom_components/pik_alexa` checks Amazon's
  signature on every request and asks Pik through `script.pik_alexa_ask` (`ha/packages/pik_alexa.yaml`).
- Amazon stopped Alexa-hosted skills on 2026-12-08, which is why there's no Lambda.
