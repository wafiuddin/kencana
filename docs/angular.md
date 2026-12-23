# Angular forms with Kencana

Use the [Angular DOM bindings](usage.md#angular-21) for ordinary properties and events. The standalone [value accessor](../integrations/angular/kc-select-value-accessor.ts) supports reactive and template-driven forms. It sends `kc-change` values to Angular, marks the control touched on blur and applies model values and disabled states to the Web Component.

| Fields                                                                           | Angular model                               | Host property |
| -------------------------------------------------------------------------------- | ------------------------------------------- | ------------- |
| `kc-text-field`, `kc-textarea`, `kc-select`, `kc-radio-group`, `kc-autocomplete` | String                                      | `.value`      |
| `kc-multi-select`, `kc-transfer-list`                                            | `readonly string[]` in selection order      | `.value`      |
| `kc-slider`                                                                      | Numeric string within the range             | `.value`      |
| `kc-rating`                                                                      | Whole number as a string or `''`            | `.value`      |
| `kc-number-field`                                                                | Numeric string or `''`                      | `.value`      |
| `kc-date-picker`                                                                 | Calendar date string in `YYYY-MM-DD` format | `.value`      |
| `kc-time-picker`                                                                 | Local time string in `HH:mm` format or `''` | `.value`      |
| `kc-file-upload`                                                                 | `readonly File[]`                           | `.files`      |
| `kc-checkbox`, `kc-switch`, `kc-toggle-button`                                   | Boolean                                     | `.checked`    |

An autocomplete reports free text while typing. Choosing a suggestion updates the model to the option value and displays its label.

Use a boolean model for a checkbox, switch or toggle button. Its `value` attribute controls the string submitted by native `FormData` when checked. An unchecked field contributes no entry.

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

## Multiple selections and quantities

Use a string array for the selected IDs. Bind `[options]` to the same option shape as `kc-select`. The model changes when someone adds or removes a selection. Typing in the search box only filters the list. Read every submitted ID with `new FormData(formElement).getAll('activities')`.

```ts
readonly activities = new FormControl<readonly string[]>([], { nonNullable: true })
readonly guests = new FormControl('', { nonNullable: true })
```

```html
<kc-multi-select
  label="Activities"
  name="activities"
  [options]="options"
  [formControl]="activities"
></kc-multi-select>
<kc-number-field
  label="Guests"
  name="guests"
  min="0"
  max="4"
  [formControl]="guests"
></kc-number-field>
```

For an initial selection, bind `[defaultValue]` to the same array used to initialize the non-nullable Angular control. The number field preserves the difference between an empty string and `'0'`. Check for a blank value before converting to a number.

When both lists should stay visible, replace `kc-multi-select` with `kc-transfer-list` using the same bindings. Check several options and choose **Add** or **Remove** to update the model in one operation. Pending checks leave the submitted values unchanged.

## Ranges and ratings

Initialize a slider with a valid step in its range. A slider always has a reading, so a blank model can leave the displayed midpoint out of sync with Angular. A rating can start empty. Its clear button writes `''` to Angular and removes the entry from native submission.

```ts
readonly density = new FormControl('50', { nonNullable: true })
readonly rating = new FormControl('', { nonNullable: true })
```

```html
<kc-slider
  label="Weave density"
  name="density"
  value="50"
  step="5"
  unit="%"
  [formControl]="density"
></kc-slider>
<kc-rating label="Workshop rating" name="rating" [formControl]="rating"></kc-rating>
```

## Date, time and file fields

Keep dates and local times as separate strings to avoid time zone conversion. For a workshop with quarter-hour slots, bind the numeric `minuteStep` property. Midnight is `'00:00'`. An empty string clears the time.

```ts
readonly startTime = new FormControl('', { nonNullable: true })
```

```html
<kc-time-picker
  label="Start time"
  name="startTime"
  min="09:00"
  max="17:00"
  [minuteStep]="15"
  [formControl]="startTime"
></kc-time-picker>
```

For `kc-date-range`, bind `[start]`, `[end]` and `(kc-change)` directly. The value accessor covers individual date pickers. The range submits two entries through `start-name` and `end-name`.

For file inputs, use an empty file list as the initial model. Reset the Angular control to clear both the selection and the model. Assigning a different nonempty list programmatically raises `InvalidStateError`.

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
