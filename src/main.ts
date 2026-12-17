import '@angular/compiler'
import { provideZonelessChangeDetection } from '@angular/core'
import { bootstrapApplication } from '@angular/platform-browser'
import { BakeryApp } from './app'
import './index.css'

bootstrapApplication(BakeryApp, {
  providers: [provideZonelessChangeDetection()],
}).catch(console.error)
