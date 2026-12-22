---
title: Infrastructure & Security Engineering
summary: Proxmox VE cluster (15+ VMs) with VLANs, DNS, Traefik, Loki/Prometheus/Grafana, hardening, vuln management (OpenVAS/Trivy/Sigma), AD security lab.
role: Owner / Sysadmin
date: 2023-04-01
tags: [Proxmox VE, Ubuntu Server, Docker, Linux, Networking, Prometheus, Grafana, Loki, Traefik, VLANs, fail2ban, nftables, auditd, OpenVAS, Trivy, Sigma, Lynis, BloodHound, Kerberos, Active Directory]
featured: true
draft: false
---

## What it is

A self-hosted homelab running since April 2023. What started as "can I make this old desktop do something useful" turned into a multi-node Proxmox VE cluster (15+ Ubuntu VMs) that handles network DNS, reverse proxy, centralized logging, metrics, and a full security engineering stack.

## How it works

**Virtualization & Infrastructure:**
- Proxmox VE cluster — web UI, LXC containers, snapshots, scheduled backups via Proxmox Backup Server
- 15+ Ubuntu Server VMs and LXC containers, one VM or container per logical service
- Static IPs everywhere, SSH key-only access, VLAN segmentation (IoT isolated), default-deny firewall
- Traefik — single entry point, hostname-based routing, automatic TLS
- Pi-hole / Unbound — ad-blocking at network level, recursive resolver
- Docker Compose per host, Portainer for management

**Observability:**
- Prometheus + Grafana — host metrics (CPU, RAM, disk, temperature), custom dashboards
- Loki — centralized log aggregation from all VMs/containers
- Uptime Kuma — service health checks, alerting on drops

**Security Hardening:**
- fail2ban (brute-force protection), nftables (firewall), auditd (audit logging), unattended-upgrades (auto security patches), SSH key-only access
- Lynis auditing — automated compliance scoring across the fleet
- Docker daemon hardening, read-only root filesystems where possible, non-root containers

**Vulnerability Management:**
- Scheduled OpenVAS (network/service vulns) + Trivy (container image & filesystem scans)
- Automated CVE prioritization workflow — CVSS scoring, asset criticality, exploit availability
- Sigma rule validation — converting threat intel into detection rules, testing against Loki logs

**Active Directory Security Lab:**
- Kerberos security — delegation auditing, Kerberoasting, AS-REP roasting
- BloodHound — graph-based AD mapping, shortest-path to domain admin, tier-zero identification
- MITRE ATT&CK-mapped Sigma rules for T1558, T1208, T1003, T1069

## Backup Strategy

Three copies, two local, one meaningfully different:
- Proxmox snapshots (scheduled, per-VM/container)
- Nightly restic incremental backups to external disk
- Critical credentials offline, survives physical loss
- Restore tested quarterly

## Tech

Proxmox VE · Ubuntu Server · Docker · Linux · Networking · Prometheus · Grafana · Loki · Traefik · VLANs · fail2ban · nftables · auditd · OpenVAS · Trivy · Sigma · Lynis · BloodHound · Kerberos · Active Directory
