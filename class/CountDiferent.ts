import { DioAccount } from "./DioAccount"

export class CountDiferent extends DioAccount {

  constructor( name: string, accountNumber: number){
    super(name, accountNumber)
  }

  deposit = (valor: number) : void => {
    const valorComBonus = valor+10;
    super.deposit(valorComBonus);
    console.log(`Voce depositou ${valor} reais e recebeu um bonus de 10 reais, totalizando ${valorComBonus} reais`)
  }
}