import { Container } from "./Container";
import { readServerData, writeServerData } from "./serverData";
import { Suspense } from "react";
import {Await, Form} from 'react-router';
import {type Route} from '../../.react-router/types/app/08-actions/+types/route';

export async function loader() {
  const serverData = readServerData();
  console.log("Loading data on the server:", serverData);
  return { serverData };
}

export async function action({ request }: Route.LoaderArgs) {
  const data = await request.formData();
  console.log("Action on the server", data.get("count"));
  // Validate and parse Data i.e. with Zod
  const count = parseInt(data.get("count") as string);

  await writeServerData(count);
}

export default function BackendPage({loaderData} : Route.ComponentProps) {
  // const fetcher = useFetcher();
  //
  // function incrementCount(count: number) {
  //   fetcher.submit({ count }, { method: "post" });
  // }

  console.log("Rendering the action route:", loaderData);
  return (
    <div>
      <h1>Streaming Page</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <Await resolve={loaderData.serverData}>
          {(data) => (
            <div>
              <Container data={data} />
              <Form method="post">
                <input type="hidden" name="count" value={data} />
                <button type="submit">Increment</button>
              </Form>
              {/*<button onClick={() => incrementCount(data)}>Inc</button>*/}
            </div>
          )}
        </Await>
      </Suspense>
    </div>
  );
}
