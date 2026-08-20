import '@okalit/demo-components';
import './src/liapf-text-area.js';

const demo = document.querySelector('#demo');

demo.setComponents([
  {
    name: 'LiapfTextArea',
    tag: 'liapf-text-area',
    description: 'A custom text area component with support for labels, placeholders, and error/warning states.',
    import: () => import('./src/liapf-text-area.js'),
    props: [
      { value: { type: String, value: 'Lorem ipsum dolor sit amet' } },
      { placeholder: { type: String, value: 'Enter your text here...' } },
      { label: { type: String, value: 'Text Area' } },
      { name: { type: String, value: 'text-area' } },
      { rows: { type: Number, value: 4 } },
      { limit: { type: Number, value: 0  } },
      { disabled: { type: Boolean, value: false } },
      { warning: { type: Boolean, value: false } },
      { error: { type: Boolean, value: false } },
      { 'error-message': { type: String, value: 'Error Message' } },
      { 'error-limit-message': { type: String, value: 'The permitted length has been exceeded' } }
    ],
    slots: [],
    events: [
      'on:blur', 'on:focus', 'on:change'
    ],
    channels: [],
  },
]);
