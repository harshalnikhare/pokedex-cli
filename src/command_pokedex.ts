import { State } from "./state";

export async function commandPokedex(state: State) {
  if (Object.keys(state.caughtPokemon).length === 0) {
    console.log(
      "Pokedex Empty. Try to catch a pokemon with command: catch <pokemon_name>",
    );
    return;
  }

  console.log("Your Pokedex:");
  for (const pokemon in state.caughtPokemon) {
    console.log(` - ${pokemon}`);
  }
}
