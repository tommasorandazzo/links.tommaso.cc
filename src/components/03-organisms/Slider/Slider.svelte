<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Splide, SplideTrack, type Options } from '@splidejs/svelte-splide';
  import './Slider.css';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faChevronCircleLeft, faChevronCircleRight } from '@fortawesome/free-solid-svg-icons';

  let { children }: { children: Snippet } = $props();

  const splideOptions: Options = {
    rewind: false,
    perPage: 2.5,
    perMove: 2,
    focus: 'center',
    label: 'Events',
    speed: 600,
    gap: '1rem',
    pagination: false,
    breakpoints: {
      768: {
        perPage: 1.5,
      }
    }
  };
</script>

<Splide hasTrack={false} options={splideOptions} class="px-1 md:px-2">
  <SplideTrack>
    {@render children()}
  </SplideTrack>
  <div class="splide__arrows">
    <button class="splide__arrow splide__arrow--prev">
      <span class="visually-hidden">Previous</span>
      <FontAwesomeIcon icon={faChevronCircleLeft} />
    </button>
    <button class="splide__arrow splide__arrow--next">
      <span class="visually-hidden">Next</span>
      <FontAwesomeIcon icon={faChevronCircleRight} />
    </button>
  </div>
</Splide>
