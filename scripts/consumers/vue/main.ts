import { createApp } from 'vue'
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'
import WorkshopForm from './WorkshopForm.vue'

defineKencana()
createApp(WorkshopForm).mount('main')
