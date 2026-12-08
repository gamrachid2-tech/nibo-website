/* ============================================================
   NIBO SETTINGS — edit everything configurable in this file.
   ============================================================ */
export const SETTINGS = {
  launchTarget:"2026-12-12T21:00:00Z", // FIXED launch moment (UTC) — same for every visitor and device. Change this to move the launch.
  launchHours:120,               // only used if launchTarget is null (per-browser fallback)
  storageKey:"nibo_launch_target_v1",
  buyUrl:"https://pump.fun/coin/AeK4XVddaSvdUXGJkrDq6xZ4bqnXeHwfd9U4Fc6opump", // official Pump.fun page (opens in a new tab)
  socials:{x:"https://x.com/NIBOonSol",telegram:"https://t.me/nibocoinonsol"}, // official links; leave "" to show "Coming Soon"
  contractAddress:"AeK4XVddaSvdUXGJkrDq6xZ4bqnXeHwfd9U4Fc6opump",           // paste real Solana contract address when available
  announceTitle:"JOIN THE NIBO COMMUNITY!",
  announceText:"Our official X and Telegram channels are open. Follow along for launch updates!",
  tickerMessages:["🚀 NIBO IS GETTING READY!","👑 THE LITTLE LEGEND IS COMING!","🌙 SMALL GECKO. BIG DREAMS.","🔥 JOIN THE NIBO COMMUNITY!"],
  disclaimer:"NIBO is a meme coin created for entertainment and community engagement. Cryptocurrency is risky. No price appreciation or financial returns are guaranteed.",
};
