<script lang="ts">
  import { Combobox } from "melt/builders";

  const combobox = new Combobox();
</script>

<div contenteditable="false">
  <button {...combobox.trigger} class="bg-red-500 text-white max-w-max p-[8px]">
    Popup button
  </button>
  <div {...combobox.content} class="bg-blue-500 text-white p-[10px]">
    Popup modal content
  </div>
</div>
