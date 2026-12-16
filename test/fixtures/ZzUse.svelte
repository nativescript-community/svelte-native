<script>
  import CollectionView from './ZzCollectionView.svelte';
  let { rows = [], onscroll = undefined, selector = undefined, itemIdGenerator = undefined, extra = {}, element = $bindable() } = $props();
  export const getElement = () => element;
</script>

<CollectionView items={rows} id="main" row={2} itemTemplateSelector={selector} {onscroll} {itemIdGenerator} ios:animateItemUpdate={false} bind:element {...extra}>
  {#snippet children({ item, index })}<label text="default {item} #{index}" />{/snippet}
  {#snippet template_animated({ item })}<label text="animated {item}" />{/snippet}
</CollectionView>
