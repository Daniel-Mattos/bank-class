import { DioAccount } from "./DioAccount"

export class CompanyAccount extends DioAccount {

  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (valor: number): void => {
    if(this.validateStatus()){
      console.log('Voce pegou um empréstimo de ' + valor + ' reais')
      this.deposit(valor)
    }
  }
}
