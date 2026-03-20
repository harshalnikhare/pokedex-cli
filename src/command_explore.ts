import { State } from "./state";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error("you must provide a location name");
  }

  const name = args[0];

  const location = await state.pokeAPI.fetchLocation(name);

  console.log(`Exploring ${name}...`);
  console.log("Found Pokemon:");
  location.pokemon_encounters.forEach(({ pokemon }) =>
    console.log(` - ${pokemon.name}`),
  );
}
