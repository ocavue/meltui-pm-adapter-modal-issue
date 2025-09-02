<script lang="ts">
  import { useProsemirrorAdapterProvider } from "@prosemirror-adapter/svelte";
  import Editor from "./Editor.svelte";
  import PopupComponent from "./PopupComponent.svelte";

  useProsemirrorAdapterProvider();
</script>

<div class="max-w-[680px] mx-auto my-[32px] p-[16px]">
  <h1 class="text-xl font-bold mb-[12px]">ProseMirror Editor</h1>
  <Editor />

  <div>
    <h1 class="text-lg font-bold mb-[8px]">Standalone popup component</h1>
    <PopupComponent />
  </div>
</div>
