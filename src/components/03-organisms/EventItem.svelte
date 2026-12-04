<script>
  let {image_src, image_alt, title, subtitle, date, link} = $props();
</script>

<a href={link} target="_self" class="rounded-2xl block bg-primary-5 overflow-hidden">
  <img src={image_src} alt={image_alt || title} />

  <div class="p-1">
    <h3 class="mb-0">{title}</h3>

    {#if subtitle}
      <p class="text-lg">{subtitle}</p>
    {/if}

    {#if date}
      <p>{date}</p>
    {/if}
  </div>
</a>
