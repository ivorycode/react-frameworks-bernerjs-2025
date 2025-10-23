// @ts-nocheck
import { AsyncDatabase } from "promised-sqlite3";

export const DATA_PATH = "/Users/jbandi/Dev/CourseRepos/cas-html5-js-2025/60-FullStack/99-data";


interface MessageRow {
  id: number;
  text: string;
}
const QUERY = "SELECT * FROM MESSAGE WHERE ID = 1";

const db = await AsyncDatabase.open(`${DATA_PATH}/db.sqlite`);
console.log("Connected to Database");

export async function getData() {
  // return new Promise<string>((resolve) => {
  //   setTimeout(() => {
  //     resolve(JSON.stringify({ id: 1, text: "Hello from Backend!" }));
  //   }, 1000);
  // });
  const row = await db.get<MessageRow>(QUERY);
  return JSON.stringify(row);
}
