=== Skeduvo Booking ===
Contributors: chinayi9209
Tags: booking, appointments, scheduling, embed
Requires at least: 6.3
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 0.1.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Embed your Skeduvo booking page on any WordPress site and manage incoming bookings from the dashboard.

== Description ==

Skeduvo is an online booking platform for small teams. This plugin connects your WordPress site to an existing Skeduvo workspace so you can:

* Embed the public booking form on any page or post, with a block or a shortcode.
* Approve, decline, complete or mark bookings as no-show — all from wp-admin.
* Verify the connection between your site and the Skeduvo workspace.

A Skeduvo account is required. Visitors never see or need an account to book.

== Before you start ==

The plugin embeds your Skeduvo booking form as-is. Before installing the plugin, sign in to your Skeduvo workspace and make sure the form actually has something to show visitors. The minimum setup is four items, in this order:

1. **Resource type** – e.g. "Meeting rooms", "Therapists", "Classrooms". In Skeduvo, open the sidebar → **Resource Types** → **Add Resource Type**.
2. **Resource** – the thing being booked, e.g. "Room A", "Dr. Chen", "Classroom 101". Open **Resources** → **Add Resource**, pick a type, give it a name and set it to active.
3. **Service** – what visitors choose from the form, e.g. "30-min consultation", "1-hour room hire". Open **Services** → **Add Service**, pick which resources it can use (one or more), set a duration.
4. **Schedule rule** – when the resource is actually available for bookings. Open **Schedules** → **Add Schedule**, pick a resource, set the days of the week, working hours and the slot length (e.g. 30 minutes).

That is the bare minimum. Once you have at least one service with an available schedule, the embedded booking form will show real time slots to visitors.

Already have these set up? Skip straight to Installation below.

== Installation ==

**From the WordPress plugin directory**

1. In your dashboard, go to **Plugins → Add New** and search for "Skeduvo Booking".
2. Click **Install Now**, then **Activate**.

**From a ZIP file**

1. In your dashboard, go to **Plugins → Add New → Upload Plugin**, pick the ZIP and install it.
2. Activate the plugin. A one-time welcome page opens with the next steps.

**Connect your workspace**

1. Sign in to Skeduvo, open **API Keys** in the sidebar, and create a key. Copy it right away — the key is shown once.
2. Back in WordPress, open **Skeduvo → Settings**, paste the key and click **Save settings**.
3. Click **Test connection**. The workspace name and slug fill in automatically.

**Put the booking form on a page**

* **Block (recommended):** create a page, click **+** in the editor, search for "Skeduvo Booking" and insert it. Publish.
* **Shortcode:** insert a **Shortcode** block and paste `[skeduvo_booking]`. The settings page shows your real slug with a **Copy** button.

**Manage bookings**

Open **Skeduvo → Bookings** to approve, reject, complete, mark as no-show or delete any booking.

== Shortcode options ==

`[skeduvo_booking]` accepts these attributes — all optional:

* `slug` – workspace slug, defaults to the value saved in Settings.
* `theme` – `auto` (default), `light` or `dark`.
* `color` – accent colour in hex, e.g. `#2563eb`.
* `lang` – `en`, `zh-CN` or another locale code.
* `height` – initial iframe height in pixels, `640` by default.

== Frequently Asked Questions ==

= Where do I get an API key? =

Sign in to Skeduvo, open **API Keys** in the sidebar and click **Create API key**. The key is shown once — copy it before closing the dialog.

= Does the plugin work without a Skeduvo account? =

No. You need an active Skeduvo workspace. The free plan is enough to try the plugin.

= Do visitors need an account or an API key? =

No. Visitors book directly in the embedded form. The API key is only used by your site to read workspace data inside wp-admin.

== Screenshots ==

1. The Skeduvo settings screen — the connection test shows your workspace name, slug and plan.
2. A pending booking in the Bookings list, with Approve, Reject and Delete buttons.
3. The Skeduvo Booking block in the page editor, with its booking options.

== Changelog ==

= 0.1.1 =
* Sanitized the redirect target with esc_url_raw() before validation.
* Added documented exceptions for read-only list filter parameters.

= 0.1.0 =
* Initial release.

== External services ==

This plugin connects to the Skeduvo API operated by Skeduvo (https://skeduvo.com).

What is sent: the API key you store in the plugin settings, as the `X-Skeduvo-Api-Key` request header, when you save settings or click "Test connection".

No visitor data, site content, or WordPress user data is transmitted by the plugin itself. When a booking form is embedded, the visitor's browser loads it directly from the Skeduvo domain.

* Skeduvo terms of service: https://skeduvo.com/terms/
* Skeduvo privacy policy: https://skeduvo.com/privacy/
