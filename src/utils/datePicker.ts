import type { MouseEvent } from 'react'

export function openDatePicker(event: MouseEvent<HTMLLabelElement>): void {
  const input = event.currentTarget.querySelector<HTMLInputElement>('input[type="date"]')
  input?.showPicker?.()
}
