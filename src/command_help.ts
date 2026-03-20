import { State } from "./state";

export async function commandHelp({ commands }: State) {
  let createdUsage = `Usage:

`;
  for (const key of Object.keys(commands)) {
    createdUsage += `${commands[key].name}: ${commands[key].description}
`;
  }
  console.log(`Welcome to the Pokedex!
${createdUsage}`);
}
