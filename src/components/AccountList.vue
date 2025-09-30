<template>
	<div class="list">
		<div class="labels">
			<span>Метки</span>
			<span>Тип записи</span>
			<span>Логин</span>
			<span>Пароль</span>
			<span></span>
		</div>
		<AccountRow
			v-for="acc in accounts"
			:key="acc.id"
			:account="acc"
			@remove="onRemove"
			@update="onUpdate"
		/>
	</div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useAccountsStore, type AccountModel } from '../stores/accounts'
import AccountRow from './AccountRow.vue'

const store = useAccountsStore()
const { accounts } = storeToRefs(store)

const onRemove = (id: string) => store.remove(id)
const onUpdate = (payload: Partial<AccountModel> & { id: string }) => store.update(payload)
</script>

<style scoped>
.list { display: grid; gap: 12px; }
.labels { display: grid; grid-template-columns: 1.2fr .8fr 1fr 1fr auto; color: #6b7280; font-size: 12px; padding: 0 8px; }
.labels span { padding: 0 8px; }
</style>


