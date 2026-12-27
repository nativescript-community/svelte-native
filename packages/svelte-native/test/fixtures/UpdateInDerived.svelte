<script>
    const { run } = $props();
</script>

{#if true}
    {@const result = run()}
    <label text={String(result)} />
{/if}
