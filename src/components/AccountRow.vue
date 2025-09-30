<template>
	<div class="row">
		<el-input
			v-model="labelsInput"
			placeholder="Метка1; Метка2"
			maxlength="50"
			@blur="onBlurLabels"
			:class="{ error: errors.labels }"
		/>
		<el-select v-model="type" placeholder="Тип" @change="onTypeChange">
			<el-option label="LDAP" value="LDAP" />
			<el-option label="Локальная" value="Локальная" />
		</el-select>
		<el-input
			v-model="login"
			placeholder="Значение"
			maxlength="100"
			@blur="saveIfValid"
			:class="{ error: errors.login }"
		/>
		<el-input
			v-if="type === 'Локальная'"
			v-model="passwordInput"
			type="password"
			show-password
			placeholder="Пароль"
			maxlength="100"
			@blur="saveIfValid"
			:class="{ error: errors.password }"
		/>
		<div v-else></div>
		<el-button type="danger" link @click="$emit('remove', account.id)">
			<el-icon><Delete /></el-icon>
		</el-button>
	</div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Delete } from '@element-plus/icons-vue'
import type { AccountModel, AccountType, LabelItem } from '../stores/accounts'

const props = defineProps<{ account: AccountModel }>()
const emit = defineEmits<{
	(e: 'update', payload: Partial<AccountModel> & { id: string }): void
	(e: 'remove', id: string): void
}>()

const type = ref<AccountType>(props.account.type)
const login = ref<string>(props.account.login)
const passwordInput = ref<string>(props.account.password ?? '')

const labelsInput = ref<string>(props.account.labels.map(l => l.text).join('; '))

const errors = reactive({ labels: false, login: false, password: false })

watch(() => props.account, (a) => {
	type.value = a.type
	login.value = a.login
	passwordInput.value = a.password ?? ''
	labelsInput.value = a.labels.map(l => l.text).join('; ')
})

function parseLabels(input: string): LabelItem[] {
	return input
		.split(';')
		.map(s => s.trim())
		.filter(Boolean)
		.slice(0, 50) // safety cap on count, length is enforced per item by maxlength
		.map(text => ({ text }))
}

function validate(): boolean {
	errors.login = login.value.trim().length === 0 || login.value.length > 100
	const labelsOk = true // labels are optional; length is limited by input's maxlength
	errors.labels = !labelsOk
	if (type.value === 'Локальная') {
		errors.password = passwordInput.value.trim().length === 0 || passwordInput.value.length > 100
	} else {
		errors.password = false
	}
	return !(errors.login || errors.password)
}

function onTypeChange(newType: AccountType) {
	if (newType === 'LDAP') {
		passwordInput.value = ''
		save({ password: null, type: 'LDAP' })
	} else {
		save({ type: 'Локальная' })
	}
}

function onBlurLabels() {
	saveIfValid()
}

function saveIfValid() {
	if (!validate()) return
	const payload: Partial<AccountModel> & { id: string } = {
		id: props.account.id,
		login: login.value.trim(),
		type: type.value,
		password: type.value === 'Локальная' ? passwordInput.value : null,
		labels: parseLabels(labelsInput.value),
	}
	emit('update', payload)
}

function save(partial: Partial<AccountModel>) {
	emit('update', { id: props.account.id, ...partial, labels: parseLabels(labelsInput.value) })
}
</script>

<style scoped>
.row { display: grid; grid-template-columns: 1.2fr .8fr 1fr 1fr auto; gap: 12px; align-items: center; }
.error :deep(.el-input__wrapper) { box-shadow: 0 0 0 1px #ef4444 inset; }
</style>


