import { Directive, ElementRef, forwardRef, inject } from '@angular/core'
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms'
import type { KencanaElements } from '@kaikid/kencana'

type Field = KencanaElements[
  | 'kc-select'
  | 'kc-text-field'
  | 'kc-textarea'
  | 'kc-radio-group'
  | 'kc-checkbox'
  | 'kc-switch']
type Value = string | boolean

/** Copy into your Angular app so its own compiler builds the directive. */
@Directive({
  standalone: true,
  selector: `
    kc-select[formControl], kc-select[formControlName], kc-select[ngModel],
    kc-text-field[formControl], kc-text-field[formControlName], kc-text-field[ngModel],
    kc-textarea[formControl], kc-textarea[formControlName], kc-textarea[ngModel],
    kc-radio-group[formControl], kc-radio-group[formControlName], kc-radio-group[ngModel],
    kc-checkbox[formControl], kc-checkbox[formControlName], kc-checkbox[ngModel],
    kc-switch[formControl], kc-switch[formControlName], kc-switch[ngModel]
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KcValueAccessor),
      multi: true,
    },
  ],
  host: { '(kc-change)': 'update($event)', '(blur)': 'touch()' },
})
export class KcValueAccessor implements ControlValueAccessor {
  private readonly field = inject<ElementRef<Field>>(ElementRef).nativeElement
  private change?: (value: Value) => void
  private touched?: () => void

  writeValue(value: Value | null | undefined) {
    // Checkbox value is the string submitted by FormData. Angular owns its checked state.
    if ('checked' in this.field) this.field.checked = value === true
    else this.field.value = String(value ?? '')
  }

  setDisabledState(disabled: boolean) {
    this.field.disabled = disabled
  }

  registerOnChange(change: (value: Value) => void) {
    this.change = change
  }

  registerOnTouched(touched: () => void) {
    this.touched = touched
  }

  protected update(event: Event) {
    if (event.target !== this.field || this.field.disabled) return
    const value = (event as CustomEvent<unknown>).detail
    if ('checked' in this.field) {
      if (typeof value === 'boolean') this.change?.(value)
    } else if (typeof value === 'string') this.change?.(value)
  }

  protected touch() {
    this.touched?.()
  }
}

// Older applications can keep their original import and component metadata.
export { KcValueAccessor as KcSelectValueAccessor }
