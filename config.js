/*
  Public browser configuration only.
  Never put a Telegram bot token or database password here.
*/
window.VIDEOSPACE_CONFIG = {
  // New game backend: Cloudflare Worker (Durable Objects). Fill in after deploy.
  GAME_API_URL: "https://ccitystorylove-game.aungwaiyanhtun786.workers.dev",
  // AdsGram Reward block (Watch ads mission)
  ADSGRAM_BLOCK_ID: "58330",
  // Visual Novel ads. Reward ads (unlock scenes, petal hint) use VN_REWARD_BLOCK_ID, or ADSGRAM_BLOCK_ID if empty.
  VN_REWARD_BLOCK_ID: "",
  // Optional AdsGram *Interstitial* block shown between scenes (leave "" to turn off)
  VN_INTERSTITIAL_BLOCK_ID: "",
  VN_INTERSTITIAL_EVERY: 2,
  // Eternal Flower shop: outfit price (City Coins) and Special Scene Pass price (Telegram Stars). Keep VN_PASS_STARS equal to the backend.
  VN_OUTFIT_COINS: 100,
  VN_PASS_STARS: 50,
  TELEGRAM_BOT_USERNAME: "Fetish_OnlyFan_bot"
};
