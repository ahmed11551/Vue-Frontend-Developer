import { defineStore } from 'pinia'

export type AccountType = 'LDAP' | 'Локальная'

export interface LabelItem { text: string }

export interface AccountModel {
	id: string
	labels: LabelItem[]
	type: AccountType
	login: string
	password: string | null
}

interface PersistedState {
	accounts: AccountModel[]
}

const STORAGE_KEY = 'accounts_state_v1'

function loadState(): PersistedState {
	const raw = localStorage.getItem(STORAGE_KEY)
	if (!raw) return { accounts: [] }
	try {
		const parsed = JSON.parse(raw) as PersistedState
		if (!Array.isArray(parsed.accounts)) return { accounts: [] }
		return parsed
	} catch {
		return { accounts: [] }
	}
}

function saveState(state: PersistedState): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function generateId(): string {
	return Math.random().toString(36).slice(2, 10)
}

export const useAccountsStore = defineStore('accounts', {
	state: (): PersistedState => loadState(),
	actions: {
		persist() {
			saveState({ accounts: this.accounts })
		},
		addEmpty() {
			this.accounts.push({
				id: generateId(),
				labels: [],
				type: 'Локальная',
				login: '',
				password: '',
			})
			this.persist()
		},
		remove(id: string) {
			this.accounts = this.accounts.filter(a => a.id !== id)
			this.persist()
		},
		update(partial: Partial<AccountModel> & { id: string }) {
			const idx = this.accounts.findIndex(a => a.id === partial.id)
			if (idx === -1) return
			const current = this.accounts[idx]
			this.accounts[idx] = { ...current, ...partial }
			this.persist()
		},
	},
})


