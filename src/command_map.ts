import { State } from "./state";

export async function commandMapForward(state: State) {
  const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
  locations.results.forEach(({ name }) => console.log(name));
}

export async function commandMapBack(state: State) {
  if (!state.prevLocationsURL) {
    throw new Error("you're on the first page");
  }
  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  if (locations) {
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
    locations.results.forEach(({ name }) => console.log(name));
  }
}
