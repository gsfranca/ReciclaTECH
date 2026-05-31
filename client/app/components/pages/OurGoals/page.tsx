import Title from "../../title/page";
import "./style.css";

export default function OurGoals() {
    return (
        <div className="OurGoalsGrid">
            <div className="OurGoalsLeft" id="OurGoalsGrid">
                <Title title="Nosso Objetivo" />

                <div className="OurGoalsText">
                    <p>
                        A ReciclaTECH nasceu com o propósito de transformar tecnologia em oportunidade. 
                        Nosso objetivo é recolher celulares que não são mais utilizados pela população, 
                        restaurá-los quando necessário e destiná-los a estudantes da educação infantil de 
                        escolas públicas, promovendo o acesso a recursos digitais e contribuindo para uma 
                        educação mais inclusiva.
                    </p>
                    <p>
                        Além de ampliar as oportunidades de aprendizagem para crianças que possuem acesso 
                        limitado à tecnologia, o projeto também busca reduzir o descarte inadequado de resíduos 
                        eletrônicos, incentivando práticas sustentáveis e o reaproveitamento responsável de 
                        dispositivos que ainda podem gerar valor para a sociedade.
                    </p>
                    <p>
                        Por meio da doação de aparelhos, da conscientização sobre o descarte correto de eletrônicos 
                        e da criação de uma rede de apoio à inclusão digital, o ReciclaTECH une impacto social e 
                        responsabilidade ambiental, demonstrando que a tecnologia pode ser uma poderosa ferramenta de 
                        transformação educacional e social.
                    </p>
                </div>

                <a href="#HowToHelpGrid">Comece a Ajudar</a>
            </div>

            <div className="OurGoalsRight">
            </div>

        </div>
    )
}