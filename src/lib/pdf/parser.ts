type PDFResult = { text: string; numpages: number; info: Record<string, unknown> };
type PDFParser = (buf: Buffer) => Promise<PDFResult>;

async function loadPDF(): Promise<PDFParser> {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return require("pdf-parse") as PDFParser;
}

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  const pdf = await loadPDF();
  const data = await pdf(buffer);
  return data.text;
}

export async function extractPDFMetadata(buffer: Buffer) {
  const pdf = await loadPDF();
  const data = await pdf(buffer);
  return {
    pages: data.numpages,
    text: data.text,
    info: data.info,
  };
}
