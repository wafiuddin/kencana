import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms'
import { bootstrapApplication } from '@angular/platform-browser'
import { defineKencana, type Mode, type KcOption } from '@kaikid/kencana'
import { KcSelectValueAccessor } from './kc-select-value-accessor'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, KcSelectValueAccessor],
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
          <kc-button type="submit">Join</kc-button>
          <kc-button type="reset">Reset</kc-button>
        </form>
        <output id="selection">{{ mode }} {{ motif.value }}</output>
        <output id="result">{{ result }}</output>
        <output id="touched">{{ motif.touched }}</output>
        <button (click)="motif.setValue('wau')">Choose kite</button>
        <button (click)="motif.enabled ? motif.disable() : motif.enable()">Toggle field</button>
        <kc-select label="Sample" [options]="options" [formControl]="sample"></kc-select>
        <button (click)="sample.reset()">Clear sample</button>
        <kc-select label="Pattern" [options]="options" [(ngModel)]="pattern"></kc-select>
        <output id="alternate">{{ sample.value }} / {{ pattern }}</output>
      </kc-card>
    </kc-theme>
  `,
})
class Workshop {
  mode: Mode = 'suria'
  options: KcOption[] = [{ value: 'wau', label: 'Kite' }]
  readonly motif = new FormControl('', { nonNullable: true })
  readonly form = new FormGroup({ motif: this.motif })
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
