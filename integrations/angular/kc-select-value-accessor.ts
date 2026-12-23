import { Directive, ElementRef, forwardRef, inject } from '@angular/core'
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms'
import type { KencanaElements } from '@kaikid/kencana'

type Field = KencanaElements[
  | 'kc-slider'
  | 'kc-rating'
  | 'kc-toggle-button'
  | 'kc-transfer-list'
  | 'kc-date-picker'
  | 'kc-time-picker'
  | 'kc-file-upload'
  | 'kc-autocomplete'
  | 'kc-multi-select'
  | 'kc-number-field'
  | 'kc-select'
  | 'kc-text-field'
  | 'kc-textarea'
  | 'kc-radio-group'
  | 'kc-checkbox'
  | 'kc-switch']
type Value = string | boolean | readonly File[] | readonly string[]

function isMultiSelect(
  field: Field,
): field is KencanaElements['kc-multi-select' | 'kc-transfer-list'] {
  return field.localName === 'kc-multi-select' || field.localName === 'kc-transfer-list'
}

function isSelection(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((id) => typeof id === 'string')
}

/** Copy into your Angular app so its own compiler builds the directive. */
@Directive({
  standalone: true,
  selector: `
    kc-slider[formControl], kc-slider[formControlName], kc-slider[ngModel],
    kc-rating[formControl], kc-rating[formControlName], kc-rating[ngModel],
    kc-toggle-button[formControl], kc-toggle-button[formControlName], kc-toggle-button[ngModel],
    kc-transfer-list[formControl], kc-transfer-list[formControlName], kc-transfer-list[ngModel],
    kc-date-picker[formControl], kc-date-picker[formControlName], kc-date-picker[ngModel],
    kc-time-picker[formControl], kc-time-picker[formControlName], kc-time-picker[ngModel],
    kc-file-upload[formControl], kc-file-upload[formControlName], kc-file-upload[ngModel],
    kc-autocomplete[formControl], kc-autocomplete[formControlName], kc-autocomplete[ngModel],
    kc-multi-select[formControl], kc-multi-select[formControlName], kc-multi-select[ngModel],
    kc-number-field[formControl], kc-number-field[formControlName], kc-number-field[ngModel],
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
    if ('files' in this.field) {
      if (value == null || value === '' || (Array.isArray(value) && value.length === 0)) {
        this.field.clear()
        return
      }
      // A model can echo the current selection, never populate a file chooser.
      const selected = this.field.files
      if (
        !Array.isArray(value) ||
        value.length !== selected.length ||
        value.some((file, index) => file !== selected[index])
      )
        throw new DOMException('Only the user can select files.', 'InvalidStateError')
      return
    }
    if (isMultiSelect(this.field)) {
      this.field.value = isSelection(value) ? value : []
      return
    }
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
    if ('files' in this.field) this.change?.(this.field.files)
    else if (isMultiSelect(this.field)) {
      if (isSelection(value)) this.change?.(value)
    } else if ('checked' in this.field) {
      if (typeof value === 'boolean') this.change?.(value)
    } else if (typeof value === 'string') this.change?.(value)
  }

  protected touch() {
    this.touched?.()
  }
}

// Older applications can keep their original import and component metadata.
export { KcValueAccessor as KcSelectValueAccessor }
