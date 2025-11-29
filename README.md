# 🛡️ CERBERUS - Adaptive Digital Immune System

<div align="center">

![CERBERUS Banner](https://img.shields.io/badge/CERBERUS-Adaptive_Digital_Immune_System-00FF41?style=for-the-badge&logo=shield&logoColor=white)

**AI-Powered Self-Supervised Ransomware Detection Using Shannon Entropy**

[![Next.js](https://img.shields.io/badge/Next.js-14.1-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Real-time](https://img.shields.io/badge/Real--time-Pusher-purple?style=flat-square)](https://pusher.com/)
[![Database](https://img.shields.io/badge/Database-PostgreSQL-blue?style=flat-square&logo=postgresql)](https://www.postgresql.org/)

[Live Demo](https://cerberus-main.vercel.app/dashboard) • [Watch Video](https://youtu.be/wHvSBGCJAdM) • [Documentation](https://docs.google.com/document/d/16UQ6mNCjeStpExZQtlEiaPW6a_elJria/edit?usp=sharing&ouid=100336717103328881152&rtpof=true&sd=true)

</div>

---

## 🎯 The Problem

Ransomware attacks cost organizations **$20 billion annually**, with traditional signature-based detection failing against zero-day threats. By the time antivirus databases update, the damage is done.
---

## 🔍 How Modern Antivirus Works (And Why It Fails)

### Traditional Signature-Based Detection

**How It Works:**
```
1. Malware researchers discover new ransomware
2. Extract unique "signature" (byte pattern, hash, code snippet)
3. Add signature to antivirus database
4. Push database update to all users (hours to days later)
5. Antivirus scans files, comparing against signature database
6. If match found → Block file
```

**The Fatal Flaw: Zero-Day Blindness**

When a new ransomware variant appears (a "zero-day" threat):
- ❌ No signature exists in the database
- ❌ Antivirus has never seen this threat before
- ❌ File passes all checks and executes freely
- ❌ By the time signature is added, damage is done

**Real-World Example:**
```
Day 0, 9:00 AM: New ransomware "CryptoLocker 2.0" released
Day 0, 9:15 AM: First victim infected, files encrypted
Day 0, 2:00 PM: Security researchers obtain sample
Day 0, 6:00 PM: Signature created and tested
