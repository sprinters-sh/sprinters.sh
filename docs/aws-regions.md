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
    </tr>
    </thead>
    <tbody>
    {% for region in site.data["aws-regions"] %}
    <tr>
        <td><code>{{ region.id }}</code>{% if region.new %} {% include new.html %}{% endif %}</td>
        <td>{{ region.location }}</td>
    </tr>
    {% endfor %}
    </tbody>
</table>

Sprinters [copies its images into your AWS account](/docs/images#storage), in each region your jobs run in: the first
job of each image in a region waits for its copy, usually 2–5 minutes.

Regions that AWS doesn't enable by default (such as `af-south-1` or `ap-east-1`) must first be enabled for your AWS
account, under _Account_ → _AWS Regions_ in the AWS console.

Need a region AWS has just launched? [Simply request it in the issue tracker](https://github.com/sprinters-sh/sprinters/issues).

{% include h2.html id="pricing" text="Pricing" %}

AWS charges vastly different amounts for EC2 instances in each region.

If your jobs can tolerate it, consider **switching to a more cost-effective region** as other regions can be **over to 2X cheaper** for the same instance type.

Here are the relative prices for the different instance types in each region.

{% include h3.html text="x64 (Intel)" %}
<nav>
    <div class="nav nav-tabs" role="tablist">
        <button class="nav-link" id="nav-price-c5-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c5" type="button" role="tab" aria-controls="nav-price-c5" aria-selected="false">c5</button>
        <button class="nav-link" id="nav-price-c5d-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c5d" type="button" role="tab" aria-controls="nav-price-c5d" aria-selected="false">c5d</button>
        <button class="nav-link" id="nav-price-c6i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c6i" type="button" role="tab" aria-controls="nav-price-c6i" aria-selected="false">c6i</button>
        <button class="nav-link" id="nav-price-c6id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c6id" type="button" role="tab" aria-controls="nav-price-c6id" aria-selected="false">c6id</button>
        <button class="nav-link" id="nav-price-c7i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c7i" type="button" role="tab" aria-controls="nav-price-c7i" aria-selected="false">c7i</button>
        <button class="nav-link" id="nav-price-c7i-flex-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c7i-flex" type="button" role="tab" aria-controls="nav-price-c7i-flex" aria-selected="false">c7i-flex</button>
        <button class="nav-link" id="nav-price-c8i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8i" type="button" role="tab" aria-controls="nav-price-c8i" aria-selected="false">c8i</button>
        <button class="nav-link" id="nav-price-c8i-flex-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8i-flex" type="button" role="tab" aria-controls="nav-price-c8i-flex" aria-selected="false">c8i-flex</button>
        <button class="nav-link" id="nav-price-c8id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8id" type="button" role="tab" aria-controls="nav-price-c8id" aria-selected="false">c8id</button>
        <button class="nav-link" id="nav-price-m5-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m5" type="button" role="tab" aria-controls="nav-price-m5" aria-selected="false">m5</button>
        <button class="nav-link" id="nav-price-m5d-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m5d" type="button" role="tab" aria-controls="nav-price-m5d" aria-selected="false">m5d</button>
        <button class="nav-link" id="nav-price-m6i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m6i" type="button" role="tab" aria-controls="nav-price-m6i" aria-selected="false">m6i</button>
        <button class="nav-link" id="nav-price-m6id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m6id" type="button" role="tab" aria-controls="nav-price-m6id" aria-selected="false">m6id</button>
        <button class="nav-link" id="nav-price-m7i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m7i" type="button" role="tab" aria-controls="nav-price-m7i" aria-selected="false">m7i</button>
        <button class="nav-link" id="nav-price-m7i-flex-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m7i-flex" type="button" role="tab" aria-controls="nav-price-m7i-flex" aria-selected="false">m7i-flex</button>
        <button class="nav-link active" id="nav-price-m8i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8i" type="button" role="tab" aria-controls="nav-price-m8i" aria-selected="true">m8i</button>
        <button class="nav-link" id="nav-price-m8i-flex-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8i-flex" type="button" role="tab" aria-controls="nav-price-m8i-flex" aria-selected="false">m8i-flex</button>
        <button class="nav-link" id="nav-price-m8id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8id" type="button" role="tab" aria-controls="nav-price-m8id" aria-selected="false">m8id</button>
        <button class="nav-link" id="nav-price-r5-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r5" type="button" role="tab" aria-controls="nav-price-r5" aria-selected="false">r5</button>
        <button class="nav-link" id="nav-price-r5d-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r5d" type="button" role="tab" aria-controls="nav-price-r5d" aria-selected="false">r5d</button>
        <button class="nav-link" id="nav-price-r6i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r6i" type="button" role="tab" aria-controls="nav-price-r6i" aria-selected="false">r6i</button>
        <button class="nav-link" id="nav-price-r6id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r6id" type="button" role="tab" aria-controls="nav-price-r6id" aria-selected="false">r6id</button>
        <button class="nav-link" id="nav-price-r7i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r7i" type="button" role="tab" aria-controls="nav-price-r7i" aria-selected="false">r7i</button>
        <button class="nav-link" id="nav-price-r8i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8i" type="button" role="tab" aria-controls="nav-price-r8i" aria-selected="false">r8i</button>
        <button class="nav-link" id="nav-price-r8i-flex-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8i-flex" type="button" role="tab" aria-controls="nav-price-r8i-flex" aria-selected="false">r8i-flex</button>
        <button class="nav-link" id="nav-price-r8id-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8id" type="button" role="tab" aria-controls="nav-price-r8id" aria-selected="false">r8id</button>
        <button class="nav-link" id="nav-price-t3-tab" data-bs-toggle="tab" data-bs-target="#nav-price-t3" type="button" role="tab" aria-controls="nav-price-t3" aria-selected="false">t3</button>
        <button class="nav-link" id="nav-price-t8i-tab" data-bs-toggle="tab" data-bs-target="#nav-price-t8i" type="button" role="tab" aria-controls="nav-price-t8i" aria-selected="false">t8i</button>
    </div>
</nav>    
<div class="tab-content">
    {% include instance-price.html active="false" family="c5" %}
    {% include instance-price.html active="false" family="c5d" %}
    {% include instance-price.html active="false" family="c6i" %}
    {% include instance-price.html active="false" family="c6id" %}
    {% include instance-price.html active="false" family="c7i" %}
    {% include instance-price.html active="false" family="c7i-flex" %}
    {% include instance-price.html active="false" family="c8i" %}
    {% include instance-price.html active="false" family="c8i-flex" %}
    {% include instance-price.html active="false" family="c8id" %}
    {% include instance-price.html active="false" family="m5" %}
    {% include instance-price.html active="false" family="m5d" %}
    {% include instance-price.html active="false" family="m6i" %}
    {% include instance-price.html active="false" family="m6id" %}
    {% include instance-price.html active="false" family="m7i" %}
    {% include instance-price.html active="false" family="m7i-flex" %}
    {% include instance-price.html active="true" family="m8i" %}
    {% include instance-price.html active="false" family="m8i-flex" %}
    {% include instance-price.html active="false" family="m8id" %}
    {% include instance-price.html active="false" family="r5" %}
    {% include instance-price.html active="false" family="r5d" %}
    {% include instance-price.html active="false" family="r6i" %}
    {% include instance-price.html active="false" family="r6id" %}
    {% include instance-price.html active="false" family="r7i" %}
    {% include instance-price.html active="false" family="r8i" %}
    {% include instance-price.html active="false" family="r8i-flex" %}
    {% include instance-price.html active="false" family="r8id" %}
    {% include instance-price.html active="false" family="t3" %}
    {% include instance-price.html active="false" family="t8i" %}
</div>

{% include h3.html text="x64 (AMD)" %}
<nav>
    <div class="nav nav-tabs" role="tablist">
        <button class="nav-link" id="nav-price-c5a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c5a" type="button" role="tab" aria-controls="nav-price-c5a" aria-selected="false">c5a</button>
        <button class="nav-link" id="nav-price-c5ad-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c5ad" type="button" role="tab" aria-controls="nav-price-c5ad" aria-selected="false">c5ad</button>
        <button class="nav-link" id="nav-price-c6a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c6a" type="button" role="tab" aria-controls="nav-price-c6a" aria-selected="false">c6a</button>
        <button class="nav-link" id="nav-price-c7a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c7a" type="button" role="tab" aria-controls="nav-price-c7a" aria-selected="false">c7a</button>
        <button class="nav-link" id="nav-price-c8a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8a" type="button" role="tab" aria-controls="nav-price-c8a" aria-selected="false">c8a</button>
        <button class="nav-link" id="nav-price-m5a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m5a" type="button" role="tab" aria-controls="nav-price-m5a" aria-selected="false">m5a</button>
        <button class="nav-link" id="nav-price-m5ad-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m5ad" type="button" role="tab" aria-controls="nav-price-m5ad" aria-selected="false">m5ad</button>
        <button class="nav-link" id="nav-price-m6a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m6a" type="button" role="tab" aria-controls="nav-price-m6a" aria-selected="false">m6a</button>
        <button class="nav-link" id="nav-price-m7a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m7a" type="button" role="tab" aria-controls="nav-price-m7a" aria-selected="false">m7a</button>
        <button class="nav-link active" id="nav-price-m8a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8a" type="button" role="tab" aria-controls="nav-price-m8a" aria-selected="true">m8a</button>
        <button class="nav-link" id="nav-price-r5a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r5a" type="button" role="tab" aria-controls="nav-price-r5a" aria-selected="false">r5a</button>
        <button class="nav-link" id="nav-price-r5ad-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r5ad" type="button" role="tab" aria-controls="nav-price-r5ad" aria-selected="false">r5ad</button>
        <button class="nav-link" id="nav-price-r6a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r6a" type="button" role="tab" aria-controls="nav-price-r6a" aria-selected="false">r6a</button>
        <button class="nav-link" id="nav-price-r7a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r7a" type="button" role="tab" aria-controls="nav-price-r7a" aria-selected="false">r7a</button>
        <button class="nav-link" id="nav-price-r8a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8a" type="button" role="tab" aria-controls="nav-price-r8a" aria-selected="false">r8a</button>
        <button class="nav-link" id="nav-price-t3a-tab" data-bs-toggle="tab" data-bs-target="#nav-price-t3a" type="button" role="tab" aria-controls="nav-price-t3a" aria-selected="false">t3a</button>
    </div>
</nav>    
<div class="tab-content">
    {% include instance-price.html active="false" family="c5a" %}
    {% include instance-price.html active="false" family="c5ad" %}
    {% include instance-price.html active="false" family="c6a" %}
    {% include instance-price.html active="false" family="c7a" %}
    {% include instance-price.html active="false" family="c8a" %}
    {% include instance-price.html active="false" family="m5a" %}
    {% include instance-price.html active="false" family="m5ad" %}
    {% include instance-price.html active="false" family="m6a" %}
    {% include instance-price.html active="false" family="m7a" %}
    {% include instance-price.html active="true" family="m8a" %}
    {% include instance-price.html active="false" family="r5a" %}
    {% include instance-price.html active="false" family="r5ad" %}
    {% include instance-price.html active="false" family="r6a" %}
    {% include instance-price.html active="false" family="r7a" %}
    {% include instance-price.html active="false" family="r8a" %}
    {% include instance-price.html active="false" family="t3a" %}
</div>

{% include h3.html text="arm64" %}
<nav>
    <div class="nav nav-tabs" role="tablist">
        <button class="nav-link" id="nav-price-c6g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c6g" type="button" role="tab" aria-controls="nav-price-c6g" aria-selected="false">c6g</button>
        <button class="nav-link" id="nav-price-c6gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c6gd" type="button" role="tab" aria-controls="nav-price-c6gd" aria-selected="false">c6gd</button>
        <button class="nav-link" id="nav-price-c7g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c7g" type="button" role="tab" aria-controls="nav-price-c7g" aria-selected="false">c7g</button>
        <button class="nav-link" id="nav-price-c7gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c7gd" type="button" role="tab" aria-controls="nav-price-c7gd" aria-selected="false">c7gd</button>
        <button class="nav-link" id="nav-price-c8g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8g" type="button" role="tab" aria-controls="nav-price-c8g" aria-selected="false">c8g</button>
        <button class="nav-link" id="nav-price-c8gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c8gd" type="button" role="tab" aria-controls="nav-price-c8gd" aria-selected="false">c8gd</button>
        <button class="nav-link" id="nav-price-c9g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c9g" type="button" role="tab" aria-controls="nav-price-c9g" aria-selected="false">c9g</button>
        <button class="nav-link" id="nav-price-c9gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-c9gd" type="button" role="tab" aria-controls="nav-price-c9gd" aria-selected="false">c9gd</button>
        <button class="nav-link" id="nav-price-m6g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m6g" type="button" role="tab" aria-controls="nav-price-m6g" aria-selected="false">m6g</button>
        <button class="nav-link" id="nav-price-m6gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m6gd" type="button" role="tab" aria-controls="nav-price-m6gd" aria-selected="false">m6gd</button>
        <button class="nav-link" id="nav-price-m7g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m7g" type="button" role="tab" aria-controls="nav-price-m7g" aria-selected="false">m7g</button>
        <button class="nav-link" id="nav-price-m7gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m7gd" type="button" role="tab" aria-controls="nav-price-m7gd" aria-selected="false">m7gd</button>
        <button class="nav-link active" id="nav-price-m8g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8g" type="button" role="tab" aria-controls="nav-price-m8g" aria-selected="true">m8g</button>
        <button class="nav-link" id="nav-price-m8gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m8gd" type="button" role="tab" aria-controls="nav-price-m8gd" aria-selected="false">m8gd</button>
        <button class="nav-link" id="nav-price-m9g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m9g" type="button" role="tab" aria-controls="nav-price-m9g" aria-selected="false">m9g</button>
        <button class="nav-link" id="nav-price-m9gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-m9gd" type="button" role="tab" aria-controls="nav-price-m9gd" aria-selected="false">m9gd</button>
        <button class="nav-link" id="nav-price-r6g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r6g" type="button" role="tab" aria-controls="nav-price-r6g" aria-selected="false">r6g</button>
        <button class="nav-link" id="nav-price-r6gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r6gd" type="button" role="tab" aria-controls="nav-price-r6gd" aria-selected="false">r6gd</button>
        <button class="nav-link" id="nav-price-r7g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r7g" type="button" role="tab" aria-controls="nav-price-r7g" aria-selected="false">r7g</button>
        <button class="nav-link" id="nav-price-r7gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r7gd" type="button" role="tab" aria-controls="nav-price-r7gd" aria-selected="false">r7gd</button>
        <button class="nav-link" id="nav-price-r8g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8g" type="button" role="tab" aria-controls="nav-price-r8g" aria-selected="false">r8g</button>
        <button class="nav-link" id="nav-price-r8gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r8gd" type="button" role="tab" aria-controls="nav-price-r8gd" aria-selected="false">r8gd</button>
        <button class="nav-link" id="nav-price-r9g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r9g" type="button" role="tab" aria-controls="nav-price-r9g" aria-selected="false">r9g</button>
        <button class="nav-link" id="nav-price-r9gd-tab" data-bs-toggle="tab" data-bs-target="#nav-price-r9gd" type="button" role="tab" aria-controls="nav-price-r9gd" aria-selected="false">r9gd</button>
        <button class="nav-link" id="nav-price-t4g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-t4g" type="button" role="tab" aria-controls="nav-price-t4g" aria-selected="false">t4g</button>
        <button class="nav-link" id="nav-price-t9g-tab" data-bs-toggle="tab" data-bs-target="#nav-price-t9g" type="button" role="tab" aria-controls="nav-price-t9g" aria-selected="false">t9g</button>
    </div>
</nav>    
<div class="tab-content">
    {% include instance-price.html active="false" family="c6g" %}
    {% include instance-price.html active="false" family="c6gd" %}
    {% include instance-price.html active="false" family="c7g" %}
    {% include instance-price.html active="false" family="c7gd" %}
    {% include instance-price.html active="false" family="c8g" %}
    {% include instance-price.html active="false" family="c8gd" %}
    {% include instance-price.html active="false" family="c9g" %}
    {% include instance-price.html active="false" family="c9gd" %}
    {% include instance-price.html active="false" family="m6g" %}
    {% include instance-price.html active="false" family="m6gd" %}
    {% include instance-price.html active="false" family="m7g" %}
    {% include instance-price.html active="false" family="m7gd" %}
    {% include instance-price.html active="true" family="m8g" %}
    {% include instance-price.html active="false" family="m8gd" %}
    {% include instance-price.html active="false" family="m9g" %}
    {% include instance-price.html active="false" family="m9gd" %}
    {% include instance-price.html active="false" family="r6g" %}
    {% include instance-price.html active="false" family="r6gd" %}
    {% include instance-price.html active="false" family="r7g" %}
    {% include instance-price.html active="false" family="r7gd" %}
    {% include instance-price.html active="false" family="r8g" %}
    {% include instance-price.html active="false" family="r8gd" %}
    {% include instance-price.html active="false" family="r9g" %}
    {% include instance-price.html active="false" family="r9gd" %}
    {% include instance-price.html active="false" family="t4g" %}
    {% include instance-price.html active="false" family="t9g" %}
</div>
