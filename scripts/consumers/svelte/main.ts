import { mount } from 'svelte'
import { defineKencana } from '@kaikid/kencana'
import '@kaikid/kencana/css'
import App from './App.svelte'

defineKencana()
mount(App, { target: document.querySelector('main')! })
