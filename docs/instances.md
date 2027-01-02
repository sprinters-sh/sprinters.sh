---
layout: docs
title: "Instances"
---

Every Sprinters-powered job runs on its own EC2 instance in your AWS account.
You can choose from **{% include instance-count.html %} instance types**, across all modern generations of the
`c`, `m`, `r`, `t`, `i` and `z` families, with **x64** (Intel and AMD) or **arm64** (AWS Graviton) processors.

{% include h2.html id="default" text="Defaults" %}

{% capture free_tier %}{% include external-link.html text="free tier eligible" href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-free-tier-usage.html" %}{% endcapture -%}
By default Sprinters runs jobs on these instance types (based on the architecture of their [image](/docs/images)):

| Architecture | Default | vCPUs | RAM |
|-|-|-|-|
| x64 | `m7i-flex.large`{: .text-nowrap } ({{ free_tier | strip }}) | 2 | 8 GiB |
| arm64 | `m8g.large`{: .text-nowrap } | 2 | 8 GiB |
{: .table }

In regions where AWS doesn't offer these yet, Sprinters falls back to `m7i.large` (x64) and `m7g.large` (arm64).
{: .fs-8 }

{% include h2.html id="choosing" text="Choosing an instance" %}

To use a different instance type, [append it to the label](/docs/label#instance-type):

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:<span class="text-warning fw-bold">m8i.2xlarge</span></pre>
</div>

{% include h2.html id="families" text="Families" %}

An instance type is the combination of a **family** and a **size**.
The family's letter determines its ratio of vCPUs to GiB of RAM, and the size multiplies both:

- `c` (compute-optimized): 1:2, for jobs that need many vCPUs, but not much memory, such as compilers
- `m` (general-purpose): 1:4, like GitHub-hosted runners, and a great place to start
- `r` (memory-optimized): 1:8, for jobs that need lots of memory, such as large test suites or databases
- `t` (burstable): for light jobs that only need their full CPU for short bursts, as AWS charges extra for using more than a baseline (30% for `t3.large`)
- `i` (storage-optimized): mostly 1:8, with a large local NVMe disk, for jobs that read and write a lot, such as big Docker builds
- `z` (high frequency): 1:8, an older family with a high clock speed

The number in the family is its generation: newer generations are faster, and usually cost about the same.
Families ending in `g` run on AWS Graviton, which is generally cheaper for the same performance:
if your job runs on arm64, try a Graviton family first.

An `n` at the end means a faster network, a `b` faster EBS volumes and a `z` a higher clock speed, all for a higher price.
Most jobs don't need them, but they can be worth it if you already have reserved instances or a savings plan for one of these families.

{% include tip.html text="Compare the prices of the most common families in every AWS region on the <a href=\"/docs/aws-regions#pricing\">AWS regions page</a>." %}

{% include h2.html id="capabilities" text="Capabilities" %}

All instances can use EBS volumes. However, some instance families also have access to additional capabilities.

{% include h3.html id="storage" text="NVMe" %}

The `i` families and those with **NVMe** in the table below also come with their own much faster internal ephemeral **NVMe** storage.

Sprinters automatically uses the first NVMe volume as [temp storage](/docs/temp), giving you higher performance while sparing you the EBS cost at the same time.

{% include h3.html id="nested-virtualization" text="KVM" new="2026-12-23" %}

Jobs running on the families with **KVM** in the table below can run their own virtual machines with KVM,
for example with QEMU, Firecracker or the Android emulator.

There is nothing to configure: Sprinters enables nested virtualization automatically on these instances,
and `/dev/kvm` is available to every step of your job, without `sudo`.

{% include h2.html id="types" text="Instance types" %}

Click on a family to see all of its sizes.

{% include instance-families.html %}
