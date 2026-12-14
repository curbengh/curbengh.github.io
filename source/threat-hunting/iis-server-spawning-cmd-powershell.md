---
title: IIS Server spawning cmd/powershell
layout: page
date: 2026-12-12
updated: 2026-12-14
---

Description: IIS worker process spawning cmd/powershell and may exfiltrate machine-key. Initially created to detect NemesIIS (CVE-2026-142748) and  iis2bleed (CVE-2026-145705).
References: [1](https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis#hunting-machine-key-discovery-in-process-telemetry)
SPL:

```spl
| tstats summariesonly=true allow_old_summaries=true count FROM datamodel=Endpoint.Processes WHERE index="windows" (Processes.parent_process_name="w3wp.exe" (Processes.process_name IN ("cmd.exe", "mshta.exe", "powershell.exe") OR Processes.process IN ("*machineKey*", "*validationKey*", "*decryptionKey*", "*AutoGenKeys*", "*MachineKeys*"))) OR (Processes.process IN ("*w3wp.exe*", "*cmd.exe*", "*powershell.exe*") Processes.process IN ("*machineKey*", "*validationKey*", "*decryptionKey*", "*AutoGenKeys*", "*MachineKeys*")) BY index, host, Processes.signature_id, Processes.signature, Processes.parent_process, Processes.process, Processes.user, _time span=1s
| rename Processes.* AS *, signature_id AS EventCode, signature AS EventDescription
```

```spl
index="windows" source IN ("XmlWinEventLog:Microsoft-Windows-PowerShell/Operational", "XmlWinEventLog:PowerShellCore/Operational") EventCode=4104 ScriptBlockText IN ("*machineKey*", "*validationKey*", "*decryptionKey*", "*AutoGenKeys*", "*MachineKeys*")
```
