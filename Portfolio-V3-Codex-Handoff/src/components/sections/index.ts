import { site } from "../../content/site";
import { About } from "./About";
import { Experience } from "./Experience";
import { SelectedWork } from "./SelectedWork";
import { Skills } from "./Skills";
import { Home } from "./Home";

const components = new Map([
  ["home", Home],
  ["about", About],
  ["experience", Experience],
  ["projects", SelectedWork],
  ["skills", Skills],
]);

export const sections = site.navigation.flatMap(({ id }) => {
  const Component = components.get(id);
  return Component ? [{ id, Component }] : [];
});
