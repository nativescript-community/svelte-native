<script>
  import NativeEventsInner from './NativeEventsInner.svelte';
  let { enabled = true, taps = [] } = $props();
</script>

<NativeEventsInner {enabled} ontap={(event) => taps.push(event)} onlongPress={(event) => taps.push(`long:${event.eventName}`)} />
