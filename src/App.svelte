<script lang="ts">
	import Events from './components/04-templates/Events.svelte';
	import SocialLinks from './components/02-molecules/SocialLinks.svelte';
	import StandardLinks from './components/02-molecules/StandardLinks.svelte';
</script>

<article class="max-w-[600px] md:mx-auto my-0.5 mx-0.5 md:my-2 rounded-xl shadow-2xl shadow-primary-6/70 bg-primary-6 overflow-hidden">
  <header>
    <img src="https://placeimg.dev/1400x600?gradient=35324f,69629b&pattern=dots&text=Hero+Image" class="w-full h-auto" alt="Hero Placeholder">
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
