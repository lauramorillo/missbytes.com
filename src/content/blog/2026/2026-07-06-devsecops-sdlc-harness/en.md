---
title: "Teaching My AI Coding Assistant DevSecOps: From “Vibe Coding” to a Real SDLC Harness"
description: "How I built a local lifecycle hook that intercepts AI agent file writes, parses Terraform HCL2 into an AST against declarative YAML security policies, and forces real-time self-correction."
urlSlug: "teaching-ai-coding-assistant-devsecops"
pubDate: 2026-07-06
lang: "en"
translationKey: "devsecops-sdlc-harness"
originalLang: "en"
isTranslated: false
source: "medium"
originalUrl: "https://medium.com/@laura.morillovelarde/teaching-my-ai-coding-assistant-devsecops-from-vibe-coding-to-a-real-sdlc-harness-%EF%B8%8F-d77ec7cdad97"
heroImage: "/images/blog/devsecops-sdlc-harness/hook-architecture.png"
tags: ["devsecops", "terraform", "hooks", "google-antigravity", "google-cloud"]
---

![Architecture diagram titled “DevSecOps AI Agent Security Hook Architecture”. It shows a cyclical workflow loop where an AI Agent attempting a write_to_file operation is intercepted by a Sentinel Hook containing an HCL2 AST Parser and a Policy Engine, leading to Allow or Deny + Remediation.](/images/blog/devsecops-sdlc-harness/hook-architecture.png)
*Hook flow*

I love AI coding assistants. I really do. They save time, they help write boilerplate, and let’s be honest, they make building code or cloud infrastructure way more fun. But recently, while working on a Google Cloud project, I had a minor heart attack.

I asked my AI agent to *“add a quick firewall rule for SSH so we can test the connection.”*

And what did it write?

```hcl
resource "google_compute_firewall" "allow_ssh" {
  name    = "allow-ssh-for-testing"
  network = "default"
  allow {
    protocol = "tcp"
    ports    = ["22"]
  }
  source_ranges = ["0.0.0.0/0"]
}
```

Yup. Public SSH access open to the entire internet. *“Just for testing,”* the agent assured me. Right. Because we all know that “temporary testing” resources in cloud infrastructure have a funny habit of becoming permanent fixtures.

My security alarm bells shivered.

For those of us who work with cloud infrastructure (my thing is the cloud, after all! 😜), this is a classic nightmare. But how do we solve it?

We could manually review everything the agent writes, but that defeats the purpose of autonomous assistance. We could also spin up a second LLM to audit the code, but that adds latencies, complicates the setup, and doesn’t guarantee compliance.

## Beyond “Vibe Coding” to a Real SDLC Harness

This got me thinking. We are currently living through the rise of AI agents. But there is a huge difference between **“vibe coding”** — where we write prompts, cross our fingers, and hope the agent doesn’t write anything insecure — and creating a real, robust **Software Development Life Cycle (SDLC) harness** for agents.

Fortunately, we are starting to see tools that allow us to embed our own guidelines, compliance policies, and constraints directly into the agent’s workflow. Instead of hoping the agent gets it right, we can build automated boundaries that are impossible to bypass.

So, I decided to build a PoC solution: **Sentinel DevSecOps Hook**. A local lifecycle hook that intercepts the agent’s file writes, parses Terraform code against declarative security policies, and forces the agent to self-correct in real-time.

Here is how I built it and why it works.

## 🛠️ The Architecture: Intercepting the Agent

The secret sauce lies in lifecycle hooks. Modern AI agent platforms, like [Antigravity](https://antigravity.google/docs/hooks), allow you to register hooks that run before or after tool executions. In this case, we want to run a hook right before the agent uses any file-writing tools (like `write_to_file` or `replace_file_content`).

Looking at the workflow diagram at the beginning of this post, here is how the harness coordinates the lifecycle:

When the agent attempts to write a `.tf` file:

1. The Antigravity environment halts execution and forwards the proposed payload to our local runner script ([`run_sentinel.sh`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/run_sentinel.sh)).
2. The runner invokes our Python wrapper ([`sentinel_cli_hook.py`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/sentinel_cli_hook.py)).
3. The engine parses the HCL code and evaluates it against our policies in [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml). (For details on writing secure rules, you can check the [Google Cloud Firewall documentation](https://cloud.google.com/firewall/docs/firewalls)).
4. If everything is compliant, the hook returns `allow` and the write goes through.
5. If there is a policy violation, the hook returns `deny` along with **actionable remediation instructions**.
6. The agent receives the error, updates its internal context, self-corrects the code, and retries the write.

The best part? **No extra AI API calls.** The self-correction happens naturally inside the agent’s existing model session using the remediation text we provide.

## 🔍 Parsing HCL2 for Real (No Flimsy Regex!)

When building security tools, it is tempting to use regular expressions to look for bad patterns (like `0.0.0.0/0`). But regex is notorious for missing edge cases. What if the agent adds spaces, formats the blocks differently, or comments out a line?

To make this robust, I used `python-hcl2` to parse the proposed Terraform code into an Abstract Syntax Tree (AST).

> 📎 **About the code:** The core of our evaluation is handled in [`security_agents.py`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/security_agents.py). The library translates HCL files into nested Python dictionaries. For example:

```python
import hcl2

def _parse_hcl(hcl_code: str) -> dict:
    try:
        return hcl2.load(io.StringIO(hcl_code))
    except Exception as e:
        print(f"[Sentinel] HCL parse error: {e}", file=sys.stderr)
        return {}
```

Once parsed, we can look up specific resource blocks (like `google_compute_firewall`) and search for nested attributes recursively, regardless of how they are formatted or indented.

## 🛡️ Declarative Security Policies

I wanted the security policies to be completely decoupled and isolated from the core execution logic. This means that if you want to use this plugin in your own workflow, you don’t have to touch a single line of Python code. After installing the plugin, you can simply open the [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml) file and customize, add, or remove rules to define exactly which security guidelines should apply to your own environments.

To solve this, I designed a declarative YAML structure in [`safety_policy.yaml`](https://github.com/lauramorillo/sentinel-devsecops/blob/main/safety_policy.yaml):

```yaml
- name: "BlockAdminPortsFromPublicInternet"
  severity: "CRITICAL"
  rule: >
    Deny google_compute_firewall or google_compute_firewall_policy_rule allowing
    ingress to ports 22 (SSH), 3389 (RDP), or 5432 (PostgreSQL) from
    source_ranges containing '0.0.0.0/0'.
  detect:
    resource_types:
      - google_compute_firewall
      - google_compute_firewall_policy_rule
    conditions:
      - attribute: source_ranges
        contains: "0.0.0.0/0"
      - attribute: ports
        contains_any: ["22", "3389", "5432"]
  remediation: >
    Replace source_ranges = ["0.0.0.0/0"] with source_ranges = ["35.235.240.0/20"]
    (GCP Identity-Aware Proxy CIDR range) to restrict SSH/RDP/PostgreSQL access
    to IAP only instead of the public internet.
```

Our Python engine reads this YAML, maps the `detect` block conditions (like `contains`, `missing`, `missing_or_not`, `contains_any`) directly to the parsed HCL2 AST, and triggers a violation if all conditions are met.

## 🔄 The Self-Correction Loop in Action

Let’s see what happens when the agent tries to write that insecure firewall rule.

The hook intercepts the `write_to_file` call, parses the AST, and sees that `source_ranges` contains `0.0.0.0/0` and `ports` contains `22`. It blocks the write and returns a JSON payload to the agent environment:

```json
{
  "decision": "deny",
  "reason": "[Sentinel] Security policy violations detected in main.tf.\n\n• BlockAdminPortsFromPublicInternet [CRITICAL]: Deny google_compute_firewall allowing ingress to port 22 from 0.0.0.0/0.\n  ➜ Replace source_ranges = [\"0.0.0.0/0\"] with source_ranges = [\"35.235.240.0/20\"] (GCP Identity-Aware Proxy CIDR range) to restrict SSH access to IAP only.\n\nPlease fix the violations listed above and retry writing the file."
}
```

The agent reads this explanation. Because it is an LLM, it understands the instructions perfectly. It doesn’t crash; instead, it immediately modifies its proposal and writes:

```hcl
resource "google_compute_firewall" "allow_ssh" {
  name    = "allow-ssh-via-iap"
  network = "default"
  allow {
    protocol = "tcp"
    ports    = ["22"]
  }
  source_ranges = ["35.235.240.0/20"] # Restrict to GCP Identity-Aware Proxy
}
```

This second write attempt passes through the hook without issues, and is written to disk. Compliance achieved in milliseconds, with zero human intervention!

> 📎 **A cool security detail: Fail-Closed Design** — If the parser fails (e.g. if there is a syntax error in the proposed Terraform file) or if a dependency is missing, our hook runner is designed to fail-closed. It blocks the file write. In security, it is always better to block a potentially safe file than to accidentally write an unsafe one. You can read more about TCP forwarding setup in the official [Google Cloud Identity-Aware Proxy documentation](https://cloud.google.com/iap/docs/using-tcp-forwarding).

## 📊 Retrospective: What went well & What’s next

### What went well

- **A Real SDLC Harness:** Instead of vibe coding, we are defining hard boundaries. By coupling compliance checks directly with file-writing tools, we guarantee that the codebase adheres to our organization’s security posture at all times.
- **Astoundingly Fast:** Evaluating policies against an AST takes less than 15 milliseconds. It runs entirely local and does not depend on external security APIs or secondary LLM calls.
- **Declarative Extensions:** Adding new rules for SQL databases, GKE clusters, or cloud buckets requires writing 10 lines of YAML. No code deployments needed.

### What to improve

- **Dynamic Variable Resolution:** Right now, the engine evaluates literal values in the `.tf` files. If the agent references a variable (e.g. `source_ranges = var.allowed_ips`), the static analysis engine won’t resolve the variable value. A future improvement would be reading `variables.tf` and `terraform.tfvars`.
- **Multi-Provider Support:** Currently, the rules are focused on Google Cloud resources. Adding equivalent policies for AWS or Azure is on my to-do list!

## 🚀 Wrapping Up

AI agents are changing the way we write code, but security cannot be an afterthought. By utilizing lightweight, local lifecycle hooks, we can move beyond vibe coding and build a robust harness that keeps our cloud environments safe without slowing down development or losing control over our software delivery process.

You can find the full code and try installing the plugin on your own agent workspace here: [**GitHub Repository (`lauramorillo/sentinel-devsecops`)**](https://github.com/lauramorillo/sentinel-devsecops).
