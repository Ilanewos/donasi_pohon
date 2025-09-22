import "./section.css";

function section({ title, content }) {
return (
    <div className="section">
    <h2>{title}</h2>
    <p>{content}</p>
    </div>
);
}

export default section;
