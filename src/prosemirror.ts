import { EditorState, Plugin } from "prosemirror-state";
import { EditorView, type NodeViewConstructor } from "prosemirror-view";
import { schema as schemaBasic } from "prosemirror-schema-basic";
import { Node, Schema } from "prosemirror-model";
import { exampleSetup } from "prosemirror-example-setup";

export const schema = new Schema({
  nodes: schemaBasic.spec.nodes
    .addToEnd("foo", {
      group: "block",
      toDOM: () => {
        return ["div"];
      },
    })
    .addToEnd("bar", {
      group: "block",
      toDOM: () => {
        return ["div"];
      },
    }),
  marks: schemaBasic.spec.marks,
});

export function createEditorView(
  element: HTMLElement,
  doc: Node,
  nodeViews: Record<string, NodeViewConstructor>,
  plugins: Plugin[]
) {
  return new EditorView(element, {
    state: EditorState.create({
      doc,
      schema,
      plugins: [...exampleSetup({ schema }), ...plugins],
    }),
    nodeViews,
  });
}
