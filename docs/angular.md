# Angular forms with Kencana

Use the [Angular DOM bindings](usage.md#angular-21) for ordinary properties and events. For a reactive form, the package includes a standalone [value accessor](../integrations/angular/kc-select-value-accessor.ts) for `kc-select`. It sends `kc-change` values to Angular, marks the control touched on blur and applies model values and disabled states to the Web Component.

## Set up an Angular 21 application

Install `@kaikid/kencana` in an app with `@angular/forms`. Copy the directive into the app so Angular can compile it with your templates. Review your local copy when updating Kencana.

```sh
cp node_modules/@kaikid/kencana/integrations/angular/kc-select-value-accessor.ts src/app/
```

Load Kencana in the application's global `src/styles.css` so the Angular CLI includes the styles in the initial page.

```css
@import '@kaikid/kencana/css';
```

Register the elements before calling `bootstrapApplication` in the browser entry point.

```ts
import { defineKencana } from '@kaikid/kencana'

defineKencana()
```

Import the directive in the standalone component that renders the form.

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { KcSelectValueAccessor } from './kc-select-value-accessor'

@Component({
  selector: 'app-workshop',
  standalone: true,
  imports: [ReactiveFormsModule, KcSelectValueAccessor],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <form [formGroup]="form">
      <kc-select
        formControlName="motif"
        name="motif"
        label="Motif"
        placeholder="Choose"
        [options]="options"
      ></kc-select>
      <kc-button type="reset">Reset</kc-button>
    </form>
    <output>{{ form.controls.motif.value }}</output>
  `,
})
export class Workshop {
  readonly form = new FormGroup({ motif: new FormControl('', { nonNullable: true }) })
  readonly options = [
    { value: 'wau', label: 'Kite' },
    { value: 'perahu', label: 'Boat' },
  ]
}
```

Use `form.controls.motif.setValue('wau')`, `disable()` and `enable()` to update the field through Angular. Avoid adding a second `[value]` or `[disabled]` binding. The accessor maps a null model to the empty option. Configure Angular validators on the control if you want Angular validation.

The `name` attribute includes enabled selections in native `FormData`. A browser reset restores the element's `value` attribute while Angular resets the model. The example uses an empty default for both. For a nonempty initial selection, set the same default on the `value` attribute and the non-nullable `FormControl`.

## What the test covers

The [packed consumer check](maintenance.md#validate-changes) copies the directive from the installed archive, builds an Angular 21 reactive form with strict templates and runs it in Chromium. It exercises `formControlName`, selection, blur, programmatic updates, disabled state, submission and reset. Additional fields verify independent `[formControl]` and `[(ngModel)]` bindings. For template-driven forms, import `FormsModule` in your component.
