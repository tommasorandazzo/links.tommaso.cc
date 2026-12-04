<script lang="ts">
	import Events from './components/04-templates/Events.svelte';
	import SocialLinks from './components/02-molecules/SocialLinks.svelte';
	import StandardLinks from './components/02-molecules/StandardLinks.svelte';
</script>

<article class="max-w-[600px] md:mx-auto my-0.5 mx-0.5 md:my-2 rounded-2xl shadow-3xl shadow-primary-6/70 bg-primary-6 overflow-hidden">
  <header class="relative">
    <img src="https://placeimg.dev/1400x600?gradient=35324f,69629b&pattern=dots&text=Hero+Image" class="w-full h-auto" alt="Hero Placeholder" />
    <img class="absolute -bottom-1 left-1 md:left-2 rounded-xl w-1/5 h-auto aspect-square shadow-base" src="https://placeimg.dev/avatar/Tommaso%20Randazzo?style=silhouette&shape=square" alt="Tommaso Randazzo" />
  </header>
  <section>
    <div class="px-1 md:px-2 my-2">
      <h1 class="text-center">Tommaso Randazzo</h1>
      <SocialLinks />
      <StandardLinks />
    </div>
    <Events />
  </section>
</article>
