// Criando a classe Heroi
class Heroi {

    // O constructor é executado quando um objeto é criado
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // Método responsável pelo ataque
    atacar() {

        let ataque;

        switch (this.tipo) {

            case "mago":
                ataque = "magia";
                break;

            case "guerreiro":
                ataque = "espada";
                break;

            case "monge":
                ataque = "artes marciais";
                break;

            case "ninja":
                ataque = "shuriken";
                break;

            default:
                ataque = "um ataque desconhecido";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando objetos da classe Heroi

let heroi1 = new Heroi("Merlin", 80, "mago");
let heroi2 = new Heroi("Arthur", 30, "guerreiro");
let heroi3 = new Heroi("Lee", 40, "monge");
let heroi4 = new Heroi("Hanzo", 28, "ninja");

// Chamando o método atacar

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();