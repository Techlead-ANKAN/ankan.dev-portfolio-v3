import { site } from "../../content/site";
import { About } from "./About";
import { Home } from "./Home";

const components = new Map([
  ["home", Home],
  ["about", About],
]);

export const sections = site.navigation.flatMap(({ id }) => {
  const Component = components.get(id);
  return Component ? [{ id, Component }] : [];
});
