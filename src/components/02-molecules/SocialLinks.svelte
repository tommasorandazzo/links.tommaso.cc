<script lang="ts">
  import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
  import { faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons';
  import { faEarthAmericas, faFileLines, faSquareXmark } from '@fortawesome/free-solid-svg-icons';

  import type { SocialLinkItem } from '../../types';

  const links: SocialLinkItem[] = [
    {
      id: 'youtube',
      link: 'https://www.youtube.com/@tranchdazzle',
      icon: faYoutube,
      color: '#ff0033',
      text: 'YouTube',
    },
    {
      id: 'instagram',
      link: 'https://www.instagram.com/tranchdazzle',
      icon: faInstagram,
      color: '#cc0054',
      text: 'Instagram',
    },
    {
      id: 'website',
      link: 'https://tommaso.cc',
      icon: faEarthAmericas,
      color: '#69629b',
      text: 'Website',
    },
    {
      id: 'resume',
      link: '#',
      icon: faFileLines,
      color: '#629c7f',
      text: 'Résumé',
    },
  ];
</script>

<h2 class="text-center">Let&rsquo;s get connected (for free!)</h2>

<ul class="list-none grid grid-cols-2 md:grid-cols-4 gap-1 my-2">
  {#each links as linkItem}
    <li class="grow shrink-0 max-w-full">
      <a target="_self" href={'#'} class="active:inset-shadow-2xl! active:inset-shadow-secondary active:bg-nearblack! transition-all shadow-lg shadow-nearblack p-1 font-bold border border-primary-6 flex flex-col items-center justify-center gap-0.5 md:gap-1 aspect-square rounded-xl overflow-hidden" style="background-color:{linkItem.color}">
        <FontAwesomeIcon class="text-[3em]" icon={linkItem.icon} />
        <span>{linkItem.text}</span>
      </a>
    </li>
  {/each}
</ul>
