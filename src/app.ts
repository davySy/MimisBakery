import { Component, computed, signal } from '@angular/core'
import template from './app.html?raw'
import { type Bake, categories } from './menu'
import pandan from './assets/pandan.webp'
import cake from './assets/cake.webp'
import puffs from './assets/puffs.webp'
import bread from './assets/bread.webp'

type OrderLine = Bake & { quantity: number }

@Component({
  selector: 'mimi-bakery',
  template,
  host: { '(window:hashchange)': 'syncLocation()' },
})
export class BakeryApp {
  readonly pandan = pandan
  readonly categories = categories
  readonly featured = [
    { id: 'birthday', name: 'Celebration Cakes', image: cake, alt: 'Pink strawberry cake with piped buttercream', description: 'Fluffy layers and pretty swirls for birthdays, milestones, and just-because days.' },
    { id: 'puffs', name: 'Cream Puffs', image: puffs, alt: 'Golden cream puffs filled with vanilla custard', description: 'Crackly tops and generous pockets of silky, not-too-sweet cream.' },
    { id: 'bread', name: 'Fresh Bread', image: bread, alt: 'Thick slices of golden Japanese milk bread', description: 'Soft, pillowy loaves made for slow mornings and thick slices.' },
  ]
  readonly page = signal(this.destination().startsWith('order') ? 'order' : 'home')
  readonly failed = signal<string[]>([])
  readonly choices = signal<Record<string, string>>({})
  readonly lines = signal<OrderLine[]>([])
  readonly total = computed(() => this.lines().reduce((sum, item) => sum + item.price * item.quantity, 0))
  readonly reviewed = signal(false)
  readonly notice = signal('')
  readonly year = new Date().getFullYear()
  private readonly currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })

  constructor() {
    this.syncLocation(false)
  }

  destination() {
    return window.location.hash.slice(1)
  }

  syncLocation(focus = true) {
    const target = this.destination()
    const [view, category] = target.split('/')
    const ordering = view === 'order'
    this.page.set(ordering ? 'order' : 'home')
    document.title = ordering ? 'Order Online | Mimi’s Bakery' : 'Mimi’s Bakery | Small-Batch Bakes in Seattle'
    const id = ordering ? (this.categories.some(item => item.id === category) ? `category-${category}` : 'page-title')
      : (['menu', 'story'].includes(target) ? target : 'page-title')
    if (!focus && !target) return
    requestAnimationFrame(() => {
      const section = document.getElementById(id)
      if (focus) section?.focus({ preventScroll: true })
      if (id === 'page-title') window.scrollTo(0, 0)
      else section?.scrollIntoView({ block: 'start' })
    })
  }

  money(amount: number) {
    return this.currency.format(amount)
  }

  markFailed(id: string) {
    this.failed.update(items => [...items, id])
  }

  choose(category: string, item: string) {
    this.choices.update(choices => ({ ...choices, [category]: item }))
  }

  add(category: string) {
    const item = this.categories.find(group => group.id === category)?.items.find(bake => bake.id === this.choices()[category])
    if (!item) return
    this.lines.update(lines => lines.some(line => line.id === item.id)
      ? lines.map(line => line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...lines, { ...item, quantity: 1 }])
    this.reviewed.set(false)
    this.notice.set(`${item.name} added. Order total: ${this.money(this.total())}.`)
  }

  remove(id: string) {
    const item = this.lines().find(line => line.id === id)
    if (!item) return
    this.lines.update(lines => lines.flatMap(line => line.id !== id ? [line]
      : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : []))
    this.reviewed.set(false)
    this.notice.set(`${item.name} removed. Order total: ${this.money(this.total())}.`)
    if (item.quantity === 1) requestAnimationFrame(() => document.getElementById('summary-title')?.focus())
  }

  review() {
    if (!this.lines().length) return
    this.reviewed.set(true)
    requestAnimationFrame(() => document.getElementById('review-note')?.focus())
  }
}
