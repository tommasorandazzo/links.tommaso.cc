<script lang="ts">
	import EventItem from '../03-organisms/EventItem.svelte';
	import Slider from '../03-organisms/Slider/Slider.svelte';
	import { SplideSlide } from '@splidejs/svelte-splide';

  import type { EventData } from '../../types';

  const events: EventData[] = [
    {
      image_src: 'https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=Splide+Slide',
      image_alt: 'Placeholder Image',
      title: 'My Example Event',
      subtitle: 'Second City, Chicago',
      date: 'Dec 4, 2026',
      link: '#'
    },
    {
      image_src: 'https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=Splide+Slide',
      image_alt: 'Placeholder Image',
      title: 'My Example Event',
      subtitle: 'Second City, Chicago',
      date: 'Dec 4, 2026',
      link: '#'
    },
    {
      image_src: 'https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=Splide+Slide',
      image_alt: 'Placeholder Image',
      title: 'My Example Event',
      subtitle: 'Second City, Chicago',
      date: 'Dec 4, 2026',
      link: '#'
    },
    {
      image_src: 'https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=Splide+Slide',
      image_alt: 'Placeholder Image',
      title: 'My Example Event',
      subtitle: 'Second City, Chicago',
      date: 'Dec 4, 2026',
      link: '#'
    },
    {
      image_src: 'https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=Splide+Slide',
      image_alt: 'Placeholder Image',
      title: 'My Example Event',
      subtitle: 'Second City, Chicago',
      date: 'Dec 4, 2026',
      link: '#'
    }
  ];
</script>

<h2>Upcoming Events</h2>
{#if events.length}
<div class="my-2">
  {#if events.length > 2}
    <Slider>
      {#each events as event}
        <SplideSlide>
          <EventItem image_alt={event.image_alt} image_src={event.image_src || `https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=${event.title.replaceAll(' ', '+')}`} title={event.title} subtitle={event.subtitle} date={event.date} link={event.link} />
        </SplideSlide>
      {/each}
    </Slider>
  {:else}
    {#each events as event}
      <EventItem image_alt={event.image_alt} image_src={event.image_src || `https://placeimg.dev/900x600?gradient=C5BFF8,e7e5f2&text=${event.title.replaceAll(' ', '+')}`} title={event.title} subtitle={event.subtitle} date={event.date} link={event.link} />
    {/each}
  {/if}
</div>
{/if}
