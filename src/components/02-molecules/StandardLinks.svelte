<script lang="ts">
  import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
  import { faExternalLinkSquare } from '@fortawesome/free-solid-svg-icons';

  import type { LinkItem } from '../../types';

  let links: LinkItem[] = [];

  (async () => {
    fetch(import.meta.env.VITE_API_URL + '/system/menu/links/linkset')
      .then(response => response.json())
      .then(
        result => links = result.linkset[0].item,
        error => console.error(error),
      );
  })();
</script>

{#if links.length > 0}
  <ul class="list-none grid grid-cols-1 gap-1 my-1">
    {#each links as linkItem}
      <li>
        <a class="rounded-full transition-all flex gap-[0.5em] items-center px-1 text-white font-bold text-lg py-0.75 bg-primary-5 overflow-hidden shadow-base" href={linkItem.href}><FontAwesomeIcon class="text-2xl" icon={faExternalLinkSquare} />{linkItem.title}</a>
      </li>
    {/each}
  </ul>
{/if}
