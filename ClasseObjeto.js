// Criando a primeira classe e o objeto.
class formaDebolo{

constructor(saborDaMassa, saborRecheio) {

this.saborDaMassa = saborDaMassa
this.saborRecheio = saborRecheio // isso para class seria a mesma coisa que isso let saborRecheio =
} // o this substitui a classe

escrever(){
    console.log(`Um delicioso bolo de ${this.saborDaMassa} com recheio de ${this.saborRecheio} `) // ação da classe escrever

}// Quando declaro uma função dentro de uma classe não preciso usar a palavra function

assar(){

    console.log("Assando bolo ...")
}

} //a class é igual a forma do bolo


let boloFesta = new formaDebolo ("chocolate", "ninho") // objeto

boloFesta.escrever()

let boloComum = new formaDebolo("Milho","SeM RECHEIO")
boloComum.escrever()
boloComum.assar()