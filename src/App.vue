<template>
	<div class="container">
		<header class="header">
			<h2>Учетные записи</h2>
			<el-button type="primary" @click="addAccount" circle>+</el-button>
		</header>
		<el-alert
			class="hint"
			type="info"
			:closable="false"
			show-icon
			description="Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;"
		/>
		<AccountList />
	</div>
</template>

<script setup lang="ts">
import { useAccountsStore } from './stores/accounts'
import AccountList from './components/AccountList.vue'

const store = useAccountsStore()
const addAccount = () => {
	store.addEmpty()
}
</script>

<style scoped>
.container { max-width: 980px; margin: 32px auto; padding: 0 16px; }
.header { display: flex; align-items: center; gap: 12px; }
.header h2 { margin: 0; }
.hint { margin: 16px 0 24px; }
</style>


