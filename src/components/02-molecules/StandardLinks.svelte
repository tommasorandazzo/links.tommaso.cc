<script lang="ts">
  import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
  import { faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons';
  import { faEarthAmericas, faExternalLinkSquare, faFileLines } from '@fortawesome/free-solid-svg-icons';

  import type { LinkItem } from '../../types';

  let activeLink = 'resume';

  const links: LinkItem[] = [];
</script>

{#if links.length}
  <ul class="list-none grid grid-cols-1 gap-1 my-1">
    {#each links as linkItem}
      <li>
        <a class="rounded-full transition-all flex gap-[0.5em] items-center px-1 text-white font-bold text-lg py-0.75 bg-primary-5 overflow-hidden shadow-base" href={linkItem.link}><FontAwesomeIcon class="text-2xl" icon={linkItem.icon || faExternalLinkSquare} />{linkItem.text}</a>
      </li>
    {/each}
  </ul>
{/if}
