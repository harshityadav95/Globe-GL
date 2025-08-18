/**
 * Example module contract:
 * export default {
 *   meta: { id, title, description, category, tags? },
 *   controls: { [key]: ControlDef },
 *   apply(globe, values) { /* apply props / layers to globe */ }
 * }
 *
 * ControlDef variants:
 *  - { type: 'range'|'number', min?, max?, step?, default }
 *  - { type: 'checkbox', default }
 *  - { type: 'select', options: [{label, value}], default }
 *  - { type: 'color', default }
 *  - { type: 'text', default }
 */
export {}
