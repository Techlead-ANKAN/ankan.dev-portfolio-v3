import { site } from "../../content/site";
import { About } from "./About";
import { Experience } from "./Experience";
import { SelectedWork } from "./SelectedWork";
import { Skills } from "./Skills";
import { Contact } from "./Contact";
import { Home } from "./Home";

const components = new Map([
  ["home", Home],
  ["about", About],
  ["experience", Experience],
  ["projects", SelectedWork],
  ["skills", Skills],
  ["contact", Contact],
]);

export const sections = site.navigation.flatMap(({ id }) => {
  const Component = components.get(id);
  return Component ? [{ id, Component }] : [];
});
