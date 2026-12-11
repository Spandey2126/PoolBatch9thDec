import axios from "axios";

export async function queryLLM(prompt: string) {
  const response = await axios.post("http://localhost:11434/api/generate", {
    model: "llama3",
    prompt: prompt,
    stream: false
  });
  return response.data.response;
}