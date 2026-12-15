"use client";

import type { ReactNode } from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { CONTACT } from "@/lib/contact";

export type LegalSection = {
  id: string;
  heading: string;
  content: ReactNode;
};

type LegalPageProps = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const GREEN = "#16a34a";
const GREEN_DARK = "#15803d";

const linkSx: SxProps<Theme> = {
  color: GREEN_DARK,
  fontWeight: 600,
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  "&:focus-visible": {
    outline: `2px solid ${GREEN}`,
    outlineOffset: "2px",
    borderRadius: "4px",
  },
};

/* Styles for the plain <p>, <ul>, <li>, <h3>, <a> written inside each section */
const contentSx: SxProps<Theme> = {
  minWidth: 0,
  "& h3": {
    m: "20px 0 8px",
    fontSize: "1rem",
    fontWeight: 700,
    color: "#0f172a",
  },
  "& p, & li": {
    maxWidth: "72ch",
    lineHeight: 1.75,
    color: "#334155",
    fontSize: "1rem",
  },
  "& p": { m: "0 0 12px" },
  "& ul": { m: "0 0 12px", pl: "22px" },
  "& li": { mb: "6px" },
  "& a": {
    color: GREEN_DARK,
    fontWeight: 600,
    textDecoration: "underline",
    textUnderlineOffset: "2px",
  },
  "& a:focus-visible": {
    outline: `2px solid ${GREEN}`,
    outlineOffset: "2px",
    borderRadius: "4px",
  },
};

/* Highlighted box, used for the "no refund" statement */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <Box
      sx={{
        maxWidth: "72ch",
        mb: "12px",
        p: "16px 18px",
        borderLeft: `4px solid ${GREEN}`,
        borderRadius: "8px",
        bgcolor: "#f0fdf4",
      }}
    >
      <Typography
        component="div"
        sx={{ fontWeight: 600, lineHeight: 1.7, color: "#14532d" }}
      >
        {children}
      </Typography>
    </Box>
  );
}

export function ContactDetails() {
  return (
    <Box
      sx={{
        maxWidth: "72ch",
        p: "18px 20px",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        bgcolor: "#f8fafc",
        "& > div": { mb: "6px", lineHeight: 1.7, color: "#334155" },
        "& > div:last-child": { mb: 0 },
      }}
    >
      <Typography component="div" sx={{ fontWeight: 700, color: "#0f172a" }}>
        {CONTACT.brand}
      </Typography>
      <Typography component="div">{CONTACT.address}</Typography>
      <Typography component="div">
        Email:{" "}
        <MuiLink href={CONTACT.emailHref} sx={linkSx}>
          {CONTACT.email}
        </MuiLink>
      </Typography>
      <Typography component="div">
        Phone:{" "}
        <MuiLink href={CONTACT.phoneHref} sx={linkSx}>
          {CONTACT.phone}
        </MuiLink>
      </Typography>
      <Typography component="div">Available: {CONTACT.hours}</Typography>
    </Box>
  );
}

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <Box
      sx={{
        maxWidth: 1100,
        mx: "auto",
        px: { xs: 2, md: 3 },
        pt: { xs: 4.5, md: 7 },
        pb: { xs: 8, md: 11 },
        color: "#0f172a",
      }}
    >
      <Box
        component="header"
        sx={{ pb: 3.5, mb: 4.5, borderBottom: "1px solid #e2e8f0" }}
      >
        <Typography
          component="h1"
          sx={{
            m: "0 0 8px",
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            fontWeight: 800,
            lineHeight: 1.15,
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{ mb: 2, fontSize: "0.9rem", fontWeight: 600, color: GREEN_DARK }}
        >
          Last updated: {updated}
        </Typography>
        <Typography
          sx={{ maxWidth: "68ch", lineHeight: 1.7, color: "#475569" }}
        >
          {intro}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "240px minmax(0, 1fr)" },
          gap: { xs: 3.5, md: 6 },
          alignItems: "start",
        }}
      >
        {/* Contents list */}
        <Box
          component="nav"
          aria-label={`${title} contents`}
          sx={{
            position: { xs: "static", md: "sticky" },
            top: 84,
            fontSize: "0.9rem",
            p: { xs: "16px 18px", md: 0 },
            borderRadius: { xs: "12px", md: 0 },
            bgcolor: { xs: "#f8fafc", md: "transparent" },
          }}
        >
          <Typography sx={{ m: "0 0 12px", fontWeight: 700 }}>
            On this page
          </Typography>
          <Box
            component="ol"
            sx={{
              m: 0,
              p: 0,
              listStyle: "none",
              borderLeft: "2px solid #e2e8f0",
            }}
          >
            {sections.map((section) => (
              <li key={section.id}>
                <MuiLink
                  href={`#${section.id}`}
                  underline="none"
                  sx={{
                    display: "block",
                    p: "6px 0 6px 14px",
                    ml: "-2px",
                    borderLeft: "2px solid transparent",
                    color: "#475569",
                    lineHeight: 1.4,
                    "&:hover": {
                      color: GREEN_DARK,
                      borderLeftColor: GREEN,
                    },
                    "&:focus-visible": {
                      outline: `2px solid ${GREEN}`,
                      outlineOffset: "2px",
                      borderRadius: "4px",
                    },
                  }}
                >
                  {section.heading}
                </MuiLink>
              </li>
            ))}
          </Box>
        </Box>

        {/* Sections */}
        <Box component="article" sx={contentSx}>
          {sections.map((section, index) => (
            <Box
              component="section"
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              sx={{ scrollMarginTop: "96px", mb: 5 }}
            >
              <Typography
                component="h2"
                id={`${section.id}-heading`}
                sx={{
                  m: "0 0 12px",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  lineHeight: 1.3,
                  color: "#0f172a",
                }}
              >
                {index + 1}. {section.heading}
              </Typography>
              {section.content}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}