import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const baseURL = process.env.CONFLUENCE_BASE_URL!;
const email = process.env.CONFLUENCE_EMAIL!;
const token = process.env.CONFLUENCE_API_TOKEN!;

const auth = Buffer.from(`${email}:${token}`).toString("base64");

const client = axios.create({
  baseURL,
  headers: {
    Authorization: `Basic ${auth}`,
    Accept: "application/json",
  },
});

export async function searchPages(query: string) {
  const response = await client.get(
    `/wiki/rest/api/search?cql=space="OA" AND type=page AND text~"${query}"`,
    {
      params: {
        cql: `text ~ "${query}"`,
      },
    },
  );

  return response.data.results.map((page: any) => ({
    id: page.content.id,
    title: page.content.title,
    url: `${baseURL}/wiki${page.url}`,
  }));
}
