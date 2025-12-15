import "./powering-tools.scss";
import poweringTools1 from "../../../assets/powering-tools-1.png";
import poweringTools2 from "../../../assets/powering-tools-2.png";
import poweringTools3 from "../../../assets/powering-tools-3.png";
import poweringTools4 from "../../../assets/powering-tools-4.png";
import poweringTools5 from "../../../assets/powering-tools-5.png";
import poweringTools6 from "../../../assets/powering-tools-6.png";
import poweringTools7 from "../../../assets/powering-tools-7.png";

export default function PoweringTools() {
  return (
    <section className="powering-tools">
      <div className="container">
        <h5>Powering tools and integration for companies around the world</h5>
        <div className="powering-tools-wrapper">
          <img src={poweringTools1} alt="powering-tools" />
          <img src={poweringTools2} alt="powering-tools" />
          <img src={poweringTools3} alt="powering-tools" />
          <img src={poweringTools4} alt="powering-tools" />
          <img src={poweringTools5} alt="powering-tools" />
          <img src={poweringTools6} alt="powering-tools" />
          <img src={poweringTools7} alt="powering-tools" />
        </div>
      </div>
    </section>
  );
}
