import { ReactNode } from "react";
import { IconType } from "react-icons/lib";

export type NavLink = {
  name: string;
  path: string;
  icon: IconType;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Skill = {
  name: string;
  icon?: IconType;
};

export type SkillGroup = {
  title: string;
  icon: IconType;
  items: Skill[];
};

export type Credential = {
  title: string;
  issuer: string;
  period?: string;
};

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
};

export type Service = {
  icon: ReactNode;
  title: string;
  description: string;
};

export type CoreProject = {
  title: string;
  sector: string;
  description: string;
  points: string[];
  tech: string[];
};

export type OtherProject = {
  title: string;
  description: string;
  tech: string[];
  url?: string;
};

export type initialFormType = {
  name: string;
  email: string;
  subject: string;
  content: string;
};

export type EmailPayload = {
  to: string;
  subject: string;
  html: string;
};

export type EmailMessageType = {
  name: string;
  email: string;
  subject: string;
  content: string;
};
