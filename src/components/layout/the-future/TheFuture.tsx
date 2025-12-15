import { ArrowRight } from "lucide-react";
import "./the-future.scss";
import Button from "../../shared/Button/Button";

export default function TheFuture() {
  return (
    <section className="the-future">
      <div className="container">
        <header className="header">
          <h2 className="title">
            The future of your industry{" "}
            <span className="gradient-text-5">starts here</span>
          </h2>
          <div className="button-wrapper">
            <Button
              label="Book A Demo"
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} />}
            />
            <Button
              label="Book A Demo"
              variant="secondary"
              size="lg"
              icon={<ArrowRight size={18} />}
            />
          </div>
        </header>
      </div>
    </section>
  );
}
