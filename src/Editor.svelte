<script lang="ts">
  import { useNodeViewFactory } from "@prosemirror-adapter/svelte";
  import { createEditorView, schema } from "./prosemirror";
  import PopupComponent from "./PopupComponent.svelte";
  import { mount, unmount } from "svelte";

  let rootEl: HTMLDivElement;

  const nodeViewFactory = useNodeViewFactory();

  $effect(() => {
    const editorView = createEditorView(
      rootEl,
      schema.node("doc", null, [
        schema.node(
          "heading",
          { level: 1 },
          schema.text("Foo node view (using `nodeViewFactory`)")
        ),
        schema.node("foo"),
        schema.node(
          "heading",
          { level: 1 },
          schema.text("Bar node view (using manual Svelte `mount`)")
        ),
        schema.node("bar"),
      ]),
      {
        foo: nodeViewFactory({
          component: PopupComponent,
          as: "div",
        }),
        bar: () => {
          const rootEl = document.createElement("div");
          const instance = mount(PopupComponent, { target: rootEl });

          return {
            dom: rootEl,
            destroy: () => {
              unmount(instance);
            },
          };
        },
      },
      []
    );

    return () => editorView.destroy();
  });
</script>

<div class="border border-neutral-700 min-h-[140px]" bind:this={rootEl}></div>
