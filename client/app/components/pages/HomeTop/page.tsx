import "./style.css";

export default function HomeTop() {
  return (
    <div className="HomeTopGrid">
        <div className="HomeTopMenu">
            <a href="#OurGoalsGrid">Nosso Objetivo</a>
            <a href="#HowToHelpGrid">Como Ajudar</a>
        </div>

        <div className="HomeTopContent">
          <h1>ReciclaTECH</h1>
          <p>Transforme o futuro da educação de crianças com o seu celular</p>

          <a href="#HowToHelpGrid">Faça uma Doação</a>
        </div>

    </div>
  );
}
