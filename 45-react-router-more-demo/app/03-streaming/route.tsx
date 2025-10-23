import { Container } from "./Container";
import { readServerData } from "./serverData";
import { Suspense } from "react";
import {Await} from 'react-router';
import {type Route} from '../../.react-router/types/app/03-streaming/+types/route';

export async function loader() {
  const serverData = readServerData();
  console.log("Loading data on the server:", serverData);
  return {serverData};
}
export default function StreamingPage({loaderData}: Route.ComponentProps) {
  console.log("Rendering the streaming route:", loaderData);
  return (
    <article>
      <h1>Streaming Page</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Await resolve={loaderData.serverData}>
          {(data) => <Container data={data} />}
        </Await>
      </Suspense>
    </article>
  );
}
