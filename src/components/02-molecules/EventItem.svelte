<script lang="ts">
  import type { EventData } from '../../types';

  type Props = EventData;

  let {image_src = '', image_alt = '', title, location, date, link}: Props = $props();
</script>

<a href={link} target="_blank" class="rounded-2xl block bg-primary-5 overflow-hidden relative group after:content-[] after:absolute after:inset-0 after:rounded-2xl after:border after:border-transparent hover:after:border-secondary after:transition-all shadow-base">
  <img class="w-full" src={image_src || `https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=${title.replaceAll(' ', '+')}`} alt={image_alt || title} />

  <div class="px-1 py-0.5">
    <h3 class="inline-block relative after:content-[] after:absolute after:inset-0 after:border-b after:border-b-secondary-1 after:w-0 after:transition-[width] group-hover:after:w-full">{title}</h3>

    {#if date}
      <p class="text-lg m-0 italic">{date}</p>
    {/if}

    {#if location}
      <p class="mt-0 font-bold">{location}</p>
    {/if}
  </div>
</a>
