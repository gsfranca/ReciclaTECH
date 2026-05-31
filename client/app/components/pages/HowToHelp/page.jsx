import Title from "../../title/page";
import "./style.css";

export default function HowToHelp() {
  return (
    <div className="HowToHelpGrid" id="HowToHelpGrid">

      <div className="HowToHelpLeft">
        <Title title="Como ajudar?" />

        <div className="HowToHelpText">
          <p>
            Fazer parte do ReciclaTECH é simples. Se você possui um celular que não utiliza mais, 
            procure uma de nossas escolas parceiras e realize sua doação. Os aparelhos arrecadados 
            passam por uma avaliação e, quando possível, são preparados para serem utilizados por 
            estudantes da rede pública de ensino.
          </p>
          <p>
            Sua contribuição ajuda a promover a inclusão digital, ampliar o acesso à tecnologia 
            na educação e reduzir o descarte inadequado de resíduos eletrônicos. 
            Cada aparelho doado pode representar uma nova oportunidade de aprendizado para 
            uma criança.
          </p>
          <p>
            Consulte a lista de escolas parceiras em nosso aqui e encontre o ponto de 
            coleta mais próximo de você.
          </p>
        </div>

      </div>
      <div className="HowToHelpRight">
          <iframe 
            src="https://www.google.com/maps/d/u/1/embed?mid=1jxOppZbV23RNe_WQzqFGyTCclwn-4NI&ehbc=2E312F&noprof=1" 
          >
          </iframe>
      </div>

    </div>
  )
}