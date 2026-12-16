<script>
  let { enabled = true, ontap, ...rest } = $props();
</script>

<button {...rest} ontap={enabled ? ontap : undefined} />
