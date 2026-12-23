# Angular forms with Kencana

Use the [Angular DOM bindings](usage.md#angular-21) for ordinary properties and events. The standalone [value accessor](../integrations/angular/kc-select-value-accessor.ts) supports reactive and template-driven forms. It sends `kc-change` values to Angular, marks the control touched on blur and applies model values and disabled states to the Web Component.

| Fields                                                                           | Angular model                               | Host property |
| -------------------------------------------------------------------------------- | ------------------------------------------- | ------------- |
| `kc-text-field`, `kc-textarea`, `kc-select`, `kc-radio-group`, `kc-autocomplete` | String                                      | `.value`      |
| `kc-date-picker`                                                                 | Calendar date string in `YYYY-MM-DD` format | `.value`      |
| `kc-file-upload`                                                                 | `readonly File[]`                           | `.files`      |
| `kc-checkbox`, `kc-switch`                                                       | Boolean                                     | `.checked`    |

An autocomplete reports free text while typing. Choosing a suggestion updates the model to the option value and displays its label.

Use a boolean model for a checkbox or switch. Its `value` attribute controls the string submitted by native `FormData` when checked. An unchecked field contributes no entry.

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

Import `KcValueAccessor` in the standalone component that renders the form. The original `KcSelectValueAccessor` export remains an alias for the same directive. Import either name once.

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms'
import { KcValueAccessor } from './kc-select-value-accessor'

@Component({
  selector: 'app-workshop',
  standalone: true,
  imports: [ReactiveFormsModule, KcValueAccessor],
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
      <kc-checkbox
        formControlName="reminder"
        name="reminder"
        value="email"
        label="Send a reminder"
      ></kc-checkbox>
      <kc-button type="reset">Reset</kc-button>
    </form>
    <output>{{ form.controls.motif.value }}</output>
  `,
})
export class Workshop {
  readonly form = new FormGroup({
    motif: new FormControl('', { nonNullable: true }),
    reminder: new FormControl(false, { nonNullable: true }),
  })
  readonly options = [
    { value: 'wau', label: 'Kite' },
    { value: 'perahu', label: 'Boat' },
  ]
}
```

Use `form.controls.motif.setValue('wau')`, `disable()` and `enable()` to update the field through Angular. Avoid adding a second `[value]` or `[disabled]` binding. A null model clears a text field or selection and unchecks a checkbox or switch. Configure Angular validators on the control if you want Angular validation.

The `name` attribute includes enabled selections in native `FormData`. A browser reset restores the element's `value` or `checked` attribute while Angular resets the model. Match the attribute to the non-nullable `FormControl` default. For example, pair a `checked` attribute with `new FormControl(true, { nonNullable: true })`. Omit the attribute for a false default.

## Date and file fields

Use a string for dates to avoid time zone conversion. Use an empty file list as the initial model. Reset the Angular control to clear both the selection and the model. Assigning a different nonempty list programmatically raises `InvalidStateError`.

```ts
const arrival = new FormControl('2028-02-29', { nonNullable: true })
const receipts = new FormControl<readonly File[]>([], { nonNullable: true })
```

## Template-driven forms

Import `FormsModule` alongside the same directive. For a component with `reminder = false` and `nickname = ''`, bind the models directly.

```html
<kc-switch name="reminder" label="Updates" [(ngModel)]="reminder"></kc-switch>
<kc-text-field name="guest" label="Nickname" [(ngModel)]="nickname"></kc-text-field>
```

## What the test covers

The [packed consumer check](maintenance.md#validate-changes) copies the directive from the installed archive, builds an Angular 21 reactive form with strict templates and runs it in Chromium. It exercises `formControlName`, selection, blur, programmatic updates, disabled state, submission and reset. Additional fields verify independent `[formControl]` and `[(ngModel)]` bindings. Native submission checks distinguish boolean models from the strings sent by the browser.
