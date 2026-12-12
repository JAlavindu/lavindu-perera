// Maps a skill/technology name (as used in src/data/portfolio.js) to a logo.
// Brand logos come from Simple Icons via react-icons; names without a brand
// logo use a Lucide icon. Unknown names fall back to a generic code icon,
// so adding a skill never breaks the page: add one line here to give it a logo.
import {
  SiAngular,
  SiAnsible,
  SiBitbucket,
  SiC,
  SiCss,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGithubactions,
  SiGooglecloud,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRedux,
  SiSelenium,
  SiSentry,
  SiSpringboot,
  SiSpringsecurity,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVitest,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { RiOpenaiFill } from "react-icons/ri";
import {
  Boxes,
  Code2,
  Database,
  FileChartColumn,
  Repeat,
  Trees,
  Workflow,
} from "lucide-react";

// color: brand colour (Simple Icons hex). Very dark brand colours use white
// instead so they stay visible on the black background.
export const techIcons = {
  Java: { Icon: SiOpenjdk, color: "#ffffff" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  Python: { Icon: SiPython, color: "#3776AB" },
  SQL: { Icon: Database, color: "#E48E00" },
  C: { Icon: SiC, color: "#A8B9CC" },

  Angular: { Icon: SiAngular, color: "#DD0031" },
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#ffffff" },
  Redux: { Icon: SiRedux, color: "#9B72E0" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "HTML/CSS": { Icon: SiHtml5, color: "#E34F26" },
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss, color: "#663399" },

  "Spring Boot": { Icon: SiSpringboot, color: "#6DB33F" },
  "Spring Security": { Icon: SiSpringsecurity, color: "#6DB33F" },
  "REST APIs": { Icon: Workflow, color: "#E48E00" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  Express: { Icon: SiExpress, color: "#ffffff" },
  FastAPI: { Icon: SiFastapi, color: "#009688" },
  Microservices: { Icon: Boxes, color: "#E48E00" },
  JasperReports: { Icon: FileChartColumn, color: "#E48E00" },

  PostgreSQL: { Icon: SiPostgresql, color: "#699ECA" },
  MySQL: { Icon: SiMysql, color: "#5FA8D3" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  Redis: { Icon: SiRedis, color: "#FF4438" },
  Firebase: { Icon: SiFirebase, color: "#FFCA28" },
  Supabase: { Icon: SiSupabase, color: "#3FCF8E" },

  Docker: { Icon: SiDocker, color: "#2496ED" },
  Kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
  Jenkins: { Icon: SiJenkins, color: "#D24939" },
  "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
  "Bitbucket Pipelines": { Icon: SiBitbucket, color: "#2684FF" },
  Terraform: { Icon: SiTerraform, color: "#844FBA" },
  Ansible: { Icon: SiAnsible, color: "#ffffff" },
  AWS: { Icon: FaAws, color: "#FF9900" },
  GCP: { Icon: SiGooglecloud, color: "#4285F4" },
  Linux: { Icon: SiLinux, color: "#FCC624" },

  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  TensorFlow: { Icon: SiTensorflow, color: "#FF6F00" },
  "OpenAI API": { Icon: RiOpenaiFill, color: "#ffffff" },
  "Gemini API": { Icon: SiGooglegemini, color: "#8E75B2" },
  Pinecone: { Icon: Trees, color: "#ffffff" },

  Selenium: { Icon: SiSelenium, color: "#43B02A" },
  Vitest: { Icon: SiVitest, color: "#6E9F18" },
  Postman: { Icon: SiPostman, color: "#FF6C37" },
  Sentry: { Icon: SiSentry, color: "#ffffff" },
  "Agile/Scrum": { Icon: Repeat, color: "#E48E00" },
};

const fallback = { Icon: Code2, color: "#E48E00" };

export const getTechIcon = (name) => techIcons[name] ?? fallback;
