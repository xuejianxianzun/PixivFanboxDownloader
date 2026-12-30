# Privacy Policy

Last updated: December 31, 2026

[简体中文](Privacy%20Policy-ZH-CN.md)

This policy describes how the Pixiv Fanbox Downloader browser extension, developed by xuejianxianzun, handles information. It does not cover Fanbox, Pixiv, or other third-party services, which have their own privacy policies.

## Information processed and purposes

Depending on the features you use, the extension may process:

- **Login session information:** Your browser sends the appropriate cookies to Fanbox to use your existing login session. The extension does not ask for or store your Fanbox password, and does not directly read or modify cookie values.
- **Fanbox information and content:** Page URLs, creator and post identifiers, followed or supported creators, subscription information, post text, comments, images, videos, files, and their URLs. Comments and other content may include information about other users.
- **Settings and activity data:** Your settings and naming rules, download URLs and progress, download records, errors, and daily download totals.
- **Files you choose:** A custom background image, or settings and download records that you import.

The extension uses this information to retrieve and filter content, name and download files, prevent duplicate downloads, restore unfinished tasks, show download totals, and provide optional notifications. The extension can only access content available to your account; it does not unlock paid content.

## Network requests and third parties

To provide its features, the extension and your browser send requests to Fanbox and the hosts serving its content, such as `api.fanbox.cc`, `downloads.fanbox.cc`, and `pixiv.pximg.net`. The exact hosts depend on the content and features you use. These services may receive your IP address, requested URLs, request headers, and cookies applicable to their domains. If you use a proxy or VPN, its provider may also handle information about the connection.

When Fanbox requires verification, the extension may open its official `https://www.fanbox.cc/pop` page in a background tab. Fanbox performs the verification and may set or update its own cookies.

The extension's download features do not upload your information to a server operated by the developer. The developer does not sell information processed by the extension or collect it through the extension for analytics or targeted advertising.

The extension may contain links to other services, including links with referral parameters. If you open one, the destination handles your visit under its own policy. A saved HTML post may also load original images or other remote resources when opened, particularly when those resources were not saved locally.

## Browser permissions

- **Fanbox site access (`*://*.fanbox.cc/*`):** Adds the extension's interface to Fanbox pages and allows it to interact with Fanbox and request the data needed for downloads.
- **`downloads`:** Starts downloads and monitors their progress and results.
- **`storage`:** Saves settings and operational data locally in the browser.
- **`cookies`:** Grants access to the browser's cookie API for permitted sites. In non-private Firefox windows, the extension passes the originating tab's cookie store identifier to the download API so that downloads can use the appropriate container session. The extension does not directly read or modify cookie values. In Chrome, the extension does not actually use this permission.

If you enable download-complete notifications, the browser may ask for notification permission. Notifications can show the title of the relevant page.

## Local storage and retention

The extension stores data locally using browser extension storage, IndexedDB, and local storage. Depending on your browser, some data may be associated with the Fanbox site or a particular browser profile or container. Your downloaded and exported files are saved in the browser's download location.

Settings, download records, daily totals, and a custom background may remain until cleared. Saved task data is normally cleared when a task completes or is stopped, but it may remain if a task is interrupted or cleanup fails. Your browser may also retain its own download history, cookies, and cache.

For certain download failures, the extension automatically saves a text file containing the file URL, filename, error, and time. Exported logs, settings, and download records may also contain information about your activity. Review these files before sharing them.

## Your choices and data security

- Use the extension's controls to reset settings, clear download records, or clear saved crawl results.
- Use your browser's settings to manage extension data, Fanbox site data, cookies, notification permissions, and download history. Removing the extension may not remove data stored under the Fanbox site. Clearing site data may also sign you out and affect other Fanbox data.
- Delete downloaded files, exported files, and error records separately using your file manager. Uninstalling the extension does not delete them.
- Protect your device and account, and avoid sharing passwords, cookies, or sensitive URLs.

You may have additional rights under applicable law. For data held by Fanbox or another service, contact that service directly.

## Risks of crawling and downloading

Frequent or large-scale crawling or downloading with the extension may be considered unusual activity by Pixiv or Fanbox and may result in your account being restricted, suspended, or banned. The extension slows crawling and downloading by default, but this does not guarantee that these risks will be avoided.

Please use the extension with care and comply with the applicable Pixiv and Fanbox rules. To the extent permitted by applicable law, the developer is not responsible for account restrictions, suspensions, or bans resulting from crawling or downloading with the extension.

## Contact

For questions about this policy or the extension, contact the developer at [xuejianxianzun@gmail.com](mailto:xuejianxianzun@gmail.com) or through [GitHub Issues](https://github.com/xuejianxianzun/PixivFanboxDownloader/issues). Information you send may be used to respond to you. GitHub issues are public, so do not post passwords, cookies, or other sensitive information there.

## Changes to this policy

This policy may be updated as the extension changes. Updates will be published in this file with a revised date.
