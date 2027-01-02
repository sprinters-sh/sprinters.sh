---
layout: docs
title: "Upgrades"
---

Every once in a while Sprinters will release new features that may need more permissions in your AWS account than the current version of your
[Sprinters CloudFormation stack](/docs/setup#aws) grants. To use them, all you need to do is upgrade your stack to its latest version.
This only takes a minute and doesn't interrupt your jobs.

{% include h2.html id="changes" text="Changes requiring upgrades" %}
Here is the list of changes that require stack upgrades:

{% include h3.html id="s3-cache" text="2027-01-02 S3 cache" %}

Jobs can now keep their [caches in S3](/docs/cache), in a bucket in your own AWS account.

For this, new [permissions](/docs/security#aws-permissions) are required, which only apply to buckets named `sprinters-<account-id>-*-an`:

<div class="table-responsive">
    <table class="table table-bordered">
        <thead>
        <tr class="table-active">
            <th>Action</th>
            <th>Usage</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>s3:CreateBucket</code></td>
            <td>Create one bucket for the <a href="/docs/cache">caches</a> of your jobs in each region that needs it</td>
        </tr>
        <tr>
            <td><code>s3:PutLifecycleConfiguration</code></td>
            <td>Let S3 delete caches that are no longer used</td>
        </tr>
        <tr>
            <td><code>s3:ListBucket</code></td>
            <td>Find the caches of your jobs</td>
        </tr>
        <tr>
            <td><code>s3:GetObject</code></td>
            <td>Let your jobs restore their caches</td>
        </tr>
        <tr>
            <td><code>s3:PutObject</code></td>
            <td>Let your jobs save their caches</td>
        </tr>
        <tr>
            <td><code>s3:AbortMultipartUpload</code></td>
            <td>Clean up failed uploads</td>
        </tr>
        </tbody>
    </table>
</div>

Without them, jobs with `cache=s3` use GitHub's cache. Nothing changes for all other jobs.

{% include h3.html id="image-copies" text="2026-12-18 Image copies" %}

Previously Sprinters supported a limited number of AWS regions. In order to lift this limit and give you access to [all 
AWS public regions](/docs/aws-regions) and pave the way for additional features, the way [images](/docs/images) are shared
 has been changed. Sprinters will no longer maintain a list of public AMIs in each region. Instead images will be [copied](/docs/images#copies)
as-needed directly into the desired region of your AWS account.

For this, new [permissions](/docs/security#aws-permissions) are required:

<div class="table-responsive">
    <table class="table table-bordered">
        <thead>
        <tr class="table-active">
            <th>Action</th>
            <th>Usage</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td><code>ec2:CopyImage</code></td>
            <td>Copy the Sprinters images into your account's regions where you choose to launch runners</td>
        </tr>
        <tr>
            <td><code>ec2:DescribeImages</code></td>
            <td>Locate existing Sprinters images in your account</td>
        </tr>
        <tr>
            <td><code>ec2:CreateTags</code></td>
            <td>Tag Sprinters images and runner EC2 instances on creation as being used by Sprinters</td>
        </tr>
        <tr>
            <td><code>ec2:DeregisterImage</code></td>
            <td>Remove outdated and unused Sprinters images</td>
        </tr>
        <tr>
            <td><code>ec2:DeleteSnapshot</code></td>
            <td>Remove outdated and unused Sprinters images</td>
        </tr>
        </tbody>
    </table>
</div>

Without the permissions to copy the runner images into your
account, jobs keep using the public Sprinters images in the regions that have them, and fail in the others, with an error in the
[Sprinters Console](https://console.sprinters.sh) asking you to update the stack. [Ubuntu 26.04 images](/docs/images#ubuntu-26) have no public version, so jobs using
them fail in every region until you update. The public images will be removed on
**2027-03-01**: from then on, jobs fail in every region until you update. From 2027-01-01, jobs still using the
public images get a warning in the Sprinters Console, and we email you about it every week, and every day from
2027-02-01.

{% include h2.html id="how" text="How to upgrade" %}
You have multiple easy options to perform the upgrade:

{% include h3.html id="console" text="AWS Console" %}

{% capture cloudformation %}{% include external-link.html text="CloudFormation" href="https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks/update/template?stackId=Sprinters&templateURL=https://s3.us-east-1.amazonaws.com/sprinters/sprinters-setup.yml" %}{% endcapture %}
1. Begin the upgrade of your `Sprinters` stack in {{ cloudformation | strip }} (this link already prefills the required fields).
2. Click _Next_, keep your GitHub account name as it is, and click _Next_ again.
3. On the following page, acknowledge the creation of IAM resources, and click _Next_ one more time.
4. On the review page, click _Submit_ to trigger the upgrade.

<img src="/assets/upgrades/cloudformation-upgrade.png" alt="Sprinters AWS CloudFormation upgrade" class="screenshot">

{% include h3.html id="cli" text="AWS CLI" %}

Alternatively, update the stack with the AWS CLI:

<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">aws cloudformation update-stack --stack-name Sprinters --region us-east-1 \
  --template-url https://s3.us-east-1.amazonaws.com/sprinters/sprinters-setup.yml \
  --parameters ParameterKey=GitHubAccountName,UsePreviousValue=true \
  --capabilities CAPABILITY_NAMED_IAM</pre>
</div>

{% include h3.html id="multiple" text="Multiple AWS accounts" %}

If you use [multiple AWS accounts](/docs/aws-accounts#multiple), update the stack in each of them.
