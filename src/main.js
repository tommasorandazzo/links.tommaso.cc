import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'

((svelteWrapper) => {
  mount(App, {
    target: svelteWrapper,
  })
})(document.querySelector('svelte-app'))
