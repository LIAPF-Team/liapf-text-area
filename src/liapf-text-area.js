import { Okalit, defineElement, html } from "@okalit/core";

import styles from "./liapf-text-area.css?inline";
import { nothing } from "lit";

@defineElement({
  tag: "liapf-text-area",
  styles: [styles],
  props: [
    { value: { type: String, value: '' } },
    { placeholder: { type: String, value: '' } },
    { label: { type: String, value: '' } },
    { name: { type: String, value: '' } },
    { rows: { type: Number, value: 4 } },
    { limit: { type: Number, value: 0  } },
    { disabled: { type: Boolean, value: false } },
    { warning: { type: Boolean, value: false } },
    { error: { type: Boolean, value: false } },
    { errorMessage: { type: String, value: '' } },
    { errorLimitMessage: { type: String, value: 'The permitted length has been exceeded' } }
  ],
})
export class LiapfTextArea extends Okalit {
  _blurInput(event) {
    this.value.value = event.target.value;
    this.output('on:blur', { value: this.value.value, name: this.name.value });
  }

  _focusInput(event) {
    this.value.value = event.target.value;
    this.output('on:focus', { value: this.value.value, name: this.name.value });
  }

  _handleInput(event) {
    if (this.value.value === event.target.value) return;

    this.value.value = event.target.value;
    this.error.value = this.limit.value > 0 && this.limit.value < this.value.value.length;

    this.output('on:change', { value: this.value.value, name: this.name.value });
  }

  render() {
    return html`
      <div class="textarea-wrapper ${this.warning.value ? 'warning' : ''} ${this.error.value ? 'error' : ''}">
      
        <section>
          ${this.label.value ? html`<label>${this.label.value}</label>` : ''}
          ${this.limit.value > 0 ? html`<label>${this.value.value.length} / ${this.limit.value}` : nothing}
        </section>

        <textarea
          .value="${this.value.value}"
          placeholder="${this.placeholder.value}"
          name="${this.name.value}"
          rows="${this.rows.value}"
          ?disabled="${this.disabled.value}"
          autocomplete="off"
          @input="${this._handleInput}"
          @change="${this._handleInput}"
          @focus="${this._focusInput}"
          @blur="${this._blurInput}"
        ></textarea>
        <label class="error-message">
          ${this.limit.value > 0 && this.limit.value < this.value.value.length
            ? this.errorLimitMessage.value
            : this.error.value ? this.errorMessage.value : nothing }
        </label>
      </div>
    `;
  }
}
