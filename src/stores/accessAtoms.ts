import { atom } from 'jotai'

// states
export const currentStepAtom = atom(0)

// sets
export const setStepAtom = atom(
  null,
  (get, set, newStep: number) => {
    console.log(`change ${get(currentStepAtom)} value to ${newStep}`) // logger-lib
    set(currentStepAtom, newStep)
  }
)