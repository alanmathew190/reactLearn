import OpenAI from "openai";

const openai = new OpenAI({
  apiKey:
    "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",
});

const response = openai.responses.create({
  model: "gpt-5-nano",
  input: "write a haiku about ai",
  store: true,
});

response.then((result) => console.log(result.output_text));
