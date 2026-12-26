import styles from './Masterdata.module.css'

export function masterdataClassNames(...classNames: string[]) {
  return classNames
    .map((className) => styles[className])
    .filter(Boolean)
    .join(' ')
}
