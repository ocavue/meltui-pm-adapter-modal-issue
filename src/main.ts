import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";
import "prosemirror-example-setup/style/style.css";
import "prosemirror-menu/style/menu.css";
import "prosemirror-view/style/prosemirror.css";

const app = mount(App, {
  target: document.getElementById("app")!,
});

export default app;
