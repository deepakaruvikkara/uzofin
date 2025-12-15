import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./build-with-us.scss";
import Button from "../../shared/Button/Button";

export default function BuildWithUs() {
  return (
    <section className="build-with-us">
      <div className="container">
        <header className="header">
          <h2 className="title">
            Build Faster with Our{" "}
            <span className="gradient-text-5">Powerful API’s</span>
          </h2>
          <p className="para">
            Plug into secure, developer-friendly financial API’s and launch in
            days, not months
          </p>
        </header>
      </div>
      <div className="button-wrapper">
        <Button
          label="START BUILDING"
          variant="primary"
          size="lg"
          icon={<ArrowRight size={18} />}
        />
      </div>
    </section>
  );
}
