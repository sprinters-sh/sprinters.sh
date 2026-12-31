---
layout: docs
title: "Troubleshooting"
---

Learn how to solve the most common issues you may encounter during setup or on GitHub workflow summaries:

- [Sprinters couldn't start a runner for this job](#launch-error)
- [The run was canceled by @sprinters-sh[bot].](#canceled-bot)
- [The self-hosted runner: i-0123456789abcdef0 lost communication with the server.](#lost-communication)

{% include h2.html id="launch-error" text="Sprinters couldn't start a runner for this job" new="2026-12-30" %}

Sprinters couldn't launch an instance for this job, for example because its label is invalid, you have no credits left or
your AWS account doesn't permit it. The job fails, while the other jobs of the workflow run continue.

<img src="/assets/troubleshooting/launch-error.png" alt="Launch error on GitHub" class="screenshot">

The summary of the workflow run shows the exact cause and links to how to fix it. As everyone can read the summaries of
public repositories, theirs only link to the details in the [Sprinters Console](https://console.sprinters.sh).

Once you have fixed the cause, use *Re-run failed jobs* on GitHub to run the job again.

{% include h2.html id="canceled-bot" text="The run was canceled by @sprinters-sh[bot]." %}

There was a problem with an instance in your AWS account, and Sprinters couldn't show its cause on GitHub.

In the [Sprinters Console](https://console.sprinters.sh), the workflow run will show the exact cause of the error and how to fix it.

{% include h2.html id="lost-communication" text="The self-hosted runner: i-0123456789abcdef0 lost communication with the server." %}

When using spot instances, AWS will sometimes reclaim them when EC2 is short on capacity. This message indicates that
this runner instance was terminated because of this and that eventually GitHub Actions took notice it was no longer available.

In the [Sprinters Console](https://console.sprinters.sh), the workflow run will show the exact cause of the error and how to fix it.

Note that AWS **does not charge you** for {% include external-link.html text="spot instance interrupted in the first hour" href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-for-interrupted-spot-instances.html" %}.
