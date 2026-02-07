import React from "react";
import { VStack } from "../../components";
import { SectionTitle } from "./SectionTitle";

export interface SectionProps {
  title?: string;
  children: React.ReactNode;
  gap?: number;
  marginBottom?: number;
}

export const Section = ({
  title,
  children,
  gap = 30,
  marginBottom = 60,
}: SectionProps) => {
  return (
    <VStack
      style={{
        width: "100%",
        alignItems: "center",
        rowGap: gap,
        marginBottom,
      }}
    >
      {title ? <SectionTitle>{title}</SectionTitle> : null}
      {children}
    </VStack>
  );
};

export default Section;
