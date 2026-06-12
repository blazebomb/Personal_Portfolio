import "./globals.css";

export const metadata = {
  title: "Ashish Kumar | Software Engineer",
  description:
    "Portfolio of Ashish Kumar, a software engineer focused on Java, Spring Boot, backend systems, REST APIs, React, and full-stack development.",
  keywords: [
    "Ashish Kumar",
    "Software Engineer",
    "Java Developer",
    "Spring Boot",
    "Full Stack Developer",
    "Backend Developer",
  ],
  openGraph: {
    title: "Ashish Kumar | Software Engineer",
    description: "Backend systems, APIs, and full-stack products built with care.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
