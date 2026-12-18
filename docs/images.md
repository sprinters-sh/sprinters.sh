---
layout: docs
title: "Images"
---

Every runner instance is launched from an image. Sprinters provides a set of pre-built images for you to use.

These images are split across three dimensions: **OS**, **Arch** and **Variant**.

{% include h2.html text="OS" %}

You have the choice between **Ubuntu 24.04** and **Ubuntu 22.04**.

Both are LTS releases, but unless you have a specific need
to use Ubuntu 22.04, you should prefer Ubuntu 24.04 as the versions of the packages in its apt
repositories are newer and Canonical will support it farther into the future.

{% include h2.html text="Arch" %}

You have the choice between **x64** and **arm64**.

x64 has broader compatibility at this point, but if your workload permits it, switching to arm64 `-arm` images can enable you to use instances with a better price/performance ratio.

{% include h2.html text="Variants" %}

**On AWS, the smaller the image, the faster the instance boots and the lower the EBS costs are.**

All Sprinters images are fully optimized for this by using a _read-only zstd-compressed root volume_.

You can, however, trade installed software for performance by using one of the three variants Sprinters provides for each image: **Full**, **Slim** and **Minimal**.

{% include h3.html text="Full" %}

Full images are 100% identical to the equivalent images on GitHub-hosted runners.

{% include h3.html text="Slim" %}

Slim images are identical to full images, but without Android, CodeQL, Haskell and Julia.

If you aren't using these tools, you should use `-slim` images without hesitation.
They are otherwise identical to full images, boot slightly faster and have much lower EBS costs.

{% include h3.html text="Minimal" %}

Minimal images only contain Git, Git LFS, the GitHub CLI and Docker.

If you set up your own environment by downloading the tools you use directly, installing `apt` packages or
using setup actions like <code>actions/setup-<em>xyz</em></code>, you are ready to take things to their natural conclusion and go for our `-minimal` images.

They are less than 1 GiB in size, boot very fast and have very low EBS costs. We highly recommend you give them a try.

{% include h2.html text="Details" %}

In every [supported AWS region](/docs/label#placement), Sprinters offers the following images:

{% include h3.html text="Ubuntu 24.04" %}
{% include h4.html text="x64" %}
<div class="table-responsive">
    <table class="table">
        <thead>
        <tr>
            <th>Image</th>
            <th>Variant</th>
            <th class="text-end">Size</th>
            <th class="text-end">Boot time</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>ubuntu-24.04</code><br><code>ubuntu-latest</code></td>
            <td>Full</td>
            <td class="text-end text-nowrap">12 GiB</td>
            <td class="text-end">25-55s</td>
        </tr>
        <tr>
            <td><code>ubuntu-24.04-slim</code></td>
            <td>Slim</td>
            <td class="text-end text-nowrap">7 GiB</td>
            <td class="text-end">20-40s</td>
        </tr>
        <tr>
            <td><code>ubuntu-24.04-minimal</code></td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end">10-18s</td>
        </tr>
        </tbody>
    </table>
</div>

{% include h4.html text="arm64" %}
<div class="table-responsive">
    <table class="table">
        <thead>
        <tr>
            <th>Image</th>
            <th>Variant</th>
            <th class="text-end">Size</th>
            <th class="text-end">Boot time</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>ubuntu-24.04-arm</code></td>
            <td>Full</td>
            <td class="text-end text-nowrap">7 GiB</td>
            <td class="text-end">20-40s</td>
        </tr>
        <tr>
            <td><code>ubuntu-24.04-arm-minimal</code></td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end">10-18s</td>
        </tr>
        </tbody>
    </table>
</div>

{% include h3.html text="Ubuntu 22.04" %}
{% include h4.html text="x64" %}
<div class="table-responsive">
    <table class="table">
        <thead>
        <tr>
            <th>Image</th>
            <th>Variant</th>
            <th class="text-end">Size</th>
            <th class="text-end">Boot time</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>ubuntu-22.04</code></td>
            <td>Full</td>
            <td class="text-end text-nowrap">13 GiB</td>
            <td class="text-end">25-55s</td>
        </tr>
        <tr>
            <td><code>ubuntu-22.04-slim</code></td>
            <td>Slim</td>
            <td class="text-end text-nowrap">8 GiB</td>
            <td class="text-end">21-41s</td>
        </tr>
        <tr>
            <td><code>ubuntu-22.04-minimal</code></td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end">10-18s</td>
        </tr>
        </tbody>
    </table>
</div>

{% include h4.html text="arm64" %}
<div class="table-responsive">
    <table class="table">
        <thead>
        <tr>
            <th>Image</th>
            <th>Variant</th>
            <th class="text-end">Size</th>
            <th class="text-end">Boot time</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>ubuntu-22.04-arm</code></td>
            <td>Full</td>
            <td class="text-end text-nowrap">7 GiB</td>
            <td class="text-end">20-40s</td>
        </tr>
        <tr>
            <td><code>ubuntu-22.04-arm-minimal</code></td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end">10-18s</td>
        </tr>
        </tbody>
    </table>
</div>

{% include h2.html id="updates" text="Updates" %}

All images are updated as soon as GitHub updates its images for GitHub-hosted runners. This usually happens every week or two.

{% include h2.html text="Usage" %}

If not explicitly specified, a job will use the `ubuntu-latest` image, which is an alias for the `ubuntu-24.04` image (Ubuntu 24.04 x64 full variant).

To use a different image, simply [append its name to the label](/docs/label#image):

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:<span class="text-warning fw-bold">ubuntu-24.04-minimal</span></pre>
</div>

This job will now use the `ubuntu-24.04-minimal` image.

{% include h2.html id="storage" text="AMIs and Storage" %}

Runner images are regular private AMIs. Sprinters copies them into your AWS account and tags them with `sprinters:sprinters` = `true`.
AWS bills your account for their EBS snapshot storage and for the transfer between regions, just like for any other AMI.

The runner images are copied as-needed when jobs request them in specific regions,
directly into each region your jobs run in.

The first time a specific runner image is required in a region, the requesting job waits and Sprinters triggers an image copy.
Once the copy completes (usually within 2-5 minutes) the job begins executing automatically. Subsequent job launches in
that region execute immediately.  

If a newer version of an image is available when a job launches, Sprinters executes the job immediately using the existing version.
In parallel, it also starts a background copy of the newer image version to your region.
The next job run there will then automatically pick it up.

{% include h3.html id="housekeeping" text="Housekeeping" %}
Sprinters automatically removes:
- older copies, half an hour after a newer copy of the same image is started
- copies no job was launched from for 30 days
- all copies, once you uninstall Sprinters (as long as its CloudFormation stack is still there)

{% include h3.html id="copies-cost" text="Cost" %}

AWS bills the storage of a copy for the data it contains, not for the size of its disk, and the transfer of each new
version of an image into each region it is used in. Estimates per image and region, at AWS's prices as of December 2026:

<div class="table-responsive">
    <table class="table table-bordered">
        <thead>
        <tr class="table-active">
            <th>Variant</th>
            <th>Data</th>
            <th>Storage</th>
            <th>Transfer per new version</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>Minimal</td>
            <td>0.5-0.6 GB</td>
            <td>~$0.03 / month</td>
            <td>~$0.01</td>
        </tr>
        <tr>
            <td>Full (arm64)</td>
            <td>~10 GB</td>
            <td>~$0.50 / month</td>
            <td>~$0.20</td>
        </tr>
        <tr>
            <td>Full (x64)</td>
            <td>~15 GB</td>
            <td>~$0.75 / month</td>
            <td>~$0.30</td>
        </tr>
        </tbody>
    </table>
</div>

{% include h3.html id="copies-cleanup" text="Removing copies yourself" %}

Once you delete the Sprinters CloudFormation stack, Sprinters can no longer access your account to remove its copies.
To remove them yourself, deregister the AMIs tagged with `sprinters:sprinters` = `true` in each region, together with
their snapshots, e.g. with the AWS CLI:

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">aws ec2 describe-images --owners self --region us-east-1 \
    --filters Name=tag:sprinters:sprinters,Values=true \
    --query 'Images[].ImageId' --output text \
  | xargs -n 1 aws ec2 deregister-image --delete-associated-snapshots --region us-east-1 --image-id</pre>
</div>
