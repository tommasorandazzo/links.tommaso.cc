<script lang="ts">
	import EventItem from '../02-molecules/EventItem.svelte';
	import Slider from '../03-organisms/Slider/Slider.svelte';
	import { SplideSlide } from '@splidejs/svelte-splide';

  import type { EventData } from '../../types';

  let events: EventData[] = [];

  (async () => {
    fetch(import.meta.env.VITE_API_URL + '/api/events')
      .then(response => response.json())
      .then(
        result => events = result,
        error => console.error(error),
      );
  })();
</script>

{#if events.length}
  <div class="px-1 md:px-2"><h2 id="events">Upcoming Events</h2></div>
  <div class="mb-2">
    {#if events.length > 2}
      <Slider>
        {#each events as event}
          <SplideSlide>
            <EventItem image_alt={event.image_alt} image_src={event.image_src} title={event.title} location={event.location} date={event.date} link={event.link} />
          </SplideSlide>
        {/each}
      </Slider>
    {:else}
    <div class="flex flex-nowrap items-stretch gap-2 px-1 md:px-2">
      {#each events as event}
        <EventItem image_alt={event.image_alt} image_src={event.image_src} title={event.title} location={event.location} date={event.date} link={event.link} />
      {/each}
    </div>
    {/if}
  </div>
{/if}
