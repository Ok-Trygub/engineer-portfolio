import type { IconType } from 'react-icons';
import {
  LuActivity,
  LuAppWindow,
  LuArrowRightLeft,
  LuBlocks,
  LuBug,
  LuFileCode,
  LuFlaskConical,
  LuGauge,
  LuGraduationCap,
  LuLayers,
  LuNetwork,
  LuRocket,
  LuShieldCheck,
  LuWorkflow,
} from 'react-icons/lu';

type Competency = {
  title: string;
  icon: IconType;
};

export const competencies: readonly Competency[] = [
  { title: 'Building production-ready web applications from scratch', icon: LuAppWindow },
  { title: 'Designing scalable and maintainable software architectures', icon: LuLayers },
  { title: 'Turning complex business requirements into reliable solutions', icon: LuWorkflow },
  { title: 'Owning features from requirements to production', icon: LuRocket },
  { title: 'Optimizing performance and eliminating bottlenecks', icon: LuGauge },
  {
    title: 'Modernizing legacy applications without disrupting business workflows',
    icon: LuArrowRightLeft,
  },
  { title: 'Refactoring complex codebases and reducing technical debt', icon: LuFileCode },
  { title: 'Building reusable component libraries', icon: LuBlocks },
  { title: 'Developing data-intensive and real-time applications', icon: LuActivity },
  { title: 'Integrating APIs and managing complex application state', icon: LuNetwork },
  {
    title: 'Ensuring software reliability through unit, integration, and end-to-end testing',
    icon: LuFlaskConical,
  },
  { title: 'Driving code quality through engineering standards and reviews', icon: LuShieldCheck },
  { title: 'Diagnosing and resolving critical production issues', icon: LuBug },
  { title: 'Mentoring developers and strengthening engineering teams', icon: LuGraduationCap },
];
