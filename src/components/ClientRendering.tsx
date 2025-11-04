import React, { useState, useEffect } from "react";
import Image from "next/image";

interface Pokemon {
  name: string;
  url: string;
}

export function ClientRendering() {
  const [data, setData] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [nextUrl, setNextUrl] = useState<string>(
    "https://pokeapi.co/api/v2/pokemon?limit=9&offset=0"
  );

  const fetchData = async () => {
    const response = await fetch(nextUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const { results, next } = await response.json();
    setNextUrl(next);
    if (data.length != 0) setData((prev) => prev.concat(results));
    else setData(results);
  };

  useEffect(() => {
    try {
      setIsLoading(true);
      fetchData();
    } catch (e) {
      console.error("An error occurred while fetching the data: ", e);
    } finally {
      // console.log(data);
      setIsLoading(false);
    }
  }, []);

  const handleOnClick = () => {
    fetchData();
  };

  return (
    <>

      <section className="grid grid-cols-3 grid-rows-3 p-4">
        {isLoading
          ? "Loading..."
          : data
          ? data.map((pokemon: Pokemon, idx: number) => (
              <article
                key={idx}
                className="flex flex-col items-center justify-center"
              >
                <figure className="w-48 h-48 relative">
                  <Image
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${
                      pokemon.url.split("/")[6]
                    }.png`}
                    priority={idx < 6 ? true : false}
                    sizes="(max-width:768px) 100vw, 33vw"
                    fill
                    alt={pokemon.name}
                    className="object-contain hover:scale-125 cursor-pointer duration-500 delay-150"
                  />
                </figure>

                <p key={idx}>{pokemon.name}</p>
              </article>
            ))
          : null}
      </section>

      <footer className="w-full flex items-center justify-center">
        <button className="px-4 py-2 bg-sky-400 hover:bg-sky-500 text-white rounded-2xl cursor-pointer" onClick={handleOnClick}>Next</button>
      </footer>
    </>
  );
}
