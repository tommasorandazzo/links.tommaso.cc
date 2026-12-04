import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'

const target = document.querySelector('svelte-app')

if (!target) {
  throw new Error('Missing <svelte-app> element in index.html')
}

mount(App, { target })
