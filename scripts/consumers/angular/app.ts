import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { bootstrapApplication } from '@angular/platform-browser'
import { defineKencana, type Mode, type KcOption } from '@kaikid/kencana'
import { KcValueAccessor, KcSelectValueAccessor } from './kc-select-value-accessor'

if (KcValueAccessor !== KcSelectValueAccessor) throw new Error('Incompatible accessor alias')

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, KcValueAccessor],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <kc-theme theme="nila" [mode]="mode">
      <kc-card>
        <strong slot="header">Workshop</strong>
        <kc-button icon="wau" (click)="night()">Night</kc-button>
        <form [formGroup]="form" (ngSubmit)="submit($event)">
          <kc-select
            label="Motif"
            name="motif"
            placeholder="Choose"
            [options]="options"
            formControlName="motif"
          ></kc-select>
          <kc-multi-select
            label="Activities"
            name="activities"
            [options]="options"
            formControlName="activities"
          ></kc-multi-select>
          <kc-number-field
            label="Guests"
            name="guests"
            min="0"
            max="4"
            formControlName="guests"
          ></kc-number-field>
          <kc-date-range
            label="Studio visit"
            start-name="start"
            end-name="end"
            [start]="visit.value.start"
            [end]="visit.value.end"
            [disabled]="visit.disabled"
            (kc-change)="updateVisit($event)"
          ></kc-date-range>
          <kc-time-picker
            label="Start time"
            name="startTime"
            min="09:00"
            max="17:00"
            [minuteStep]="15"
            formControlName="startTime"
          ></kc-time-picker>
          <kc-text-field label="Guest" name="guest" formControlName="guest"></kc-text-field>
          <kc-textarea label="Notes" name="notes" formControlName="notes"></kc-textarea>
          <kc-radio-group
            label="Kit"
            name="kit"
            [options]="options"
            formControlName="kit"
          ></kc-radio-group>
          <kc-checkbox
            label="Member"
            name="member"
            value="paid"
            formControlName="member"
          ></kc-checkbox>
          <kc-switch
            label="Updates"
            name="updates"
            value="email"
            checked
            formControlName="updates"
          ></kc-switch>
          <kc-slider
            label="Weave density"
            name="density"
            value="50"
            step="5"
            unit="%"
            formControlName="density"
          ></kc-slider>
          <kc-rating label="Workshop rating" name="rating" formControlName="rating"></kc-rating>
          <kc-transfer-list
            label="Patterns"
            name="patterns"
            [options]="options"
            formControlName="patterns"
          ></kc-transfer-list>
          <kc-toggle-button
            label="Save workshop"
            name="bookmark"
            value="saved"
            formControlName="bookmark"
          ></kc-toggle-button>
          <kc-button type="submit">Join</kc-button>
          <kc-button type="reset">Reset</kc-button>
        </form>
        <output id="fields">{{ fields }}</output>
        <button (click)="form.enabled ? form.disable() : form.enable()">Toggle form</button>
        <button (click)="load()">Load guest</button>
        <output id="selection">{{ mode }} {{ motif.value }}</output>
        <output id="result">{{ result }}</output>
        <output id="touched">{{ motif.touched }}</output>
        <button (click)="motif.setValue('wau')">Choose kite</button>
        <button (click)="motif.enabled ? motif.disable() : motif.enable()">Toggle field</button>
        <kc-select label="Sample" [options]="options" [formControl]="sample"></kc-select>
        <button (click)="sample.reset()">Clear sample</button>
        <kc-select label="Pattern" [options]="options" [(ngModel)]="pattern"></kc-select>
        <kc-checkbox label="Reminder" [(ngModel)]="reminder"></kc-checkbox>
        <kc-text-field label="Nickname" [(ngModel)]="nickname"></kc-text-field>
        <kc-autocomplete
          label="Design"
          [options]="options"
          [(ngModel)]="design"
        ></kc-autocomplete>
        <output id="design">{{ design }}</output>
        <kc-date-picker label="Arrival" [formControl]="arrival"></kc-date-picker>
        <kc-file-upload label="Receipts" [formControl]="receipts" multiple></kc-file-upload>
        <button (click)="tryFileWrite()">Replace receipts</button>
        <output id="file-error">{{ fileError }}</output>
        <output id="documents">{{ arrival.value }} / {{ filenames }}</output>
        <button (click)="receipts.reset(); arrival.reset()">Clear details</button>
        <output id="template">{{ reminder }} / {{ nickname }}</output>
        <output id="alternate">{{ sample.value }} / {{ pattern }}</output>
      </kc-card>
    </kc-theme>
  `,
})
class Workshop {
  mode: Mode = 'suria'
  options: KcOption[] = [{ value: 'wau', label: 'Kite' }]
  readonly motif = new FormControl('', { nonNullable: true })
  readonly visit = new FormControl({ start: '', end: '' }, { nonNullable: true })
  readonly form = new FormGroup({
    motif: this.motif,
    visit: this.visit,
    startTime: new FormControl('', { nonNullable: true }),
    activities: new FormControl<readonly string[]>([], { nonNullable: true }),
    guests: new FormControl('', { nonNullable: true }),
    guest: new FormControl('', { nonNullable: true }),
    notes: new FormControl('', { nonNullable: true }),
    kit: new FormControl('', { nonNullable: true }),
    member: new FormControl(false, { nonNullable: true }),
    updates: new FormControl(true, { nonNullable: true }),
    density: new FormControl('50', { nonNullable: true }),
    rating: new FormControl('', { nonNullable: true }),
    patterns: new FormControl<readonly string[]>([], { nonNullable: true }),
    bookmark: new FormControl(false, { nonNullable: true }),
  })
  reminder = false
  nickname = ''
  design = ''
  readonly arrival = new FormControl('2028-02-29', { nonNullable: true })
  readonly receipts = new FormControl<readonly File[]>([], { nonNullable: true })

  fileError = ''

  tryFileWrite() {
    const selected = this.receipts.value
    try {
      this.receipts.setValue([new File(['replacement'], 'replacement.txt')])
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      this.fileError = error.name
    } finally {
      this.receipts.setValue(selected)
    }
  }

  get filenames() {
    return this.receipts.value.map((file) => file.name).join(', ')
  }

  get fields() {
    return JSON.stringify(this.form.getRawValue())
  }

  updateVisit(event: Event) {
    this.visit.setValue((event as CustomEvent<{ start: string; end: string }>).detail)
  }

  load() {
    this.form.patchValue({
      visit: { start: '2028-02-28', end: '2028-02-29' },
      startTime: '09:15',
      activities: ['wau'],
      guests: '0',
      guest: 'Hana',
      notes: 'Morning',
      kit: 'wau',
      member: true,
      updates: false,
      density: '65',
      rating: '2',
      patterns: ['wau'],
      bookmark: false,
    })
  }

  readonly sample = new FormControl('wau')
  pattern = 'wau'
  result = ''

  night() {
    this.mode = 'purnama'
    this.options = [...this.options, { value: 'perahu', label: 'Boat' }]
  }

  submit(event: Event) {
    this.result = String(new FormData(event.target as HTMLFormElement).get('motif'))
  }
}

defineKencana()
bootstrapApplication(Workshop)
