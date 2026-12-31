---
layout: docs
title: "Agents (MCP)"
new: "2026-12-27"
---

Connect your coding agent to Sprinters, and it can look up your jobs by itself: why a job didn't start, how to fix it,
what your jobs cost and how much they save you compared to GitHub-hosted runners.

It does so through the Sprinters MCP server. Its address is:

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">https://console.sprinters.sh/mcp</pre>
</div>

Agents can **only read**. They can't change your settings, start or cancel jobs, or access your AWS account.

{% include h2.html id="connect" text="Connecting your agent" %}

Add the Sprinters MCP server to your agent as described below, then sign in with GitHub in the browser window that opens.
There are no tokens to create or copy.

You need to be a member of a GitHub account that [uses Sprinters](/docs/setup).

<div class="border rounded-3 mb-3" markdown="1">
<div class="nav nav-pills gap-1 p-2 border-bottom" style="--bs-nav-pills-link-active-bg: var(--bs-secondary-bg); --bs-nav-pills-link-active-color: var(--bs-emphasis-color)" role="tablist">
    <button class="nav-link active" id="claude-code-tab" data-bs-toggle="tab" data-bs-target="#claude-code" type="button" role="tab" aria-controls="claude-code" aria-selected="true">Claude Code</button>
    <button class="nav-link" id="claude-tab" data-bs-toggle="tab" data-bs-target="#claude" type="button" role="tab" aria-controls="claude" aria-selected="false">Claude</button>
    <button class="nav-link" id="codex-tab" data-bs-toggle="tab" data-bs-target="#codex" type="button" role="tab" aria-controls="codex" aria-selected="false">Codex</button>
    <button class="nav-link" id="vs-code-tab" data-bs-toggle="tab" data-bs-target="#vs-code" type="button" role="tab" aria-controls="vs-code" aria-selected="false">VS Code</button>
    <button class="nav-link" id="copilot-cli-tab" data-bs-toggle="tab" data-bs-target="#copilot-cli" type="button" role="tab" aria-controls="copilot-cli" aria-selected="false">Copilot CLI</button>
    <button class="nav-link" id="antigravity-cli-tab" data-bs-toggle="tab" data-bs-target="#antigravity-cli" type="button" role="tab" aria-controls="antigravity-cli" aria-selected="false">Antigravity CLI</button>
    <button class="nav-link" id="other-agents-tab" data-bs-toggle="tab" data-bs-target="#other-agents" type="button" role="tab" aria-controls="other-agents" aria-selected="false">Other agents</button>
</div>
<div class="tab-content px-3 pt-3" markdown="1">
<div class="tab-pane show active" id="claude-code" role="tabpanel" aria-labelledby="claude-code-tab" tabindex="0" markdown="1">

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">claude mcp add --transport http --scope user sprinters https://console.sprinters.sh/mcp</pre>
</div>

Then start Claude Code, enter `/mcp`, select `sprinters` and sign in.

</div>
<div class="tab-pane" id="claude" role="tabpanel" aria-labelledby="claude-tab" tabindex="0" markdown="1">

1. Open the {% include external-link.html text="connectors" href="https://claude.ai/customize/connectors" %} page, click _Add_, then _Add custom connector_.
2. Enter `https://console.sprinters.sh/mcp` and click _Continue_.
3. Keep _OAuth_ as the sign-in method, click _Add_, then connect it.

On Team and Enterprise plans, an owner has to add the connector in the organization's settings first.

</div>
<div class="tab-pane" id="codex" role="tabpanel" aria-labelledby="codex-tab" tabindex="0" markdown="1">

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">codex mcp add sprinters --url https://console.sprinters.sh/mcp
codex mcp login sprinters</pre>
</div>

The Codex CLI and its IDE extension share this configuration.

</div>
<div class="tab-pane" id="vs-code" role="tabpanel" aria-labelledby="vs-code-tab" tabindex="0" markdown="1">

1. Run _MCP: Add Server_ from the Command Palette and choose _HTTP_.
2. Enter `https://console.sprinters.sh/mcp` as the URL and `sprinters` as the name.
3. Sign in when VS Code asks you to.

</div>
<div class="tab-pane" id="copilot-cli" role="tabpanel" aria-labelledby="copilot-cli-tab" tabindex="0" markdown="1">

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">copilot mcp add --transport http sprinters https://console.sprinters.sh/mcp</pre>
</div>

Then start the GitHub Copilot CLI, enter `/mcp auth sprinters` and sign in.

</div>
<div class="tab-pane" id="antigravity-cli" role="tabpanel" aria-labelledby="antigravity-cli-tab" tabindex="0" markdown="1">

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">agy mcp add sprinters https://console.sprinters.sh/mcp</pre>
</div>

Then start the Antigravity CLI, enter `/mcp`, select `sprinters`, choose _Authenticate_ and sign in. If the browser shows
you a code at the end, paste it into the CLI.

</div>
<div class="tab-pane" id="other-agents" role="tabpanel" aria-labelledby="other-agents-tab" tabindex="0" markdown="1">

For your security, only agents we know can connect. If yours is missing, write to us at
[hello@sprinters.sh](mailto:hello@sprinters.sh).

</div>
</div>
</div>

Once you have signed in, choose which of your GitHub accounts the agent may read, and click _Allow_:

<img src="/assets/mcp/consent.png" alt="Sprinters Agent Consent" class="screenshot" width="642">

{% include h2.html id="questions" text="What you can ask" %}

For example:
{: .mb-1 }
- _Why didn't my last job start?_
- _Which jobs lost their spot instance this week?_
- _How much did our jobs cost per month this year, and how much did we save?_
- _Which jobs are the most expensive, and would a smaller instance type have enough memory?_
- _Give me an overview of our jobs on Graviton instances._

Your agent has these tools to find the answers:

<div class="table-responsive">
    <table class="table table-bordered">
        <thead>
        <tr class="table-active">
            <th>Tool</th>
            <th>Returns</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>list_installations</code></td>
            <td>The GitHub accounts you let the agent read</td>
        </tr>
        <tr>
            <td><code>list_repositories</code></td>
            <td>The repositories of an account, with their number of jobs, cost and savings</td>
        </tr>
        <tr>
            <td><code>list_jobs</code></td>
            <td>Jobs with their status, runner, cost, errors and warnings, filtered for example by status, repository or
                CPU architecture
            </td>
        </tr>
        <tr>
            <td><code>get_job</code></td>
            <td>A single job in detail, including its peak disk, memory and swap usage</td>
        </tr>
        <tr>
            <td><code>get_runner</code></td>
            <td>A runner by its EC2 instance ID or name, with the job it ran</td>
        </tr>
        <tr>
            <td><code>get_job_statistics</code></td>
            <td>The number of jobs, run time, cost and savings per day, week or month, optionally by job name or instance
                type
            </td>
        </tr>
        </tbody>
    </table>
</div>

The output of a job's own steps isn't included, as Sprinters doesn't have it. Your agent can get it from GitHub, for
example with the `gh` command line tool.

{% include h2.html id="access" text="Access and security" %}

- An agent acts on your behalf. It only sees the accounts you chose when connecting it, and only as long as you are a
  member of them.
- What an agent reads, such as the names of your repositories, branches and jobs, is processed by that agent and its AI
  provider.
- Access ends after **30 days**. Your agent then asks you to sign in again.
- To let an agent read other accounts, disconnect it and connect it again.
- Each user can make up to 60 calls per minute.

{% include h2.html id="disconnect" text="Disconnecting an agent" %}

Your connected agents are listed under **Agents** in your organization's settings in the
[Sprinters Console](https://console.sprinters.sh):

<img src="/assets/settings/agents.png" alt="Sprinters Connected Agents" class="screenshot" width="714">

Click _Disconnect_ to end an agent's access to this organization immediately. Only you can see and
disconnect your agents, not the other members of your organization.
