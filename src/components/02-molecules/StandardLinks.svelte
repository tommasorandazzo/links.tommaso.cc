<script lang="ts">
  import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
  import { faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons';
  import { faEarthAmericas, faExternalLinkSquare, faFileLines } from '@fortawesome/free-solid-svg-icons';

  import type { LinkItem } from '../../types';

  let activeLink = 'resume';

  const links: LinkItem[] = [
    {
      id: 'youtube',
      link: 'https://www.youtube.com/@tranchdazzle',
      icon: faYoutube,
      text: 'YouTube',
    },
    {
      id: 'instagram',
      link: 'https://www.instagram.com/tranchdazzle',
      icon: faInstagram,
      text: 'Instagram',
    },
    {
      id: 'website',
      link: 'https://tommaso.cc',
      icon: faEarthAmericas,
      text: 'Website',
    },
    {
      id: 'resume',
      link: '#',
      text: 'Résumé',
    },
  ];
</script>

<ul class="list-none grid grid-cols-1 gap-1 my-1">
  {#each links as linkItem}
    <li>
      <a class="rounded-full transition-all flex gap-[0.5em] items-center px-1 text-primary-5 font-bold text-sm py-0.75 border bg-white overflow-hidden " href={linkItem.link}><FontAwesomeIcon class="text-lg" icon={linkItem.icon || faExternalLinkSquare} />{linkItem.text}</a>
    </li>
  {/each}
</ul>
