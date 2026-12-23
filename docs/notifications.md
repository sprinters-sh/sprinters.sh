---
layout: docs
title: "Notifications"
---

By default, Sprinters sends email notifications to all team members of an organization that have previously logged in
to the <a href="https://console.sprinters.sh" target="_blank">Sprinters Console</a>.

There are two types of notifications:
{: .mb-1 }
- Configuration errors (AWS account configuration errors, runs-on: label syntax errors, ...)
- Billing alerts (Credits expired, credits running out, ...)

A configuration error is emailed at most once a day while it continues. You can see all affected jobs in the
Sprinters Console.

{% include h2.html id="preferences" text="Adjusting preferences" %}

You can individually subscribe to or unsubscribe from each type of your organizations' notifications
in your organizations' settings in the Sprinters Console:

<img src="/assets/settings/notifications.png" alt="Sprinters Notification Settings" class="screenshot">

These are personal settings. Changing them will not affect which notifications are received
by other members of your organization.

{% include h2.html id="additional-recipients" text="Additional recipients" new="2026-12-01" %}

Notifications often matter to people outside your GitHub organization. Members of an organization can therefore invite
additional email addresses to receive its notifications, separately for each type:
{: .mb-1 }
- Billing alerts: whoever takes care of payments, such as accounting or whoever holds the company credit card
- Configuration errors: whoever keeps your builds running, such as a DevOps or on-call mailing list

To invite an additional recipient, enter its email address under **Invite an additional recipient** in your
organization's settings in the Sprinters Console:

<img src="/assets/settings/additional-recipients.png" alt="Sprinters Additional Recipients" class="screenshot">

The invited address then receives an email with a link to confirm the invitation. It receives no notifications until
it confirms, within 7 days. As long as it hasn't confirmed, any member can resend the confirmation email.

Every notification email contains a link to unsubscribe. Additional recipients can unsubscribe at any time, and
members can unsubscribe or remove them in the organization's settings.

Additional recipients are shared by all members of an organization: every member sees them and who invited them.
Members themselves can't be invited, as they choose which notifications they receive in their own preferences.
