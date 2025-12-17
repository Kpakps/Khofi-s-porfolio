import datalist from "./Projects.json";
import "./project.css";

export default function Project() {
  return (
    <div className="project-container">
      <div className="image_card-holder">
        {datalist.map((data, index) => (
          <div key={index} className="image_card_">
            <div className="image_container_">
              <img src={data.source} alt={data.name} className="image" />
            </div>
            <h3>{data.name}</h3>
            <p>{data.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
