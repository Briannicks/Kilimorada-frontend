// SMS broadcasts to farmers.
import { api } from "./client";

export function getBroadcasts(filters = {}) {
  return api.get("/broadcasts", filters);
}

// message: max characters is 160. targetCrop: e.g. "Maize", or empty for all farmers.
// translate: true = each farmer gets it in the language they chose on USSD (machine translated),
//            false = everyone gets exactly what you wrote.
// broadcast and sms: { sent, failed, languages: { kln: { sent, failed, translated } } }   (400 if no farmers match)
export function sendBroadcast({ message, targetCrop, translate = true }) {
  return api.post("/broadcasts", {
    message,
    target_crop: targetCrop || null,
    translate,
  });
}