/**
 * ============================================================
 * InfoVault-AI — Mock AI Assistant Service
 * ============================================================
 *
 * This simulates AI-powered certificate information retrieval
 * using keyword matching against stored certificate data.
 *
 * TODO: Replace with real AI API call
 * POST /api/ai/query
 * Body: { question: string }
 * Returns: { answer: string }
 *
 * In production, this would call your Spring Boot backend which
 * integrates with an AI service to extract information from
 * stored certificates and employee records.
 * ============================================================
 */

import type { Certificate, Employee } from '@/types';
import { formatDate } from '@/lib/utils';

export async function getAIResponse(
  question: string,
  certificates: Certificate[],
  employees: Employee[]
): Promise<string> {
  // Simulate AI thinking time
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));

  const q = question.toLowerCase().trim();

  // ---- "What certificates do I have?" ----
  if (/what.*(certificates?|certs?).*(do i have|i have|have)/i.test(q) || /^(list|show).*certificates?/i.test(q)) {
    if (certificates.length === 0) return 'You currently have no certificates stored.';
    const list = certificates.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
    return `You have ${certificates.length} certificate${certificates.length > 1 ? 's' : ''}:\n\n${list}`;
  }

  // ---- "Which certificates do I have from [org]?" ----
  const orgMatch = q.match(/(?:from|by)\s+(.+)/);
  if (/which.*(certificates?|certs?).*from/i.test(q) || /certificates? from/i.test(q)) {
    if (orgMatch) {
      const org = orgMatch[1].replace(/\?$/, '').trim();
      const filtered = certificates.filter((c) => c.organization.toLowerCase().includes(org));
      if (filtered.length === 0) return `You have no certificates from "${org}".`;
      const list = filtered.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
      return `You have ${filtered.length} ${filtered[0].organization} certificate${filtered.length > 1 ? 's' : ''}:\n\n${list}`;
    }
  }

  // ---- "When does [cert name] expire?" ----
  if (/when.*expire/i.test(q) || /expiry.*date/i.test(q)) {
    // Try to find a specific certificate mentioned
    const cert = findCertificateByName(q, certificates);
    if (cert) {
      return `Your ${cert.name} certificate expires on ${formatDate(cert.expiryDate)}.`;
    }
    // Generic: list all expiry dates
    if (/all|every|each/i.test(q)) {
      const list = certificates.map((c) => `• ${c.name}: ${formatDate(c.expiryDate)}`).join('\n');
      return `Here are the expiry dates for all your certificates:\n\n${list}`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "What is [cert name] certificate ID?" ----
  if (/certificate id|cert id|cert.?id/i.test(q) || /what.*id.*certificate/i.test(q)) {
    const cert = findCertificateByName(q, certificates);
    if (cert) {
      return `Your ${cert.name} ID is ${cert.certificateId}.`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "Which organization issued [cert name]?" ----
  if (/who.*issued|which.*organization|issuing organization|who.*gave/i.test(q)) {
    const cert = findCertificateByName(q, certificates);
    if (cert) {
      return `Your ${cert.name} was issued by ${cert.organization}.`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "What skills does [cert name] cover?" ----
  if (/skill/i.test(q)) {
    const cert = findCertificateByName(q, certificates);
    if (cert) {
      return `Your ${cert.name} covers the following skills: ${cert.skills.join(', ')}.`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "When was [cert name] issued?" ----
  if (/when.*issued|issue date/i.test(q)) {
    const cert = findCertificateByName(q, certificates);
    if (cert) {
      return `Your ${cert.name} was issued on ${formatDate(cert.issueDate)}.`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "How many certificates" ----
  if (/how many.*certificates?/i.test(q)) {
    return `You have ${certificates.length} certificates in total.`;
  }

  // ---- "How many employees" ----
  if (/how many.*employees?/i.test(q)) {
    return `There are ${employees.length} employees in the system.`;
  }

  // ---- Employee queries ----
  if (/employee/i.test(q)) {
    // "Find employee [name/ID]"
    const empIdMatch = q.match(/emp\d{3}/i);
    if (empIdMatch) {
      const emp = employees.find((e) => e.empId.toLowerCase() === empIdMatch[0].toLowerCase());
      if (emp) {
        return `Employee found:\n\n• ID: ${emp.empId}\n• Name: ${emp.fullName}\n• Department: ${emp.department}\n• Position: ${emp.position}\n• Email: ${emp.email}`;
      }
      return 'Employee not found.';
    }
    // Search by name
    for (const emp of employees) {
      if (q.includes(emp.fullName.toLowerCase())) {
        return `Employee found:\n\n• ID: ${emp.empId}\n• Name: ${emp.fullName}\n• Department: ${emp.department}\n• Position: ${emp.position}\n• Email: ${emp.email}`;
      }
    }
    if (/list|all|show/i.test(q)) {
      const list = employees.map((e) => `• ${e.empId} — ${e.fullName} (${e.department})`).join('\n');
      return `Here are all ${employees.length} employees:\n\n${list}`;
    }
    return 'Information not available in your certificates.';
  }

  // ---- "Active certificates" ----
  if (/active.*certificates?/i.test(q)) {
    const active = certificates.filter((c) => c.status === 'Active');
    if (active.length === 0) return 'You have no active certificates.';
    const list = active.map((c, i) => `${i + 1}. ${c.name}`).join('\n');
    return `You have ${active.length} active certificate${active.length > 1 ? 's' : ''}:\n\n${list}`;
  }

  // ---- Greetings ----
  if (/^(hi|hello|hey|greetings)\b/i.test(q)) {
    return "Hello! I'm InfoVault AI. I can help you find information about your certificates and employees. Try asking me about your certificates, expiry dates, or certificate IDs.";
  }

  // ---- Help ----
  if (/help|what can you do/i.test(q)) {
    return "I can answer questions about your stored certificates and employees. Try asking:\n\n• \"What certificates do I have?\"\n• \"When does my AWS certificate expire?\"\n• \"What is my Java certificate ID?\"\n• \"Which organization issued my Spring Boot certificate?\"\n• \"How many employees do I have?\"";
  }

  // ---- Default fallback ----
  return 'Information not available in your certificates.';
}

function findCertificateByName(query: string, certificates: Certificate[]): Certificate | null {
  // Check each certificate name keyword in the query
  for (const cert of certificates) {
    const nameLower = cert.name.toLowerCase();
    // Extract key terms from certificate name (e.g., "aws", "java", "spring boot", "python", "mysql", "docker", "kubernetes")
    const keyTerms = nameLower
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !['certified', 'associate', 'programming', 'certificate', 'developer', 'administrator', 'practitioner', 'database'].includes(w));

    for (const term of keyTerms) {
      if (query.includes(term)) return cert;
    }
    // Also check full name
    if (query.includes(nameLower)) return cert;
    // Check organization
    if (query.includes(cert.organization.toLowerCase())) {
      // If asking about org, return first cert from that org
      return cert;
    }
  }
  return null;
}
