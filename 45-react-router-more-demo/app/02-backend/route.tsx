import {Container} from "./Container";
import {readServerData} from '~/02-backend/serverData';
import {type Route} from '../../.react-router/types/app/02-backend/+types/route';

export async function loader() {
  const serverData = await readServerData();
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Loaded data on the server:", serverData);
  return serverData;
}

export default function BackendPage({loaderData} : Route.ComponentProps) {
  console.log("Rendering the backend route:", loaderData);
  return (
    <article>
      <h1>Backend Page</h1>
      <Container data={loaderData}/>
    </article>
  );
}
