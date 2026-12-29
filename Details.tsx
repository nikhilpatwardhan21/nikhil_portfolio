import { useState } from "react";
import {
  FileText,
  Image,
  Send,
  Settings,
  Database,
  Check,
  RotateCcw,
  Workflow,
  UserCheck,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import python from "simple-icons/icons/python.svg";
import fastapi from "simple-icons/icons/fastapi.svg";
import langchain from "simple-icons/icons/langchain.svg";
import postgresql from "simple-icons/icons/postgresql.svg";
import docker from "simple-icons/icons/docker.svg";
import mongodb from "simple-icons/icons/mongodb.svg";
import react from "simple-icons/icons/react.svg";

export function Stack() {
  const stack = [
    ["Python", python],
    ["FastAPI", fastapi],
    ["LangChain", langchain],
    ["PostgreSQL", postgresql],
    ["MongoDB", mongodb],
    ["Docker", docker],
    ["React", react],
  ];
  return (
    <div className="stack">
      {stack.map(([name, url]) => (
        <a key={name} href="#skills">
          <img alt="" src={url} />
          {name}
        </a>
      ))}
    </div>
  );
}
export function WorkflowDemo() {
  const [approved, approve] = useState(false);
  return (
    <div className="demo">
      <div className="window">
        <div className="bar">
          <Workflow /> Approval workflow <span>DEMO</span>
        </div>
        <div className="flow">
          {[FileText, Database, UserCheck, Check].map((Icon, i) => (
            <div
              className={i < 2 || approved ? "done" : i === 2 ? "waiting" : ""}
              key={i}
            >
              <Icon />
              {["Document", "Save state", "Review", "Complete"][i]}
            </div>
          ))}
        </div>
        <div className="bar">
          <div aria-live="polite">
            {approved ? "Review approved" : "Awaiting review"}
          </div>
          <button onClick={() => approve(!approved)}>
            {approved ? (
              <>
                <RotateCcw /> Reset
              </>
            ) : (
              <>
                <Check /> Approve
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProjectGraphic({ clinic }: { clinic: boolean }) {
  const Icon = clinic ? HeartPulse : GraduationCap;
  return (
    <div
      className={"demo graphic " + (clinic ? "clinic" : "exam")}
      aria-hidden="true"
    >
      <div className="plate">
        <Icon />
        <span>{clinic ? "Patient registration" : "Examination platform"}</span>
      </div>
      {clinic ? (
        <div className="timing">
          <div>
            Before <strong>10 min</strong>
            <i />
          </div>
          <div>
            With BestoClinic <strong>&lt;2 min</strong>
            <i />
          </div>
        </div>
      ) : (
        <div className="layers">
          <div>
            <ShieldCheck />
            API authorization
          </div>
          <span></span>
          <div>
            <Database />
            Multi-tenant MongoDB
          </div>
        </div>
      )}
    </div>
  );
}

export function PublishingDemo() {
  const [stage, setStage] = useState(0);
  const status = ["Media uploaded", "Processing complete", "Post published"];
  return (
    <div className="demo">
      <div className="window">
        <div className="bar"><Image /> Instagram publishing <span>DEMO</span></div>
        <div className="flow">
          {[Image, Settings, Send].map((Icon, i) => (
            <div key={i} className={i < stage ? "done" : i === stage ? "waiting" : ""}>
              <Icon />{["Upload", "Process", "Publish"][i]}
            </div>
          ))}
        </div>
        <div className="bar">
          <div aria-live="polite">{status[stage]}</div>
          <button onClick={() => setStage((stage + 1) % 3)}>
            {["Process media", "Publish demo", "Reset"][stage]}
          </button>
        </div>
      </div>
    </div>
  );
}
