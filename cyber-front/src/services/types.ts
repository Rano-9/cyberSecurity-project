export type Note = {
  id: number
  user: string | null
  text: string
  public: boolean
}

export type UserSettings = {
  id: number
  user: number
  first_name: string | null
  last_name: string | null
  email: string | null
  number: string | null
  admin: boolean | null
}

export type User = {
  id: number
  username: string
  settings?: UserSettings
}

export interface status {
  status: boolean
  message: string | null
}