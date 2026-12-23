import { Directive, ElementRef, forwardRef, inject } from '@angular/core'
import { type ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms'
import type { KencanaElements } from '@kaikid/kencana'

/** Copy into your Angular app so its own compiler builds the directive. */
@Directive({
  standalone: true,
  selector: 'kc-select[formControl],kc-select[formControlName],kc-select[ngModel]',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KcSelectValueAccessor),
      multi: true,
    },
  ],
  host: { '(kc-change)': 'select($event)', '(blur)': 'touch()' },
})
export class KcSelectValueAccessor implements ControlValueAccessor {
  private readonly field =
    inject<ElementRef<KencanaElements['kc-select']>>(ElementRef).nativeElement
  private change?: (value: string) => void
  private touched?: () => void

  writeValue(value: string | null | undefined) {
    this.field.value = value ?? ''
  }

  setDisabledState(disabled: boolean) {
    this.field.disabled = disabled
  }

  registerOnChange(change: (value: string) => void) {
    this.change = change
  }

  registerOnTouched(touched: () => void) {
    this.touched = touched
  }

  protected select(event: Event) {
    this.change?.((event as CustomEvent<string>).detail)
  }

  protected touch() {
    this.touched?.()
  }
}
