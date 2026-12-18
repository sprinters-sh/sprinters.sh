---
layout: docs
title: "Upgrades"
---

Every once in a while Sprinters will release new features that may need more permissions in your AWS account than the current version of your
[Sprinters CloudFormation stack](/docs/setup#aws) grants. To use them, all you need to do is upgrade your stack to its latest version.
This only takes a minute and doesn't interrupt your jobs.

{% include h2.html id="how" text="How to upgrade" %}
You have multiple easy options to perform the upgrade:

{% include h3.html id="console" text="AWS Console" %}

{% capture cloudformation %}{% include external-link.html text="CloudFormation" href="https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks/update/template?stackId=Sprinters&templateURL=https://s3.us-east-1.amazonaws.com/sprinters/sprinters-setup.yml" %}{% endcapture %}
1. Begin the upgrade of your `Sprinters` stack in {{ cloudformation | strip }} (this link already prefills the required fields).
2. Click _Next_, keep your GitHub account name as it is, and click _Next_ again.
3. On the following page, acknowledge the creation of IAM resources, and click _Next_ one more time.
4. On the review page, click _Submit_ to trigger the upgrade.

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

{% include h2.html id="changes" text="Changes requiring upgrades" %}
Here are the list of changes that require stack upgrades:

{% include h3.html id="image-copies" text="2026-12-18 Image copies" %}

Previously Sprinters supported a limited number of AWS regions. In order to lift this limit and give you access to [all 
AWS public regions](/docs/aws-regions) and pave the way for additional features, the way [images](/docs/images) are shared
 has been changed. Sprinters will no longer maintain a list of public AMIs in each region. Instead images will be [copied](/docs/images#storage)
as-needed directly into the desired region of your AWS account. For this [new permissions](/docs/security#aws-permissions) are required.

Without the permissions to copy the runner images into your
account, jobs keep using the public Sprinters images in the regions that have them, and fail in the others, with an error in the
[Sprinters Console](https://console.sprinters.sh) asking you to update the stack. The public images will be removed on
**March 1, 2027**: from then on, jobs fail in every region until you update. From January 1, 2027, jobs still using the
public images get a warning in the Sprinters Console, and we email you about it every week in January and every day in
February.
