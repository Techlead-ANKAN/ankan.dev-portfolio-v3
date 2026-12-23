import { site } from "../../content/site";
import { createElement } from "react";
import { About } from "./About";
import { Experience } from "./Experience";
import { SelectedWork } from "./SelectedWork";
import { Skills } from "./Skills";
import { Contact } from "./Contact";
import { Home } from "./Home";
import { CustomSection } from "./CustomSection";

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
  const custom = site.customSections.find(section => section.id === id);
  return Component ? [{ id, Component }] : custom
    ? [{ id, Component: () => createElement(CustomSection, { section: custom }) }]
    : [];
});
