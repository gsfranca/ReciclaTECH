import "./style.css";

export default function Title(props: { title: string }) {
    return (
        <h2 className="MainTitle">{props.title}</h2>
    );
}