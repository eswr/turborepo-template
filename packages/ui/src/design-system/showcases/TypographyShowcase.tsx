/**
 * Example: Typography Usage
 *
 * This file demonstrates how to use the @jukebox/ui typography components
 * in a React Native application.
 */

import React from "react";
import { HStack, VStack } from "../../components";
import { Typography } from "../../components/Typography";
import { typography } from "../../tokens";
import ShowcaseScreen from "../components/ShowcaseScreen";

export const TypographyShowcase: React.FC = () => {
  return (
    <ShowcaseScreen title="Typography">
      <HStack
        style={{
          width: "100%",
          alignItems: "flex-start",
          justifyContent: "center",
          columnGap: 12,
        }}
      >
        <VStack style={{ width: 202 }}>
          <Typography
            style={{
              color: "#ffffff",
              fontSize: 34,
              fontFamily: typography.fontFamily.monaSansExtraLight,
              lineHeight: 34,
            }}
          >
            Mona Sans
          </Typography>

          <VStack style={{ marginTop: 47, rowGap: 30 }}>
            <VStack style={{ width: 176, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 24,
                  fontFamily: typography.fontFamily.heading,
                  lineHeight: 24,
                }}
              >
                Heading 1
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 24px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ width: 176, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 20,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 20,
                }}
              >
                Heading 2
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 20px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ width: 174, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 15,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 18,
                }}
              >
                Heading 3
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 15px / Line Height:{"\n"}120%
              </Typography>
            </VStack>

            <VStack style={{ width: 175, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 13,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 18.2,
                }}
              >
                Heading 4
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 13px / Line Height:{"\n"}140%
              </Typography>
            </VStack>

            <VStack style={{ width: 176, rowGap: 5 }}>
              <HStack style={{ columnGap: 20, alignItems: "center" }}>
                <Typography
                  style={{
                    color: "#ffffff",
                    fontSize: 11,
                    fontFamily: typography.fontFamily.body,
                    lineHeight: 15.4,
                  }}
                >
                  Heading 5
                </Typography>
                <Typography
                  style={{
                    color: "#ffffff",
                    fontSize: 11,
                    fontFamily: typography.fontFamily.medium,
                    lineHeight: 15.4,
                  }}
                >
                  Heading 5
                </Typography>
                <Typography
                  style={{
                    color: "#ffffff",
                    fontSize: 11,
                    fontFamily: typography.fontFamily.body,
                    lineHeight: 11,
                  }}
                >
                  Heading 5
                </Typography>
              </HStack>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 11px / Line Height: 140%
              </Typography>
            </VStack>

            <VStack style={{ width: 175, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 12,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 16.8,
                }}
              >
                Paragraph 1
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 15px / Line Height:{"\n"}140%
              </Typography>
            </VStack>

            <VStack style={{ width: 177, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 20,
                  fontFamily: "Inter-LightItalic",
                  fontStyle: "italic",
                  lineHeight: 30,
                }}
              >
                Quote-Italic
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 20px / Line Height:{"\n"}140%
              </Typography>
            </VStack>

            <VStack style={{ width: 172, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.expanded,
                  lineHeight: 11,
                }}
              >
                Jukebox Title
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 11px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ width: 174, rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 18,
                  fontFamily: typography.fontFamily.display,
                  lineHeight: 18,
                }}
              >
                Display 1
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 18px / Line Height:{"\n"}100%
              </Typography>
            </VStack>
          </VStack>
        </VStack>

        <VStack style={{ width: 176 }}>
          <Typography
            style={{
              color: "#ffffff",
              fontSize: 34,
              fontFamily: "Tallica-Light",
              lineHeight: 34,
            }}
          >
            Tallica
          </Typography>

          <VStack style={{ marginTop: 46, rowGap: 29 }}>
            <VStack style={{ rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 22,
                  fontFamily: typography.fontFamily.heading,
                  lineHeight: 36,
                  textTransform: "uppercase",
                }}
              >
                JUKEBOX TITLE
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 22px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 22,
                  fontFamily: typography.fontFamily.tallicaLight,
                  lineHeight: 36,
                  textTransform: "uppercase",
                }}
              >
                JUKEBOX SUBHEADING
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 22px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 14,
                  fontFamily: typography.fontFamily.tallicaSemiBold,
                  lineHeight: 22,
                }}
              >
                Jukebox List
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 14px / Line Height:{"\n"}100%
              </Typography>
            </VStack>

            <VStack style={{ rowGap: 5 }}>
              <Typography
                style={{
                  color: "#ffffff",
                  fontSize: 18,
                  fontFamily: typography.fontFamily.heading,
                  lineHeight: 40,
                }}
              >
                Display 2
              </Typography>
              <Typography
                style={{
                  color: "#7a7e82",
                  fontSize: 11,
                  fontFamily: typography.fontFamily.body,
                  lineHeight: 15.4,
                }}
              >
                Font Size: 18px / Line Height:{"\n"}100%
              </Typography>
            </VStack>
          </VStack>
        </VStack>
      </HStack>
    </ShowcaseScreen>
  );
};

export default TypographyShowcase;
