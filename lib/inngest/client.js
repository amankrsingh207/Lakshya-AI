import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "LakshyaAi", // Unique app ID
  name: "LakshyaAi",
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});