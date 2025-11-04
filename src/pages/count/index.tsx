// SSG
import { GetStaticProps, InferGetStaticPropsType } from "next";


type PokemonCount= number;

export const getStaticProps = (async () => {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=9&offset=0");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { count } = await response.json();

    return { props: { count }}
}) satisfies GetStaticProps<{
    count: PokemonCount
}>


 
export default function Page({
  count,
}: InferGetStaticPropsType<typeof getStaticProps>){
  return <p>{count}</p>
}

