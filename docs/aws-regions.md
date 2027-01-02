---
layout: docs
title: "AWS Regions"
---

You can choose from {{ site.data["aws-regions"].size }} different AWS regions across the globe where to launch your
[instances](/docs/instances):

<table class="table">
    <thead>
    <tr>
        <th>Region</th>
        <th>Location</th>
        <th class="text-center">Enabled by default</th>
    </tr>
    </thead>
    <tbody>
    {% for region in site.data["aws-regions"] %}
    <tr>
        <td><code>{{ region.id }}</code>{% if region.new %} {% include new.html %}{% endif %}</td>
        <td>{{ region.location }}</td>
        <td class="text-center">{% unless region.opt_in %}<i class="bi bi-check-lg text-success-emphasis" title="Enabled by default"></i>{% endunless %}</td>
    </tr>
    {% endfor %}
    </tbody>
</table>

All you need to do is add the desired region to your [label](/docs/label#placement):
{: .mb-1 }
<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:ubuntu-latest:<span class="fw-bold fst-italic text-warning">ca-central-1</span></pre>
</div>

Your job will now run in that region.

{% include tip.html text="If you wish to use a region that AWS doesn't enable by default (such as <code>af-south-1</code> or <code>ap-east-1</code>), you must first enable it under <em>Account</em> → <em>AWS Regions</em> in the AWS console." %}

{% include h2.html id="default" text="Default region" new="2026-12-31" %}

If you don't specify a region in the label, like in this example:
{: .mb-1 }
<div class="alert alert-info font-monospace p-0 mb-3 position-relative" role="alert">
    <pre class="mb-0 p-2 fs-7">runs-on: sprinters:aws:ubuntu-latest</pre>
</div>

Sprinters will launch your jobs in your _default AWS region_. By default this is `us-east-1`, but you can easily change it in the [Sprinters Console](https://console.sprinters.sh):

<img src="/assets/aws-regions/default-region.png" alt="Default AWS region in the Sprinters Console" width="418" class="screenshot">

In this example, jobs without a region in their label will now launch in `eu-central-1`.

{% include h2.html id="pricing" text="Pricing" %}

AWS charges vastly different amounts for EC2 instances in each region.

If your jobs can tolerate it, consider **switching to a more cost-effective region** as other regions can be **over 2X cheaper** for the same instance type.

Select an instance family to compare its prices in all regions:

{% include instance-prices.html %}
