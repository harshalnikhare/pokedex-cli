import { State } from "./state";

export async function commandExit({ readline: rl, pokeAPI }: State) {
  console.log("Closing the Pokedex... Goodbye!");
  rl.close();
  pokeAPI.closeCache();
  process.exit(0);
}
