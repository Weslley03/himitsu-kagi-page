import { atom } from 'jotai'
import type { User } from '../dtos/UserDTO'

// states
export const userAtom = atom<User | null>(null)

// sets
export const setUserAtom = atom(
  null,
  (get, set, user: User) => {
    console.log(`change ${get(userAtom)} value to ${user}`) // logger-lib
    set(userAtom, user)
  }
)
