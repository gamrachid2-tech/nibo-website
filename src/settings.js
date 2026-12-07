/* ============================================================
   NIBO SETTINGS — edit everything configurable in this file.
   ============================================================ */
export const SETTINGS = {
  launchTarget:null,            // e.g. "2026-12-25T18:00:00Z". null = starts 72h from first visit (saved in browser)
  launchHours:72,
  storageKey:"nibo_launch_target_v1",
  socials:{x:"",telegram:""},   // paste real URLs here AFTER launch to activate buttons
  contractAddress:"",           // paste real Solana contract address when available
  notifyEndpoint:"",            // placeholder: URL of your email service (POST {email}). Empty = saved on this device only
  announceTitle:"OUR SOCIAL COMMUNITY IS COMING SOON!",
  announceText:"Official X and Telegram channels will be announced in 3 days.",
  tickerMessages:["🚀 NIBO IS GETTING READY!","👑 THE LITTLE LEGEND IS COMING!","🌙 SMALL GECKO. BIG DREAMS.","🔥 JOIN THE NIBO COMMUNITY!"],
  disclaimer:"NIBO is a meme coin created for entertainment and community engagement. Cryptocurrency is risky. No price appreciation or financial returns are guaranteed.",
};
