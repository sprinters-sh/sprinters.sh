---
layout: docs
title: "Images"
---

Every runner instance is launched from an image. Sprinters provides these, in every [AWS region](/docs/label#placement):

<div class="table-responsive">
    <table class="table" id="images">
        <thead>
        <tr>
            <th>Image</th>
            <th>Arch</th>
            <th><a href="#variants">Variant</a></th>
            <th class="text-end">Size</th>
            <th class="text-end">Typical boot time</th>
        </tr>
        </thead>
        <tbody>
        <tr id="ubuntu-26" class="table-active">
            <th colspan="5">Ubuntu 26.04 {% include new.html since="2026-12-26" %}</th>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-26.04</code></td>
            <td>x64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">14 GiB</td>
            <td class="text-end text-nowrap">19-24s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-26.04-minimal</code></td>
            <td>x64</td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end text-nowrap">10-20s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-26.04-arm</code></td>
            <td>arm64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">8 GiB</td>
            <td class="text-end text-nowrap">12-22s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-26.04-arm-minimal</code></td>
            <td>arm64</td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end text-nowrap">10-20s</td>
        </tr>
        <tr id="ubuntu-24" class="table-active">
            <th colspan="5">Ubuntu 24.04</th>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-24.04</code> (default)</td>
            <td>x64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">14 GiB</td>
            <td class="text-end text-nowrap">19-24s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-24.04-slim</code></td>
            <td>x64</td>
            <td>Slim</td>
            <td class="text-end text-nowrap">10 GiB</td>
            <td class="text-end text-nowrap">13-20s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-24.04-minimal</code></td>
            <td>x64</td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end text-nowrap">10-20s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-24.04-arm</code></td>
            <td>arm64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">8 GiB</td>
            <td class="text-end text-nowrap">12-22s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-24.04-arm-minimal</code></td>
            <td>arm64</td>
            <td>Minimal</td>
            <td class="text-end text-nowrap">1 GiB</td>
            <td class="text-end text-nowrap">10-20s</td>
        </tr>
        <tr id="ubuntu-22" class="table-active">
            <th colspan="5">Ubuntu 22.04</th>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-22.04</code></td>
            <td>x64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">15 GiB</td>
            <td class="text-end text-nowrap">35-45s</td>
        </tr>
        <tr>
            <td class="text-nowrap"><code>ubuntu-22.04-arm</code></td>
            <td>arm64</td>
            <td>Full</td>
            <td class="text-end text-nowrap">8 GiB</td>
            <td class="text-end text-nowrap">20-40s</td>
        </tr>
        </tbody>
    </table>
</div>

To choose one, [add its name to the label](/docs/label#image):

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:<span class="text-warning fw-bold">ubuntu-24.04-minimal</span></pre>
</div>

Without one, or with `ubuntu-latest`, jobs use `ubuntu-24.04`, until [they move to Ubuntu 26.04](#ubuntu-latest) on 2027-03-01.

**Ubuntu 26.04 requires the permissions to copy images into your AWS account.** If you installed Sprinters before
2026-12-18, [upgrade your CloudFormation stack](/docs/upgrades#image-copies) first, or jobs using these images fail.

{% include h2.html id="variants" text="Variants" %}

**The smaller the image, the faster the instance boots and the lower the EBS costs are.** We highly recommend the
smallest variant that has what your jobs need:

- **Minimal** images only contain Git, Git LFS, the GitHub CLI, Docker and zstd. They are ideal if your jobs set up their own
  environment, by downloading their tools, installing `apt` packages or using actions like <code>actions/setup-<em>xyz</em></code>.
- **Slim** images are identical to full ones, but without Android, CodeQL, Haskell and Julia.
- **Full** images are identical to the ones on GitHub-hosted runners.

If your jobs can run on arm64, prefer the `-arm` images: arm64 instances offer a better price/performance ratio than x64 ones.

All images are updated as soon as GitHub updates its own, usually every week or two.

{% include h2.html id="ubuntu-latest" text="Move of ubuntu-latest to Ubuntu 26.04" %}

On **2027-03-01** (00:00 UTC), jobs whose label doesn't pin an Ubuntu version move from Ubuntu 24.04 to Ubuntu 26.04:

| Image in the label | Arch | Until then | From 2027-03-01 |
+-|-|-|-+
| `ubuntu-latest`{: .text-nowrap }, or none | x64 | `ubuntu-24.04`{: .text-nowrap } | `ubuntu-26.04`{: .text-nowrap } |
| None | arm64 | `ubuntu-24.04-arm`{: .text-nowrap } | `ubuntu-26.04-arm`{: .text-nowrap } |
| `minimal`{: .text-nowrap } | x64 | `ubuntu-24.04-minimal`{: .text-nowrap } | `ubuntu-26.04-minimal`{: .text-nowrap } |
| `minimal`{: .text-nowrap } | arm64 | `ubuntu-24.04-arm-minimal`{: .text-nowrap } | `ubuntu-26.04-arm-minimal`{: .text-nowrap } |
{: .table .table-striped }

Labels naming a version, like `ubuntu-24.04` or `ubuntu-24.04-arm`, don't change.

You don't have to do anything if your jobs work on Ubuntu 26.04. To check that before the move, set the image in your label to
the one in the last column. To stay on Ubuntu 24.04, set it to the one in the "Until then" column.

From 2027-01-01, the affected jobs get a warning in the [Sprinters Console](https://console.sprinters.sh), and we email you
about it every week, and every day from 2027-02-22.

<a id="storage"></a>
{% include h2.html id="copies" text="Copies in your AWS account" %}

Sprinters copies the images your jobs use into your AWS account, as private AMIs tagged with `sprinters:sprinters` = `true`,
in each region your jobs run in.

The first job using an image in a region waits until it is copied, usually 2-5 minutes. Later jobs start immediately, also
when there is a newer version of the image: they use the existing copy, while Sprinters copies the newer one in the background.

{% include h3.html id="housekeeping" text="Housekeeping" %}
Sprinters automatically removes:
- older copies, half an hour after a newer copy of the same image is started
- copies no job was launched from for 30 days
- all copies, once you uninstall Sprinters (as long as its CloudFormation stack is still there)

{% include h3.html id="copies-cost" text="Cost" %}

AWS bills the storage of a copy for the data it contains, not for the size of its disk, and the transfer of each new
version of an image into each region it is used in. Estimates per image and region, at AWS's prices as of 2026-12:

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
            <td>~8 GB</td>
            <td>~$0.40 / month</td>
            <td>~$0.16</td>
        </tr>
        <tr>
            <td>Slim (x64)</td>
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
