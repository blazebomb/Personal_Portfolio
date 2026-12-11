import "./globals.css";

const description =
  "Ashish Kumar is a software engineer at Abrya Consulting, working on railway and metro software delivery. Explore his backend, full-stack, and developer tooling projects.";

export const metadata = {
  title: "Ashish Kumar | Software Engineer",
  description,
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
    description,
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
