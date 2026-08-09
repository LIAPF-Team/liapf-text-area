# LiapfTextArea

A component description

## Installation

```bash
okalit add liapf-text-area --registry github.com/LIAPF-Team/liapf-text-area
```

Or manually copy to your project:

```bash
# The component will be installed in src/catalogs/liapf-text-area/
```

## Usage

```js
import '@catalogs/liapf-text-area/liapf-text-area.js';
```

```html
<liapf-text-area
  value="Lorem ipsum dolor sit amet"
  placeholder="Enter your text here..."
  label="Text Area"
  name="text-area"
  rows="4"
  disabled="false"
  warning="false"
  error="false"
  error-message="Error Message"
  @on:blur="${handler}"
  @on:focus="${handler}"
  @on:change="${handler}"
></liapf-text-area>
```

## Props

| Name | Type | Default |
|------|------|---------|
| `value` | `String` | `"Lorem ipsum dolor sit amet"` |
| `placeholder` | `String` | `"Enter your text here..."` |
| `label` | `String` | `"Text Area"` |
| `name` | `String` | `"text-area"` |
| `rows` | `Number` | `4` |
| `disabled` | `Boolean` | `false` |
| `warning` | `Boolean` | `false` |
| `error` | `Boolean` | `false` |
| `error-message` | `String` | `"Error Message"` |

## Events

| Name |
|------|
| `on:blur` |
| `on:focus` |
| `on:change` |

## License

MIT
