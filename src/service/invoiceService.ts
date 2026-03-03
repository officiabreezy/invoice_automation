import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const processInvoice = async (fileBuffer: Buffer) => {

    try {

      const mockResponse = {
      invoice_number: "INV-001",
      date: "2026-03-02",
      vendor: "Test Company Ltd",
      total_amount: "$1,500.00",
      items: [
        { description: "Service A", quantity: 1, price: "$1,000.00" },
        { description: "Service B", quantity: 2, price: "$500.00" }
      ]
      };

      return mockResponse;

    //     const file = await openai.files.create({
    //     file: new File([fileBuffer], "invoice.pdf", { type: "application/pdf" }),
    //     purpose: "assistants",
    //     });

    //     const response = await openai.responses.create({
    //         model: "gpt-4.1-mini",
    //         text: {
    //             format:{ type: "json_object" }
    //         },
    //         input: [
    //             {
    //                 role: "user",
    //                 content: [
    //         {
    //           type: "input_text",
    //           text: "Extract invoice details and return JSON only.",
    //         },
    //         {
    //          type: "input_file",
    //          file_id: file.id,
    //        },
    //       ],
    //     },
    //   ],
    // });


    //   const extractedText = response.output_text;

    // if (!extractedText) {
    //   throw new Error("No data extracted from invoice.");
    // }

    // const cleaned = extractedText
    //   .replace(/```json/g, "")
    //   .replace(/```/g, "")
    //   .trim();

    // return JSON.parse(cleaned);

  } catch (error) {
    console.error("Error processing invoice:", error);
    throw error;
  }
};

export { processInvoice };