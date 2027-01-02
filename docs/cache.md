---
layout: docs
title: "Cache"
new: "2027-01-02"
---

Sprinters can keep the caches of your GitHub Actions workflows in an S3 bucket in your own AWS account instead of in GitHub's cache.
Your workflow steps stay exactly as they are.

| | GitHub's cache | S3 cache |
+-|-|-+
| **Size** | 10 GB per repository, more at extra cost | Unlimited |
| **Kept for** | 7 days after the last use | 7 days after the last use, [adjustable](#expiry) |
| **Location** | GitHub's storage | Your AWS account, in the region of the job |
| **Traffic from your runner** | Leaves AWS when saving | Stays within the AWS region |
{: .table }

{% include h2.html id="setup" text="Setup" %}

1. [Upgrade your Sprinters CloudFormation stack](/docs/upgrades#s3-cache), so that Sprinters may create and use the buckets.
2. Add `cache=s3` to the [label](/docs/label#cache) of your job:
{: .mb-1 }

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:ubuntu-latest:<span class="fw-bold fst-italic text-warning">cache=s3</span></pre>
</div>

That's it. Sprinters creates the bucket when the first job needs it. As the new cache is empty, that job takes as long as without one.

Jobs only share caches if they all use `cache=s3` and run in the same AWS account and region. To GitHub-hosted runners
and to jobs without `cache=s3`, these caches are invisible, and the other way around.

{% include h2.html id="supported" text="What works with it" %}

Everything that uses GitHub's current cache service (v2), for example:

- `actions/cache`
- the caches of `actions/setup-node`, `actions/setup-java`, `gradle/actions` and similar actions
- Docker layers with `type=gha`, see [below](#docker)
- sccache

[Artifacts](https://docs.github.com/en/actions/tutorials/store-and-share-data) are still kept by GitHub.

{% include h3.html id="build-tools" text="Build tools" %}

Build tools work with it as long as an action saves and restores their files. With `gradle/actions/setup-gradle`, for example, this includes
Gradle's dependencies and its local build cache.

Remote caches with a protocol of their own aren't supported, such as Gradle's remote build cache and the remote caches of Bazel, Nx and Turborepo.
If your tool can also keep its cache in a local folder, save that folder with `actions/cache` instead.

{% include h3.html id="docker" text="Docker layers" %}

Docker layers quickly fill the 10 GB of GitHub's cache, which makes them a good fit for S3:
{: .mb-1 }

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">- uses: docker/setup-buildx-action@v4
- uses: docker/build-push-action@v7
  with:
    push: true
    tags: my-image
    cache-from: <span class="fw-bold fst-italic text-warning">type=gha</span>
    cache-to: <span class="fw-bold fst-italic text-warning">type=gha,mode=max</span></pre>
</div>

With `mode=max`, the layers of all stages of your `Dockerfile` are kept, not just those of the final image.

{% include h2.html id="speed" text="Speed" %}

How much faster your jobs get depends on the region and the size of the instance. GitHub's cache is fast in `us-east-1`, but much slower elsewhere:

| Restoring a 1 GB cache | Instance type | GitHub's cache | S3 cache |
+-|-|-|-+
| `us-east-1` | `m7i-flex.2xlarge` | 3.4s | 1.8s |
| | `m7i-flex.large` | 7.5s | 6.4s |
| `us-west-2` | `m7i-flex.2xlarge` | 19.4s | 1.7s |
| | `m7i-flex.large` | 20.9s | 6.4s |
| `eu-central-1` | `m7i-flex.2xlarge` | 22.1s | 1.9s |
| | `m7i-flex.large` | 26.0s | 6.4s |
{: .table }

Measured on 2027-01-02 with `actions/cache` and a single file of random data, including unpacking. Medians of 5 restores each.
Caches with many small files take longer to unpack, whichever cache they come from.

The download alone reached 806 to 845 MB/s from S3 on the larger and 459 to 485 MB/s on the smaller instance type.

{% include h3.html id="disk" text="Larger caches need a faster disk" %}

With several GB, the disk becomes the bottleneck. By default, the [throughput of a `gp3` volume](/docs/temp#gp3-performance)
depends on the size of the instance: on-demand, it is 200 MiB/s for `large`, 300 MiB/s for `xlarge` and 600 MiB/s from
`2xlarge` upwards, and less on spot instances.
Restoring a 4 GiB cache from S3 on an `m8a.2xlarge` took:

| [Temp storage](/docs/temp) | Label | Time |
+-|-|-+
| `gp3` with 125 MiB/s | `temp=gp3/32/3000/125` | 26s |
| `gp3` with 600 MiB/s (on-demand default for this size) | `temp=gp3/32/3000/600` | 9s |
| `zram` | `temp=zram/14` | 7s |
{: .table }

{% include h2.html id="access" text="Who can access which cache" %}

The same rules as for {% include external-link.html text="GitHub's cache" href="https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching" %} apply,
with one exception: pull requests from forks can't save anything.

| Job | Restores caches of | Saves caches for |
+-|-|-+
| Branch or tag | Itself and the default branch | Itself |
| Pull request | Itself, its base branch and the default branch | Itself |
| Pull request from a fork | Its base branch and the default branch | _Nothing_ |
{: .table }

Every job gets temporary credentials from Sprinters, limited to exactly these caches. AWS enforces this, and only accepts
them from the public IP addresses of the runner. Your caches go straight from the runner to your bucket and back, never through Sprinters.

Never put secrets in a cache: as with GitHub's, every pull request can read the caches of its base branch.

{% include h2.html id="buckets" text="Buckets" %}

{% capture reserves %}{% include external-link.html text="reserves" href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/gpbucketnamespaces.html" %}{% endcapture %}
Sprinters creates one bucket per AWS account and region, named `sprinters-<account-id>-<region>-an`,
e.g. `sprinters-123456789012-us-east-1-an`. AWS {{ reserves | strip }}
such names for your account, so nobody else can take them.

If AWS refuses to create the bucket, the job uses GitHub's cache, and the
[Sprinters Console](https://console.sprinters.sh) shows the error message of AWS. Possible causes:

- a service control policy of your AWS organization forbids creating S3 buckets, or doing so in this region
- your AWS account has reached its {% include external-link.html text="quota for S3 buckets" href="https://docs.aws.amazon.com/general/latest/gr/s3.html#limits_s3" %}

{% include h3.html id="costs" text="Costs" %}

{% capture s3_standard %}{% include external-link.html text="S3 Standard" href="https://aws.amazon.com/s3/pricing/" %}{% endcapture %}
Sprinters doesn't charge for the S3 cache. You pay AWS for the storage ({{ s3_standard | strip }},
e.g. $0.023 per GB and month in `us-east-1`) and a small amount for the requests. Traffic between runners and S3 in the same region is free.

{% include h3.html id="expiry" text="Expiry" %}

S3 deletes caches 7 days after they were last saved or used. Only jobs that can also save a cache extend its life:
restoring a cache of `main` in a pull request doesn't count as a use, but restoring it on `main` does.

To keep caches for longer or shorter, change the `delete-unused` lifecycle rule of the bucket in the AWS console. Sprinters
sets it when it creates the bucket, and doesn't change it afterwards.

{% include h3.html id="deleting" text="Deleting" %}

You can delete caches, or the whole bucket, in the AWS console at any time. Deleting your Sprinters CloudFormation stack
doesn't delete the buckets.

{% include h2.html id="regions" text="Regions" %}

The S3 cache works in all [regions](/docs/aws-regions) supported by Sprinters, except `me-central-1` and `me-south-1`:
AWS doesn't support this kind of bucket there yet. Jobs in these regions use GitHub's cache.

{% include h2.html id="network" text="Network" %}

The credentials for the cache only work from the runner's own public IPv4 or IPv6 address. A runner needs one to use the S3 cache.

Behind a **NAT gateway**, S3 sees the address of the gateway instead. Such jobs use GitHub's cache. The same is true for runners
that reach the internet through a proxy or VPN.

{% include h2.html id="fallback" text="When S3 can't be used" %}

A job never fails because of the S3 cache. If it can't be used, the job uses GitHub's cache instead, and its page
in the [Sprinters Console](https://console.sprinters.sh) shows a warning with the reason and how to fix it.
