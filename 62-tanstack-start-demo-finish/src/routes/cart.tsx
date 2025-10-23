import {Await, createFileRoute, useRouter} from '@tanstack/react-router'
import {createServerFn} from '@tanstack/react-start';
import {persistFruitToDb, readFruitsFromDb} from '../db';


const fetchFruits = createServerFn({method: 'GET'})
  .handler(async () => {
      return readFruitsFromDb()
    }
  )

const persistFruit = createServerFn({method: 'POST'})
  .inputValidator((frutiName: string) => frutiName)
  .handler(async (args) => {
      return persistFruitToDb(args.data)
    }
  )

async function loader() {
  console.log('Cart Loader');
  let fruits = await fetchFruits();
  return {fruits};
}

export const Route = createFileRoute('/cart')({
  ssr: true,
  loader: async () => loader(),
  component: RouteComponent,
})

function RouteComponent() {
  const loaderData = Route.useLoaderData();
  let router = useRouter();

  async function addFruit() {
    console.log('Adding Fruit')
    await persistFruit({data: new Date().toISOString()})
    router.invalidate();
  }

  console.log('Rendering Cart', loaderData)
  return (
    <div>
      <article>
        <button onClick={addFruit}> Add Fruit</button>
      </article>
      <h1>Cart Display</h1>
      <article>
        <ul>
            {
              loaderData.fruits.map((fruit) => (
                <li key={fruit}>{fruit}</li>
              ))
            }
        </ul>
        {/*<ul>*/}
        {/*  <Await promise={loaderData.fruits} fallback={<div>Loading...</div>}>*/}
        {/*    {*/}
        {/*      (fruits) => fruits.map((fruit) => (*/}
        {/*        <li key={fruit}>{fruit}</li>*/}
        {/*      ))*/}
        {/*    }*/}
        {/*  </Await>*/}
        {/*</ul>*/}
      </article>
    </div>

  )
}
