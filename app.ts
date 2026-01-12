import { CompanyAccount } from './class/CompanyAccount'
import { CountDiferent } from './class/CountDiferent'
import { PeopleAccount } from './class/PeopleAccount'

// Conta de Pessoa Física
const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Nath', 10)
console.log('--- Conta Pessoa Física ---')
peopleAccount.deposit(100)
peopleAccount.withdraw(50)
peopleAccount.getBalance()
console.log(peopleAccount)

console.log('\n-----------------------------\n')

// Conta de Empresa
const companyAccount: CompanyAccount = new CompanyAccount('DIO', 20)
console.log('--- Conta Empresa ---')
companyAccount.deposit(200)
companyAccount.getLoan(1000)
companyAccount.getBalance()
console.log(companyAccount)

console.log('\n-----------------------------\n')

// Conta com Depósito Bônus
const countDiferent: CountDiferent = new CountDiferent('dandna', 30)
console.log('--- Conta Bônus ---')
countDiferent.deposit(100) // Vai depositar 110
countDiferent.getBalance()
console.log(countDiferent)