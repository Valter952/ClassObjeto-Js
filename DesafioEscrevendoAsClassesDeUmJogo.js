class Heroi {

    constructor(name, idade,tipo) {


    this.name = name
    this.idade= idade
    this.tipo = tipo


    }

        
        


    atacar() {
                let ataque = " "
                
                if(this.tipo === "mago") { ataque ="magia!"

                }else if(this.tipo === "guerreiro") {ataque =" espada!"}

                else if(this.tipo === "monge") { ataque ="artes marciais!"}
                else if(this.tipo === "ninja") { ataque ="shuriken!"}
                console.log( `o ${this.tipo} atacou usando ${ataque}`)

            }

        
        

}

let heroi1 = new Heroi("Trovão", 18 , "mago")

heroi1.atacar()