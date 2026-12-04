/**
 * Generates a clean, valid single-page PDF file containing Chaitanya S's resume
 * and triggers a client-side download without external dependencies.
 */

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

interface PdfLine {
  text: string;
  font: 'F1' | 'F2';
  size: number;
  x: number;
  y: number;
}

export function downloadResumePdf(): void {
  const lines: PdfLine[] = [];
  let y = 752;

  const push = (text: string, font: 'F1' | 'F2', size: number, x = 50, step = size + 5) => {
    lines.push({ text, font, size, x, y });
    y -= step;
  };

  push('CHAITANYA S', 'F2', 20, 50, 22);
  push('B.Tech CSE (AI & ML) | Hackathon Runner-Up | Student Mentor | Lead Vocalist', 'F1', 10, 50, 14);
  push('Email: chaitanya390148@gmail.com | GitHub: github.com/Chaitanya2107-glitch', 'F1', 9.5, 50, 12);
  push('LinkedIn: linkedin.com/in/chaitanya-s-1a8708361 | Bengaluru, India', 'F1', 9.5, 50, 20);

  push('PROFILE', 'F2', 11.5, 50, 14);
  push('Enthusiastic CSE (AI & ML) undergraduate who enjoys turning ideas into working', 'F1', 9.5, 50, 13);
  push('projects through hands-on engineering. Secured 2nd place at REVA\'Rifts AINEX', 'F1', 9.5, 50, 13);
  push('Hackathon, competed in MAHE\'s 36-hour Hackverse 2.0, mentored students at', 'F1', 9.5, 50, 13);
  push('Erehwon (Aditya Birla), and serves as lead vocalist of the central college band.', 'F1', 9.5, 50, 20);

  push('EDUCATION', 'F2', 11.5, 50, 14);
  push('B.Tech UG, Computer Science & Engineering (AI & ML) - REVA University (Current)', 'F2', 9.5, 50, 13);
  push('II PU (Pre-University) - Mahesh PU College (Completed)', 'F1', 9.5, 50, 20);

  push('TECHNICAL SKILLS', 'F2', 11.5, 50, 14);
  push('Core Stack: Python, SQL, C, HTML, Java', 'F1', 9.5, 50, 13);
  push('Currently Leveling Up: Python OOP, Data Structures, Problem Solving (LeetCode)', 'F1', 9.5, 50, 20);

  push('PROJECTS & HACKATHONS', 'F2', 11.5, 50, 14);
  push('FRIDAY - Windows AI Assistant', 'F2', 9.5, 50, 12);
  push('  Voice-activated Windows desktop assistant built in Python for hands-free task automation.', 'F1', 9, 50, 14);
  push('College Idea Lab Website (In Progress)', 'F2', 9.5, 50, 12);
  push('  Web platform for REVA University Idea Lab showcasing student builds and lab resources.', 'F1', 9, 50, 14);
  push("REVA'Rifts AINEX Hackathon (2nd Place)", 'F2', 9.5, 50, 12);
  push('  Designed and pitched a runner-up AI prototype solving real-world workflow challenges.', 'F1', 9, 50, 14);
  push('MAHE Hackverse 2.0 (36-Hr Hackathon Participant)', 'F2', 9.5, 50, 12);
  push('  Rapidly engineered and demoed a collaborative full-stack prototype at Manipal.', 'F1', 9, 50, 20);

  push('ACHIEVEMENTS & CERTIFICATIONS', 'F2', 11.5, 50, 14);
  const certs = [
    "01. REVA Rift AINEX 2nd Place",
    "02. Participant, MAHE's Hackverse 2.0",
    '03. Data Analysis using Python',
    '04. Python for Data Science',
    '05. Data Visualization using Python',
    '06. AI Masterclass (GeeksforGeeks)',
    '07. Wadhwani Entrepreneur Certificate',
    '08. Erehwon Mentoring Session (Aditya Birla Event)',
    '09. Udemy Data Structures and Algorithms',
  ];
  for (const cert of certs) {
    push(cert, 'F1', 9, 50, 12.5);
  }

  y -= 8;
  push('LEADERSHIP & EXTRACURRICULAR', 'F2', 11.5, 50, 14);
  push('Lead Singer - College Central Band | Student Volunteer - Campus Events | Peer Mentor', 'F1', 9.5, 50, 14);

  const streamCommands = [
    '0.15 0.15 0.15 RG 50 704 m 562 704 l 1 w S',
    ...lines.map(
      (l) => `BT /${l.font} ${l.size} Tf 1 0 0 1 ${l.x} ${l.y} Tm (${escapePdfText(l.text)}) Tj ET`
    ),
  ].join('\n');

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamCommands.length} >>\nstream\n${streamCommands}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'CHAITANYA_S_RESUME.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
